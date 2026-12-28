// chibi.js — 特别角色「小如 · Bé Như」Canvas 透明抠图 + 比心施法动画引擎
(function (root) {
  const IDLE_SRC = './assets/idle.jpg';
  const CAST_SRC = './assets/cast.jpg';
  const CYCLE_DURATION = 1.85;

  let spritesPromise = null;

  function makeTransparentSprite(img) {
    const off = document.createElement('canvas');
    off.width = img.naturalWidth;
    off.height = img.naturalHeight;
    const octx = off.getContext('2d');
    octx.drawImage(img, 0, 0);

    const imgData = octx.getImageData(0, 0, off.width, off.height);
    const data = imgData.data;
    const w = off.width, h = off.height;
    const bgR = data[0], bgG = data[1], bgB = data[2];

    const visited = new Uint8Array(w * h);
    const queue = new Int32Array(w * h);
    let head = 0, tail = 0;

    function isBg(i) {
      const p = i * 4;
      return Math.abs(data[p] - bgR) < 28 &&
        Math.abs(data[p + 1] - bgG) < 28 &&
        Math.abs(data[p + 2] - bgB) < 28;
    }

    for (let x = 0; x < w; x++) {
      if (!visited[x] && isBg(x)) { visited[x] = 1; queue[tail++] = x; }
      const b = (h - 1) * w + x;
      if (!visited[b] && isBg(b)) { visited[b] = 1; queue[tail++] = b; }
    }
    for (let y = 0; y < h; y++) {
      const l = y * w, r = l + w - 1;
      if (!visited[l] && isBg(l)) { visited[l] = 1; queue[tail++] = l; }
      if (!visited[r] && isBg(r)) { visited[r] = 1; queue[tail++] = r; }
    }

    while (head < tail) {
      const idx = queue[head++];
      const x = idx % w, y = (idx - x) / w;
      data[idx * 4 + 3] = 0;
      if (x > 0 && !visited[idx - 1] && isBg(idx - 1)) { visited[idx - 1] = 1; queue[tail++] = idx - 1; }
      if (x < w - 1 && !visited[idx + 1] && isBg(idx + 1)) { visited[idx + 1] = 1; queue[tail++] = idx + 1; }
      if (y > 0 && !visited[idx - w] && isBg(idx - w)) { visited[idx - w] = 1; queue[tail++] = idx - w; }
      if (y < h - 1 && !visited[idx + w] && isBg(idx + w)) { visited[idx + w] = 1; queue[tail++] = idx + w; }
    }

    octx.putImageData(imgData, 0, 0);
    return off;
  }

  function loadSprite(src) {
    return new Promise(function (resolve, reject) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = function () { resolve(makeTransparentSprite(img)); };
      img.onerror = reject;
      img.src = src;
    });
  }

  function getSprites() {
    if (!spritesPromise) {
      spritesPromise = Promise.all([loadSprite(IDLE_SRC), loadSprite(CAST_SRC)])
        .catch(function () { spritesPromise = null; return [null, null]; });
    }
    return spritesPromise;
  }

  function mountCanvas(canvas) {
    if (!canvas || canvas.dataset.chibiBound) return;
    canvas.dataset.chibiBound = '1';
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let cycleTime = 0, hasBurst = false, lastTs = 0;
    let idleSprite = null, castSprite = null;
    const particles = [], rings = [];

    function spawnHeartBurst(cx, cy) {
      rings.push({ x: cx, y: cy, radius: 14, maxRadius: 210, alpha: 0.9, color: '#EC4899' });
      rings.push({ x: cx, y: cy, radius: 8, maxRadius: 160, alpha: 0.8, color: '#F59E0B' });
      const colors = ['#EC4899', '#F472B6', '#F59E0B', '#FB7185', '#A855F7'];
      for (let i = 0; i < 20; i++) {
        const a = (Math.PI * 2 * i) / 20 + (Math.random() - 0.5) * 0.25;
        const sp = 2 + Math.random() * 3.8;
        particles.push({
          type: i % 3 === 0 ? 'star' : 'heart',
          x: cx + Math.cos(a) * 12,
          y: cy + Math.sin(a) * 12,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 1,
          size: 9 + Math.random() * 12,
          rot: (Math.random() - 0.5) * 0.6,
          vr: (Math.random() - 0.5) * 0.05,
          life: 1,
          decay: 0.013 + Math.random() * 0.01,
          color: colors[i % colors.length]
        });
      }
    }

    function drawHeart(x, y, size, rot, color, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 10;
      const s = size * 0.5;
      ctx.beginPath();
      ctx.moveTo(0, s * 0.35);
      ctx.bezierCurveTo(-s, -s * 0.35, -s * 0.9, -s * 1.15, 0, -s * 0.5);
      ctx.bezierCurveTo(s * 0.9, -s * 1.15, s, -s * 0.35, 0, s * 0.35);
      ctx.fill();
      ctx.restore();
    }

    function drawStar(x, y, size, rot, color, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 8;
      const r = size * 0.55;
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        ctx.lineTo(Math.cos(a + Math.PI / 4) * r * 0.32, Math.sin(a + Math.PI / 4) * r * 0.32);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function tick(ts) {
      // 离开当前页面后自动释放动画循环，避免泄漏
      if (!document.contains(canvas)) return;
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      cycleTime += dt;
      if (cycleTime >= CYCLE_DURATION) {
        cycleTime = 0;
        hasBurst = false;
      }

      const p = cycleTime / CYCLE_DURATION;
      let sx = 1, sy = 1, oy = 0, tilt = 0, useCast = false;

      if (p < 0.25) {
        const b = Math.sin((p / 0.25) * Math.PI * 2);
        sx = 1 + b * 0.018; sy = 1 - b * 0.022; oy = b * 3;
      } else if (p < 0.38) {
        const e = Math.sin(((p - 0.25) / 0.13) * Math.PI * 0.5);
        sx = 1 + e * 0.08; sy = 1 - e * 0.09; oy = e * 12;
      } else if (p < 0.78) {
        useCast = true;
        const t = (p - 0.38) / 0.40;
        const hop = Math.sin(t * Math.PI);
        oy = -hop * 44; sx = 1 - hop * 0.03; sy = 1 + hop * 0.05;
        tilt = hop * -0.035;
        if (!hasBurst && t > 0.12) {
          hasBurst = true;
          spawnHeartBurst(canvas.width * 0.46, canvas.height * 0.53 + oy);
        }
      } else {
        const sq = Math.sin(((p - 0.78) / 0.22) * Math.PI);
        sx = 1 + sq * 0.05; sy = 1 - sq * 0.055; oy = sq * 7;
      }

      const cx = canvas.width / 2;
      const footY = canvas.height * 0.89;

      const sh = Math.max(0.65, 1 + oy / 150);
      ctx.save();
      ctx.fillStyle = 'rgba(190, 24, 93, 0.14)';
      ctx.beginPath();
      ctx.ellipse(cx, footY + 5, 92 * sh, 15 * sh, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      for (let i = rings.length - 1; i >= 0; i--) {
        const r = rings[i];
        r.radius += (r.maxRadius - r.radius) * 0.12 + 2;
        r.alpha -= 0.026;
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

      const sprite = useCast ? castSprite : idleSprite;
      if (sprite) {
        const drawH = 440;
        const drawW = (sprite.width / sprite.height) * drawH;
        ctx.save();
        ctx.translate(cx, footY + oy);
        ctx.rotate(tilt);
        ctx.scale(sx, sy);
        ctx.drawImage(sprite, -drawW / 2, -drawH, drawW, drawH);
        ctx.restore();
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.x += pt.vx; pt.y += pt.vy; pt.vy += 0.03;
        pt.rot += pt.vr; pt.life -= pt.decay;
        if (pt.life <= 0) { particles.splice(i, 1); continue; }
        if (pt.type === 'heart') drawHeart(pt.x, pt.y, pt.size, pt.rot, pt.color, pt.life);
        else drawStar(pt.x, pt.y, pt.size, pt.rot, pt.color, pt.life);
      }

      requestAnimationFrame(tick);
    }

    canvas.addEventListener('click', function () {
      cycleTime = CYCLE_DURATION * 0.38;
      hasBurst = false;
      if (root.Sfx && root.Sfx.tap) root.Sfx.tap();
    });

    getSprites().then(function (pair) {
      idleSprite = pair[0];
      castSprite = pair[1];
      if (idleSprite && document.contains(canvas)) requestAnimationFrame(tick);
    });
  }

  function mountAll(container) {
    const scope = container || document;
    scope.querySelectorAll('canvas[data-chibi]').forEach(mountCanvas);
  }

  root.Chibi = { mountAll: mountAll, getSprites: getSprites };
})(typeof window !== 'undefined' ? window : this);
