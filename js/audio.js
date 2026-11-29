(function (global) {
  'use strict';

  var VOICE_PREF_KEY = 'quiz_preferred_id_voice_v1';
  var SPEED_PREF_KEY = 'quiz_narration_speed_v1';

  var audioCtx = null;
  var preferredIdVoiceURI = '';
  var currentSpeedMode = 'normal';
  var speechRunId = 0;
  var activeTimer = null;

  try {
    preferredIdVoiceURI = global.localStorage.getItem(VOICE_PREF_KEY) || '';
    var savedSpeed = global.localStorage.getItem(SPEED_PREF_KEY);
    if (savedSpeed === 'slow' || savedSpeed === 'normal' || savedSpeed === 'fast') {
      currentSpeedMode = savedSpeed;
    }
  } catch (e) {
    // Ignore storage access errors
  }

  function isSpeechSupported() {
    return typeof global.speechSynthesis !== 'undefined' && typeof global.SpeechSynthesisUtterance !== 'undefined';
  }

  function getAudioContext() {
    if (!audioCtx) {
      var Ctx = global.AudioContext || global.webkitAudioContext;
      if (Ctx) {
        audioCtx = new Ctx();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function rankIndonesianVoice(voice) {
    var name = (voice.name || '').toLowerCase();
    var lang = (voice.lang || '').toLowerCase();
    if (lang.indexOf('id') !== 0 && name.indexOf('indonesia') === -1) return 0;

    var score = 10;
    if (lang === 'id-id' || lang === 'id_id') score += 20;
    if (name.indexOf('natural') !== -1 || name.indexOf('online') !== -1) score += 50;
    if (name.indexOf('gadis') !== -1) score += 40;
    if (name.indexOf('ardi') !== -1) score += 32;
    if (name.indexOf('google') !== -1) score += 38;
    if (name.indexOf('damayanti') !== -1) score += 30;
    if (voice.localService === false) score += 5;
    return score;
  }

  function rankEnglishVoice(voice) {
    var name = (voice.name || '').toLowerCase();
    var lang = (voice.lang || '').toLowerCase();
    if (lang.indexOf('en') !== 0) return 0;

    var score = 10;
    if (lang === 'en-us' || lang === 'en_us') score += 25;
    else if (lang === 'en-gb' || lang === 'en_gb') score += 18;
    if (name.indexOf('natural') !== -1 || name.indexOf('online') !== -1) score += 45;
    if (name.indexOf('jenny') !== -1 || name.indexOf('aria') !== -1 || name.indexOf('samantha') !== -1) score += 35;
    if (name.indexOf('google') !== -1) score += 32;
    return score;
  }

  function getAvailableIndonesianVoices() {
    if (!isSpeechSupported()) return [];
    var voices = global.speechSynthesis.getVoices() || [];
    return voices
      .map(function (v) { return { voice: v, score: rankIndonesianVoice(v) }; })
      .filter(function (item) { return item.score > 0; })
      .sort(function (a, b) { return b.score - a.score; })
      .map(function (item) { return item.voice; });
  }

  function pickBestVoice(lang) {
    if (!isSpeechSupported()) return null;
    var voices = global.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;

    var isId = /^id/i.test(lang || 'id-ID');
    if (isId) {
      var idVoices = getAvailableIndonesianVoices();
      if (preferredIdVoiceURI) {
        for (var i = 0; i < idVoices.length; i++) {
          if (idVoices[i].voiceURI === preferredIdVoiceURI) return idVoices[i];
        }
      }
      return idVoices[0] || null;
    }

    var bestEn = null;
    var bestScore = 0;
    for (var j = 0; j < voices.length; j++) {
      var s = rankEnglishVoice(voices[j]);
      if (s > bestScore) {
        bestScore = s;
        bestEn = voices[j];
      }
    }
    return bestEn;
  }

  function setPreferredIdVoice(voiceURI) {
    preferredIdVoiceURI = voiceURI || '';
    try {
      global.localStorage.setItem(VOICE_PREF_KEY, preferredIdVoiceURI);
    } catch (e) {
      // Ignore storage errors
    }
  }

  function getPreferredIdVoiceURI() {
    var best = pickBestVoice('id-ID');
    return preferredIdVoiceURI || (best ? best.voiceURI : '');
  }

  function setSpeedMode(mode) {
    if (mode === 'slow' || mode === 'normal' || mode === 'fast') {
      currentSpeedMode = mode;
      try {
        global.localStorage.setItem(SPEED_PREF_KEY, mode);
      } catch (e) {
        // Ignore storage errors
      }
    }
  }

  function getSpeedMode() {
    return currentSpeedMode;
  }

  function getRatesForMode(mode) {
    if (mode === 'slow') return { id: 0.78, en: 0.72 };
    if (mode === 'fast') return { id: 1.08, en: 0.98 };
    return { id: 0.94, en: 0.86 };
  }

  function unlock() {
    getAudioContext();
    if (isSpeechSupported()) {
      global.speechSynthesis.getVoices();
    }
  }

  function stop() {
    speechRunId += 1;
    if (activeTimer) {
      clearTimeout(activeTimer);
      activeTimer = null;
    }
    if (isSpeechSupported()) {
      try {
        global.speechSynthesis.cancel();
      } catch (e) {
        // Ignore mobile browser cancel edge-case
      }
    }
  }

  function cleanTextForProsody(text, lang) {
    var str = String(text || '').trim();
    if (!str) return '';
    if (/^id/i.test(lang)) {
      // Beri jeda napas halus sebelum tanda tanya dan setelah koma agar intonasi lebih ekspresif
      str = str.replace(/\.\.\./g, ', ').replace(/\s+/g, ' ');
    }
    return str;
  }

  function speakSingleSegment(segment, speedMode, runId) {
    return new Promise(function (resolve) {
      if (runId !== speechRunId || !isSpeechSupported()) {
        resolve(false);
        return;
      }

      var lang = segment.lang || 'id-ID';
      var text = cleanTextForProsody(segment.text, lang);
      if (!text) {
        resolve(true);
        return;
      }

      var rates = getRatesForMode(speedMode || currentSpeedMode);
      var isId = /^id/i.test(lang);

      try {
        var utterance = new global.SpeechSynthesisUtterance(text);
        utterance.lang = lang;
        utterance.rate = typeof segment.rate === 'number' ? segment.rate : (isId ? rates.id : rates.en);
        utterance.pitch = typeof segment.pitch === 'number' ? segment.pitch : (isId ? 1.08 : 1.02);
        utterance.volume = 1;

        var voice = pickBestVoice(lang);
        if (voice) {
          utterance.voice = voice;
        }

        var done = false;
        var safetyTimer = null;

        function finish(ok) {
          if (done) return;
          done = true;
          if (safetyTimer) clearTimeout(safetyTimer);
          resolve(ok);
        }

        utterance.onend = function () { finish(true); };
        utterance.onerror = function () { finish(false); };

        // Perkiraan durasi aman kalau browser mobile tidak memanggil onend
        var fallbackMs = Math.min(12000, Math.max(2500, text.length * 140));
        safetyTimer = setTimeout(function () { finish(true); }, fallbackMs);

        global.speechSynthesis.speak(utterance);
      } catch (e) {
        resolve(false);
      }
    });
  }

  function waitPause(ms, runId) {
    return new Promise(function (resolve) {
      if (runId !== speechRunId) {
        resolve(false);
        return;
      }
      activeTimer = setTimeout(function () {
        activeTimer = null;
        resolve(runId === speechRunId);
      }, ms);
    });
  }

  function speakSequence(segments, opts) {
    opts = opts || {};
    stop();

    if (!Array.isArray(segments) || !segments.length || !isSpeechSupported()) {
      if (typeof opts.onEnd === 'function') opts.onEnd();
      return Promise.resolve(false);
    }

    var myRunId = speechRunId;
    var speedMode = opts.speed || currentSpeedMode;
    if (typeof opts.onStart === 'function') opts.onStart();

    var idx = 0;
    function next() {
      if (myRunId !== speechRunId || idx >= segments.length) {
        if (typeof opts.onEnd === 'function') opts.onEnd();
        return Promise.resolve(myRunId === speechRunId);
      }

      var seg = segments[idx++];
      var pauseMs = typeof seg.pauseAfter === 'number' ? seg.pauseAfter : 200;

      return speakSingleSegment(seg, speedMode, myRunId).then(function () {
        if (myRunId !== speechRunId || idx >= segments.length) {
          if (typeof opts.onEnd === 'function') opts.onEnd();
          return myRunId === speechRunId;
        }
        return waitPause(pauseMs, myRunId).then(function (ok) {
          if (!ok) {
            if (typeof opts.onEnd === 'function') opts.onEnd();
            return false;
          }
          return next();
        });
      });
    }

    return next();
  }

  function speakQuestion(question, opts) {
    opts = opts || {};
    if (!question) return Promise.resolve(false);

    var includeOptions = opts.includeOptions !== false;
    var segments = [];

    if (Array.isArray(question.narration) && question.narration.length) {
      question.narration.forEach(function (seg, i) {
        segments.push({
          lang: seg.lang || 'id-ID',
          text: seg.text,
          pauseAfter: i === question.narration.length - 1 ? 320 : 180
        });
      });
    } else if (question.questionText) {
      segments.push({ lang: 'id-ID', text: question.questionText, pauseAfter: 320 });
    }

    if (includeOptions && Array.isArray(question.options)) {
      question.options.forEach(function (opt, idx) {
        var optLang = opt.lang || 'id-ID';
        var optText = opt.speech || opt.text;
        var pauseEnd = idx === question.options.length - 1 ? 100 : 220;

        if (/^id/i.test(optLang)) {
          segments.push({
            lang: 'id-ID',
            text: opt.letter + ', ' + optText,
            pauseAfter: pauseEnd
          });
        } else {
          segments.push({
            lang: 'id-ID',
            text: opt.letter + ',',
            pauseAfter: 80
          });
          segments.push({
            lang: optLang,
            text: optText,
            pauseAfter: pauseEnd
          });
        }
      });
    }

    return speakSequence(segments, opts);
  }

  function speakText(text, lang, opts) {
    opts = opts || {};
    return speakSequence([{ lang: lang || 'id-ID', text: text, pauseAfter: 50 }], opts);
  }

  function playTone(freq, startOffset, duration, type, volume) {
    var ctx = getAudioContext();
    if (!ctx) return;

    var now = ctx.currentTime + (startOffset || 0);
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();

    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume || 0.14, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playClick() {
    playTone(540, 0, 0.06, 'triangle', 0.08);
  }

  function playCorrect() {
    playTone(523.25, 0, 0.14, 'triangle', 0.15);
    playTone(659.25, 0.09, 0.14, 'triangle', 0.15);
    playTone(783.99, 0.18, 0.24, 'triangle', 0.17);
  }

  function playWrong() {
    playTone(270, 0, 0.16, 'sine', 0.13);
    playTone(220, 0.14, 0.22, 'sine', 0.13);
  }

  function playSticker() {
    playTone(587.33, 0, 0.11, 'triangle', 0.14);
    playTone(783.99, 0.1, 0.11, 'triangle', 0.14);
    playTone(987.77, 0.2, 0.24, 'triangle', 0.16);
  }

  function playHelp() {
    playTone(660, 0, 0.14, 'sine', 0.14);
    playTone(880, 0.16, 0.18, 'sine', 0.14);
  }

  function playFanfare() {
    playTone(523.25, 0, 0.14, 'triangle', 0.15);
    playTone(659.25, 0.12, 0.14, 'triangle', 0.15);
    playTone(783.99, 0.24, 0.14, 'triangle', 0.15);
    playTone(1046.5, 0.36, 0.38, 'triangle', 0.18);
  }

  if (isSpeechSupported() && typeof global.speechSynthesis.onvoiceschanged !== 'undefined') {
    global.speechSynthesis.onvoiceschanged = function () {
      if (typeof global.onQuizVoicesUpdated === 'function') {
        global.onQuizVoicesUpdated();
      }
    };
  }

  global.QuizAudio = {
    isSpeechSupported: isSpeechSupported,
    getAvailableIndonesianVoices: getAvailableIndonesianVoices,
    setPreferredIdVoice: setPreferredIdVoice,
    getPreferredIdVoiceURI: getPreferredIdVoiceURI,
    setSpeedMode: setSpeedMode,
    getSpeedMode: getSpeedMode,
    unlock: unlock,
    stop: stop,
    speakSequence: speakSequence,
    speakQuestion: speakQuestion,
    speakText: speakText,
    playClick: playClick,
    playCorrect: playCorrect,
    playWrong: playWrong,
    playSticker: playSticker,
    playHelp: playHelp,
    playFanfare: playFanfare
  };
})(window);

