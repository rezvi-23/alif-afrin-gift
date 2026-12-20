const storyData = {
  unspoken: {
    badge: '💌 না বলা অনুভূতি',
    title: 'আলিফের না বলা কথা',
    html: `
      <p>আফরিন, অনেক কথাই আছে যা তোমার সামনে দাঁড়ালে মুখে আসে না—শুধু বুকের ভেতর জমে থাকে। তোমার একটা ছোট্ট হাসি আমার সারাদিনের ক্লান্তি এক নিমিষে মুছে দিতে পারে।</p>
      <p>যখন তুমি নীরব থাকো, তখন আমি শুধু অপেক্ষা করি—কারণ তোমার প্রতিটি অনুভূতি আমার কাছে পৃথিবীর যেকোনো কিছুর চেয়ে দামী।</p>
    `
  },
  promise: {
    badge: '🤝 আজীবনের অঙ্গীকার',
    title: 'আলিফের প্রতিজ্ঞা',
    html: `
      <p>হয়তো আমি নিখুঁত নই, কিন্তু তোমাকে ভালো রাখার চেষ্টায় আমার কোনো কমতি কখনো থাকবে না।</p>
      <ul class="promise-list">
        <li>✨ তোমার প্রতিটি আনন্দে ও কষ্টে ছায়ার মতো পাশে থাকবো।</li>
        <li>🌙 কোনো ভুল বোঝাবুঝি এলেও তোমার হাত কখনো ছেড়ে দেবো না।</li>
        <li>🤍 সারাজীবন তোমাকে সম্মান ও ভালোবাসা দিয়ে আগলে রাখবো।</li>
      </ul>
    `
  },
  pain: {
    badge: '🌧️ নীরব অভিমান',
    title: 'আলিফের কষ্ট',
    rain: true,
    html: `
      <p>সবচেয়ে বেশি কষ্ট তখনই লাগে, যখন তোমাকে মন খুলে কিছু বলতে চেয়েও বলতে পারি না—আর দূরত্বটা নীরবে বাড়তে থাকে।</p>
      <p>তবুও বৃষ্টির মতো এই অভিমানগুলোর শেষে আমি শুধু তোমাকেই খুঁজি, কারণ আমার সব শান্তি তোমার কাছেই বাঁধা।</p>
    `
  }
};

const colorPalettes = [
  ['#38bdf8', '#818cf8'],
  ['#2dd4bf', '#6366f1'],
  ['#a855f7', '#38bdf8'],
  ['#60a5fa', '#c084fc'],
  ['#22d3ee', '#3b82f6'],
  ['#818cf8', '#e879f9'],
  ['#34d399', '#0ea5e9'],
  ['#94a3b8', '#38bdf8']
];

