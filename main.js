(() => {
  'use strict';

  /* -------------------------------------------------------------
   * Curated Presets (Default: crush — user's exact copy & signature 阿树)
   * ----------------------------------------------------------- */
  const PRESETS = {
    crush: {
      title: '且与冬雪，且祝岁安',
      msg1: '雪落下来的时候，\n世界很安静，我很想你。',
      msg2: '圣诞快乐！\n愿以后的每一个冬天，都有我们。',
      from: '阿树'
    },
    lover: {
      title: '且与冬雪，且祝岁安',
      msg1: '把极光、星月与满镇暖灯，都折进这只立体纸盒里。',
      msg2: '世间万千灯火，我最想共度的岁岁年年始终是你。',
      from: '阿树'
    },
    friend: {
      title: '且与冬雪，且祝岁安',
      msg1: '山高路远，幸好总有一盏灯记得我们并肩走过的冬天。',
      msg2: '圣诞快乐！愿你新岁温暖顺遂，万事胜意。',
      from: '阿树'
    },
    elder: {
      title: '且与冬雪，且祝岁安',
      msg1: '冬夜渐长，替您点亮一盏极光暖灯，愿岁岁冬安。',
      msg2: '灯火常暖，身体康健，喜乐长安。',
      from: '阿树'
    }
  };

  const GEAR_META = [
    { btnLabel: '拉绳点亮', toast: '咔哒 · 纸雕合拢归夜' },
    { btnLabel: '切换星夜', toast: '咔哒 · 极光孔雀青点亮' },
    { btnLabel: '再拉合拢', toast: '咔哒 · 星夜皇家紫点亮' }
  ];

  // Exact pixel-locked landmarks on Anchor A (756x1344)
  const MOON_POS = { x: 0.412, y: 0.365 };

  // Stationary background village windows, lantern post & chimneys (rendered on #lights-canvas)
  const BASE_WINDOWS = [
    { x: 0.445, y: 0.566, r: 0.015, col: '#FFD274', delay: 0.14 },
    { x: 0.464, y: 0.566, r: 0.015, col: '#F4A236', delay: 0.18 },
    { x: 0.484, y: 0.566, r: 0.015, col: '#FFD97D', delay: 0.22 },
    { x: 0.453, y: 0.583, r: 0.014, col: '#FFE296', delay: 0.26 },
    { x: 0.478, y: 0.583, r: 0.014, col: '#FFD274', delay: 0.30 },
    { x: 0.506, y: 0.545, r: 0.014, col: '#FFD97D', delay: 0.34 },
    { x: 0.616, y: 0.560, r: 0.016, col: '#F4A236', delay: 0.38 },
    { x: 0.635, y: 0.560, r: 0.016, col: '#FFE08E', delay: 0.42 },
    { x: 0.645, y: 0.708, r: 0.026, col: '#FFE49E', delay: 0.05 } // Foreground lantern post
  ];
  const BASE_CHIMNEYS = [
    { x: 0.464, y: 0.520 },
    { x: 0.670, y: 0.508 }
  ];

  // Standee-locked windows & chimney (rendered inside each standee's OWN 3D canvas!)
  const CHAPEL_WINDOWS = [
    { x: 0.228, y: 0.606, r: 0.022, col: '#F59E42', delay: 0.02 },
    { x: 0.276, y: 0.606, r: 0.022, col: '#E85358', delay: 0.06 },
    { x: 0.308, y: 0.606, r: 0.022, col: '#FFD479', delay: 0.10 },
    { x: 0.365, y: 0.614, r: 0.024, col: '#FFE08E', delay: 0.14 },
    { x: 0.368, y: 0.562, r: 0.017, col: '#FFD97D', delay: 0.18 }
  ];
  const HOUSE_WINDOWS = [
    { x: 0.653, y: 0.618, r: 0.018, col: '#FFD97D', delay: 0.05 },
    { x: 0.680, y: 0.618, r: 0.018, col: '#F4A236', delay: 0.09 },
    { x: 0.715, y: 0.618, r: 0.020, col: '#FFE296', delay: 0.13 },
    { x: 0.750, y: 0.618, r: 0.018, col: '#F59E42', delay: 0.17 },
    { x: 0.712, y: 0.660, r: 0.022, col: '#FFD97D', delay: 0.21 }
  ];
  const HOUSE_CHIMNEY = { x: 0.758, y: 0.548 };

  // Subtle glowing river / snow-path shimmer points (stationary base!)
  const RIVER_GLINTS = [
    { x: 0.422, y: 0.642, r: 0.018, phase: 0.2 },
    { x: 0.452, y: 0.664, r: 0.022, phase: 1.4 },
    { x: 0.506, y: 0.692, r: 0.024, phase: 2.6 },
    { x: 0.535, y: 0.714, r: 0.022, phase: 3.7 },
    { x: 0.468, y: 0.730, r: 0.024, phase: 4.9 }
  ];

  // Pixel-exact Christmas tree lighting locked strictly inside #tree-lights-canvas
  const TREE_STAR = { x: 0.556, y: 0.534 };
  const TREE_GARLANDS = [
    [[0.544, 0.571], [0.550, 0.575], [0.557, 0.579], [0.564, 0.582], [0.572, 0.584], [0.580, 0.587]],
    [[0.580, 0.587], [0.574, 0.594], [0.565, 0.599], [0.555, 0.602], [0.544, 0.601], [0.534, 0.597]],
    [[0.544, 0.601], [0.553, 0.607], [0.564, 0.611], [0.576, 0.613], [0.588, 0.612], [0.599, 0.609]],
    [[0.599, 0.609], [0.589, 0.617], [0.576, 0.623], [0.562, 0.627], [0.547, 0.630], [0.531, 0.630], [0.514, 0.629]],
    [[0.542, 0.632], [0.554, 0.637], [0.568, 0.640], [0.584, 0.642], [0.599, 0.641], [0.612, 0.638]],
    [[0.509, 0.642], [0.520, 0.648], [0.534, 0.652], [0.549, 0.653], [0.565, 0.651], [0.580, 0.647]]
  ];
  const TREE_GARLAND_PEARLS = (() => {
    const out = [];
    let idx = 0;
    for (let gIdx = 0; gIdx < TREE_GARLANDS.length; gIdx++) {
      const pts = TREE_GARLANDS[gIdx];
      for (let i = 0; i < pts.length; i++) {
        const [x, y] = pts[i];
        out.push({ x, y, hNorm: 1 - clamp((y - 0.545) / 0.12, 0, 1), phase: idx * 0.62, gIdx });
        idx++;
        if (i < pts.length - 1) {
          const [x2, y2] = pts[i + 1];
          const mx = (x + x2) * 0.5;
          const my = (y + y2) * 0.5;
          out.push({ x: mx, y: my, hNorm: 1 - clamp((my - 0.545) / 0.12, 0, 1), phase: idx * 0.62, gIdx });
          idx++;
        }
      }
    }
    return out;
  })();
  const TREE_BAUBLES = [
    [0.553, 0.564], [0.572, 0.574], [0.547, 0.594], [0.581, 0.604],
    [0.531, 0.609], [0.596, 0.631], [0.540, 0.645], [0.554, 0.659]
  ].map(([x, y], i) => ({ x, y, hNorm: 1 - clamp((y - 0.545) / 0.12, 0, 1), phase: i * 1.15 }));
  const TREE_ACCENTS = [
    [0.560, 0.550], [0.569, 0.558], [0.545, 0.571], [0.545, 0.585],
    [0.586, 0.595], [0.599, 0.609], [0.547, 0.618], [0.600, 0.622],
    [0.524, 0.624], [0.577, 0.630], [0.511, 0.630], [0.588, 0.642],
    [0.602, 0.649], [0.512, 0.653], [0.582, 0.655], [0.619, 0.654]
  ].map(([x, y], i) => ({ x, y, hNorm: 1 - clamp((y - 0.545) / 0.12, 0, 1), phase: i * 0.85 + 0.3 }));

  /* -------------------------------------------------------------
   * DOM References
   * ----------------------------------------------------------- */
  const stage = document.getElementById('card-stage');
  const skyCanvas = document.getElementById('sky-canvas');
  const lightsCanvas = document.getElementById('lights-canvas');
  const chapelLightsCanvas = document.getElementById('chapel-lights-canvas');
  const houseLightsCanvas = document.getElementById('house-lights-canvas');
  const treeLightsCanvas = document.getElementById('tree-lights-canvas');
  const foilCanvas = document.getElementById('foil-canvas');
  const fxCanvas = document.getElementById('fx-canvas');
  const paperGrainEl = document.getElementById('paper-grain');

  const standeeEls = [
    document.getElementById('standee-chapel'),
    document.getElementById('standee-house'),
    document.getElementById('standee-tree'),
    document.getElementById('standee-deer')
  ];
  const standeeImgs = [
    document.getElementById('img-standee-chapel'),
    document.getElementById('img-standee-house'),
    document.getElementById('img-standee-tree'),
    document.getElementById('img-standee-deer')
  ];
  const outerDarkEl = document.getElementById('outer-dark-img');
  const outerTealEl = document.getElementById('outer-teal-img');
  const outerIndigoEl = document.getElementById('outer-indigo-img');
  const outerEls = [outerDarkEl, outerTealEl, outerIndigoEl];

  const cordSvg = document.getElementById('cord-svg');
  const cordLinePath = document.getElementById('cord-line-path');
  const cordShadowPath = document.getElementById('cord-shadow-path');
  const cordBeadBtn = document.getElementById('cord-bead');
  const brassTasselImg = document.getElementById('img-brass-tassel');
  const pullHint = document.getElementById('pull-hint');

  const hotspotMoon = document.getElementById('hotspot-moon');
  const hotspotVillage = document.getElementById('hotspot-village');

  const btnPullStep = document.getElementById('btn-pull-step');
  const btnPullLabel = document.getElementById('btn-pull-label');
  const btnSleigh = document.getElementById('btn-sleigh');
  const btnSave = document.getElementById('btn-save');
  const btnAudio = document.getElementById('btn-audio');
  const btnCustomize = document.getElementById('btn-customize');

  const topArtTitleEl = document.getElementById('top-art-title');
  const greetingTextCol = document.getElementById('greeting-text-col');
  const msgBodyEl = document.getElementById('msg-body');
  const msgFromEl = document.getElementById('msg-from');
  const sealImgEl = document.getElementById('img-teal-seal');

  const customBackdrop = document.getElementById('custom-backdrop');
  const customDrawer = document.getElementById('custom-drawer');
  const btnCloseDrawer = document.getElementById('btn-close-drawer');
  const customForm = document.getElementById('custom-form');
  const inputTitle = document.getElementById('input-title');
  const inputMsg1 = document.getElementById('input-msg1');
  const inputMsg2 = document.getElementById('input-msg2');
  const inputFrom = document.getElementById('input-from');
  const btnCopyLink = document.getElementById('btn-copy-link');
  const presetChips = Array.from(document.querySelectorAll('.preset-chip'));

  const exportModal = document.getElementById('export-modal');
  const exportPreview = document.getElementById('export-preview');
  const btnCloseExport = document.getElementById('btn-close-export');
  const btnDownloadImg = document.getElementById('btn-download-img');
  const toastEl = document.getElementById('toast');

  const skyCtx = skyCanvas.getContext('2d');
  const lgtCtx = lightsCanvas.getContext('2d');
  const chpCtx = chapelLightsCanvas.getContext('2d');
  const hseCtx = houseLightsCanvas.getContext('2d');
  const treCtx = treeLightsCanvas.getContext('2d');
  const fCtx = foilCanvas.getContext('2d');
  const xCtx = fxCanvas.getContext('2d');

  /* -------------------------------------------------------------
   * State
   * ----------------------------------------------------------- */
  let width = 375;
  let height = 667;
  let scW = 399;
  let scH = 691;
  let dpr = 1;

  // Lighting gear: 0 Starlight Indigo | 1 Peacock Aurora Teal | 2 Twilight Royal-Indigo
  let gear = 0;
  let visualGear = 0;
  let litMix = 0;
  let litTarget = 0;
  let roseMix = 0;
  let roseTarget = 0;
  let foilSweep = -0.35;
  let foilActive = false;
  let hasPulledOnce = false;

  // Natural Hero-Standee Pop-Up Book Choreography
  // ONLY the 4 hero objects (chapel, house, tree, deer) fold & spring upright!
  const STANDEE_PARALLAX = [0.42, 0.68, 0.80, 1.02];
  const standeeAngle = [84, 84, 84, 84];
  const standeeSettled = [0, 0, 0, 0];
  let popSeq = {
    active: false,
    phase: 'idle', // 'idle' | 'folding' | 'rising'
    elapsed: 0,
    targetGear: 0,
    swapDone: false,
    poppedSound: [false, false, false, false]
  };
  let gearLitElapsed = 0;

  // Zero-Jump C1-Continuous Santa Sleigh Physics
  const HOVER_X = 0.555;
  const HOVER_Y = 0.415;
  const HOVER_TILT = -0.065;
  let sleighMode = 'hidden';
  let sleighT = 0;
  let hoverElapsed = 0;
  let sleighX = -0.22;
  let sleighY = 0.46;
  let sleighTilt = -0.135;
  let flyStartX = HOVER_X;
  let flyStartY = HOVER_Y;
  let flyStartTilt = HOVER_TILT;

  // Read-only diagnostic hook for automated verification
  window.__DEBUG_SLEIGH__ = () => ({
    mode: sleighMode,
    x: sleighX,
    y: sleighY,
    tilt: sleighTilt,
    gear,
    visualGear,
    standeeAngles: standeeAngle.map((a) => Number(a.toFixed(1)))
  });

  // Tree spiral fairy-light chase
  let treeChaseT = -1;
  let treeStarBurstFired = false;

  // Parallax (-1..+1)
  let targetPx = 0;
  let targetPy = 0;
  let curPx = 0;
  let curPy = 0;
  let stagePanActive = false;
  let panStartX = 0;
  let panStartY = 0;

  // 2D Spring-Damper Brass Bell Pull Cord
  const PULL_THRESHOLD = 42;
  let cordAnchorX = 88;
  let cordRestY = 264;
  let bx = 0;
  let by = 0;
  let vx = 0;
  let vy = 0;
  let cordDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragStartTime = 0;
  let maxDragDist = 0;
  let armedThisDrag = false;

  // Loaded images
  const baseDarkImg = new Image();
  const baseLitImg = new Image();
  const baseRoseImg = new Image();
  const foilImg = new Image();
  const sleighImg = new Image();
  const ready = { baseDark: false, baseLit: false, baseRose: false, foil: false, sleigh: false };

  let ambientPts = [];
  let trailPts = [];
  let starShower = [];
  let baseSmokePuffs = [];
  let houseSmokePuffs = [];
  let stars = [];
  let lastTrailAt = 0;

  let toastTimer = null;
  let swapTimer = null;
  let lastDownloadUrl = null;
  let copyData = { ...PRESETS.crush };

  /* -------------------------------------------------------------
   * Math & Helpers
   * ----------------------------------------------------------- */
  function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }
  function easeInQuad(t) { const x = clamp(t, 0, 1); return x * x; }
  function easeOutCubic(t) { const x = clamp(t, 0, 1); return 1 - Math.pow(1 - x, 3); }
  function easeInOutQuad(t) { const x = clamp(t, 0, 1); return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }

  // Authentic under-damped standee cardstock spring: 84° -> -5.2° overshoot -> 0° settle
  function popUpSpringDeg(u) {
    const t = clamp(u, 0, 1);
    if (t >= 1) return 0;
    return 84 * Math.exp(-5.6 * t) * Math.cos(t * Math.PI * 2.15);
  }

  function formatSignature(raw) {
    const clean = String(raw || '').trim() || PRESETS.crush.from;
    return clean.startsWith('—') ? clean : `—— ${clean}`;
  }

  function showToast(text, ms = 2200) {
    toastEl.textContent = text;
    toastEl.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), ms);
  }

  function drawCover(ctx, img, targetW, targetH, alpha = 1) {
    if (!img || !img.naturalWidth) return;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const scale = Math.max(targetW / iw, targetH / ih);
    const sw = targetW / scale;
    const sh = targetH / scale;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.drawImage(img, (iw - sw) * 0.5, (ih - sh) * 0.5, sw, sh, 0, 0, targetW, targetH);
    ctx.restore();
  }

  function coverMapPoint(nx, ny, imgW, imgH, targetW, targetH) {
    const scale = Math.max(targetW / imgW, targetH / imgH);
    const dw = imgW * scale;
    const dh = imgH * scale;
    return { x: (targetW - dw) * 0.5 + nx * dw, y: (targetH - dh) * 0.5 + ny * dh };
  }

  function buildArchPath(ctx, w, h) {
    const x0 = w * 0.200;
    const x1 = w * 0.800;
    const yApex = h * 0.273;
    const yBot = h * 0.744;
    const cx = (x0 + x1) * 0.5;
    const rx = (x1 - x0) * 0.5;
    const ry = h * 0.168;
    const ySpring = yApex + ry;
    ctx.beginPath();
    ctx.moveTo(x0, yBot);
    ctx.lineTo(x0, ySpring);
    ctx.ellipse(cx, ySpring, rx, ry, 0, Math.PI, Math.PI * 2, false);
    ctx.lineTo(x1, yBot);
    ctx.closePath();
  }

  function buildPaperGrainTile() {
    const tile = document.createElement('canvas');
    tile.width = 160; tile.height = 160;
    const c = tile.getContext('2d');
    const imgData = c.createImageData(160, 160);
    const d = imgData.data;
    let seed = 20261225;
    const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    for (let i = 0; i < d.length; i += 4) {
      const n = Math.floor(128 + (rand() - 0.5) * 60);
      d[i] = n; d[i + 1] = n; d[i + 2] = n; d[i + 3] = 255;
    }
    c.putImageData(imgData, 0, 0);
    paperGrainEl.style.backgroundImage = `url(${tile.toDataURL('image/png')})`;
  }

  /* -------------------------------------------------------------
   * Procedural Web Audio
   * ----------------------------------------------------------- */
  const sound = {
    ctx: null,
    master: null,
    enabled: true,
    autoUnlockBound: false,
    wxUnlockBound: false,
    unlockHandler: null,
    musicTimer: null,
    noteIdx: 0,
    noiseBuffer: null,
    melody: [
      392.00, 523.25, 659.25, 783.99, 698.46, 659.25, 587.33, 0,
      440.00, 523.25, 659.25, 587.33, 523.25, 440.00, 392.00, 0,
      349.23, 440.00, 523.25, 659.25, 783.99, 659.25, 523.25, 587.33,
      659.25, 783.99, 880.00, 783.99, 659.25, 523.25, 523.25, 0
    ],

    ensureContext() {
      if (this.ctx) {
        if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
        return true;
      }
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      this.ctx = new AC();
      this.ctx.addEventListener('statechange', () => {
        if (this.enabled && this.ctx && this.ctx.state === 'running') {
          this.unbindAutoUnlock();
          if (!this.musicTimer) this.startMusicBox();
        }
      });
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.24;
      this.master.connect(this.ctx.destination);

      const len = Math.floor(this.ctx.sampleRate * 0.5);
      this.noiseBuffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      return true;
    },

    tryAutoStart() {
      if (!this.enabled) return;
      btnAudio.setAttribute('aria-pressed', 'true');
      if (!this.ensureContext()) {
        this.enabled = false;
        btnAudio.setAttribute('aria-pressed', 'false');
        return;
      }
      if (this.ctx.state === 'running') {
        this.unbindAutoUnlock();
        if (!this.musicTimer) this.startMusicBox();
      } else {
        this.bindAutoUnlock();
        this.ctx.resume().then(() => {
          if (this.enabled && this.ctx && this.ctx.state === 'running') {
            this.unbindAutoUnlock();
            if (!this.musicTimer) this.startMusicBox();
          }
        }).catch(() => {});
      }
    },

    bindAutoUnlock() {
      if (!this.wxUnlockBound) {
        this.wxUnlockBound = true;
        document.addEventListener('WeixinJSBridgeReady', () => this.tryAutoStart(), { once: true });
      }
      if (this.autoUnlockBound) return;
      this.autoUnlockBound = true;
      this.unlockHandler = (ev) => {
        if (!this.enabled) { this.unbindAutoUnlock(); return; }
        if (ev && ev.target && ev.target.closest && ev.target.closest('#btn-audio')) return;
        this.ensureContext();
        if (this.ctx && this.ctx.state === 'running') {
          this.unbindAutoUnlock();
          if (!this.musicTimer) this.startMusicBox();
        } else if (this.ctx) {
          this.ctx.resume().then(() => {
            if (this.enabled && this.ctx && this.ctx.state === 'running') {
              this.unbindAutoUnlock();
              if (!this.musicTimer) this.startMusicBox();
            }
          }).catch(() => {});
        }
      };
      window.addEventListener('pointerdown', this.unlockHandler, { capture: true, passive: true });
      window.addEventListener('touchstart', this.unlockHandler, { capture: true, passive: true });
      window.addEventListener('keydown', this.unlockHandler, { capture: true, passive: true });
    },

    unbindAutoUnlock() {
      if (!this.autoUnlockBound) return;
      this.autoUnlockBound = false;
      if (this.unlockHandler) {
        window.removeEventListener('pointerdown', this.unlockHandler, { capture: true });
        window.removeEventListener('touchstart', this.unlockHandler, { capture: true });
        window.removeEventListener('keydown', this.unlockHandler, { capture: true });
      }
    },

    toggle() {
      if (!this.enabled) {
        if (!this.ensureContext()) { showToast('当前浏览器不支持音效'); return; }
        this.enabled = true;
        btnAudio.setAttribute('aria-pressed', 'true');
        this.unbindAutoUnlock();
        if (this.ctx.state === 'running') this.startMusicBox();
        else this.ctx.resume().then(() => { if (this.enabled && !this.musicTimer) this.startMusicBox(); }).catch(() => {});
        showToast('冬夜八音盒已开启');
      } else {
        this.enabled = false;
        btnAudio.setAttribute('aria-pressed', 'false');
        this.unbindAutoUnlock();
        this.stopMusicBox();
      }
    },

    startMusicBox() {
      this.stopMusicBox();
      const tick = () => {
        if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
        const freq = this.melody[this.noteIdx % this.melody.length];
        this.noteIdx++;
        if (freq > 0) this.playBell(freq, gear === 0 ? 0.048 : 0.082, gear === 2 ? 2.1 : 1.75);
      };
      tick();
      this.musicTimer = setInterval(tick, 900);
    },

    stopMusicBox() { if (this.musicTimer) { clearInterval(this.musicTimer); this.musicTimer = null; } },

    playBell(freq, vol, dur) {
      if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime;
      const o1 = this.ctx.createOscillator();
      const o2 = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      const g2 = this.ctx.createGain();
      o1.type = 'sine'; o1.frequency.setValueAtTime(freq, now);
      o2.type = 'triangle'; o2.frequency.setValueAtTime(freq * 2.0, now);
      g2.gain.setValueAtTime(0.19, now);
      g2.gain.exponentialRampToValueAtTime(0.008, now + Math.min(0.45, dur * 0.4));
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(vol, now + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      o1.connect(g); o2.connect(g2); g2.connect(g); g.connect(this.master);
      o1.start(now); o2.start(now);
      o1.stop(now + dur + 0.04); o2.stop(now + dur + 0.04);
    },

    playBrassPullClick(isDown) {
      if (!this.enabled) return;
      this.ensureContext();
      if (!this.ctx) return;
      const run = () => {
        if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
        const now = this.ctx.currentTime;
        if (this.noiseBuffer) {
          const src = this.ctx.createBufferSource();
          src.buffer = this.noiseBuffer;
          const bp = this.ctx.createBiquadFilter();
          bp.type = 'bandpass'; bp.frequency.setValueAtTime(isDown ? 1320 : 1960, now); bp.Q.value = 3.2;
          const ng = this.ctx.createGain();
          ng.gain.setValueAtTime(isDown ? 0.30 : 0.22, now);
          ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);
          src.connect(bp); bp.connect(ng); ng.connect(this.master);
          src.start(now); src.stop(now + 0.04);
        }
        this.playBell(isDown ? 1975 : 2349, isDown ? 0.04 : 0.055, 0.72);
      };
      if (this.ctx.state === 'running') run();
      else this.ctx.resume().then(run).catch(() => {});
    },

    playPaperRustle() {
      if (!this.enabled || !this.ctx || !this.noiseBuffer || this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1600, now);
      bp.frequency.exponentialRampToValueAtTime(920, now + 0.24);
      bp.Q.value = 1.8;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.14, now + 0.05);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);
      src.connect(bp); bp.connect(g); g.connect(this.master);
      src.start(now); src.stop(now + 0.28);
    },

    playPaperPop(idx) {
      if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
      const notes = [392.0, 493.88, 587.33, 783.99];
      this.playBell(notes[idx % notes.length], 0.042, 0.65);
    },

    playSleighSparkle() {
      if (!this.enabled || !this.ctx) return;
      const run = () => {
        [1046.5, 1318.5, 1568.0, 2093.0, 2637.0].forEach((f, i) => {
          setTimeout(() => this.playBell(f, 0.052, 1.05), i * 70);
        });
      };
      if (this.ctx.state === 'running') run();
      else this.ctx.resume().then(run).catch(() => {});
    },

    playCathedralChime() {
      if (!this.enabled || !this.ctx) return;
      const run = () => {
        [392.00, 523.25, 659.25, 783.99, 1046.50].forEach((f, i) => {
          setTimeout(() => this.playBell(f, 0.09, 2.2), i * 115);
        });
      };
      if (this.ctx.state === 'running') run();
      else this.ctx.resume().then(run).catch(() => {});
    }
  };

  /* -------------------------------------------------------------
   * Copy, Presets & Scene-Synced Greeting
   * ----------------------------------------------------------- */
  function activeGreetingText(g) {
    return g === 2 ? copyData.msg2 : copyData.msg1;
  }

  function syncGreetingCopy(g, animate = false) {
    topArtTitleEl.textContent = copyData.title;
    msgFromEl.textContent = formatSignature(copyData.from);
    const nextText = activeGreetingText(g);
    if (animate && msgBodyEl.textContent !== nextText) {
      if (swapTimer) clearTimeout(swapTimer);
      greetingTextCol.classList.add('is-swapping');
      swapTimer = setTimeout(() => {
        msgBodyEl.textContent = nextText;
        greetingTextCol.classList.remove('is-swapping');
      }, 220);
    } else {
      msgBodyEl.textContent = nextText;
      greetingTextCol.classList.remove('is-swapping');
    }
  }

  function applyCopy(data, animate = false) {
    copyData = {
      title: (data.title || '').trim() || PRESETS.crush.title,
      msg1: (data.msg1 || '').trim() || PRESETS.crush.msg1,
      msg2: (data.msg2 || '').trim() || PRESETS.crush.msg2,
      from: (data.from || '').trim() || PRESETS.crush.from
    };
    syncGreetingCopy(visualGear, animate);
  }

  function loadCopyFromUrl() {
    try {
      const p = new URLSearchParams(window.location.search);
      if (!p.has('title') && !p.has('msg1') && !p.has('msg2') && !p.has('from')) {
        applyCopy(PRESETS.crush, false);
        return;
      }
      applyCopy({
        title: p.get('title') || PRESETS.crush.title,
        msg1: p.get('msg1') || PRESETS.crush.msg1,
        msg2: p.get('msg2') || PRESETS.crush.msg2,
        from: p.get('from') || PRESETS.crush.from
      }, false);
    } catch (_) {
      applyCopy(PRESETS.crush, false);
    }
  }

  /* -------------------------------------------------------------
   * Natural Hero-Standee Pop-Up Choreography
   * (Stationary ground/river/background; ONLY 4 hero standees fold & stand up!)
   * ----------------------------------------------------------- */
  function applyVisualGearTheme(g) {
    const prev = visualGear;
    visualGear = g;
    stage.classList.remove('gear-0', 'gear-1', 'gear-2');
    stage.classList.add(`gear-${g}`);
    stage.setAttribute('data-gear', String(g));

    outerEls.forEach((el, idx) => { el.classList.toggle('is-active', idx === g); });
    litTarget = g === 0 ? 0 : 1;
    roseTarget = g === 2 ? 1 : 0;

    btnPullLabel.textContent = GEAR_META[g].btnLabel;
    syncGreetingCopy(g, prev !== g && prev > 0 && g > 0);

    if (g > 0) {
      foilSweep = -0.35;
      foilActive = true;
      gearLitElapsed = 0;
    } else {
      foilActive = false;
    }
  }

  function startPopUpSequence(nextGear, silent = false, skipFold = false) {
    gear = ((nextGear % 3) + 3) % 3;
    if (!hasPulledOnce && gear > 0) {
      hasPulledOnce = true;
      pullHint.classList.add('is-hidden');
    }

    popSeq = {
      active: true,
      phase: skipFold ? 'rising' : 'folding',
      elapsed: 0,
      targetGear: gear,
      swapDone: skipFold,
      poppedSound: [false, false, false, false]
    };

    if (skipFold) {
      applyVisualGearTheme(gear);
      for (let i = 0; i < 4; i++) { standeeAngle[i] = 84; standeeSettled[i] = 0; }
    } else {
      sound.playPaperRustle();
      if (gear === 0) {
        sleighMode = 'hidden';
        sleighX = -0.22;
      } else if (gear === 1) {
        sleighMode = 'entering';
        sleighT = -0.78;
        sleighX = -0.22;
        sleighY = 0.462;
        sleighTilt = -0.135;
      } else if (gear === 2 && sleighMode === 'hidden') {
        sleighMode = 'entering';
        sleighT = -0.78;
      }
    }

    if (!silent) {
      if (gear === 1) sound.playCathedralChime();
      else if (gear === 2) sound.playSleighSparkle();
      showToast(GEAR_META[gear].toast, 2200);
    }
  }

  function stepPopUpSequence(dt) {
    if (!popSeq.active) return;
    popSeq.elapsed += dt;
    const t = popSeq.elapsed;

    if (popSeq.phase === 'folding') {
      // Fold front-to-back: deer -> tree -> house -> chapel (stagger 35ms, duration 240ms)
      let allDown = true;
      for (let i = 0; i < 4; i++) {
        const order = 3 - i;
        const u = clamp((t - order * 0.035) / 0.24, 0, 1);
        if (u < 1) allDown = false;
        standeeAngle[i] = easeInQuad(u) * 84;
        standeeSettled[i] = 1 - u;
      }
      if (!popSeq.swapDone && t >= 0.22) {
        popSeq.swapDone = true;
        applyVisualGearTheme(popSeq.targetGear);
      }
      if (allDown && t >= 0.35) {
        popSeq.phase = 'rising';
        popSeq.elapsed = 0;
        if (!popSeq.swapDone) {
          popSeq.swapDone = true;
          applyVisualGearTheme(popSeq.targetGear);
        }
      }
    } else if (popSeq.phase === 'rising') {
      // Rise back-to-front: chapel -> house -> tree -> deer!
      const delays = [0.00, 0.16, 0.34, 0.52];
      const dur = 0.56;
      let allDone = true;
      for (let i = 0; i < 4; i++) {
        const u = (t - delays[i]) / dur;
        if (u <= 0) {
          standeeAngle[i] = 84;
          standeeSettled[i] = 0;
          allDone = false;
        } else {
          if (!popSeq.poppedSound[i]) {
            popSeq.poppedSound[i] = true;
            if (popSeq.targetGear > 0) sound.playPaperPop(i);
          }
          if (u < 1) {
            standeeAngle[i] = popUpSpringDeg(u);
            standeeSettled[i] = clamp((u - 0.18) / 0.52, 0, 1);
            allDone = false;
          } else {
            standeeAngle[i] = 0;
            standeeSettled[i] = 1;
          }
        }
      }
      if (allDone) {
        popSeq.active = false;
        popSeq.phase = 'idle';
      }
    }
  }

  const lastStandeeFilter = ['', '', '', ''];
  const lastStandeeTransform = ['', '', '', ''];
  function applyStandeeTransforms() {
    for (let i = 0; i < 4; i++) {
      const ang = standeeAngle[i];
      const absAng = Math.abs(ang);
      const px = curPx * 8.0 * STANDEE_PARALLAX[i];
      const py = curPy * 6.0 * STANDEE_PARALLAX[i];
      const tf = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0) rotateX(${ang.toFixed(2)}deg)`;
      if (tf !== lastStandeeTransform[i]) {
        lastStandeeTransform[i] = tf;
        standeeEls[i].style.transform = tf;
      }

      // Taper opacity cleanly across 72°..84° so folded standees tuck invisibly into stationary snow
      const foldOp = absAng <= 72 ? 1 : clamp(1 - (absAng - 72) / 12, 0, 1);
      standeeEls[i].style.opacity = foldOp.toFixed(3);

      // Natural non-hue-shifted lighting filter per gear + subtle crease darkening
      const flatFrac = clamp(absAng / 84, 0, 1);
      const moodBright = visualGear === 0 ? 0.46 : (visualGear === 2 ? 0.95 : 1.00);
      const moodSat = visualGear === 0 ? 0.42 : (visualGear === 2 ? 1.04 : 1.00);
      const creaseBright = moodBright * (1 - flatFrac * 0.36);
      const shadowY = 2 + (1 - flatFrac) * 6;
      const shadowBlur = 4 + (1 - flatFrac) * 9;
      const shadowAlpha = 0.16 + (1 - flatFrac) * 0.24;
      const flt =
        `brightness(${creaseBright.toFixed(3)}) saturate(${moodSat}) drop-shadow(${(-curPx * 2.5).toFixed(1)}px ${shadowY.toFixed(1)}px ${shadowBlur.toFixed(1)}px rgba(10,18,28,${shadowAlpha.toFixed(2)}))`;
      if (flt !== lastStandeeFilter[i]) {
        lastStandeeFilter[i] = flt;
        standeeEls[i].style.filter = flt;
      }
    }
  }

  /* -------------------------------------------------------------
   * Zero-Jump C1-Continuous Santa Sleigh Choreography
   * ----------------------------------------------------------- */
  function triggerSleighFlyby() {
    if (gear === 0) {
      startPopUpSequence(1, false, false);
      return;
    }
    flyStartX = sleighX;
    flyStartY = sleighY;
    flyStartTilt = sleighTilt;
    sleighMode = 'flyby';
    sleighT = 0;
    sound.playSleighSparkle();
    showToast('驯鹿雪橇正在飞越满月 ✨', 2000);
  }

  function stepSleigh(dt) {
    if (sleighMode === 'entering') {
      sleighT += dt;
      if (sleighT < 0) {
        sleighX = -0.22;
        sleighY = 0.462;
        sleighTilt = -0.135;
        return;
      }
      const u = clamp(sleighT / 1.15, 0, 1);
      const e = easeOutCubic(u);
      sleighX = -0.18 + e * (HOVER_X + 0.18);
      sleighY = 0.462 * (1 - e) + HOVER_Y * e - Math.sin(e * Math.PI) * 0.042;
      sleighTilt = -0.135 * (1 - e) + HOVER_TILT * e;
      if (Math.random() < 0.7) spawnStarShower(sleighX - 0.08, sleighY + 0.01, 1);
      if (u >= 1) {
        sleighMode = 'hover';
        hoverElapsed = 0;
        sleighX = HOVER_X;
        sleighY = HOVER_Y;
        sleighTilt = HOVER_TILT;
      }
    } else if (sleighMode === 'hover') {
      hoverElapsed += dt;
      const amp = clamp(hoverElapsed / 0.8, 0, 1);
      const smoothAmp = amp * amp * (3 - 2 * amp);
      sleighX = HOVER_X + Math.sin(hoverElapsed * 0.85) * 0.010 * smoothAmp;
      sleighY = HOVER_Y + Math.sin(hoverElapsed * 1.35) * 0.006 * smoothAmp;
      sleighTilt = HOVER_TILT + Math.sin(hoverElapsed * 1.1) * 0.025 * smoothAmp;
    } else if (sleighMode === 'flyby') {
      sleighT += dt;
      const u = clamp(sleighT / 2.6, 0, 1);
      if (u < 0.46) {
        const p = easeInQuad(u / 0.46);
        sleighX = flyStartX + p * (1.06 - flyStartX);
        sleighY = flyStartY - p * 0.055;
        sleighTilt = flyStartTilt - p * 0.04;
      } else {
        const p = easeOutCubic((u - 0.46) / 0.54);
        sleighX = -0.16 + p * (HOVER_X + 0.16);
        sleighY = 0.462 * (1 - p) + HOVER_Y * p - Math.sin(p * Math.PI) * 0.045;
        sleighTilt = -0.13 * (1 - p) + HOVER_TILT * p;
      }
      if (Math.random() < 0.8) spawnStarShower(sleighX - 0.07, sleighY + 0.01, 2);
      if (u >= 1) {
        sleighMode = 'hover';
        hoverElapsed = 0;
        sleighX = HOVER_X;
        sleighY = HOVER_Y;
        sleighTilt = HOVER_TILT;
      }
    }
  }

  /* -------------------------------------------------------------
   * Stationary Base Canvas (Full Scene + Dynamic Aurora + Moon + Sleigh)
   * ----------------------------------------------------------- */
  function drawDynamicAurora(ctx, tw, th, t, lProg, rMix, pxVal) {
    ctx.save();
    buildArchPath(ctx, tw, th);
    ctx.clip();

    const offX = -pxVal * 9;
    const speed = 0.65 + lProg * 0.72;
    const alphaBase = 0.14 + lProg * 0.24;
    const yMid = th * 0.395;
    ctx.globalCompositeOperation = 'screen';

    const bands = [
      { cx: 0.34, w: 0.24, phase: 0.0, c1: [59, 224, 200], c2: [184, 120, 232] },
      { cx: 0.50, w: 0.27, phase: 1.7, c1: [142, 108, 239], c2: [243, 139, 168] },
      { cx: 0.66, w: 0.24, phase: 3.1, c1: [59, 224, 200], c2: [255, 212, 121] }
    ];
    for (const bd of bands) {
      const waveX = Math.sin(t * speed + bd.phase) * tw * 0.05;
      const x = bd.cx * tw + waveX + offX;
      const rad = bd.w * tw;
      const rC = Math.round(bd.c1[0] * (1 - rMix) + bd.c2[0] * rMix);
      const gC = Math.round(bd.c1[1] * (1 - rMix) + bd.c2[1] * rMix);
      const bC = Math.round(bd.c1[2] * (1 - rMix) + bd.c2[2] * rMix);
      const g = ctx.createRadialGradient(x, yMid, rad * 0.04, x, yMid, rad);
      g.addColorStop(0, `rgba(${rC},${gC},${bC},${alphaBase * 0.78})`);
      g.addColorStop(0.5, `rgba(${rC},${gC},${bC},${alphaBase * 0.30})`);
      g.addColorStop(1, `rgba(${rC},${gC},${bC},0)`);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, yMid, rad, 0, Math.PI * 2); ctx.fill();
    }

    for (const s of stars) {
      const twk = 0.25 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(t * 2.3 + s.phase), 2);
      ctx.fillStyle = rMix > 0.4 ? `rgba(255,224,232,${twk * (0.45 + lProg * 0.4)})` : `rgba(235,248,255,${twk * (0.45 + lProg * 0.4)})`;
      ctx.beginPath(); ctx.arc(s.nx * tw + offX * 0.4, s.ny * th, s.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  function renderSky(t) {
    skyCtx.clearRect(0, 0, scW, scH);
    if (ready.baseDark) drawCover(skyCtx, baseDarkImg, scW, scH, 1);
    else { skyCtx.fillStyle = '#1B334E'; skyCtx.fillRect(0, 0, scW, scH); }

    if (litMix > 0.005 && ready.baseLit) drawCover(skyCtx, baseLitImg, scW, scH, easeOutCubic(litMix));
    if (roseMix > 0.005 && ready.baseRose) drawCover(skyCtx, baseRoseImg, scW, scH, easeInOutQuad(roseMix));

    drawDynamicAurora(skyCtx, scW, scH, t, litMix, roseMix, curPx);

    const imgW = ready.baseLit ? baseLitImg.naturalWidth : 756;
    const imgH = ready.baseLit ? baseLitImg.naturalHeight : 1344;
    const moonPt = coverMapPoint(MOON_POS.x, MOON_POS.y, imgW, imgH, scW, scH);
    const moonR = scW * (0.095 + litMix * 0.055);
    const breath = 0.5 + 0.5 * Math.sin(t * 1.5);
    skyCtx.save();
    skyCtx.globalCompositeOperation = 'screen';
    const mg = skyCtx.createRadialGradient(moonPt.x, moonPt.y, moonR * 0.08, moonPt.x, moonPt.y, moonR);
    if (roseMix > 0.35) {
      mg.addColorStop(0, `rgba(255,224,152,${0.26 + breath * 0.10})`);
      mg.addColorStop(0.55, `rgba(243,139,168,${0.14 * roseMix})`);
      mg.addColorStop(1, 'rgba(243,139,168,0)');
    } else {
      mg.addColorStop(0, `rgba(255,232,172,${0.12 + litMix * 0.22})`);
      mg.addColorStop(0.58, `rgba(59,224,200,${0.06 + litMix * 0.08})`);
      mg.addColorStop(1, 'rgba(59,224,200,0)');
    }
    skyCtx.fillStyle = mg;
    skyCtx.beginPath(); skyCtx.arc(moonPt.x, moonPt.y, moonR, 0, Math.PI * 2); skyCtx.fill();
    skyCtx.restore();

    // Flying Santa Sleigh clipped inside arch sky
    if (ready.sleigh && sleighMode !== 'hidden' && sleighX > -0.20) {
      skyCtx.save();
      buildArchPath(skyCtx, scW, scH);
      skyCtx.clip();
      const sp = coverMapPoint(sleighX, sleighY, imgW, imgH, scW, scH);
      const sw = scW * 0.275;
      const sh = (sleighImg.naturalHeight / sleighImg.naturalWidth) * sw;
      skyCtx.translate(sp.x - curPx * 2, sp.y - curPy * 2);
      skyCtx.rotate(sleighTilt);
      skyCtx.shadowColor = roseMix > 0.4 ? 'rgba(255,204,222,0.72)' : 'rgba(255,224,152,0.72)';
      skyCtx.shadowBlur = scW * 0.018;
      skyCtx.drawImage(sleighImg, -sw * 0.5, -sh * 0.5, sw, sh);
      skyCtx.restore();
    }
  }

  /* -------------------------------------------------------------
   * Lighting Helpers (Stationary Base + Standee-Locked Rigid Canvases!)
   * ----------------------------------------------------------- */
  function drawWindowGlows(ctx, list, tw, th, t, alphaMul) {
    if (alphaMul <= 0.01) return;
    const imgW = 756, imgH = 1344;
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    list.forEach((win, i) => {
      const wa = clamp((gearLitElapsed - win.delay) / 0.30, 0, 1) * alphaMul;
      if (wa <= 0.01) return;
      const flk = 0.88 + 0.12 * Math.sin(t * 3.1 + i * 1.7);
      const wp = coverMapPoint(win.x, win.y, imgW, imgH, tw, th);
      const rad = win.r * tw * (0.9 + wa * 0.28);
      const wg = ctx.createRadialGradient(wp.x, wp.y, 1, wp.x, wp.y, rad);
      wg.addColorStop(0, win.col);
      wg.addColorStop(0.45, `rgba(255,210,118,${0.42 * wa * flk})`);
      wg.addColorStop(1, 'rgba(255,168,68,0)');
      ctx.globalAlpha = wa * flk * 0.66;
      ctx.fillStyle = wg;
      ctx.beginPath(); ctx.arc(wp.x, wp.y, rad, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();
  }

  function drawSmoke(ctx, puffs, tw, th, alphaMul, isRose) {
    if (alphaMul <= 0.02) return;
    const imgW = 756, imgH = 1344;
    ctx.save();
    for (const pf of puffs) {
      const u = pf.age / pf.life;
      const sp = coverMapPoint(pf.cx + pf.drift * u + Math.sin(u * 6) * 0.008, pf.cy - u * 0.048, imgW, imgH, tw, th);
      const sa = Math.sin(u * Math.PI) * 0.22 * alphaMul;
      ctx.fillStyle = isRose ? `rgba(255,224,232,${sa})` : `rgba(248,240,224,${sa})`;
      ctx.beginPath(); ctx.arc(sp.x, sp.y, (pf.size + u * 8) * (tw / 399), 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  // Pixel-exact delicate Christmas tree star, fairy garlands, ruby baubles & accent bulbs
  function drawTreeLights(ctx, tw, th, t, alphaMul, chaseT) {
    if (alphaMul <= 0.01) return;
    const imgW = 756, imgH = 1344;
    const unit = tw / 399;
    const chaseActive = chaseT >= 0 && chaseT < 1.85;
    const waveH = chaseActive ? chaseT / 1.15 : -1;
    const starBurst = (chaseT >= 1.05 && chaseT < 1.85)
      ? Math.sin(clamp((chaseT - 1.05) / 0.80, 0, 1) * Math.PI)
      : 0;

    ctx.save();
    ctx.globalCompositeOperation = 'screen';

    // 0. Traveling warm-gold & emerald ribbon halo climbing the tree cone during click chase
    if (chaseActive && waveH >= 0 && waveH <= 1.05) {
      const bandY = 0.66 - waveH * 0.125;
      const wp = coverMapPoint(0.558, bandY, imgW, imgH, tw, th);
      const coneHalfW = (0.078 * (1 - clamp(waveH, 0, 1)) + 0.014) * tw;
      const bandFade = Math.sin(clamp(waveH / 1.05, 0, 1) * Math.PI);
      const rx = coneHalfW * 1.45;
      const ry = 18 * unit;
      ctx.save();
      ctx.translate(wp.x, wp.y);
      ctx.scale(1, ry / rx);
      const rg = ctx.createRadialGradient(0, 0, rx * 0.06, 0, 0, rx);
      rg.addColorStop(0, `rgba(255,244,196,${0.48 * bandFade * alphaMul})`);
      rg.addColorStop(0.52, `rgba(91,240,219,${0.26 * bandFade * alphaMul})`);
      rg.addColorStop(1, 'rgba(91,240,219,0)');
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 1. Star Topper Halo + delicate 4-point glint (expands into radiant 8-ray starburst on chase climax!)
    const st = coverMapPoint(TREE_STAR.x, TREE_STAR.y, imgW, imgH, tw, th);
    const stPulse = 0.78 + 0.22 * Math.sin(t * 2.4);
    const stR = 11.5 * unit * stPulse * (1 + starBurst * 1.3);
    const sg = ctx.createRadialGradient(st.x, st.y, 0.5, st.x, st.y, stR);
    sg.addColorStop(0, 'rgba(255,253,242,0.98)');
    sg.addColorStop(0.28, `rgba(255,224,132,${0.54 + starBurst * 0.34})`);
    sg.addColorStop(0.62, `rgba(255,204,108,${0.14 + starBurst * 0.26})`);
    sg.addColorStop(1, 'rgba(255,210,110,0)');
    ctx.globalAlpha = Math.min(1, alphaMul * (0.92 + starBurst * 0.08));
    ctx.fillStyle = sg;
    ctx.beginPath(); ctx.arc(st.x, st.y, stR, 0, Math.PI * 2); ctx.fill();

    // Cardinal 4 rays
    ctx.strokeStyle = `rgba(255,250,224,${Math.min(1, alphaMul * (0.65 * stPulse + starBurst * 0.45))})`;
    ctx.lineWidth = (1.0 + starBurst * 0.85) * unit;
    const gl = (6.5 * stPulse + starBurst * 20.5) * unit;
    ctx.beginPath();
    ctx.moveTo(st.x - gl, st.y); ctx.lineTo(st.x + gl, st.y);
    ctx.moveTo(st.x, st.y - gl); ctx.lineTo(st.x, st.y + gl);
    ctx.stroke();

    // Extra 4 diagonal golden-white rays during starburst climax
    if (starBurst > 0.02) {
      ctx.strokeStyle = `rgba(255,232,164,${Math.min(1, alphaMul * starBurst * 0.92)})`;
      ctx.lineWidth = (0.9 + starBurst * 0.55) * unit;
      const dgl = (5.0 + starBurst * 14.0) * unit;
      ctx.beginPath();
      ctx.moveTo(st.x - dgl, st.y - dgl); ctx.lineTo(st.x + dgl, st.y + dgl);
      ctx.moveTo(st.x - dgl, st.y + dgl); ctx.lineTo(st.x + dgl, st.y - dgl);
      ctx.stroke();
    }

    // 2. Six delicate pinpoint fairy-light garland pearl strings
    for (const p of TREE_GARLAND_PEARLS) {
      const bp = coverMapPoint(p.x, p.y, imgW, imgH, tw, th);
      let twk = 0.58 + 0.42 * Math.sin(t * 2.6 + p.phase);
      let boost = 0;
      if (chaseActive && waveH <= 1.25) {
        const dist = Math.abs(p.hNorm - waveH);
        if (dist < 0.24) {
          boost = 1 - dist / 0.24;
          twk = Math.max(twk, 1.0 + boost * 1.15);
        }
      }
      const rHalo = (1.55 + twk * 0.85) * unit * 1.9 * (1 + boost * 0.42);
      const g = ctx.createRadialGradient(bp.x, bp.y, 0.2, bp.x, bp.y, rHalo);
      g.addColorStop(0, 'rgba(255,254,244,0.98)');
      g.addColorStop(0.38, boost > 0.25 ? 'rgba(255,240,176,0.78)' : 'rgba(255,224,146,0.58)');
      g.addColorStop(1, 'rgba(255,204,110,0)');
      ctx.globalAlpha = Math.min(1, alphaMul * (0.48 + twk * 0.36 + boost * 0.25));
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(bp.x, bp.y, rHalo, 0, Math.PI * 2); ctx.fill();
    }

    // 3. Eight subtle ruby bauble specular glints
    for (const b of TREE_BAUBLES) {
      const bp = coverMapPoint(b.x, b.y, imgW, imgH, tw, th);
      let twk = 0.55 + 0.45 * Math.sin(t * 2.1 + b.phase);
      let boost = 0;
      if (chaseActive && waveH <= 1.25) {
        const dist = Math.abs(b.hNorm - waveH);
        if (dist < 0.24) {
          boost = 1 - dist / 0.24;
          twk = Math.max(twk, 1.0 + boost * 0.9);
        }
      }
      const rCore = 2.2 * unit * (0.9 + twk * 0.25) * (1 + boost * 0.35);
      const bg = ctx.createRadialGradient(bp.x - 0.6 * unit, bp.y - 0.6 * unit, 0.2, bp.x, bp.y, rCore * 1.9);
      bg.addColorStop(0, 'rgba(255,238,240,0.92)');
      bg.addColorStop(0.32, 'rgba(242,68,88,0.62)');
      bg.addColorStop(1, 'rgba(242,68,88,0)');
      ctx.globalAlpha = Math.min(1, alphaMul * (0.52 + twk * 0.28 + boost * 0.22));
      ctx.fillStyle = bg;
      ctx.beginPath(); ctx.arc(bp.x, bp.y, rCore * 1.9, 0, Math.PI * 2); ctx.fill();
    }

    // 4. Sixteen crisp warm-golden accent bulbs (+ delicate 4-point sparkle cross when boosted!)
    for (const a of TREE_ACCENTS) {
      const bp = coverMapPoint(a.x, a.y, imgW, imgH, tw, th);
      let twk = 0.52 + 0.48 * Math.sin(t * 3.0 + a.phase);
      let boost = 0;
      if (chaseActive && waveH <= 1.25) {
        const dist = Math.abs(a.hNorm - waveH);
        if (dist < 0.24) {
          boost = 1 - dist / 0.24;
          twk = Math.max(twk, 1.0 + boost * 1.25);
        }
      }
      const rHalo = 2.6 * unit * (0.85 + twk * 0.35) * (1 + boost * 0.42);
      const ag = ctx.createRadialGradient(bp.x, bp.y, 0.3, bp.x, bp.y, rHalo * 1.85);
      ag.addColorStop(0, 'rgba(255,254,244,0.98)');
      ag.addColorStop(0.34, boost > 0.2 ? 'rgba(255,236,158,0.74)' : 'rgba(255,214,118,0.55)');
      ag.addColorStop(1, 'rgba(255,190,90,0)');
      ctx.globalAlpha = Math.min(1, alphaMul * (0.50 + twk * 0.38 + boost * 0.24));
      ctx.fillStyle = ag;
      ctx.beginPath(); ctx.arc(bp.x, bp.y, rHalo * 1.85, 0, Math.PI * 2); ctx.fill();

      if (boost > 0.18) {
        ctx.strokeStyle = `rgba(255,252,232,${Math.min(1, alphaMul * boost * 0.90)})`;
        ctx.lineWidth = (0.75 + boost * 0.35) * unit;
        const sl = (3.5 + boost * 5.2) * unit;
        ctx.beginPath();
        ctx.moveTo(bp.x - sl, bp.y); ctx.lineTo(bp.x + sl, bp.y);
        ctx.moveTo(bp.x, bp.y - sl); ctx.lineTo(bp.x, bp.y + sl);
        ctx.stroke();
      }
    }

    ctx.restore();
  }

  function renderAllLights(t) {
    lgtCtx.clearRect(0, 0, scW, scH);
    chpCtx.clearRect(0, 0, scW, scH);
    hseCtx.clearRect(0, 0, scW, scH);
    treCtx.clearRect(0, 0, scW, scH);

    if (litMix < 0.04) return;
    const isRose = roseMix > 0.4;

    // Stationary background lights + subtle golden river shimmer
    drawWindowGlows(lgtCtx, BASE_WINDOWS, scW, scH, t, litMix);
    drawSmoke(lgtCtx, baseSmokePuffs, scW, scH, litMix, isRose);

    lgtCtx.save();
    lgtCtx.globalCompositeOperation = 'screen';
    for (const rg of RIVER_GLINTS) {
      const rp = coverMapPoint(rg.x, rg.y, 756, 1344, scW, scH);
      const sh = 0.45 + 0.55 * Math.sin(t * 1.9 + rg.phase);
      const rad = rg.r * scW * (0.9 + sh * 0.2);
      const grad = lgtCtx.createRadialGradient(rp.x, rp.y, 0.5, rp.x, rp.y, rad);
      grad.addColorStop(0, `rgba(255,236,176,${0.26 * sh * litMix})`);
      grad.addColorStop(1, 'rgba(255,204,112,0)');
      lgtCtx.fillStyle = grad;
      lgtCtx.beginPath(); lgtCtx.arc(rp.x, rp.y, rad, 0, Math.PI * 2); lgtCtx.fill();
    }
    lgtCtx.restore();

    // Standee-locked rigid lights (automatically transform with each standee's exact rotateX & parallax!)
    if (standeeSettled[0] > 0.35) {
      drawWindowGlows(chpCtx, CHAPEL_WINDOWS, scW, scH, t, clamp((standeeSettled[0] - 0.35) / 0.65, 0, 1) * litMix);
    }
    if (standeeSettled[1] > 0.35) {
      const hA = clamp((standeeSettled[1] - 0.35) / 0.65, 0, 1) * litMix;
      drawWindowGlows(hseCtx, HOUSE_WINDOWS, scW, scH, t, hA);
      drawSmoke(hseCtx, houseSmokePuffs, scW, scH, hA, isRose);
    }
    if (standeeSettled[2] > 0.35) {
      const tA = clamp((standeeSettled[2] - 0.35) / 0.65, 0, 1) * litMix;
      drawTreeLights(treCtx, scW, scH, t, tA, treeChaseT);
    }
  }

  /* -------------------------------------------------------------
   * Diagonal Metallic Gold Foil Shimmer
   * ----------------------------------------------------------- */
  function renderFoilShimmer() {
    fCtx.clearRect(0, 0, scW, scH);
    if (!ready.foil || visualGear === 0) return;
    const pos = foilActive ? foilSweep : (0.45 + curPx * 0.35 + curPy * 0.15);
    if (pos < -0.35 || pos > 1.35) return;
    fCtx.save();
    fCtx.globalCompositeOperation = 'source-over';
    drawCover(fCtx, foilImg, scW, scH, 1);
    fCtx.globalCompositeOperation = 'source-in';
    const bandX = pos * scW;
    const bw = scW * 0.28;
    const fg = fCtx.createLinearGradient(bandX - bw, 0, bandX + bw, scH * 0.55);
    fg.addColorStop(0, 'rgba(255,232,168,0)');
    fg.addColorStop(0.42, 'rgba(255,244,204,0.58)');
    fg.addColorStop(0.5, 'rgba(255,254,240,0.94)');
    fg.addColorStop(0.58, 'rgba(255,244,204,0.58)');
    fg.addColorStop(1, 'rgba(255,232,168,0)');
    fCtx.fillStyle = fg;
    fCtx.fillRect(0, 0, scW, scH);
    fCtx.restore();
  }

  /* -------------------------------------------------------------
   * Ambient Particles, Star Shower & Touch Stardust Trail
   * ----------------------------------------------------------- */
  function initPools() {
    ambientPts = Array.from({ length: 44 }, (_, i) => ({
      x: Math.random() * width, y: Math.random() * height, r: 1 + Math.random() * 2.2,
      vySnow: 14 + Math.random() * 20, vyDust: -(10 + Math.random() * 16),
      drift: 8 + Math.random() * 12, phase: Math.random() * Math.PI * 2,
      alpha: 0.32 + Math.random() * 0.5, isRose: i % 2 === 1
    }));
    baseSmokePuffs = Array.from({ length: 8 }, (_, i) => {
      const ch = BASE_CHIMNEYS[i % BASE_CHIMNEYS.length];
      return { cx: ch.x, cy: ch.y, age: Math.random() * 3.6, life: 3.4 + Math.random() * 1.4, drift: (Math.random() - 0.3) * 0.014, size: 5 + Math.random() * 6 };
    });
    houseSmokePuffs = Array.from({ length: 5 }, () => ({
      cx: HOUSE_CHIMNEY.x, cy: HOUSE_CHIMNEY.y, age: Math.random() * 3.6, life: 3.2 + Math.random() * 1.2, drift: (Math.random() - 0.25) * 0.012, size: 5 + Math.random() * 5
    }));
    stars = Array.from({ length: 24 }, (_, i) => ({
      nx: 0.22 + ((i * 37) % 56) / 100, ny: 0.28 + ((i * 23) % 19) / 100,
      phase: i * 1.13, r: 1.1 + (i % 3) * 0.65
    }));
  }

  function spawnStarShower(cxN, cyN, count = 20) {
    for (let i = 0; i < count; i++) {
      const ang = (Math.random() - 0.5) * Math.PI * 1.2 + Math.PI * 0.5;
      const spd = 26 + Math.random() * 82;
      starShower.push({
        x: cxN * width + (Math.random() - 0.5) * 28, y: cyN * height + (Math.random() - 0.5) * 16,
        vx: Math.cos(ang) * spd * 0.5 + (Math.random() - 0.5) * 32, vy: Math.sin(ang) * spd * 0.55 - 22,
        life: 0, maxLife: 0.78 + Math.random() * 0.7, r: 1.3 + Math.random() * 2.1,
        col: i % 3 === 0 ? '#5BF0DB' : (i % 2 === 0 ? '#FFD97D' : '#FFF4D8')
      });
    }
  }

  function spawnTrail(clientX, clientY) {
    const now = performance.now();
    if (now - lastTrailAt < 22) return;
    lastTrailAt = now;
    const rect = stage.getBoundingClientRect();
    const x = clientX - rect.left, y = clientY - rect.top;
    if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;
    for (let i = 0; i < 2; i++) {
      trailPts.push({
        x: x + (Math.random() - 0.5) * 10, y: y + (Math.random() - 0.5) * 10,
        vx: (Math.random() - 0.5) * 26, vy: -12 - Math.random() * 22,
        life: 0, maxLife: 0.55 + Math.random() * 0.25, r: 1.4 + Math.random() * 1.8,
        col: visualGear === 2 ? (i === 0 ? '#F38BA8' : '#FFD479') : (i === 0 ? '#5BF0DB' : '#FFD97D')
      });
    }
  }

  function updateAndDrawFX(dt, t) {
    xCtx.clearRect(0, 0, width, height);
    for (const p of ambientPts) {
      p.y += (p.vySnow * (1 - litMix) + p.vyDust * litMix) * dt;
      p.x += Math.sin(t * 0.95 + p.phase) * p.drift * dt;
      if (p.y > height + 8) p.y = -6; if (p.y < -8) p.y = height + 6;
      if (p.x > width + 8) p.x = -6; if (p.x < -8) p.x = width + 6;
      const a = p.alpha * (0.6 + 0.4 * Math.sin(t * 2.2 + p.phase));
      xCtx.beginPath(); xCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      xCtx.fillStyle = litMix < 0.45 ? `rgba(216,236,255,${a * 0.8})` : (roseMix > 0.35 && p.isRose ? `rgba(246,158,192,${a * 0.92})` : `rgba(255,222,146,${a * 0.88})`);
      xCtx.fill();
    }
    for (let i = starShower.length - 1; i >= 0; i--) {
      const s = starShower[i]; s.life += dt;
      if (s.life >= s.maxLife) { starShower.splice(i, 1); continue; }
      s.vy += 42 * dt; s.x += s.vx * dt; s.y += s.vy * dt;
      const a = 1 - s.life / s.maxLife;
      xCtx.save(); xCtx.globalAlpha = a; xCtx.fillStyle = s.col; xCtx.shadowColor = s.col; xCtx.shadowBlur = 8;
      xCtx.beginPath(); xCtx.arc(s.x, s.y, s.r * (0.6 + a * 0.6), 0, Math.PI * 2); xCtx.fill(); xCtx.restore();
    }
    for (let i = trailPts.length - 1; i >= 0; i--) {
      const tp = trailPts[i]; tp.life += dt;
      if (tp.life >= tp.maxLife) { trailPts.splice(i, 1); continue; }
      tp.x += tp.vx * dt; tp.y += tp.vy * dt;
      const a = 1 - tp.life / tp.maxLife;
      xCtx.save(); xCtx.globalAlpha = a * 0.92; xCtx.fillStyle = tp.col; xCtx.shadowColor = tp.col; xCtx.shadowBlur = 9;
      xCtx.beginPath(); xCtx.arc(tp.x, tp.y, tp.r * a, 0, Math.PI * 2); xCtx.fill(); xCtx.restore();
    }
  }

  /* -------------------------------------------------------------
   * 2D Spring-Damper Pull Cord
   * ----------------------------------------------------------- */
  function syncCordMetrics() {
    const zoneH = Math.max(300, Math.round(height * 0.76));
    cordSvg.setAttribute('viewBox', `0 0 116 ${zoneH}`);
    cordAnchorX = 88;
    cordRestY = clamp(Math.round(height * 0.40), 215, 330);
    pullHint.style.top = `${cordRestY - 12}px`;
  }

  function stepCordPhysics(dt, t) {
    if (!cordDragging) {
      const h = dt / 2;
      const ambientX = Math.sin(t * 1.4) * 2.0;
      const tiltForceX = curPx * 18;
      for (let s = 0; s < 2; s++) {
        vy += (-265 * by - 17 * vy) * h;
        vx += (-90 * (bx - ambientX) - 5.2 * vx + tiltForceX) * h;
        by += vy * h; bx += vx * h;
      }
    }
    const curX = cordAnchorX + bx;
    const curY = Math.max(48, cordRestY + by);
    const ctrlX = cordAnchorX + bx * 0.44 - clamp(vx * 0.022, -16, 16);
    const ctrlY = curY * 0.52;
    cordLinePath.setAttribute('d', `M ${cordAnchorX.toFixed(1)} 0 Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${curX.toFixed(1)} ${curY.toFixed(1)}`);
    const so = 4 - curPx * 4;
    cordShadowPath.setAttribute('d', `M ${(cordAnchorX + so).toFixed(1)} 0 Q ${(ctrlX + so).toFixed(1)} ${(ctrlY + 3).toFixed(1)} ${(curX + so).toFixed(1)} ${(curY + 4).toFixed(1)}`);
    const ang = clamp((-Math.atan2(curX - ctrlX, Math.max(20, curY - ctrlY)) * 180) / Math.PI * 0.72, -24, 24);
    cordBeadBtn.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) rotate(${ang.toFixed(2)}deg)`;
  }

  function triggerProgrammaticPull() {
    sound.playBrassPullClick(true);
    if (navigator.vibrate) { try { navigator.vibrate(18); } catch (_) {} }
    by = 46; vy = 175; vx += (Math.random() - 0.5) * 40;
    cordBeadBtn.classList.add('is-armed');
    setTimeout(() => {
      cordBeadBtn.classList.remove('is-armed');
      sound.playBrassPullClick(false);
      startPopUpSequence((gear + 1) % 3, false, false);
    }, 130);
  }

  cordBeadBtn.addEventListener('pointerdown', (ev) => {
    ev.stopPropagation();
    cordDragging = true; armedThisDrag = false; maxDragDist = 0;
    dragStartX = ev.clientX; dragStartY = ev.clientY; dragStartTime = performance.now();
    vx = 0; vy = 0;
    try { cordBeadBtn.setPointerCapture(ev.pointerId); } catch (_) {}
  });
  cordBeadBtn.addEventListener('pointermove', (ev) => {
    if (!cordDragging) return;
    const dx = ev.clientX - dragStartX, dy = ev.clientY - dragStartY;
    maxDragDist = Math.max(maxDragDist, Math.hypot(dx, dy));
    by = clamp(dy < 0 ? dy * 0.28 : (dy <= 52 ? dy : 52 + (dy - 52) * 0.36), -24, 108);
    bx = clamp(dx * 0.5, -32, 32);
    if (!armedThisDrag && by >= PULL_THRESHOLD) {
      armedThisDrag = true; cordBeadBtn.classList.add('is-armed'); by += 4;
      sound.playBrassPullClick(true);
      if (navigator.vibrate) { try { navigator.vibrate(20); } catch (_) {} }
    } else if (armedThisDrag && by < PULL_THRESHOLD - 12) {
      armedThisDrag = false; cordBeadBtn.classList.remove('is-armed');
    }
  });
  function endCordDrag(ev) {
    if (!cordDragging) return;
    cordDragging = false; cordBeadBtn.classList.remove('is-armed');
    try { cordBeadBtn.releasePointerCapture(ev.pointerId); } catch (_) {}
    if (armedThisDrag) { sound.playBrassPullClick(false); startPopUpSequence((gear + 1) % 3, false, false); }
    else if (maxDragDist < 10 && performance.now() - dragStartTime < 340) triggerProgrammaticPull();
  }
  cordBeadBtn.addEventListener('pointerup', endCordDrag);
  cordBeadBtn.addEventListener('pointercancel', endCordDrag);

  /* -------------------------------------------------------------
   * Hidden Hotspots, Parallax & Customizer
   * ----------------------------------------------------------- */
  hotspotMoon.addEventListener('click', (ev) => {
    ev.stopPropagation();
    spawnStarShower(MOON_POS.x, MOON_POS.y, 26);
    triggerSleighFlyby();
  });
  hotspotVillage.addEventListener('click', (ev) => {
    ev.stopPropagation();
    if (gear === 0) { startPopUpSequence(1, false, false); return; }
    treeChaseT = 0;
    treeStarBurstFired = false;
    sound.playCathedralChime();
    spawnStarShower(0.558, 0.60, 24);
    showToast('圣钟轻响 · 圣诞灯带逐一亮起', 2000);
  });

  window.addEventListener('pointermove', (ev) => {
    spawnTrail(ev.clientX, ev.clientY);
    if (cordDragging) return;
    if (ev.pointerType === 'mouse') {
      const r = stage.getBoundingClientRect();
      targetPx = clamp(((ev.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2, -1, 1);
      targetPy = clamp(((ev.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2, -1, 1);
    }
  });
  stage.addEventListener('pointerdown', (ev) => {
    if (ev.target.closest('button, a, aside, input, textarea, #cord-bead')) return;
    stagePanActive = true; panStartX = ev.clientX; panStartY = ev.clientY;
  });
  stage.addEventListener('pointermove', (ev) => {
    if (!stagePanActive || cordDragging) return;
    targetPx = clamp((ev.clientX - panStartX) / Math.max(120, width * 0.35), -1, 1);
    targetPy = clamp((ev.clientY - panStartY) / Math.max(120, height * 0.35), -1, 1);
  });
  window.addEventListener('pointerup', () => { if (stagePanActive) { stagePanActive = false; targetPx *= 0.35; targetPy *= 0.35; } });
  window.addEventListener('deviceorientation', (ev) => {
    if (cordDragging || stagePanActive) return;
    if (typeof ev.gamma === 'number' && typeof ev.beta === 'number') {
      targetPx = clamp(ev.gamma / 24, -1, 1); targetPy = clamp((ev.beta - 42) / 26, -1, 1);
    }
  }, true);

  function openDrawer() {
    inputTitle.value = copyData.title;
    inputMsg1.value = copyData.msg1;
    inputMsg2.value = copyData.msg2;
    inputFrom.value = copyData.from;
    customBackdrop.hidden = false;
    customDrawer.classList.add('is-open');
    customDrawer.setAttribute('aria-hidden', 'false');
  }
  function closeDrawer() {
    customDrawer.classList.remove('is-open');
    customDrawer.setAttribute('aria-hidden', 'true');
    customBackdrop.hidden = true;
  }
  presetChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const p = PRESETS[chip.getAttribute('data-preset')];
      if (!p) return;
      presetChips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      inputTitle.value = p.title;
      inputMsg1.value = p.msg1;
      inputMsg2.value = p.msg2;
      inputFrom.value = p.from;
    });
  });
  customForm.addEventListener('submit', (ev) => {
    ev.preventDefault();
    applyCopy({
      title: inputTitle.value,
      msg1: inputMsg1.value,
      msg2: inputMsg2.value,
      from: inputFrom.value
    }, false);
    closeDrawer();
    if (gear === 0) triggerProgrammaticPull();
    else showToast('已更新极光灯箱祝福语');
  });
  btnCopyLink.addEventListener('click', async () => {
    const params = new URLSearchParams({
      title: inputTitle.value.trim() || PRESETS.crush.title,
      msg1: inputMsg1.value.trim() || PRESETS.crush.msg1,
      msg2: inputMsg2.value.trim() || PRESETS.crush.msg2,
      from: inputFrom.value.trim() || PRESETS.crush.from
    });
    const url = `${window.location.href.split('#')[0].split('?')[0]}?${params.toString()}`;
    try { await navigator.clipboard.writeText(url); showToast('已复制专属祝福链接'); }
    catch (_) {
      try {
        const ta = document.createElement('textarea'); ta.value = url; ta.setAttribute('readonly', '');
        ta.style.position = 'fixed'; ta.style.left = '-9999px'; document.body.appendChild(ta); ta.select();
        const ok = document.execCommand('copy'); document.body.removeChild(ta);
        showToast(ok ? '已复制专属祝福链接' : '复制失败，请手动复制地址栏链接');
      } catch (__) { showToast('复制失败，请手动复制地址栏链接'); }
    }
  });

  /* -------------------------------------------------------------
   * High-Res 1080x1920 Postcard Export (file://-safe)
   * ----------------------------------------------------------- */
  function wrapLines(ctx, text, maxW) {
    const out = [];
    for (const para of String(text || '').split(/\n+/)) {
      let line = '';
      for (const ch of para) {
        if (ctx.measureText(line + ch).width > maxW && line.length > 0) {
          if ('，。！？、；：,.!?;:'.includes(ch)) { out.push(line + ch); line = ''; }
          else { out.push(line); line = ch; }
        } else line += ch;
      }
      if (line) out.push(line);
    }
    return out;
  }
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath(); ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }

  function exportPostcard() {
    if (gear === 0) {
      applyVisualGearTheme(1);
      gear = 1; litMix = 1; roseMix = 0; gearLitElapsed = 2;
      for (let i = 0; i < 4; i++) { standeeAngle[i] = 0; standeeSettled[i] = 1; }
      sleighMode = 'hover'; hoverElapsed = 0.5; sleighX = HOVER_X; sleighY = HOVER_Y; sleighTilt = HOVER_TILT;
    }

    const W = 1080, H = 1920;
    const out = document.createElement('canvas'); out.width = W; out.height = H;
    const cx = out.getContext('2d');
    const expRose = gear === 2;
    const tNow = performance.now() * 0.001;

    // 1. Stationary base plate + dynamic aurora + flying sleigh
    drawCover(cx, expRose ? baseRoseImg : baseLitImg, W, H, 1);
    drawDynamicAurora(cx, W, H, tNow, 1, expRose ? 1 : 0, 0);

    if (ready.sleigh) {
      cx.save(); buildArchPath(cx, W, H); cx.clip();
      const sp = coverMapPoint(HOVER_X, HOVER_Y, 756, 1344, W, H);
      const sw = W * 0.275; const sh = (sleighImg.naturalHeight / sleighImg.naturalWidth) * sw;
      cx.translate(sp.x, sp.y); cx.rotate(HOVER_TILT);
      cx.shadowColor = expRose ? 'rgba(255,204,222,0.7)' : 'rgba(255,224,152,0.7)'; cx.shadowBlur = 20;
      cx.drawImage(sleighImg, -sw * 0.5, -sh * 0.5, sw, sh);
      cx.restore();
    }

    // 2. Stationary background lights
    drawWindowGlows(cx, BASE_WINDOWS, W, H, tNow, 0.85);

    // 3. All 4 upright hero standees
    standeeImgs.forEach((imEl) => {
      if (imEl.naturalWidth) {
        cx.save();
        if (expRose) cx.filter = 'brightness(0.95) saturate(1.04)';
        drawCover(cx, imEl, W, H, 1);
        cx.restore();
      }
    });

    // 4. Standee windows + delicate pixel-locked tree garlands/baubles/star
    drawWindowGlows(cx, CHAPEL_WINDOWS, W, H, tNow, 0.82);
    drawWindowGlows(cx, HOUSE_WINDOWS, W, H, tNow, 0.82);
    drawTreeLights(cx, W, H, tNow, 0.90, -1);

    // 5. Matching velvet outer frame
    const activeOuter = expRose ? outerIndigoEl : outerTealEl;
    if (activeOuter.naturalWidth) drawCover(cx, activeOuter, W, H, 1);

    // 6. Top velvet header: MERRY CHRISTMAS · 2026 + 且与冬雪，且祝岁安
    cx.save();
    cx.textAlign = 'center';
    cx.font = '600 28px "Cormorant Garamond", Georgia, serif';
    cx.fillStyle = expRose ? 'rgba(248, 220, 228, 0.84)' : 'rgba(247, 223, 163, 0.82)';
    cx.fillText('M E R R Y   C H R I S T M A S   ·   2 0 2 6', W * 0.5, 152);
    cx.font = '400 72px "Ma Shan Zheng", "STKaiti", "KaiTi", serif';
    cx.fillStyle = expRose ? '#FFF2F4' : '#FFF0C8';
    cx.shadowColor = expRose ? 'rgba(243, 139, 168, 0.55)' : 'rgba(255, 217, 125, 0.5)';
    cx.shadowBlur = 22;
    cx.fillText(copyData.title, W * 0.5, 248);
    cx.restore();

    // 7. Bottom velvet blessing card strictly below box groove
    const cw = Math.round(W * 0.86); const cx0 = Math.round((W - cw) * 0.5);
    const activeMsg = expRose ? copyData.msg2 : copyData.msg1;
    cx.font = '400 36px "ZCOOL XiaoWei", "STKaiti", "KaiTi", serif';
    const bLines = wrapLines(cx, activeMsg, cw - 196);
    const ch = 108 + bLines.length * 52;
    const cy0 = H - ch - 76;
    cx.save();
    roundRect(cx, cx0, cy0, cw, ch, 30);
    cx.fillStyle = expRose ? 'rgba(54, 40, 96, 0.92)' : 'rgba(28, 72, 66, 0.92)';
    cx.fill();
    cx.lineWidth = 2.4;
    cx.strokeStyle = 'rgba(247, 223, 163, 0.52)';
    cx.stroke();
    cx.textAlign = 'left';
    cx.font = '400 36px "ZCOOL XiaoWei", "STKaiti", "KaiTi", serif';
    cx.fillStyle = '#FCF6EA';
    bLines.forEach((ln, idx) => cx.fillText(ln, cx0 + 44, cy0 + 62 + idx * 52));
    cx.textAlign = 'right';
    cx.font = '400 30px "ZCOOL XiaoWei", "STKaiti", "KaiTi", serif';
    cx.fillStyle = 'rgba(247, 223, 163, 0.90)';
    cx.fillText(formatSignature(copyData.from), cx0 + cw - 156, cy0 + ch - 30);
    if (sealImgEl.naturalWidth) {
      const ss = 104;
      cx.drawImage(sealImgEl, cx0 + cw - ss - 30, cy0 + (ch - ss) * 0.5, ss, ss);
    }
    cx.restore();

    try {
      const dataUrl = out.toDataURL('image/png');
      exportPreview.src = dataUrl;
      if (lastDownloadUrl) { URL.revokeObjectURL(lastDownloadUrl); lastDownloadUrl = null; }
      out.toBlob((blob) => {
        if (blob) { lastDownloadUrl = URL.createObjectURL(blob); btnDownloadImg.href = lastDownloadUrl; }
        else btnDownloadImg.href = dataUrl;
      }, 'image/png');
      btnDownloadImg.href = dataUrl;
      exportModal.hidden = false;
    } catch (_) { showToast('导出受限，请直接截图保存'); }
  }

  /* -------------------------------------------------------------
   * Wire Buttons & Resize
   * ----------------------------------------------------------- */
  btnAudio.addEventListener('click', () => sound.toggle());
  btnCustomize.addEventListener('click', openDrawer);
  btnCloseDrawer.addEventListener('click', closeDrawer);
  customBackdrop.addEventListener('click', closeDrawer);
  btnPullStep.addEventListener('click', triggerProgrammaticPull);
  btnSleigh.addEventListener('click', triggerSleighFlyby);
  btnSave.addEventListener('click', exportPostcard);
  btnCloseExport.addEventListener('click', () => { exportModal.hidden = true; });
  exportModal.addEventListener('click', (ev) => { if (ev.target === exportModal) exportModal.hidden = true; });

  function resize() {
    const r = stage.getBoundingClientRect();
    width = Math.max(240, Math.round(r.width));
    height = Math.max(360, Math.round(r.height));
    scW = width + 24; scH = height + 24;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    [skyCanvas, lightsCanvas, chapelLightsCanvas, houseLightsCanvas, treeLightsCanvas, foilCanvas].forEach((c) => {
      c.width = Math.round(scW * dpr);
      c.height = Math.round(scH * dpr);
      c.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0);
    });
    fxCanvas.width = Math.round(width * dpr);
    fxCanvas.height = Math.round(height * dpr);
    xCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    syncCordMetrics();
    initPools();
  }

  let resizeTimer = null;
  window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(resize, 100); });

  /* -------------------------------------------------------------
   * 60fps Main Loop & Boot
   * ----------------------------------------------------------- */
  let lastFrame = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;
    const t = now * 0.001;

    curPx += (targetPx - curPx) * Math.min(1, dt * 6.5);
    curPy += (targetPy - curPy) * Math.min(1, dt * 6.5);
    stage.style.setProperty('--px', curPx.toFixed(4));
    stage.style.setProperty('--py', curPy.toFixed(4));

    if (litMix < litTarget) litMix = Math.min(litTarget, litMix + dt * 1.35);
    else if (litMix > litTarget) litMix = Math.max(litTarget, litMix - dt * 1.65);

    if (roseMix < roseTarget) roseMix = Math.min(roseTarget, roseMix + dt * 1.25);
    else if (roseMix > roseTarget) roseMix = Math.max(roseTarget, roseMix - dt * 1.45);

    if (visualGear > 0 && !popSeq.active) gearLitElapsed += dt;
    else if (visualGear > 0 && popSeq.phase === 'rising') gearLitElapsed += dt;

    if (foilActive) { foilSweep += dt * 1.35; if (foilSweep > 1.4) foilActive = false; }
    if (treeChaseT >= 0) {
      treeChaseT += dt;
      if (treeChaseT >= 1.12 && !treeStarBurstFired) {
        treeStarBurstFired = true;
        spawnStarShower(TREE_STAR.x, TREE_STAR.y, 22);
      }
      if (treeChaseT > 1.85) treeChaseT = -1;
    }
    for (const pf of baseSmokePuffs) { pf.age += dt; if (pf.age >= pf.life) pf.age -= pf.life; }
    for (const pf of houseSmokePuffs) { pf.age += dt; if (pf.age >= pf.life) pf.age -= pf.life; }

    stepPopUpSequence(dt);
    applyStandeeTransforms();
    stepCordPhysics(dt, t);
    stepSleigh(dt);

    renderSky(t);
    renderAllLights(t);
    renderFoilShimmer();
    updateAndDrawFX(dt, t);

    requestAnimationFrame(loop);
  }

  function boot() {
    buildPaperGrainTile();
    loadCopyFromUrl();
    resize();

    const A = window.__SHADOWBOX_V4_ASSETS__;
    if (A) {
      standeeImgs[0].src = A.standeeChapel;
      standeeImgs[1].src = A.standeeHouse;
      standeeImgs[2].src = A.standeeTree;
      standeeImgs[3].src = A.standeeDeer;
      outerDarkEl.src = A.outerDark;
      outerTealEl.src = A.outerTeal;
      outerIndigoEl.src = A.outerIndigo;
      brassTasselImg.src = A.brassTassel;
      sealImgEl.src = A.tealSeal;
    }

    baseDarkImg.onload = () => { ready.baseDark = true; };
    baseLitImg.onload = () => { ready.baseLit = true; };
    baseRoseImg.onload = () => { ready.baseRose = true; };
    foilImg.onload = () => { ready.foil = true; };
    sleighImg.onload = () => { ready.sleigh = true; };

    baseDarkImg.src = A ? A.baseDark : './assets/base_dark.jpg';
    baseLitImg.src = A ? A.baseTeal : './assets/base_teal.jpg';
    baseRoseImg.src = A ? A.baseIndigo : './assets/base_indigo.jpg';
    foilImg.src = A ? A.foilMask : './assets/foil_gold_mask.webp';
    sleighImg.src = A ? A.sleigh : './assets/sleigh_sprite.png';

    // Gentle initial hero-standee pop-up on load (ground/river stay stationary!)
    startPopUpSequence(0, true, true);
    sound.tryAutoStart();
    requestAnimationFrame(loop);
  }

  boot();
})();
