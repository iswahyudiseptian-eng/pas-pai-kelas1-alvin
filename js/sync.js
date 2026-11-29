(function (global) {
  'use strict';

  var SETTINGS_KEY = 'quiz_pas_pai_settings_v1';
  var LOCAL_STATE_PREFIX = 'quiz_pas_pai_state_';
  var LOCAL_CMD_PREFIX = 'quiz_pas_pai_cmd_';

  var activePeer = null;
  var activeConn = null;
  var activeChannel = null;
  var storageListener = null;
  var reconnectTimer = null;
  var currentRole = null;
  var currentRoom = 'PAS1';
  var onMessageHandler = null;
  var onStatusHandler = null;
  var lastKnownState = null;

  function sanitizeRoom(room) {
    var clean = String(room || 'PAS1').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12);
    return clean || 'PAS1';
  }

  function generateRoomCode() {
    var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    var out = '';
    for (var i = 0; i < 6; i++) {
      out += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return out;
  }

  function normalizeBaseUrl(url) {
    if (!url || typeof url !== 'string') return '';
    var trimmed = url.trim();
    if (!trimmed) return '';
    if (!/^https?:\/\//i.test(trimmed)) {
      trimmed = 'https://' + trimmed;
    }
    return trimmed.split('?')[0].split('#')[0];
  }

  function isLocalEnvironment() {
    var proto = global.location.protocol;
    var host = global.location.hostname;
    return proto === 'file:' || host === 'localhost' || host === '127.0.0.1';
  }

  function getSettings() {
    var defaults = {
      childName: 'Alvin',
      room: 'PAS1',
      githubUrl: '',
      parentPhone: ''
    };
    try {
      var raw = global.localStorage.getItem(SETTINGS_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          defaults.childName = parsed.childName || 'Alvin';
          defaults.room = sanitizeRoom(parsed.room || 'PAS1');
          defaults.githubUrl = parsed.githubUrl || '';
          defaults.parentPhone = parsed.parentPhone || '';
        }
      }
    } catch (e) {}
    return defaults;
  }

  function saveSettings(next) {
    var cur = getSettings();
    var merged = {
      childName: typeof next.childName === 'string' && next.childName.trim()
        ? next.childName.trim().slice(0, 32)
        : cur.childName,
      room: typeof next.room === 'string' ? sanitizeRoom(next.room) : cur.room,
      githubUrl: typeof next.githubUrl === 'string' ? normalizeBaseUrl(next.githubUrl) : cur.githubUrl,
      parentPhone: typeof next.parentPhone === 'string' ? next.parentPhone.trim() : cur.parentPhone
    };
    try {
      global.localStorage.setItem(SETTINGS_KEY, JSON.stringify(merged));
    } catch (e) {}
    return merged;
  }

  function getBaseUrl() {
    var settings = getSettings();
    var currentClean = (global.location.origin && global.location.origin !== 'null')
      ? global.location.origin + global.location.pathname
      : global.location.href.split('?')[0].split('#')[0];

    if (isLocalEnvironment() && settings.githubUrl) {
      return settings.githubUrl;
    }
    return currentClean;
  }

  function buildRoleUrl(role, room, pkg) {
    var base = getBaseUrl();
    var sep = base.indexOf('?') >= 0 ? '&' : '?';
    var cleanRoom = sanitizeRoom(room);
    var cleanPkg = encodeURIComponent(pkg || 'pas_all');
    return base + sep + 'role=' + encodeURIComponent(role) + '&room=' + encodeURIComponent(cleanRoom) + '&pkg=' + cleanPkg;
  }

  function renderQRCode(containerEl, text, size) {
    if (!containerEl) return;
    size = size || 200;
    containerEl.innerHTML = '';

    var rendered = false;
    if (typeof global.QRCode === 'function') {
      try {
        new global.QRCode(containerEl, {
          text: text,
          width: size,
          height: size,
          colorDark: '#0f172a',
          colorLight: '#ffffff',
          correctLevel: global.QRCode.CorrectLevel ? global.QRCode.CorrectLevel.M : 0
        });
        rendered = true;
      } catch (e) {
        rendered = false;
      }
    }

    if (!rendered || !containerEl.children.length) {
      var img = document.createElement('img');
      img.width = size;
      img.height = size;
      img.alt = 'QR Code PAS PAI';
      img.src = 'https://api.qrserver.com/v1/create-qr-code/?size=' + size + 'x' + size + '&data=' + encodeURIComponent(text);
      containerEl.appendChild(img);
    }
  }

  function emitStatus(text, tone) {
    if (typeof onStatusHandler === 'function') {
      onStatusHandler(text, tone || 'pending');
    }
  }

  function emitMessage(payload) {
    if (payload && payload.type === 'SYNC_STATE' && payload.state) {
      lastKnownState = payload.state;
    }
    if (typeof onMessageHandler === 'function') {
      onMessageHandler(payload);
    }
  }

  function saveLocalStateSnapshot(room, stateObj) {
    try {
      global.localStorage.setItem(LOCAL_STATE_PREFIX + room, JSON.stringify(stateObj));
    } catch (e) {}
  }

  function readLocalStateSnapshot(room) {
    try {
      var raw = global.localStorage.getItem(LOCAL_STATE_PREFIX + room);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function disconnect() {
    if (reconnectTimer) { clearTimeout(reconnectTimer); reconnectTimer = null; }
    if (activeChannel) { try { activeChannel.close(); } catch (e) {} activeChannel = null; }
    if (storageListener) { global.removeEventListener('storage', storageListener); storageListener = null; }
    if (activeConn) { try { activeConn.close(); } catch (e) {} activeConn = null; }
    if (activePeer) { try { activePeer.destroy(); } catch (e) {} activePeer = null; }
  }

  function attachPeerConnection(conn) {
    activeConn = conn;
    conn.on('open', function () {
      var label = currentRole === 'anak'
        ? 'Terhubung Real-Time ke HP Orang Tua'
        : 'Terhubung Real-Time ke Layar Anak';
      emitStatus(label, 'connected');
      if (currentRole === 'anak' && lastKnownState) {
        try { conn.send({ type: 'SYNC_STATE', state: lastKnownState }); } catch (e) {}
      } else if (currentRole === 'ortu') {
        try { conn.send({ type: 'REQUEST_SYNC' }); } catch (e) {}
      }
    });
    conn.on('data', function (data) {
      if (data && typeof data === 'object') emitMessage(data);
    });
    conn.on('close', function () {
      activeConn = null;
      emitStatus(currentRole === 'anak' ? 'Siap Dipantau Orang Tua' : 'Menunggu Layar Anak...', 'ready');
      schedulePeerDial();
    });
    conn.on('error', function () {});
  }

  function schedulePeerDial() {
    if (!activePeer || activePeer.destroyed || activeConn || currentRole !== 'ortu') return;
    if (reconnectTimer) clearTimeout(reconnectTimer);
    reconnectTimer = setTimeout(function () {
      if (!activePeer || activePeer.destroyed || activeConn) return;
      try {
        var conn = activePeer.connect('alvin-pas-pai-anak-' + currentRoom, { reliable: true });
        if (conn) attachPeerConnection(conn);
      } catch (e) {}
    }, 2500);
  }

  function initPeer(role, room) {
    if (typeof global.Peer !== 'function') {
      emitStatus('Sesi Lokal Aktif (Siap Antar-Tab)', 'local');
      return;
    }

    var myPeerId = 'alvin-pas-pai-' + role + '-' + room;
    emitStatus('Menyiapkan Koneksi Sesi...', 'pending');

    try {
      activePeer = new global.Peer(myPeerId);
    } catch (e) {
      emitStatus('Sesi Lokal Aktif', 'local');
      return;
    }

    activePeer.on('open', function () {
      if (role === 'anak') {
        emitStatus('Siap Dipantau Orang Tua', 'ready');
      } else {
        emitStatus('Menghubungkan ke Layar Anak...', 'pending');
        var conn = activePeer.connect('alvin-pas-pai-anak-' + room, { reliable: true });
        if (conn) attachPeerConnection(conn);
      }
    });

    activePeer.on('connection', function (conn) { attachPeerConnection(conn); });
    activePeer.on('error', function () {
      if (role === 'ortu' && !activeConn) {
        emitStatus('Menunggu Layar Anak (Lokal Aktif)...', 'local');
        schedulePeerDial();
      } else if (!activeConn) {
        emitStatus('Sesi Lokal Aktif', 'local');
      }
    });
  }

  function connect(role, room, handlers) {
    disconnect();
    handlers = handlers || {};
    currentRole = role;
    currentRoom = sanitizeRoom(room);
    onMessageHandler = handlers.onMessage || null;
    onStatusHandler = handlers.onStatus || null;

    if (typeof global.BroadcastChannel === 'function') {
      activeChannel = new global.BroadcastChannel('alvin-pas-pai-quiz-' + currentRoom);
      activeChannel.onmessage = function (ev) {
        if (!ev || !ev.data || ev.data.senderRole === currentRole) return;
        emitMessage(ev.data);
      };
    }

    storageListener = function (ev) {
      if (!ev || !ev.newValue) return;
      if (ev.key === LOCAL_STATE_PREFIX + currentRoom && currentRole === 'ortu') {
        try { emitMessage({ type: 'SYNC_STATE', state: JSON.parse(ev.newValue) }); } catch (e) {}
      } else if (ev.key === LOCAL_CMD_PREFIX + currentRoom) {
        try {
          var cmd = JSON.parse(ev.newValue);
          if (cmd && cmd.senderRole !== currentRole) emitMessage(cmd);
        } catch (e) {}
      }
    };
    global.addEventListener('storage', storageListener);

    if (currentRole === 'ortu') {
      var snap = readLocalStateSnapshot(currentRoom);
      if (snap) {
        setTimeout(function () { emitMessage({ type: 'SYNC_STATE', state: snap }); }, 60);
      }
    }

    initPeer(currentRole, currentRoom);
  }

  function send(payload) {
    if (!payload || typeof payload !== 'object') return;
    var packet = {};
    for (var k in payload) {
      if (Object.prototype.hasOwnProperty.call(payload, k)) packet[k] = payload[k];
    }
    packet.senderRole = currentRole;
    packet.ts = Date.now();

    if (packet.type === 'SYNC_STATE' && packet.state) {
      lastKnownState = packet.state;
      saveLocalStateSnapshot(currentRoom, packet.state);
    } else {
      try { global.localStorage.setItem(LOCAL_CMD_PREFIX + currentRoom, JSON.stringify(packet)); } catch (e) {}
    }

    if (activeChannel) { try { activeChannel.postMessage(packet); } catch (e) {} }
    if (activeConn && activeConn.open) { try { activeConn.send(packet); } catch (e) {} }
  }

  function formatPhoneForWa(phone) {
    var digits = String(phone || '').replace(/\D/g, '');
    if (!digits) return '';
    if (digits.indexOf('0') === 0) return '62' + digits.slice(1);
    return digits;
  }

  function buildWhatsAppSummaryUrl(stateObj, phone) {
    var total = (stateObj.questionIds && stateObj.questionIds.length) || 1;
    var correct = stateObj.correctCount || 0;
    var score = Math.round((correct / total) * 100);
    var stars = score >= 85 ? '⭐⭐⭐' : (score >= 60 ? '⭐⭐' : '⭐');

    var pkgLabel = stateObj.packageTitle || 'PAS Semester 1 PAI Kelas 1 SD';
    var parentUrl = buildRoleUrl('ortu', stateObj.room || currentRoom, stateObj.packageId || 'pas_all');
    var lines = [
      '*Laporan PAS Semester 1 PAI & BP Kelas 1 SD (' + pkgLabel + ')* 📝',
      'Nama Siswa: *' + (stateObj.childName || 'Alvin') + '*',
      'Kode Sesi: *' + (stateObj.room || currentRoom) + '*',
      'Nilai Akhir: *' + score + '/100* ' + stars,
      'Benar: ' + correct + ' dari ' + total + ' soal',
      '',
      'Pantau rincian soal di HP Orang Tua:',
      parentUrl
    ];

    var cleanPhone = formatPhoneForWa(phone);
    var encoded = encodeURIComponent(lines.join('\n'));
    return cleanPhone
      ? 'https://wa.me/' + cleanPhone + '?text=' + encoded
      : 'https://wa.me/?text=' + encoded;
  }

  global.QuizSync = {
    sanitizeRoom: sanitizeRoom,
    generateRoomCode: generateRoomCode,
    isLocalEnvironment: isLocalEnvironment,
    getSettings: getSettings,
    saveSettings: saveSettings,
    getBaseUrl: getBaseUrl,
    buildRoleUrl: buildRoleUrl,
    renderQRCode: renderQRCode,
    connect: connect,
    disconnect: disconnect,
    send: send,
    buildWhatsAppSummaryUrl: buildWhatsAppSummaryUrl
  };
})(window);