const surpriseCards = [
  { image: 'images/photo1.jpg',  shortTitle: 'তুমি আমার প্রথম সকাল',   songSrc: 'songs/song1.mp3' },
  { image: 'images/photo2.jpg',  shortTitle: 'তোমার ওই মিষ্টি হাসি',    songSrc: 'songs/song2.mp3' },
  { image: 'images/photo3.jpg',  shortTitle: 'চিরদিনের ভালোবাসা',       songSrc: 'songs/song3.mp3' },
  { image: 'images/photo4.jpg',  shortTitle: 'তোমার চোখে আমার আকাশ',   songSrc: 'songs/song4.mp3' },
  { image: 'images/photo5.jpg',  shortTitle: 'গোধূলির নরম আলো',         songSrc: 'songs/song5.mp3' },
  { image: 'images/photo6.jpg',  shortTitle: 'হাত ধরে চিরকাল',          songSrc: 'songs/song6.mp3' },
  { image: 'images/photo7.jpg',  shortTitle: 'আমার প্রতিটি স্বপ্ন',       songSrc: 'songs/song7.mp3' },
  { image: 'images/photo8.jpg',  shortTitle: 'তোমার সাথেই শান্তি',      songSrc: 'songs/song8.mp3' },
  { image: 'images/photo9.jpg',  shortTitle: 'একটা মিষ্টি বিকেল',       songSrc: 'songs/song9.mp3' },
  { image: 'images/photo10.jpg', shortTitle: 'ভালোবাসার রঙ',            songSrc: 'songs/song10.mp3' },
  { image: 'images/photo11.jpg', shortTitle: 'আমার প্রিয় মানুষ',         songSrc: 'songs/song11.mp3' },
  { image: 'images/photo12.jpg', shortTitle: 'নীরব কথোপকথন',            songSrc: 'songs/song12.mp3' },
  { image: 'images/photo13.jpg', shortTitle: 'জোছনা রাতের গল্প',        songSrc: 'songs/song13.mp3' },
  { image: 'images/photo14.jpg', shortTitle: 'তুমিই আমার পৃথিবী',       songSrc: 'songs/song14.mp3' },
  { image: 'images/photo15.jpg', shortTitle: 'অজানা পথের সাথী',         songSrc: 'songs/song15.mp3' },
  { image: 'images/photo16.jpg', shortTitle: 'মনের গহীনে তুমি',         songSrc: 'songs/song16.mp3' },
  { image: 'images/photo17.jpg', shortTitle: 'অন্তহীন ভালোবাসা',         songSrc: 'songs/song17.mp3' },
  { image: 'images/photo18.jpg', shortTitle: 'শুধুই তুমি, আফরিন',       songSrc: 'songs/song18.mp3' },
  { image: 'images/photo19.jpg', shortTitle: 'আমার শান্ত আশ্রয়',         songSrc: 'songs/song19.mp3' },
  { image: 'images/photo20.jpg', shortTitle: 'তোমার নামের গান',         songSrc: 'songs/song20.mp3' },
  { image: 'images/photo21.jpg', shortTitle: 'একমুঠো রোদ্দুর',          songSrc: 'songs/song21.mp3' },
  { image: 'images/photo22.jpg', shortTitle: 'বৃষ্টিভেজা সন্ধ্যা',        songSrc: 'songs/song22.mp3' },
  { image: 'images/photo23.jpg', shortTitle: 'তোমার মায়াবী চোখ',        songSrc: 'songs/song23.mp3' },
  { image: 'images/photo24.jpg', shortTitle: 'হৃদয়ের স্পন্দন তুমি',     songSrc: 'songs/song24.mp3' },
  { image: 'images/photo25.jpg', shortTitle: 'পাশাপাশি পথচলা',          songSrc: 'songs/song25.mp3' },
  { image: 'images/photo26.jpg', shortTitle: 'আমার সুন্দর অনুভূতি',      songSrc: 'songs/song26.mp3' },
  { image: 'images/photo27.jpg', shortTitle: 'চোখের তারায় তুমি',        songSrc: 'songs/song27.mp3' },
  { image: 'images/photo28.jpg', shortTitle: 'রাতের আকাশের তারা',       songSrc: 'songs/song28.mp3' },
  { image: 'images/photo29.jpg', shortTitle: 'মনের সবটা জুড়ে',          songSrc: 'songs/song29.mp3' },
  { image: 'images/photo30.jpg', shortTitle: 'একসাথে অনেক দূর',         songSrc: 'songs/song30.mp3' },
  { image: 'images/photo31.jpg', shortTitle: 'তোমায় ভালোবাসি খুব',      songSrc: 'songs/song31.mp3' },
  { image: 'images/photo32.jpg', shortTitle: 'স্মৃতির মিষ্টি পাতা',      songSrc: 'songs/song32.mp3' },
  { image: 'images/photo33.jpg', shortTitle: 'প্রিয় মুহূর্তের ছবি',      songSrc: 'songs/song33.mp3' },
  { image: 'images/photo34.jpg', shortTitle: 'তুমি ছাড়া অসম্পূর্ণ',      songSrc: 'songs/song34.mp3' },
  { image: 'images/photo35.jpg', shortTitle: 'আমার সবটুকু ভালোবাসা',    songSrc: 'songs/song35.mp3' },
  { image: 'images/photo36.jpg', shortTitle: 'সুখী থাকার কারণ',         songSrc: 'songs/song36.mp3' },
  { image: 'images/photo37.jpg', shortTitle: 'তোমার হাতের ছোঁয়া',        songSrc: 'songs/song37.mp3' },
  { image: 'images/photo38.jpg', shortTitle: 'আজীবনের জন্য তুমি',       songSrc: 'songs/song38.mp3' }
].map((item, i) => ({
  ...item,
  c1: colorPalettes[i % colorPalettes.length][0],
  c2: colorPalettes[i % colorPalettes.length][1]
}));

const skyCanvas = document.getElementById('sky-canvas');
const skyCtx = skyCanvas.getContext('2d');
let stars = [], motes = [];
function resizeSky() {
  skyCanvas.width = window.innerWidth;
  skyCanvas.height = window.innerHeight;
  stars = Array.from({ length: 85 }, () => ({ x: Math.random() * skyCanvas.width, y: Math.random() * (skyCanvas.height * 0.72), r: Math.random() * 1.6 + 0.4, alpha: Math.random(), speed: Math.random() * 0.015 + 0.005 }));
  motes = Array.from({ length: 24 }, () => ({ x: Math.random() * skyCanvas.width, y: Math.random() * skyCanvas.height, r: Math.random() * 2.2 + 0.8, vy: Math.random() * 0.35 + 0.12, alpha: Math.random() * 0.5 + 0.15 }));
}
function animateSky() {
  skyCtx.clearRect(0, 0, skyCanvas.width, skyCanvas.height);
  for (const s of stars) {
    s.alpha += s.speed;
    skyCtx.beginPath(); skyCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    skyCtx.fillStyle = `rgba(186, 230, 253, ${0.25 + Math.abs(Math.sin(s.alpha)) * 0.7})`; skyCtx.fill();
  }
  for (const m of motes) {
    m.y -= m.vy;
    if (m.y < -10) { m.y = skyCanvas.height + 10; m.x = Math.random() * skyCanvas.width; }
    skyCtx.beginPath(); skyCtx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
    skyCtx.fillStyle = `rgba(125, 211, 252, ${m.alpha})`; skyCtx.fill();
  }
  requestAnimationFrame(animateSky);
}
window.addEventListener('resize', resizeSky);
resizeSky(); animateSky();

