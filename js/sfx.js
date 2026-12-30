// sfx.js — 轻量可爱 Web Audio 合成音效（iOS Safari 手势预解锁 + 防挂起爆音）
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

  // iOS Safari 首次交互全局解锁 AudioContext，并处理切后台回来后的 interrupted 状态
  if (typeof document !== 'undefined') {
    const unlock = function () {
      const c = ensure();
      if (!c) return;
      if (c.state !== 'running' && typeof c.resume === 'function') {
        c.resume().then(function () {
          if (c.state === 'running') {
            document.removeEventListener('pointerdown', unlock);
            document.removeEventListener('touchend', unlock);
            document.removeEventListener('keydown', unlock);
          }
        }).catch(function () {});
      } else if (c.state === 'running') {
        document.removeEventListener('pointerdown', unlock);
        document.removeEventListener('touchend', unlock);
        document.removeEventListener('keydown', unlock);
      }
    };
    document.addEventListener('pointerdown', unlock, { passive: true });
    document.addEventListener('touchend', unlock, { passive: true });
    document.addEventListener('keydown', unlock);
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden && ctx && !muted && ctx.state !== 'running' && typeof ctx.resume === 'function') {
        ctx.resume().catch(function () {});
      }
    });
  }

  function playTone(c, freq, start, dur, type, vol) {
    try {
      if (c.state !== 'running') return;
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
    if (c.state === 'running') {
      playTone(c, freq, start, dur, type, vol);
    } else if ((c.state === 'suspended' || c.state === 'interrupted') && typeof c.resume === 'function') {
      c.resume().then(function () {
        if (c.state === 'running') playTone(c, freq, start, dur, type, vol);
      }).catch(function () {});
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
      const base = 523.25 * Math.pow(1.06, step);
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
