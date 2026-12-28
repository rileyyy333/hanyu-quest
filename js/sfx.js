// sfx.js — 轻量可爱 Web Audio 合成音效（离线可用，无需外部音频文件）
(function (root) {
  const KEY = 'hanyuquest_sfx';
  let ctx = null, muted = false;
  try { muted = localStorage.getItem(KEY) === 'off'; } catch (e) {}

  function ensure() {
    if (muted) return null;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!ctx) ctx = new AC();
      return ctx;
    } catch (e) { return null; }
  }

  function playTone(c, freq, start, dur, type, vol) {
    try {
      const o = c.createOscillator(), g = c.createGain();
      o.type = type || 'sine';
      o.frequency.setValueAtTime(freq, c.currentTime + start);
      g.gain.setValueAtTime(0.0001, c.currentTime + start);
      g.gain.exponentialRampToValueAtTime(vol || 0.14, c.currentTime + start + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + start + dur);
      o.connect(g); g.connect(c.destination);
      o.start(c.currentTime + start);
      o.stop(c.currentTime + start + dur + 0.02);
    } catch (e) {}
  }

  function tone(freq, start, dur, type, vol) {
    const c = ensure(); if (!c) return;
    if (c.state === 'suspended' && typeof c.resume === 'function') {
      c.resume().then(function () { playTone(c, freq, start, dur, type, vol); }).catch(function () {});
    } else {
      playTone(c, freq, start, dur, type, vol);
    }
  }

  const Sfx = {
    isMuted: function () { return muted; },
    toggle: function () {
      muted = !muted;
      try { localStorage.setItem(KEY, muted ? 'off' : 'on'); } catch (e) {}
      if (!muted) Sfx.tap();
      return !muted;
    },
    tap: function () { tone(520, 0, 0.07, 'sine', 0.08); },
    ok: function (combo) {
      const step = Math.min(Math.max((combo || 1) - 1, 0), 6);
      const base = 523.25 * Math.pow(1.06, step); // C5 随连击轻微升调
      tone(base, 0, 0.12, 'triangle', 0.14);
      tone(base * 1.25, 0.08, 0.18, 'triangle', 0.14);
    },
    wrong: function () {
      tone(280, 0, 0.12, 'sine', 0.11);
      tone(220, 0.09, 0.18, 'sine', 0.11);
    },
    win: function () {
      [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) {
        tone(f, i * 0.09, 0.24, 'triangle', 0.14);
      });
    },
    fail: function () {
      tone(349.23, 0, 0.16, 'sine', 0.11);
      tone(293.66, 0.14, 0.26, 'sine', 0.11);
    }
  };
  root.Sfx = Sfx;
})(typeof window !== 'undefined' ? window : this);