const rainCanvas = document.getElementById('rain-canvas');
const rainCtx = rainCanvas.getContext('2d');
let rainDrops = [], rainFrameId = null;
function startRain() {
  const card = document.getElementById('modal-card');
  rainCanvas.width = card.clientWidth || 500; rainCanvas.height = card.clientHeight || 400;
  rainCanvas.classList.add('active');
  rainDrops = Array.from({ length: 48 }, () => ({ x: Math.random() * rainCanvas.width, y: Math.random() * rainCanvas.height, len: Math.random() * 16 + 8, speed: Math.random() * 4 + 3.5 }));
  function drawRain() {
    rainCtx.clearRect(0, 0, rainCanvas.width, rainCanvas.height);
    rainCtx.strokeStyle = 'rgba(125, 211, 252, 0.25)'; rainCtx.lineWidth = 1.1; rainCtx.beginPath();
    for (const d of rainDrops) {
      rainCtx.moveTo(d.x, d.y); rainCtx.lineTo(d.x - 2, d.y + d.len);
      d.y += d.speed; if (d.y > rainCanvas.height) { d.y = -d.len; d.x = Math.random() * rainCanvas.width; }
    }
    rainCtx.stroke(); rainFrameId = requestAnimationFrame(drawRain);
  }
  drawRain();
}
function stopRain() { rainCanvas.classList.remove('active'); if (rainFrameId) cancelAnimationFrame(rainFrameId); rainFrameId = null; }

function launchHearts() {
  const layer = document.getElementById('heart-burst-layer');
  layer.innerHTML = '';
  const emojis = ['🌌', '💠', '✨', '🩵', '🎧'];
  for (let i = 0; i < 16; i++) {
    const span = document.createElement('span'); span.className = 'floating-heart';
    span.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    span.style.left = `${Math.random() * 90 + 5}%`; span.style.animationDelay = `${Math.random() * 1.4}s`;
    layer.appendChild(span);
  }
}

// --- Landing Background Music (Single Controller, 67s-114s safe loop) ---
const bgAudio = document.getElementById('bg-loop-audio');
const musicBtn = document.getElementById('music-btn');
const musicIcon = document.getElementById('music-icon');

const AMBIENT_VOLUME = 0.35;
const START_TIME = 67;
const END_TIME = 114;

let shouldLandingAutoplay = true;
let isBgPausedByUser = false;
let isLeavingPage = false;
let hasUserUnlockedAudio = false;
let bgFadeTimer = null;

function syncMusicIcon() {
  if (!bgAudio || !musicIcon) return;
  musicIcon.textContent = bgAudio.paused ? '▶' : '⏸';
}

function isOnLandingView() {
  const ov = document.getElementById('modal-overlay');
  const modalOpen = ov && ov.classList.contains('open');
  return !modalOpen && !isLeavingPage && document.visibilityState === 'visible';
}

function clampBgWindow(forceStart = false) {
  if (!bgAudio) return;
  const dur = bgAudio.duration;
  const hasDuration = Number.isFinite(dur) && dur > 0;

  if (hasDuration && dur <= START_TIME) {
    if (forceStart) bgAudio.currentTime = 0;
    return;
  }

  const effectiveEnd = hasDuration ? Math.min(END_TIME, dur) : END_TIME;
  if (
    forceStart ||
    bgAudio.currentTime < START_TIME ||
    bgAudio.currentTime >= effectiveEnd - 0.15
  ) {
    bgAudio.currentTime = START_TIME;
  }
}

function pauseLandingAudio(resetToStart = false) {
  if (bgFadeTimer) {
    clearInterval(bgFadeTimer);
    bgFadeTimer = null;
  }
  if (!bgAudio) return;
  bgAudio.pause();
  if (resetToStart) clampBgWindow(true);
  syncMusicIcon();
}

function fadeInLandingAudio(targetVol = AMBIENT_VOLUME) {
  if (bgFadeTimer) {
    clearInterval(bgFadeTimer);
    bgFadeTimer = null;
  }
  if (!bgAudio) return;
  bgAudio.volume = 0.02;
  let step = 0;
  bgFadeTimer = setInterval(() => {
    step += 1;
    if (!bgAudio || bgAudio.paused || !isOnLandingView() || isBgPausedByUser) {
      clearInterval(bgFadeTimer);
      bgFadeTimer = null;
      return;
    }
    bgAudio.volume = Math.min(targetVol, (step / 12) * targetVol);
    if (step >= 12) {
      clearInterval(bgFadeTimer);
      bgFadeTimer = null;
    }
  }, 60);
}

function startLandingAudio(withFade = false) {
  if (!bgAudio || isBgPausedByUser || !shouldLandingAutoplay || !isOnLandingView()) {
    syncMusicIcon();
    return;
  }
  bgAudio.loop = false;
  bgAudio.muted = false;
  if (!withFade) bgAudio.volume = AMBIENT_VOLUME;
  clampBgWindow(false);

  const playPromise = bgAudio.play();
  if (playPromise && typeof playPromise.then === 'function') {
    playPromise
      .then(() => {
        if (withFade) fadeInLandingAudio(AMBIENT_VOLUME);
        syncMusicIcon();
      })
      .catch((err) => {
        console.warn('Landing audio blocked/failed:', err);
        syncMusicIcon();
      });
  } else {
    syncMusicIcon();
  }
}

