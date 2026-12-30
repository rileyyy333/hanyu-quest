// chibi.js — 特别角色「小如 · Bé Như」透明 PNG + 比心施法 Canvas 动画引擎（无白边/无障碍/高性能）
(function (root) {
  const IDLE_SRC = './assets/idle.png?v=19';
  const CAST_SRC = './assets/cast.png?v=19';
  const CAST_DURATION = 1.15;
  const MAX_PARTICLES = 56;
  const MAX_RINGS = 6;
  const CLICK_COOLDOWN_MS = 260;

  let spritesPromise = null;

  function loadImage(src) {
    return new Promise(function (resolve, reject) {
      const img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = function () { reject(new Error('Failed to load ' + src)); };
      img.src = src;
    });
  }

  function getSprites() {
    if (!spritesPromise) {
      spritesPromise = Promise.all([loadImage(IDLE_SRC), loadImage(CAST_SRC)])
        .catch(function () { spritesPromise = null; return [null, null]; });
    }
    return spritesPromise;
  }

  function resetCache() { spritesPromise = null; }

  function prefersReducedMotion() {
    return typeof window !== 'undefined' && window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  const SKIN_PALETTES = {
    spark: { colors: ['#FFD166', '#FF8FAB', '#FFF3C4', '#F472B6', '#FDE047'], rings: ['#FFD166', '#FF8FAB'] },
    sakura: { colors: ['#FF85A1', '#FFB3C6', '#FFC2D1', '#F472B6', '#FFE5EC'], rings: ['#FF85A1', '#FFB3C6'] },
    gold: { colors: ['#F59E0B', '#FFD166', '#FBBF24', '#FDE68A', '#FB923C'], rings: ['#F59E0B', '#FFD166'] },
    rainbow: { colors: ['#EC4899', '#F59E0B', '#10B981', '#3B82F6', '#A855F7'], rings: ['#EC4899', '#3B82F6'] },
    cafe: { colors: ['#B57B56', '#D4A373', '#F59E0B', '#E9C46A', '#8C593A'], rings: ['#B57B56', '#E9C46A'] }
  };

  function getThemeStyle(skin) {
    const el = typeof document !== 'undefined' ? document.documentElement : null;
    const isDark = el && el.getAttribute('data-theme') === 'dark';
    const isCream = el && el.getAttribute('data-palette') === 'cream';
    const shadow = isDark ? 'rgba(0, 0, 0, 0.36)' : isCream ? 'rgba(156, 43, 28, 0.14)' : 'rgba(190, 24, 93, 0.15)';
    if (skin && SKIN_PALETTES[skin]) {
      return { shadow: shadow, colors: SKIN_PALETTES[skin].colors, rings: SKIN_PALETTES[skin].rings };
    }
    const colors = isCream
      ? ['#E85D4A', '#F59E0B', '#FB7185', '#FF9F68', '#F472B6']
      : ['#EC4899', '#F472B6', '#F59E0B', '#FB7185', '#C084FC'];
    const rings = isCream ? ['#E85D4A', '#F59E0B'] : ['#EC4899', '#F59E0B'];
    return { shadow: shadow, colors: colors, rings: rings };
  }

  function mountCanvas(canvas) {
    if (!canvas || canvas.dataset.chibiBound) return;
    canvas.dataset.chibiBound = '1';
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const mode = canvas.dataset.chibiMode || 'home';
    const skin = canvas.dataset.chibiSkin || 'default';
    const auraCount = Math.min(5, Math.max(0, parseInt(canvas.dataset.chibiAura || '0', 10) || 0));
    const autoInterval = mode === 'showcase' ? 3.2 : 5.2;
    let idleTime = 0, castTime = mode === 'celebrate' ? 0.01 : -1;
    let hasBurst = false, lastTs = 0, lastClickTs = 0, reducedCastTimer = null;
    let idleSprite = null, castSprite = null;
    const particles = [], rings = [];

    function spawnHeartBurst(cx, cy) {
      const th = getThemeStyle(skin);
      rings.push({ x: cx, y: cy, radius: 14, maxRadius: 185, alpha: 0.85, color: th.rings[0] });
      rings.push({ x: cx, y: cy, radius: 8, maxRadius: 140, alpha: 0.75, color: th.rings[1] });
      while (rings.length > MAX_RINGS) rings.shift();

      for (let i = 0; i < 16; i++) {
        const a = (Math.PI * 2 * i) / 16 + (Math.random() - 0.5) * 0.28;
        const sp = 1.6 + Math.random() * 2.4;
        particles.push({
          type: i % 3 === 0 ? 'star' : 'heart',
          x: cx + Math.cos(a) * 10,
          y: cy + Math.sin(a) * 10,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 0.8,
          size: 9 + Math.random() * 11,
          rot: (Math.random() - 0.5) * 0.6,
          vr: (Math.random() - 0.5) * 0.05,
          life: 1,
          decay: 0.019 + Math.random() * 0.012,
          color: th.colors[i % th.colors.length]
        });
      }
      while (particles.length > MAX_PARTICLES) particles.shift();
    }

    function drawHeartShape(s) {
      ctx.beginPath();
      ctx.moveTo(0, s * 0.35);
      ctx.bezierCurveTo(-s, -s * 0.35, -s * 0.9, -s * 1.15, 0, -s * 0.5);
      ctx.bezierCurveTo(s * 0.9, -s * 1.15, s, -s * 0.35, 0, s * 0.35);
      ctx.fill();
    }

    function drawHeart(x, y, size, rot, color, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.fillStyle = color;
      const s = size * 0.5;
      // 柔和光晕底（替代高开销 shadowBlur，保证手机 60fps 流畅）
      ctx.globalAlpha = Math.max(0, alpha * 0.26);
      drawHeartShape(s * 1.38);
      ctx.globalAlpha = Math.max(0, alpha);
      drawHeartShape(s);
      ctx.restore();
    }

    function drawStarShape(r) {
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        ctx.lineTo(Math.cos(a + Math.PI / 4) * r * 0.32, Math.sin(a + Math.PI / 4) * r * 0.32);
      }
      ctx.closePath();
      ctx.fill();
    }

    function drawStar(x, y, size, rot, color, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.fillStyle = color;
      const r = size * 0.55;
      ctx.globalAlpha = Math.max(0, alpha * 0.26);
      drawStarShape(r * 1.35);
      ctx.globalAlpha = Math.max(0, alpha);
      drawStarShape(r);
      ctx.restore();
    }

    function drawFrame(useCast, sx, sy, oy, tilt) {
      const w = canvas.width, h = canvas.height;
      const scale = h / 640;
      ctx.clearRect(0, 0, w, h);
      ctx.save();
      ctx.scale(scale, scale);

      const cx = 320, footY = 568;
      const th = getThemeStyle(skin);
      // 若拥有 100% 满分地图装扮，为小如点亮环绕星光小光环，让满分奖励对小如也可见！
      if (auraCount > 0) {
        for (let k = 0; k < auraCount; k++) {
          const ang = (idleTime * 0.9) + (Math.PI * 2 * k) / auraCount;
          const ax = cx + Math.cos(ang) * 195;
          const ay = 340 + Math.sin(ang) * 130;
          drawStar(ax, ay, 13, ang, th.colors[k % th.colors.length], 0.65);
        }
      }
      const sh = Math.max(0.65, 1 + oy / 150);
      ctx.save();
      ctx.fillStyle = th.shadow;
      ctx.beginPath();
      ctx.ellipse(cx, footY + 4, 82 * sh, 13 * sh, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      for (let i = rings.length - 1; i >= 0; i--) {
        const r = rings[i];
        r.radius += (r.maxRadius - r.radius) * 0.12 + 1.6;
        r.alpha -= 0.028;
        if (r.alpha <= 0) { rings.splice(i, 1); continue; }
        ctx.save();
        ctx.strokeStyle = r.color;
        ctx.globalAlpha = r.alpha;
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      const sprite = (useCast && castSprite) ? castSprite : idleSprite;
      if (sprite) {
        const drawH = 448;
        const drawW = (sprite.naturalWidth / sprite.naturalHeight) * drawH;
        ctx.save();
        ctx.translate(cx, footY + oy);
        ctx.rotate(tilt);
        ctx.scale(sx, sy);
        ctx.drawImage(sprite, -drawW / 2, -drawH, drawW, drawH);
        ctx.restore();
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.x += pt.vx; pt.y += pt.vy; pt.vy += 0.025;
        pt.rot += pt.vr; pt.life -= pt.decay;
        if (pt.life <= 0) { particles.splice(i, 1); continue; }
        if (pt.type === 'heart') drawHeart(pt.x, pt.y, pt.size, pt.rot, pt.color, pt.life);
        else drawStar(pt.x, pt.y, pt.size, pt.rot, pt.color, pt.life);
      }
      ctx.restore();
    }

    let rafId = 0;
    function tick(ts) {
      rafId = 0;
      if (!canvas.isConnected) return;
      if (typeof document !== 'undefined' && document.hidden) {
        lastTs = 0;
        return;
      }
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;

      let sx = 1, sy = 1, oy = 0, tilt = 0, useCast = false;

      if (castTime >= 0) {
        castTime += dt;
        const p = castTime / CAST_DURATION;
        if (p < 0.16) {
          const e = Math.sin((p / 0.16) * Math.PI * 0.5);
          sx = 1 + e * 0.07; sy = 1 - e * 0.08; oy = e * 10;
        } else if (p < 0.78) {
          useCast = true;
          const t = (p - 0.16) / 0.62;
          const hop = Math.sin(t * Math.PI);
          oy = -hop * 38; sx = 1 - hop * 0.03; sy = 1 + hop * 0.045;
          tilt = hop * -0.032;
          if (!hasBurst && t > 0.10) {
            hasBurst = true;
            spawnHeartBurst(294, 338 + oy);
          }
        } else if (p < 1) {
          const sq = Math.sin(((p - 0.78) / 0.22) * Math.PI);
          sx = 1 + sq * 0.045; sy = 1 - sq * 0.05; oy = sq * 6;
        } else {
          castTime = -1;
          idleTime = 0;
          hasBurst = false;
        }
      } else {
        idleTime += dt;
        const b = Math.sin(idleTime * 2.6);
        sx = 1 + b * 0.015; sy = 1 - b * 0.018; oy = b * 2.5;
        if (idleTime >= autoInterval) {
          castTime = 0;
          hasBurst = false;
        }
      }

      drawFrame(useCast, sx, sy, oy, tilt);
      rafId = requestAnimationFrame(tick);
    }

    function onVis() {
      if (!canvas.isConnected) {
        document.removeEventListener('visibilitychange', onVis);
        return;
      }
      if (!document.hidden && !prefersReducedMotion() && !rafId && idleSprite) {
        lastTs = 0;
        rafId = requestAnimationFrame(tick);
      }
    }
    if (typeof document !== 'undefined') document.addEventListener('visibilitychange', onVis);
    canvas._chibiCleanup = function () {
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      clearTimeout(reducedCastTimer);
      if (typeof document !== 'undefined') document.removeEventListener('visibilitychange', onVis);
      canvas.width = 0; canvas.height = 0;
    };

    function triggerCast() {
      const now = Date.now();
      if (now - lastClickTs < CLICK_COOLDOWN_MS) return;
      lastClickTs = now;
      if (root.Sfx && root.Sfx.tap) root.Sfx.tap();
      if (prefersReducedMotion()) {
        if (!idleSprite) return;
        drawFrame(true, 1, 1, -8, 0);
        clearTimeout(reducedCastTimer);
        reducedCastTimer = setTimeout(function () {
          if (canvas.isConnected) drawFrame(false, 1, 1, 0, 0);
        }, 850);
        return;
      }
      castTime = CAST_DURATION * 0.16;
      hasBurst = false;
    }

    canvas.addEventListener('click', triggerCast);
    canvas.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerCast();
      }
    });
    canvas._chibiTrigger = triggerCast;

    getSprites().then(function (pair) {
      idleSprite = pair[0];
      castSprite = pair[1];
      const wrap = canvas.parentElement;
      if (wrap) wrap.classList.remove('chibi-loading');
      if (!canvas.isConnected) return;
      if (!idleSprite) {
        // 加载失败时优雅降级为内置女孩萌宠，避免空白圆
        if (wrap && root.Icons && root.Icons.mascot) {
          const sz = Math.round(wrap.clientWidth || 100);
          wrap.innerHTML = root.Icons.mascot('char_girl', null, null, Math.min(124, sz));
        }
        return;
      }
      if (prefersReducedMotion()) {
        drawFrame(false, 1, 1, 0, 0);
      } else {
        requestAnimationFrame(tick);
      }
    });
  }

  function mountAll(container) {
    const scope = container || document;
    scope.querySelectorAll('canvas[data-chibi]').forEach(mountCanvas);
  }

  function unmount(container) {
    const scope = container || document;
    scope.querySelectorAll('canvas[data-chibi]').forEach(function (cv) {
      if (typeof cv._chibiCleanup === 'function') cv._chibiCleanup();
    });
  }

  root.Chibi = {
    mountAll: mountAll,
    unmount: unmount,
    getSprites: getSprites,
    resetCache: resetCache,
    MAX_PARTICLES: MAX_PARTICLES,
    MAX_RINGS: MAX_RINGS
  };
})(typeof window !== 'undefined' ? window : this);
