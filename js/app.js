(function (global) {
  'use strict';

  var DATA = global.QUIZ_DATA;
  var AUDIO = global.QuizAudio;
  var SYNC = global.QuizSync;

  var STICKERS = [
    { emoji: '🌟', text: 'MasyaAllah, Semangat!', speech: 'MasyaAllah, ada pesan penyemangat dari Ayah dan Bunda! Semangat belajar ya!' },
    { emoji: '👏', text: 'Anak Saleh & Pintar!', speech: 'Alhamdulillah! Ayah dan Bunda bangga. Kamu anak saleh dan pintar!' },
    { emoji: '🏆', text: 'Juara PAS Kelas 1!', speech: 'Keren sekali! Kamu juara PAS kelas satu!' },
    { emoji: '📖', text: 'Baca Soal Pelan-Pelan Ya!', speech: 'Ayo simak soalnya pelan-pelan dengan baik ya sayang!' }
  ];

  var state = {
    role: 'home',
    childName: 'Alvin',
    room: 'PAS1',
    packageId: 'adab_all',
    questions: [],
    currentIndex: 0,
    answers: {},
    autoAudio: true,
    speed: 'normal',
    parentFilter: 'all',
    lastModalUrl: ''
  };

  var autoAdvanceTimer = null;

  function $(id) {
    return document.getElementById(id);
  }

  function showToast(msg) {
    var toast = $('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(function () {
      toast.classList.remove('show');
    }, 2600);
  }

  function copyText(text, msg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(msg);
      }).catch(function () {
        fallbackCopy(text, msg);
      });
    } else {
      fallbackCopy(text, msg);
    }
  }

  function fallbackCopy(text, msg) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(msg);
    } catch (e) {
      showToast('Silakan salin link secara manual.');
    }
    document.body.removeChild(ta);
  }

  function getPackageById(pkgId) {
    for (var i = 0; i < DATA.PACKAGES.length; i++) {
      if (DATA.PACKAGES[i].id === pkgId) return DATA.PACKAGES[i];
    }
    return DATA.PACKAGES[0];
  }

  function getQuestionsForPackage(pkgId) {
    if (!pkgId || pkgId === 'gabungan_all') {
      return DATA.QUESTIONS.slice();
    }
    if (pkgId === 'adab_all') {
      return DATA.QUESTIONS.filter(function (q) { return q.subject === 'adab'; });
    }
    if (pkgId === 'banjar_all') {
      return DATA.QUESTIONS.filter(function (q) { return q.subject === 'banjar'; });
    }
    if (pkgId === 'gabungan_adab_banjar') {
      return DATA.QUESTIONS.filter(function (q) { return q.subject === 'adab' || q.subject === 'banjar'; });
    }
    if (pkgId === 'pas_all') {
      return DATA.QUESTIONS.filter(function (q) { return !q.subject || q.subject === 'pai'; });
    }
    if (pkgId === 'bi_all') {
      return DATA.QUESTIONS.filter(function (q) { return q.subject === 'bi'; });
    }
    var list = DATA.QUESTIONS.filter(function (q) { return q.topic === pkgId; });
    return list.length ? list : DATA.QUESTIONS.slice();
  }

  function computeMetrics(questions, answersMap) {
    var total = questions.length || 1;
    var answered = 0;
    var correct = 0;
    var wrong = 0;
    questions.forEach(function (q) {
      if (Object.prototype.hasOwnProperty.call(answersMap, q.id)) {
        answered += 1;
        if (answersMap[q.id] === q.answerIndex) {
          correct += 1;
        } else {
          wrong += 1;
        }
      }
    });
    var score = Math.round((correct / total) * 100);
    return { total: total, answered: answered, correct: correct, wrong: wrong, score: score };
  }

  function showScreen(screenId) {
    var all = document.querySelectorAll('.screen');
    for (var i = 0; i < all.length; i++) {
      all[i].classList.remove('active');
    }
    var target = $(screenId);
    if (target) target.classList.add('active');
  }

  function updateHeaderBadge() {
    var badge = $('header-active-pkg');
    if (!badge) return;
    if (state.role === 'home') {
      badge.style.display = 'none';
      return;
    }
    var pkg = getPackageById(state.packageId);
    badge.textContent = pkg.icon + ' ' + pkg.title;
    badge.style.display = 'inline-block';
  }

  function populateVoiceDropdown() {
    var sel = $('select-id-voice');
    if (!sel) return;
    var voices = AUDIO.getAvailableIndonesianVoices();
    sel.innerHTML = '';

    if (!voices.length) {
      var opt = document.createElement('option');
      opt.value = '';
      opt.textContent = 'Suara Default Browser (id-ID)';
      sel.appendChild(opt);
      return;
    }

    var currentUri = AUDIO.getPreferredIdVoiceURI();
    voices.forEach(function (v) {
      var option = document.createElement('option');
      option.value = v.voiceURI;
      option.textContent = v.name + ' (' + v.lang + ')';
      if (v.voiceURI === currentUri) option.selected = true;
      sel.appendChild(option);
    });
  }

  function renderHomePackages() {
    var grid = $('pkg-grid');
    if (!grid) return;
    grid.innerHTML = '';

    DATA.PACKAGES.forEach(function (pkg) {
      var isSelected = state.packageId === pkg.id;
      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'pkg-card' + (pkg.isAll ? ' pkg-card-all' : '') + (isSelected ? ' selected' : '');

      var tagHtml = isSelected ? '<span class="pkg-selected-tag">Dipilih</span>' : '';
      if (pkg.isAll) {
        card.innerHTML =
          '<div style="display:flex; align-items:center; gap:12px;">' +
            '<span class="pkg-emoji">' + pkg.icon + '</span>' +
            '<div>' +
              '<div class="pkg-title">' + pkg.title + '</div>' +
              '<div class="pkg-sub">' + pkg.subtitle + ' • ' + pkg.countLabel + '</div>' +
            '</div>' +
          '</div>' +
          tagHtml;
      } else {
        card.innerHTML =
          '<div class="pkg-card-head">' +
            '<span class="pkg-emoji">' + pkg.icon + '</span>' +
            (tagHtml || '<span class="pkg-pill" style="background:' + pkg.bg + '; color:' + pkg.accent + ';">' + pkg.countLabel + '</span>') +
          '</div>' +
          '<div class="pkg-title">' + pkg.title + '</div>' +
          '<div class="pkg-sub">' + pkg.subtitle + '</div>';
      }

      card.addEventListener('click', function () {
        AUDIO.playClick();
        state.packageId = pkg.id;
        renderHomePackages();
      });

      grid.appendChild(card);
    });
  }

  function syncInputsToState() {
    var nameEl = $('input-child-name');
    var roomEl = $('input-room-code');
    if (nameEl) state.childName = nameEl.value.trim() || 'Alvin';
    if (roomEl) {
      state.room = SYNC.sanitizeRoom(roomEl.value);
      roomEl.value = state.room;
    }
    SYNC.saveSettings({ childName: state.childName, room: state.room });
  }

  function openQrModal(role) {
    syncInputsToState();
    var url = SYNC.buildRoleUrl(role, state.room, state.packageId);
    state.lastModalUrl = url;

    $('modal-qr-title').textContent = role === 'anak'
      ? '📱 QR Code Layar Anak (Sesi ' + state.room + ')'
      : '📲 QR Code HP Orang Tua (Sesi ' + state.room + ')';

    $('modal-qr-subtitle').textContent = role === 'anak'
      ? 'Scan di HP / Tablet anak untuk langsung membuka soal PAS.'
      : 'Scan di HP Orang Tua untuk memantau jawaban anak secara real-time.';

    $('modal-qr-url').textContent = url;
    SYNC.renderQRCode($('modal-qr-box'), url, 200);
    $('modal-qr').classList.add('open');
  }

  function closeQrModal() {
    $('modal-qr').classList.remove('open');
  }

  function buildSyncPayload() {
    var metrics = computeMetrics(state.questions, state.answers);
    var pkg = getPackageById(state.packageId);
    return {
      childName: state.childName,
      room: state.room,
      packageId: state.packageId,
      packageTitle: pkg ? pkg.title : state.packageId,
      currentIndex: state.currentIndex,
      answers: state.answers,
      questionIds: state.questions.map(function (q) { return q.id; }),
      correctCount: metrics.correct,
      answeredCount: metrics.answered,
      score: metrics.score
    };
  }

  function broadcastChildState() {
    if (state.role !== 'anak') return;
    SYNC.send({ type: 'SYNC_STATE', state: buildSyncPayload() });
  }

  function updateConnectionPill(role, text, tone) {
    var pill = role === 'anak' ? $('child-conn-pill') : $('parent-conn-pill');
    var label = role === 'anak' ? $('child-conn-text') : $('parent-conn-text');
    if (!pill || !label) return;
    pill.className = 'status-pill ' + (tone || '');
    label.textContent = text;
  }

  function enterChildMode() {
    AUDIO.unlock();
    AUDIO.playClick();
    syncInputsToState();
    clearTimeout(autoAdvanceTimer);

    state.role = 'anak';
    state.questions = getQuestionsForPackage(state.packageId);
    state.currentIndex = 0;
    state.answers = {};

    updateHeaderBadge();
    showScreen('screen-child');
    $('btn-child-room-copy').textContent = 'SESI: ' + state.room;

    SYNC.connect('anak', state.room, {
      onStatus: function (text, tone) { updateConnectionPill('anak', text, tone); },
      onMessage: handleChildIncomingMessage
    });

    renderChildQuestion();
    broadcastChildState();
  }

  function handleChildIncomingMessage(msg) {
    if (!msg || typeof msg !== 'object') return;
    if (msg.type === 'REQUEST_SYNC') {
      broadcastChildState();
    } else if (msg.type === 'SEND_STICKER' && msg.sticker) {
      showStickerPopup(msg.sticker);
    } else if (msg.type === 'CHANGE_PACKAGE' && msg.packageId) {
      clearTimeout(autoAdvanceTimer);
      AUDIO.stop();
      state.packageId = msg.packageId;
      state.questions = getQuestionsForPackage(state.packageId);
      state.currentIndex = 0;
      state.answers = {};
      updateHeaderBadge();
      renderChildQuestion();
      broadcastChildState();
      showToast('Orang tua mengganti mata pelajaran.');
    } else if (msg.type === 'RESET_ANSWERS') {
      clearTimeout(autoAdvanceTimer);
      AUDIO.stop();
      state.currentIndex = 0;
      state.answers = {};
      renderChildQuestion();
      broadcastChildState();
      showToast('Jawaban direset oleh Orang Tua.');
    }
  }

  function showStickerPopup(sticker) {
    AUDIO.playSticker();
    $('sticker-emoji').textContent = sticker.emoji || '🌟';
    $('sticker-text').textContent = sticker.text || 'MasyaAllah, Semangat!';
    $('modal-sticker').classList.add('open');
    if (sticker.speech) AUDIO.speakText(sticker.speech, 'id-ID');
  }

  function speakActiveQuestion() {
    var q = state.questions[state.currentIndex];
    if (!q) return;

    var btn = $('btn-speak-question');
    AUDIO.speakQuestion(q, {
      includeOptions: true,
      speed: state.speed,
      onStart: function () {
        if (btn) {
          btn.classList.add('animate-speaking');
          btn.textContent = '🔊 Membacakan...';
        }
      },
      onEnd: function () {
        if (btn) {
          btn.classList.remove('animate-speaking');
          btn.textContent = '🔊 Dengarkan Soal';
        }
      }
    });
  }

  function renderChildQuestion() {
    clearTimeout(autoAdvanceTimer);
    var q = state.questions[state.currentIndex];
    if (!q) return;

    var pkg = getPackageById(state.packageId);
    var metrics = computeMetrics(state.questions, state.answers);
    var isAnswered = Object.prototype.hasOwnProperty.call(state.answers, q.id);
    var chosenIndex = isAnswered ? state.answers[q.id] : -1;

    $('child-pkg-label').textContent = pkg.icon + ' ' + pkg.title;
    $('child-student-label').textContent = state.childName;
    $('child-answered-label').textContent = 'Terjawab: ' + metrics.answered + ' dari ' + metrics.total + ' soal';
    $('child-score-pill').textContent = '⭐ Nilai: ' + metrics.score;
    $('child-progress-bar').style.width = ((metrics.answered / metrics.total) * 100) + '%';

    $('q-topic-badge').textContent = q.topicBadge;
    $('q-counter').textContent = 'Soal ' + (state.currentIndex + 1) + ' / ' + state.questions.length;

    var visualBox = $('q-visual-container');
    if (q.visualHtml) {
      visualBox.innerHTML = q.visualHtml;
      visualBox.style.display = 'block';
    } else {
      visualBox.innerHTML = '';
      visualBox.style.display = 'none';
    }

    $('q-text').textContent = q.questionText;

    var stack = $('options-stack');
    stack.innerHTML = '';

    q.options.forEach(function (opt, idx) {
      var row = document.createElement('div');
      row.className = 'option-row';

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-card-btn opt-pastel-' + opt.letter;
      btn.disabled = isAnswered;

      if (isAnswered) {
        if (idx === q.answerIndex) btn.classList.add('is-correct');
        else if (idx === chosenIndex) btn.classList.add('is-wrong');
      }

      var lockBadge = isAnswered ? '<span style="margin-left:auto; font-size:0.78rem; opacity:0.75;">🔒 Terkunci</span>' : '';
      btn.innerHTML =
        '<span class="option-letter-badge">' + opt.letter + '</span>' +
        '<span>' + opt.text + '</span>' +
        lockBadge;

      btn.addEventListener('click', function () {
        handleChildSelectOption(idx);
      });

      var miniAudio = document.createElement('button');
      miniAudio.type = 'button';
      miniAudio.className = 'option-speak-mini';
      miniAudio.title = 'Dengarkan ' + opt.letter;
      miniAudio.textContent = '🔊';
      miniAudio.addEventListener('click', function (e) {
        e.stopPropagation();
        AUDIO.unlock();
        AUDIO.speakText(opt.speech || opt.text, opt.lang || 'id-ID');
      });

      row.appendChild(btn);
      row.appendChild(miniAudio);
      stack.appendChild(row);
    });

    var banner = $('feedback-banner');
    if (isAnswered) {
      var isRight = chosenIndex === q.answerIndex;
      var correctOpt = q.options[q.answerIndex];
      banner.className = 'feedback-banner ' + (isRight ? 'correct' : 'wrong');
      $('feedback-title').textContent = isRight
        ? '🌟 Hebat! Jawabanmu Benar!'
        : '💡 Jawaban yang tepat: ' + correctOpt.letter + '. ' + correctOpt.text;
      $('feedback-desc').textContent = q.explanation;
    } else {
      banner.className = 'feedback-banner hidden';
    }

    $('btn-prev-q').disabled = state.currentIndex === 0;
    var isLast = state.currentIndex >= state.questions.length - 1;
    $('btn-next-q').style.display = isLast ? 'none' : 'inline-flex';
    $('btn-finish-now').style.display = (isLast || metrics.answered === metrics.total) ? 'inline-flex' : 'none';

    if (!isAnswered && state.autoAudio) {
      setTimeout(function () {
        if (state.role === 'anak' && !Object.prototype.hasOwnProperty.call(state.answers, q.id)) {
          speakActiveQuestion();
        }
      }, 250);
    }
  }

  function handleChildSelectOption(optIndex) {
    var q = state.questions[state.currentIndex];
    if (!q || Object.prototype.hasOwnProperty.call(state.answers, q.id)) return;

    AUDIO.unlock();
    AUDIO.stop();
    state.answers[q.id] = optIndex;

    if (optIndex === q.answerIndex) AUDIO.playCorrect();
    else AUDIO.playWrong();

    renderChildQuestion();
    broadcastChildState();

    clearTimeout(autoAdvanceTimer);
    autoAdvanceTimer = setTimeout(function () {
      if (state.role !== 'anak') return;
      if (state.currentIndex + 1 < state.questions.length) {
        state.currentIndex += 1;
        renderChildQuestion();
        broadcastChildState();
      } else {
        openFinishModal();
      }
    }, 2500);
  }

  function openFinishModal() {
    clearTimeout(autoAdvanceTimer);
    AUDIO.stop();
    AUDIO.playFanfare();

    var metrics = computeMetrics(state.questions, state.answers);
    var settings = SYNC.getSettings();
    $('finish-student-name').textContent = state.childName;
    $('finish-score-num').textContent = metrics.score;
    $('finish-summary-text').textContent = 'Benar ' + metrics.correct + ' dari ' + metrics.total + ' soal';
    $('btn-finish-wa').href = SYNC.buildWhatsAppSummaryUrl(buildSyncPayload(), settings.parentPhone);
    $('modal-finish').classList.add('open');

    AUDIO.speakText(
      'Hore! Hebat sekali ' + state.childName + '! Nilai akhir kamu adalah ' + metrics.score + '.',
      'id-ID'
    );
  }

  function enterParentMode() {
    AUDIO.unlock();
    AUDIO.playClick();
    clearTimeout(autoAdvanceTimer);
    AUDIO.stop();

    syncInputsToState();
    state.role = 'ortu';
    state.questions = getQuestionsForPackage(state.packageId);

    updateHeaderBadge();
    showScreen('screen-parent');
    $('parent-room-pill').textContent = 'SESI: ' + state.room;
    populateParentPackageSelect();
    renderStickersPanel();
    renderParentDashboard();

    SYNC.connect('ortu', state.room, {
      onStatus: function (text, tone) { updateConnectionPill('ortu', text, tone); },
      onMessage: handleParentIncomingMessage
    });
  }

  function populateParentPackageSelect() {
    var sel = $('select-parent-pkg');
    if (!sel) return;
    sel.innerHTML = '';
    DATA.PACKAGES.forEach(function (pkg) {
      var opt = document.createElement('option');
      opt.value = pkg.id;
      opt.textContent = pkg.icon + ' ' + pkg.title + ' (' + pkg.countLabel + ')';
      if (pkg.id === state.packageId) opt.selected = true;
      sel.appendChild(opt);
    });
  }

  function renderStickersPanel() {
    var grid = $('stickers-grid');
    if (!grid) return;
    grid.innerHTML = '';

    STICKERS.forEach(function (stk) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-3d btn-soft-amber';
      btn.style.flexDirection = 'column';
      btn.style.padding = '12px 10px';
      btn.innerHTML = '<span style="font-size:1.6rem;">' + stk.emoji + '</span><span style="font-size:0.8rem;">' + stk.text + '</span>';

      btn.addEventListener('click', function () {
        AUDIO.playClick();
        SYNC.send({ type: 'SEND_STICKER', sticker: stk });
        showToast('Stiker "' + stk.text + '" dikirim ke layar anak!');
      });

      grid.appendChild(btn);
    });
  }

  function handleParentIncomingMessage(msg) {
    if (!msg || typeof msg !== 'object') return;
    if (msg.type === 'SYNC_STATE' && msg.state) {
      var incoming = msg.state;
      state.childName = incoming.childName || state.childName;
      state.packageId = incoming.packageId || state.packageId;
      state.questions = getQuestionsForPackage(state.packageId);
      state.currentIndex = typeof incoming.currentIndex === 'number' ? incoming.currentIndex : 0;
      state.answers = incoming.answers && typeof incoming.answers === 'object' ? incoming.answers : {};
      updateHeaderBadge();
      populateParentPackageSelect();
      renderParentDashboard();
    } else if (msg.type === 'HELP_REQUEST') {
      AUDIO.playHelp();
      var qNum = (typeof msg.questionIndex === 'number' ? msg.questionIndex + 1 : 1);
      $('help-alert-text').textContent = '🙋‍♂️ ' + (msg.childName || state.childName) + ' meminta bantuan pada Soal ' + qNum + '!';
      $('help-alert-banner').classList.add('show');
    }
  }

  function renderParentDashboard() {
    var metrics = computeMetrics(state.questions, state.answers);
    $('metric-score').textContent = metrics.score;
    $('metric-progress').textContent = metrics.answered + '/' + metrics.total;
    $('metric-correct-wrong').textContent = metrics.correct + ' / ' + metrics.wrong;
    $('metric-active-q').textContent = 'Soal ' + (state.currentIndex + 1);

    var listEl = $('parent-questions-list');
    listEl.innerHTML = '';

    var filtered = state.questions.map(function (q, idx) {
      var hasAns = Object.prototype.hasOwnProperty.call(state.answers, q.id);
      var ansIdx = hasAns ? state.answers[q.id] : -1;
      var status = !hasAns ? 'unanswered' : (ansIdx === q.answerIndex ? 'correct' : 'wrong');
      return { q: q, idx: idx, hasAns: hasAns, ansIdx: ansIdx, status: status };
    }).filter(function (row) {
      return state.parentFilter === 'all' || row.status === state.parentFilter;
    });

    if (!filtered.length) {
      listEl.innerHTML = '<div style="text-align:center; padding:20px; color:var(--text-muted); font-weight:700;">Belum ada soal pada filter ini.</div>';
      return;
    }

    filtered.forEach(function (row) {
      var q = row.q;
      var correctOpt = q.options[q.answerIndex];
      var childChoiceText = row.hasAns
        ? q.options[row.ansIdx].letter + '. ' + q.options[row.ansIdx].text
        : 'Belum dijawab';

      var badgeText = row.status === 'correct'
        ? '✅ Benar'
        : (row.status === 'wrong' ? '❌ Perlu Bimbingan' : '⏳ Belum Dijawab');

      var item = document.createElement('div');
      item.className = 'parent-q-item status-' + row.status;
      item.innerHTML =
        '<div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; margin-bottom:6px;">' +
          '<strong>Soal ' + (row.idx + 1) + ' • ' + q.topicBadge + '</strong>' +
          '<span style="font-weight:800; font-size:0.84rem;">' + badgeText + '</span>' +
        '</div>' +
        '<div style="font-weight:700; margin-bottom:8px;">' + q.questionText + '</div>' +
        '<div style="font-size:0.86rem; display:flex; flex-wrap:wrap; gap:12px; color:#334155;">' +
          '<span>Jawaban Anak: <strong>' + childChoiceText + '</strong></span>' +
          '<span>Kunci Jawaban: <strong>' + correctOpt.letter + '. ' + correctOpt.text + '</strong></span>' +
        '</div>' +
        '<div style="font-size:0.82rem; color:var(--text-muted); margin-top:4px;">💡 ' + q.explanation + '</div>';

      listEl.appendChild(item);
    });
  }

  function goHome() {
    clearTimeout(autoAdvanceTimer);
    AUDIO.stop();
    SYNC.disconnect();
    state.role = 'home';
    updateHeaderBadge();
    showScreen('screen-home');
  }

  function bindEvents() {
    $('btn-random-room').addEventListener('click', function () {
      AUDIO.playClick();
      var code = SYNC.generateRoomCode();
      $('input-room-code').value = code;
      syncInputsToState();
      showToast('Kode Sesi baru: ' + code);
    });

    $('select-id-voice').addEventListener('change', function (e) {
      AUDIO.setPreferredIdVoice(e.target.value);
    });

    $('btn-test-voice').addEventListener('click', function () {
      AUDIO.unlock();
      AUDIO.speakSequence([
        { lang: 'id-ID', text: 'Assalamualaikum! Ayo belajar Pendidikan Agama Islam dan Bahasa Indonesia bersama.', pauseAfter: 160 },
        { lang: 'id-ID', text: 'A, B, C, semangat belajar ya!', pauseAfter: 100 }
      ], { speed: state.speed });
    });

    $('btn-toggle-github-cfg').addEventListener('click', function () {
      var box = $('github-cfg-box');
      box.style.display = box.style.display === 'none' ? 'block' : 'none';
    });

    $('btn-save-github-cfg').addEventListener('click', function () {
      var saved = SYNC.saveSettings({
        githubUrl: $('input-github-url').value,
        parentPhone: $('input-parent-phone').value
      });
      $('input-github-url').value = saved.githubUrl;
      $('input-parent-phone').value = saved.parentPhone;
      showToast('Pengaturan GitHub & WhatsApp disimpan!');
    });

    $('btn-copy-child-link').addEventListener('click', function () {
      syncInputsToState();
      copyText(SYNC.buildRoleUrl('anak', state.room, state.packageId), 'Link Tab Anak disalin!');
    });

    $('btn-copy-parent-link').addEventListener('click', function () {
      syncInputsToState();
      copyText(SYNC.buildRoleUrl('ortu', state.room, state.packageId), 'Link HP Orang Tua disalin!');
    });

    $('btn-qr-child').addEventListener('click', function () { openQrModal('anak'); });
    $('btn-qr-parent').addEventListener('click', function () { openQrModal('ortu'); });

    $('btn-enter-child').addEventListener('click', enterChildMode);
    $('btn-enter-parent').addEventListener('click', enterParentMode);

    $('btn-child-home').addEventListener('click', goHome);
    $('btn-switch-to-parent').addEventListener('click', enterParentMode);
    $('btn-child-room-copy').addEventListener('click', function () {
      copyText(SYNC.buildRoleUrl('ortu', state.room, state.packageId), 'Link pantau sesi ' + state.room + ' disalin!');
    });

    $('btn-ask-help').addEventListener('click', function () {
      AUDIO.playHelp();
      SYNC.send({ type: 'HELP_REQUEST', childName: state.childName, questionIndex: state.currentIndex });
      showToast('Permintaan bantuan dikirim ke HP Orang Tua!');
    });

    $('btn-speak-question').addEventListener('click', function () {
      AUDIO.unlock();
      speakActiveQuestion();
    });

    $('btn-toggle-auto').addEventListener('click', function () {
      state.autoAudio = !state.autoAudio;
      $('btn-toggle-auto').textContent = 'Auto: ' + (state.autoAudio ? 'ON' : 'OFF');
      showToast(state.autoAudio ? 'Suara pembaca otomatis diaktifkan.' : 'Suara pembaca otomatis dimatikan.');
    });

    $('select-speed').addEventListener('change', function (e) {
      state.speed = e.target.value;
      AUDIO.setSpeedMode(state.speed);
    });

    $('btn-prev-q').addEventListener('click', function () {
      if (state.currentIndex > 0) {
        AUDIO.stop();
        clearTimeout(autoAdvanceTimer);
        state.currentIndex -= 1;
        renderChildQuestion();
        broadcastChildState();
      }
    });

    $('btn-next-q').addEventListener('click', function () {
      if (state.currentIndex + 1 < state.questions.length) {
        AUDIO.stop();
        clearTimeout(autoAdvanceTimer);
        state.currentIndex += 1;
        renderChildQuestion();
        broadcastChildState();
      }
    });

    $('btn-next-now').addEventListener('click', function () {
      clearTimeout(autoAdvanceTimer);
      AUDIO.stop();
      if (state.currentIndex + 1 < state.questions.length) {
        state.currentIndex += 1;
        renderChildQuestion();
        broadcastChildState();
      } else {
        openFinishModal();
      }
    });

    $('btn-finish-now').addEventListener('click', openFinishModal);

    $('btn-parent-home').addEventListener('click', goHome);
    $('btn-switch-to-child').addEventListener('click', enterChildMode);
    $('btn-dismiss-help').addEventListener('click', function () {
      $('help-alert-banner').classList.remove('show');
    });

    $('btn-parent-qr-child').addEventListener('click', function () { openQrModal('anak'); });
    $('btn-parent-copy-child').addEventListener('click', function () {
      copyText(SYNC.buildRoleUrl('anak', state.room, state.packageId), 'Link Anak disalin!');
    });

    $('btn-parent-reset').addEventListener('click', function () {
      state.answers = {};
      state.currentIndex = 0;
      SYNC.send({ type: 'RESET_ANSWERS' });
      renderParentDashboard();
      showToast('Jawaban latihan direset!');
    });

    $('select-parent-pkg').addEventListener('change', function (e) {
      state.packageId = e.target.value;
      state.questions = getQuestionsForPackage(state.packageId);
      state.answers = {};
      state.currentIndex = 0;
      updateHeaderBadge();
      SYNC.send({ type: 'CHANGE_PACKAGE', packageId: state.packageId });
      renderParentDashboard();
    });

    var filterBtns = document.querySelectorAll('#filter-tabs .filter-tab');
    for (var i = 0; i < filterBtns.length; i++) {
      filterBtns[i].addEventListener('click', function (e) {
        for (var j = 0; j < filterBtns.length; j++) filterBtns[j].classList.remove('active');
        e.currentTarget.classList.add('active');
        state.parentFilter = e.currentTarget.getAttribute('data-filter') || 'all';
        renderParentDashboard();
      });
    }

    $('btn-modal-qr-copy').addEventListener('click', function () {
      copyText(state.lastModalUrl, 'Link sesi berhasil disalin!');
    });
    $('btn-modal-qr-close').addEventListener('click', closeQrModal);
    $('modal-qr').addEventListener('click', function (e) {
      if (e.target === $('modal-qr')) closeQrModal();
    });

    $('btn-finish-replay').addEventListener('click', function () {
      $('modal-finish').classList.remove('open');
      state.currentIndex = 0;
      state.answers = {};
      renderChildQuestion();
      broadcastChildState();
    });
    $('btn-finish-close').addEventListener('click', function () {
      $('modal-finish').classList.remove('open');
    });
    $('btn-sticker-close').addEventListener('click', function () {
      $('modal-sticker').classList.remove('open');
    });
  }

  function init() {
    var settings = SYNC.getSettings();
    state.childName = settings.childName || 'Alvin';
    state.room = settings.room || 'PAS1';
    state.speed = AUDIO.getSpeedMode();

    $('input-child-name').value = state.childName;
    $('input-room-code').value = state.room;
    $('input-github-url').value = settings.githubUrl || '';
    $('input-parent-phone').value = settings.parentPhone || '';
    $('select-speed').value = state.speed;

    global.onQuizVoicesUpdated = populateVoiceDropdown;
    populateVoiceDropdown();
    bindEvents();

    var params = new URLSearchParams(global.location.search);
    var urlRole = params.get('role');
    var urlRoom = params.get('room');
    var urlPkg = params.get('pkg');

    if (urlRoom) {
      state.room = SYNC.sanitizeRoom(urlRoom);
      $('input-room-code').value = state.room;
    }
    if (urlPkg) {
      state.packageId = getPackageById(urlPkg).id;
    }

    renderHomePackages();

    if (urlRole === 'anak') {
      enterChildMode();
    } else if (urlRole === 'ortu') {
      enterParentMode();
    } else {
      showScreen('screen-home');
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})(window);