bgAudio?.addEventListener('loadedmetadata', () => clampBgWindow(false));
bgAudio?.addEventListener('timeupdate', () => {
  if (!bgAudio || isBgPausedByUser || isLeavingPage) return;
  const dur = bgAudio.duration;
  const effectiveEnd = Number.isFinite(dur) && dur > 0 ? Math.min(END_TIME, dur) : END_TIME;
  if (effectiveEnd > START_TIME && bgAudio.currentTime >= effectiveEnd - 0.1) {
    bgAudio.currentTime = START_TIME;
    if (isOnLandingView()) bgAudio.play().catch(() => {});
  }
});
bgAudio?.addEventListener('ended', () => {
  if (isBgPausedByUser || isLeavingPage || !isOnLandingView()) {
    syncMusicIcon();
    return;
  }
  clampBgWindow(true);
  bgAudio.play().catch(() => {});
});
bgAudio?.addEventListener('play', syncMusicIcon);
bgAudio?.addEventListener('pause', syncMusicIcon);
bgAudio?.addEventListener('error', () => {
  console.error('bg-song.mp3 load error:', bgAudio.error);
  if (musicIcon) musicIcon.textContent = '!';
});

musicBtn?.addEventListener('click', (e) => {
  e.stopPropagation();
  hasUserUnlockedAudio = true;
  if (!bgAudio) return;

  if (bgAudio.paused) {
    isBgPausedByUser = false;
    shouldLandingAutoplay = true;
    startLandingAudio(false);
  } else {
    isBgPausedByUser = true;
    pauseLandingAudio(false);
  }
});

function handleFirstGesture() {
  hasUserUnlockedAudio = true;
  if (isBgPausedByUser || !shouldLandingAutoplay || !isOnLandingView()) return;
  if (bgAudio && bgAudio.paused) {
    startLandingAudio(true);
  }
}

document.addEventListener('pointerdown', handleFirstGesture, { passive: true });
document.addEventListener('touchstart', handleFirstGesture, { passive: true });
document.addEventListener('keydown', handleFirstGesture, { passive: true });

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') {
    isLeavingPage = true;
    pauseLandingAudio(false);
  } else {
    isLeavingPage = false;
    if (!isBgPausedByUser && shouldLandingAutoplay && hasUserUnlockedAudio) {
      startLandingAudio(true);
    }
  }
});

window.addEventListener('pagehide', () => {
  isLeavingPage = true;
  pauseLandingAudio(true);
});

window.addEventListener('pageshow', () => {
  isLeavingPage = false;
  if (!isBgPausedByUser && shouldLandingAutoplay && hasUserUnlockedAudio) {
    startLandingAudio(true);
  }
});

window.addEventListener('beforeunload', () => {
  isLeavingPage = true;
  pauseLandingAudio(true);
});

document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href]');
  if (!link) return;
  const href = link.getAttribute('href') || '';
  if (!href || href.startsWith('#') || href.startsWith('javascript:')) return;
  isLeavingPage = true;
  shouldLandingAutoplay = false;
  pauseLandingAudio(true);
}, true);

window.addEventListener('DOMContentLoaded', () => {
  syncMusicIcon();
  startLandingAudio(false);
});
// -----------------------------------------------------------------------

const dock = document.getElementById('liquid-dock');
const dockItems = Array.from(document.querySelectorAll('.dock-item'));

let isTouchDragging = false;
let lastHoveredItem = null;

function applyDockWave(clientX) {
  let closest = null;
  let minDistance = Infinity;
  const maxDist = 140;

  dockItems.forEach((item) => {
    const rect = item.getBoundingClientRect();
    const itemCenter = rect.left + rect.width / 2;
    const distance = Math.abs(clientX - itemCenter);

    if (distance < minDistance) { minDistance = distance; closest = item; }

    if (distance < maxDist) {
      const power = Math.cos((distance / maxDist) * (Math.PI / 2));
      const scale = 1 + power * 0.45;
      const lift = power * 22;
      item.style.transform = `translateY(-${lift}px) scale(${scale})`;
      item.style.zIndex = Math.round(power * 20);
      item.classList.toggle('touch-active', distance < rect.width * 0.65);
    } else {
      item.style.transform = 'translateY(0) scale(1)';
      item.style.zIndex = '1';
      item.classList.remove('touch-active');
    }
  });

  lastHoveredItem = closest;
}

function resetDockWave() {
  dockItems.forEach((item) => {
    item.style.transform = '';
    item.style.zIndex = '';
    item.classList.remove('touch-active');
  });
  lastHoveredItem = null;
}

if (dock) {
  dock.addEventListener('mousemove', (e) => { if (!isTouchDragging) applyDockWave(e.clientX); });
  dock.addEventListener('mouseleave', resetDockWave);
  dock.addEventListener('touchstart', (e) => { isTouchDragging = true; if (e.touches[0]) applyDockWave(e.touches[0].clientX); }, { passive: false });
  dock.addEventListener('touchmove', (e) => { if (!isTouchDragging) return; e.preventDefault(); if (e.touches[0]) applyDockWave(e.touches[0].clientX); }, { passive: false });
  dock.addEventListener('touchend', (e) => {
    if (!isTouchDragging) return;
    isTouchDragging = false;
    const target = lastHoveredItem;
    resetDockWave();
    if (target) { e.preventDefault(); target.click(); }
  });
  dock.addEventListener('touchcancel', () => { isTouchDragging = false; resetDockWave(); });
}

const surpriseAudio = document.getElementById('surprise-audio');
let currentCardIdx = 0;
let isSlidePlaying = false;
let isShuffle = false;
const REPEAT_MODES = ['off', 'all', 'one'];
let repeatModeIdx = 0;
const SPEEDS = [0.75, 1, 1.25, 1.5];
let speedIdx = 1;
let lastVolume = 0.85;
surpriseAudio.volume = lastVolume;

let visFrameId = null;
let visAudioCtx = null;
let visAnalyser = null;
let visSource = null;
let visData = null;

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function initVisualizerAudio() {
  try {
    if (!visAudioCtx) {
      visAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
      visAnalyser = visAudioCtx.createAnalyser();
      visAnalyser.fftSize = 128;
      visSource = visAudioCtx.createMediaElementSource(surpriseAudio);
      visSource.connect(visAnalyser);
      visAnalyser.connect(visAudioCtx.destination);
      visData = new Uint8Array(visAnalyser.frequencyBinCount);
    }
    if (visAudioCtx.state === 'suspended') visAudioCtx.resume();
  } catch (err) {
    // fallback
  }
}

function startVisualizerLoop() {
  const canvas = document.getElementById('pl-visualizer');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (visFrameId) cancelAnimationFrame(visFrameId);

  let phase = 0;
  function draw() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, canvas.clientWidth);
    const h = Math.max(1, canvas.clientHeight);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const card = surpriseCards[currentCardIdx];
    let hasLive = false;
    if (visAnalyser && isSlidePlaying) {
      visAnalyser.getByteFrequencyData(visData);
      hasLive = visData.some((v) => v > 2);
    }

    phase += isSlidePlaying ? 0.055 : 0.014;

    for (let layer = 0; layer < 2; layer++) {
      ctx.beginPath();
      const step = 10;
      for (let x = 0; x <= w + step; x += step) {
        const normX = x / Math.max(1, w);
        const bin = visData ? visData[Math.floor(normX * (visData.length - 1))] / 255 : 0.35;
        const energy = isSlidePlaying ? (hasLive ? 0.25 + bin * 0.95 : 0.72) : 0.22;
        const amp = (layer === 0 ? 15 : 10) * energy;
        const y = h * 0.45 + Math.sin(x * 0.022 + phase * (layer === 0 ? 1 : -1.2) + layer * 1.6) * amp;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = layer === 0 ? card.c1 : card.c2;
      ctx.globalAlpha = layer === 0 ? 0.85 : 0.52;
      ctx.lineWidth = layer === 0 ? 2.2 : 1.4;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    const bars = Math.max(36, Math.floor(w / 14));
    const gap = 4;
    const barW = Math.max(2, (w - gap * (bars - 1) - 24) / bars);
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, card.c1);
    grad.addColorStop(1, card.c2);
    ctx.fillStyle = grad;

    for (let i = 0; i < bars; i++) {
      let amp = 0.08;
      if (isSlidePlaying) {
        if (hasLive) amp = 0.1 + (visData[i % visData.length] / 255) * 0.72;
        else amp = 0.16 + Math.abs(Math.sin(phase * 1.6 + i * 0.28)) * 0.42;
      }
      const bh = Math.max(2, amp * (h * 0.4));
      const x = 12 + i * (barW + gap);
      const y = h - bh - 4;
      ctx.globalAlpha = 0.46;
      ctx.fillRect(x, y, barW, bh);
    }
    ctx.globalAlpha = 1;

    visFrameId = requestAnimationFrame(draw);
  }
  draw();
}

function stopVisualizerLoop() {
  if (visFrameId) cancelAnimationFrame(visFrameId);
  visFrameId = null;
}

function applyDynamicColors(idx) {
  const card = surpriseCards[idx];
  if (!card) return;
  modalCard.style.setProperty('--dyn-1', card.c1);
  modalCard.style.setProperty('--dyn-2', card.c2);
}

function setDrawerOpen(open) {
  const drawer = document.getElementById('pl-drawer');
  const backdrop = document.getElementById('pl-drawer-backdrop');
  if (drawer) drawer.classList.toggle('open', open);
  if (backdrop) backdrop.classList.toggle('open', open);
}

function updatePlaylistUI() {
  const card = surpriseCards[currentCardIdx];
  applyDynamicColors(currentCardIdx);

  document.querySelectorAll('.pl-card').forEach((el) => {
    const i = Number(el.dataset.idx);
    el.classList.toggle('active', i === currentCardIdx);
    el.classList.toggle('playing', isSlidePlaying && i === currentCardIdx);
  });

  document.querySelectorAll('.pl-drawer-item').forEach((el) => {
    el.classList.toggle('active', Number(el.dataset.idx) === currentCardIdx);
  });

  const thumb = document.getElementById('pl-now-thumb');
  const title = document.getElementById('pl-now-title');
  const sub = document.getElementById('pl-now-sub');
  const mainBtn = document.getElementById('pl-play-main');
  const shuffleBtn = document.getElementById('pl-shuffle-btn');
  const repeatBtn = document.getElementById('pl-repeat-btn');
  const repeatBadge = document.getElementById('pl-repeat-badge');
  const speedBtn = document.getElementById('pl-speed-btn');
  const muteBtn = document.getElementById('pl-mute-btn');
  const volSlider = document.getElementById('pl-vol-slider');

  if (thumb) { thumb.classList.remove('is-broken'); thumb.src = card.image; thumb.alt = card.shortTitle; }
  if (title) title.textContent = card.shortTitle;
  if (sub) sub.textContent = `${currentCardIdx + 1} / ${surpriseCards.length}`;
  if (mainBtn) mainBtn.textContent = isSlidePlaying ? '⏸' : '▶';

  if (shuffleBtn) shuffleBtn.classList.toggle('is-active', isShuffle);
  const mode = REPEAT_MODES[repeatModeIdx];
  if (repeatBtn) repeatBtn.classList.toggle('is-active', mode !== 'off');
  if (repeatBadge) repeatBadge.textContent = mode === 'one' ? '1' : '';

  if (speedBtn) speedBtn.textContent = `${SPEEDS[speedIdx]}x`;
  const isMuted = surpriseAudio.muted || surpriseAudio.volume === 0;
  if (muteBtn) { muteBtn.textContent = isMuted ? '🔇' : '🔊'; muteBtn.classList.toggle('is-active', isMuted); }
  if (volSlider) volSlider.value = String(isMuted ? 0 : Math.round(surpriseAudio.volume * 100));

  const activeCard = document.querySelector(`.pl-card[data-idx="${currentCardIdx}"]`);
  if (activeCard) activeCard.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
}

function getNextIndex(step = 1) {
  if (isShuffle && surpriseCards.length > 1) {
    let next = currentCardIdx;
    while (next === currentCardIdx) next = Math.floor(Math.random() * surpriseCards.length);
    return next;
  }
  return (currentCardIdx + step + surpriseCards.length) % surpriseCards.length;
}

function stopSurprisePlayback() {
  isSlidePlaying = false;
  surpriseAudio.pause();
  updatePlaylistUI();
}

function playTrack(idx) {
  pauseLandingAudio(false);
  initVisualizerAudio();
  currentCardIdx = (idx + surpriseCards.length) % surpriseCards.length;
  const card = surpriseCards[currentCardIdx];

  if (surpriseAudio.getAttribute('src') !== card.songSrc) {
    surpriseAudio.src = card.songSrc;
    surpriseAudio.currentTime = 0;
  }
  surpriseAudio.playbackRate = SPEEDS[speedIdx];
  isSlidePlaying = true;
  surpriseAudio.play().catch(() => {});
  updatePlaylistUI();
}

function replayCurrentTrack() {
  pauseLandingAudio(false);
  initVisualizerAudio();
  const card = surpriseCards[currentCardIdx];
  if (surpriseAudio.getAttribute('src') !== card.songSrc) surpriseAudio.src = card.songSrc;
  surpriseAudio.currentTime = 0;
  surpriseAudio.playbackRate = SPEEDS[speedIdx];
  isSlidePlaying = true;

  const fill = document.getElementById('pl-progress-fill');
  if (fill) fill.style.width = '0%';
  const curEl = document.getElementById('pl-time-current');
  if (curEl) curEl.textContent = '00:00';

  const replayBtn = document.getElementById('pl-replay-btn');
  if (replayBtn) { replayBtn.classList.remove('replaying'); void replayBtn.offsetWidth; replayBtn.classList.add('replaying'); }

  surpriseAudio.play().catch(() => {});
  updatePlaylistUI();
}

function toggleMainPlay() {
  if (isSlidePlaying) stopSurprisePlayback();
  else playTrack(currentCardIdx);
}

function syncTimelineUI() {
  const fill = document.getElementById('pl-progress-fill');
  const curEl = document.getElementById('pl-time-current');
  const durEl = document.getElementById('pl-time-duration');
  const dur = surpriseAudio.duration;
  const cur = surpriseAudio.currentTime || 0;

  if (curEl) curEl.textContent = formatTime(cur);
  if (durEl) durEl.textContent = formatTime(dur);
  if (fill) {
    const pct = Number.isFinite(dur) && dur > 0 ? Math.min(100, Math.max(0, (cur / dur) * 100)) : 0;
    fill.style.width = `${pct}%`;
  }
}

surpriseAudio.addEventListener('timeupdate', syncTimelineUI);
surpriseAudio.addEventListener('loadedmetadata', syncTimelineUI);

surpriseAudio.addEventListener('ended', () => {
  if (!isSlidePlaying) return;
  const mode = REPEAT_MODES[repeatModeIdx];
  if (mode === 'one') { replayCurrentTrack(); return; }
  if (mode === 'off' && !isShuffle && currentCardIdx === surpriseCards.length - 1) { stopSurprisePlayback(); return; }
  playTrack(getNextIndex(1));
});

function renderSurpriseModal() {
  modalCard.classList.add('surprise-mode');
  applyDynamicColors(currentCardIdx);

  const cardsHtml = surpriseCards.map((c, idx) => `
    <div class="pl-card ${idx === currentCardIdx ? 'active' : ''}" data-idx="${idx}" style="--c1:${c.c1};--c2:${c.c2};">
      <img src="${c.image}" alt="${c.shortTitle}" />
      <div class="pl-card-scrim"></div>
      <span class="pl-card-num">${String(idx + 1).padStart(2, '0')}</span>
      <div class="pl-mini-eq"><span></span><span></span><span></span></div>
      <div class="pl-card-meta">
        <div class="pl-card-title">${c.shortTitle}</div>
      </div>
    </div>
  `).join('');

  const drawerItemsHtml = surpriseCards.map((c, idx) => `
    <button type="button" class="pl-drawer-item ${idx === currentCardIdx ? 'active' : ''}" data-idx="${idx}" style="--c1:${c.c1};--c2:${c.c2};">
      <span class="pl-drawer-num">${String(idx + 1).padStart(2, '0')}</span>
      <span class="pl-drawer-name">${c.shortTitle}</span>
    </button>
  `).join('');

  const cur = surpriseCards[currentCardIdx];
  modalContent.innerHTML = `
    <div class="pl-top-zone">
      <button type="button" class="pl-drawer-btn" id="pl-drawer-open" aria-label="গান তালিকা খুলুন">☰</button>
      <div class="pl-visualizer-wrap">
        <canvas id="pl-visualizer"></canvas>
      </div>
    </div>

    <div class="pl-carousel-wrap">
      <button type="button" class="pl-nav-btn prev" id="pl-scroll-prev" aria-label="বামে স্ক্রল">‹</button>
      <div class="pl-track-row" id="pl-track-row">${cardsHtml}</div>
      <button type="button" class="pl-nav-btn next" id="pl-scroll-next" aria-label="ডানে স্ক্রল">›</button>
    </div>

    <div class="pl-dock">
      <div class="pl-dock-row">
        <div class="pl-now">
          <img class="pl-thumb" id="pl-now-thumb" src="${cur.image}" alt="${cur.shortTitle}" />
          <div>
            <div class="pl-now-title" id="pl-now-title">${cur.shortTitle}</div>
            <div class="pl-now-sub" id="pl-now-sub">${currentCardIdx + 1} / ${surpriseCards.length}</div>
          </div>
        </div>
        <div class="pl-controls">
          <button class="pl-ctrl-btn" id="pl-shuffle-btn" title="Shuffle" aria-label="শাফল">🔀</button>
          <button class="pl-ctrl-btn pl-replay-btn" id="pl-replay-btn" title="Replay (R)" aria-label="আবার চালান">↺</button>
          <button class="pl-ctrl-btn" id="pl-prev-btn" aria-label="আগের গান">⏮</button>
          <button class="pl-ctrl-btn pl-play-main" id="pl-play-main" aria-label="প্লে বা পজ">▶</button>
          <button class="pl-ctrl-btn" id="pl-next-btn" aria-label="পরের গান">⏭</button>
          <button class="pl-ctrl-btn" id="pl-repeat-btn" title="Repeat" aria-label="রিপিট">🔁<span class="pl-repeat-badge" id="pl-repeat-badge"></span></button>
          <div class="pl-vol-group">
            <button class="pl-ctrl-btn" id="pl-mute-btn" title="Mute (M)" aria-label="মিউট">🔊</button>
            <input class="pl-vol-slider" id="pl-vol-slider" type="range" min="0" max="100" value="85" aria-label="ভলিউম" />
          </div>
          <button class="pl-ctrl-btn pl-speed-btn" id="pl-speed-btn" title="Playback Speed" aria-label="স্পিড">1x</button>
        </div>
      </div>
      <div class="pl-timeline">
        <span class="pl-time" id="pl-time-current">00:00</span>
        <div class="pl-progress-track" id="pl-progress-track">
          <div class="pl-progress-fill" id="pl-progress-fill"></div>
        </div>
        <span class="pl-time" id="pl-time-duration">00:00</span>
      </div>
    </div>

    <div class="pl-drawer-backdrop" id="pl-drawer-backdrop"></div>
    <aside class="pl-drawer" id="pl-drawer" aria-label="গান তালিকা">
      <div class="pl-drawer-head">
        <div class="pl-drawer-title">গানের তালিকা (${surpriseCards.length})</div>
        <button type="button" class="pl-drawer-close" id="pl-drawer-close" aria-label="তালিকা বন্ধ করুন">✕</button>
      </div>
      <div class="pl-drawer-list">${drawerItemsHtml}</div>
    </aside>
  `;

  document.querySelectorAll('.pl-card img, #pl-now-thumb').forEach((img) => {
    img.addEventListener('error', () => img.classList.add('is-broken'), { once: true });
  });

  document.getElementById('pl-drawer-open').addEventListener('click', () => setDrawerOpen(true));
  document.getElementById('pl-drawer-close').addEventListener('click', () => setDrawerOpen(false));
  document.getElementById('pl-drawer-backdrop').addEventListener('click', () => setDrawerOpen(false));

  document.querySelectorAll('.pl-drawer-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.idx);
      setDrawerOpen(false);
      playTrack(idx);
    });
  });

  const row = document.getElementById('pl-track-row');
  document.getElementById('pl-scroll-prev').addEventListener('click', () => playTrack(getNextIndex(-1)));
  document.getElementById('pl-scroll-next').addEventListener('click', () => playTrack(getNextIndex(1)));

  let isDown = false, hasDragged = false, startX = 0, scrollLeft = 0;
  row.addEventListener('mousedown', (e) => { isDown = true; hasDragged = false; row.classList.add('dragging'); startX = e.pageX - row.offsetLeft; scrollLeft = row.scrollLeft; });
  row.addEventListener('mouseleave', () => { isDown = false; row.classList.remove('dragging'); });
  row.addEventListener('mouseup', () => { isDown = false; row.classList.remove('dragging'); setTimeout(() => { hasDragged = false; }, 0); });
  row.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - row.offsetLeft;
    if (Math.abs(x - startX) > 6) hasDragged = true;
    row.scrollLeft = scrollLeft - (x - startX) * 1.4;
  });

  document.querySelectorAll('.pl-card').forEach((el) => {
    el.addEventListener('click', () => {
      if (hasDragged) return;
      const idx = Number(el.dataset.idx);
      if (idx === currentCardIdx && isSlidePlaying) stopSurprisePlayback();
      else playTrack(idx);
    });
  });

  document.getElementById('pl-shuffle-btn').addEventListener('click', () => { isShuffle = !isShuffle; updatePlaylistUI(); });
  document.getElementById('pl-replay-btn').addEventListener('click', replayCurrentTrack);
  document.getElementById('pl-play-main').addEventListener('click', toggleMainPlay);
  document.getElementById('pl-prev-btn').addEventListener('click', () => playTrack(getNextIndex(-1)));
  document.getElementById('pl-next-btn').addEventListener('click', () => playTrack(getNextIndex(1)));
  document.getElementById('pl-repeat-btn').addEventListener('click', () => { repeatModeIdx = (repeatModeIdx + 1) % REPEAT_MODES.length; updatePlaylistUI(); });

  document.getElementById('pl-mute-btn').addEventListener('click', () => {
    if (surpriseAudio.muted || surpriseAudio.volume === 0) { surpriseAudio.muted = false; surpriseAudio.volume = lastVolume || 0.85; }
    else { lastVolume = surpriseAudio.volume; surpriseAudio.muted = true; }
    updatePlaylistUI();
  });

  document.getElementById('pl-vol-slider').addEventListener('input', (e) => {
    const v = Number(e.target.value) / 100;
    surpriseAudio.muted = v === 0;
    surpriseAudio.volume = v;
    if (v > 0) lastVolume = v;
    updatePlaylistUI();
  });

  document.getElementById('pl-speed-btn').addEventListener('click', () => {
    speedIdx = (speedIdx + 1) % SPEEDS.length;
    surpriseAudio.playbackRate = SPEEDS[speedIdx];
    updatePlaylistUI();
  });

  document.getElementById('pl-progress-track').addEventListener('click', (e) => {
    if (!Number.isFinite(surpriseAudio.duration) || surpriseAudio.duration <= 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    surpriseAudio.currentTime = ratio * surpriseAudio.duration;
    syncTimelineUI();
  });

  updatePlaylistUI();
  syncTimelineUI();
  startVisualizerLoop();
  launchHearts();
}

const overlay = document.getElementById('modal-overlay');
const modalContent = document.getElementById('modal-content');
const modalCard = document.getElementById('modal-card');
const closeBtn = document.getElementById('modal-close');

function openModal(key) {
  shouldLandingAutoplay = false;
  pauseLandingAudio(false);

  stopRain();
  stopSurprisePlayback();
  stopVisualizerLoop();
  modalCard.classList.remove('surprise-mode');
  document.getElementById('heart-burst-layer').innerHTML = '';

  if (key === 'surprise') renderSurpriseModal();
  else {
    const data = storyData[key];
    if (!data) return;
    modalContent.innerHTML = `<span class="modal-badge">${data.badge}</span><h2>${data.title}</h2>${data.html}`;
    if (data.rain) setTimeout(startRain, 120);
  }
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  setDrawerOpen(false);
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
  stopRain();
  stopSurprisePlayback();
  stopVisualizerLoop();

  shouldLandingAutoplay = true;
  if (!isBgPausedByUser) startLandingAudio(hasUserUnlockedAudio);
}

dockItems.forEach((item) => item.addEventListener('click', (e) => {
  if (item.tagName === 'A' && item.getAttribute('href')) {
    isLeavingPage = true;
    shouldLandingAutoplay = false;
    pauseLandingAudio(true);
    return;
  }
  const icon = item.querySelector('.dock-icon'), ripple = document.createElement('span');
  ripple.className = 'ripple';
  const rect = icon.getBoundingClientRect(), size = Math.max(rect.width, rect.height);
  ripple.style.width = ripple.style.height = `${size}px`;
  ripple.style.left = `${(e.clientX || (rect.left + rect.width / 2)) - rect.left - size / 2}px`;
  ripple.style.top = `${(e.clientY || (rect.top + rect.height / 2)) - rect.top - size / 2}px`;
  icon.appendChild(ripple);
  setTimeout(() => ripple.remove(), 550);
  openModal(item.dataset.modal);
}));

closeBtn.addEventListener('click', closeModal);
overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const drawer = document.getElementById('pl-drawer');
    if (drawer && drawer.classList.contains('open')) { setDrawerOpen(false); return; }
    closeModal();
  }
  if (overlay.classList.contains('open') && modalCard.classList.contains('surprise-mode')) {
    if (e.key === 'ArrowRight') playTrack(getNextIndex(1));
    if (e.key === 'ArrowLeft') playTrack(getNextIndex(-1));
    if (e.key === 'r' || e.key === 'R') replayCurrentTrack();
    if (e.key === 'm' || e.key === 'M') document.getElementById('pl-mute-btn')?.click();
    if (e.key === ' ') { e.preventDefault(); toggleMainPlay(); }
  }
});