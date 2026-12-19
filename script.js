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
  ['#ffbe76', '#ff7994'],
  ['#a29bfe', '#fd79a8'],
  ['#55efc4', '#74b9ff'],
  ['#ffeaa7', '#fab1a0'],
  ['#81ecec', '#a29bfe'],
  ['#ff9ff3', '#feca57'],
  ['#74b9ff', '#ff7675'],
  ['#f8a5c2', '#f7d794']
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
    skyCtx.fillStyle = `rgba(255, 240, 212, ${0.25 + Math.abs(Math.sin(s.alpha)) * 0.75})`; skyCtx.fill();
  }
  for (const m of motes) {
    m.y -= m.vy;
    if (m.y < -10) { m.y = skyCanvas.height + 10; m.x = Math.random() * skyCanvas.width; }
    skyCtx.beginPath(); skyCtx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
    skyCtx.fillStyle = `rgba(255, 215, 160, ${m.alpha})`; skyCtx.fill();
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
    rainCtx.strokeStyle = 'rgba(180, 210, 255, 0.25)'; rainCtx.lineWidth = 1.1; rainCtx.beginPath();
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
  const emojis = ['❤️', '💖', '💗', '✨', '💕'];
  for (let i = 0; i < 16; i++) {
    const span = document.createElement('span'); span.className = 'floating-heart';
    span.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    span.style.left = `${Math.random() * 90 + 5}%`; span.style.animationDelay = `${Math.random() * 1.4}s`;
    layer.appendChild(span);
  }
}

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

    if (distance < minDistance) {
      minDistance = distance;
      closest = item;
    }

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
  dock.addEventListener('mousemove', (e) => {
    if (isTouchDragging) return;
    applyDockWave(e.clientX);
  });
  dock.addEventListener('mouseleave', resetDockWave);

  dock.addEventListener('touchstart', (e) => {
    isTouchDragging = true;
    if (e.touches[0]) applyDockWave(e.touches[0].clientX);
  }, { passive: false });

  dock.addEventListener('touchmove', (e) => {
    if (!isTouchDragging) return;
    e.preventDefault();
    if (e.touches[0]) applyDockWave(e.touches[0].clientX);
  }, { passive: false });

  dock.addEventListener('touchend', (e) => {
    if (!isTouchDragging) return;
    isTouchDragging = false;
    const target = lastHoveredItem;
    resetDockWave();

    if (target) {
      e.preventDefault();
      target.click();
    }
  });

  dock.addEventListener('touchcancel', () => {
    isTouchDragging = false;
    resetDockWave();
  });
}

const surpriseAudio = document.getElementById('surprise-audio');
let currentCardIdx = 0;
let isSlidePlaying = false;
let visFrameId = null;
let visAudioCtx = null;
let visAnalyser = null;
let visSource = null;
let visData = null;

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
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const card = surpriseCards[currentCardIdx];
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, card.c1);
    grad.addColorStop(1, card.c2);
    ctx.fillStyle = grad;

    const bars = 42;
    const gap = 4;
    const barW = Math.max(2, (w - gap * (bars - 1) - 24) / bars);
    let hasLive = false;
    if (visAnalyser && isSlidePlaying) {
      visAnalyser.getByteFrequencyData(visData);
      hasLive = visData.some((v) => v > 2);
    }

    phase += isSlidePlaying ? 0.08 : 0.02;
    for (let i = 0; i < bars; i++) {
      let amp = 0.14;
      if (isSlidePlaying) {
        if (hasLive) {
          amp = 0.12 + (visData[i % visData.length] / 255) * 0.85;
        } else {
          amp = 0.2 + Math.abs(Math.sin(phase + i * 0.35)) * 0.55 + Math.abs(Math.cos(phase * 1.4 - i * 0.22)) * 0.2;
        }
      } else {
        amp = 0.1 + Math.abs(Math.sin(phase + i * 0.25)) * 0.08;
      }
      const bh = Math.max(4, amp * (h - 14));
      const x = 12 + i * (barW + gap);
      const y = (h - bh) / 2;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(x, y, barW, bh, 4) : ctx.rect(x, y, barW, bh);
      ctx.fill();
    }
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

function updatePlaylistUI() {
  const card = surpriseCards[currentCardIdx];
  applyDynamicColors(currentCardIdx);

  document.querySelectorAll('.pl-card').forEach((el) => {
    const i = Number(el.dataset.idx);
    el.classList.toggle('active', i === currentCardIdx);
    el.classList.toggle('playing', isSlidePlaying && i === currentCardIdx);
  });

  const thumb = document.getElementById('pl-now-thumb');
  const title = document.getElementById('pl-now-title');
  const sub = document.getElementById('pl-now-sub');
  const mainBtn = document.getElementById('pl-play-main');

  if (thumb) thumb.src = card.image;
  if (title) title.textContent = card.shortTitle;
  if (sub) sub.textContent = `ট্র্যাক ${currentCardIdx + 1} / ${surpriseCards.length}`;
  if (mainBtn) mainBtn.textContent = isSlidePlaying ? '⏸' : '▶';

  const activeCard = document.querySelector(`.pl-card[data-idx="${currentCardIdx}"]`);
  if (activeCard) {
    activeCard.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }
}

function stopSurprisePlayback() {
  isSlidePlaying = false;
  surpriseAudio.pause();
  updatePlaylistUI();
}

function playTrack(idx) {
  const bgAudio = document.getElementById('bg-loop-audio');
  if (bgAudio && !bgAudio.paused) {
    bgAudio.pause();
    const musicIcon = document.getElementById('music-icon');
    if (musicIcon) musicIcon.textContent = '▶';
  }

  initVisualizerAudio();
  currentCardIdx = (idx + surpriseCards.length) % surpriseCards.length;
  const card = surpriseCards[currentCardIdx];

  if (surpriseAudio.getAttribute('src') !== card.songSrc) {
    surpriseAudio.src = card.songSrc;
    surpriseAudio.currentTime = 0;
  }
  isSlidePlaying = true;
  surpriseAudio.play().catch(() => {});
  updatePlaylistUI();
}

function toggleMainPlay() {
  if (isSlidePlaying) {
    stopSurprisePlayback();
  } else {
    playTrack(currentCardIdx);
  }
}

surpriseAudio.addEventListener('timeupdate', () => {
  const fill = document.getElementById('pl-progress-fill');
  if (!fill || !surpriseAudio.duration || isNaN(surpriseAudio.duration)) return;
  const pct = Math.min(100, Math.max(0, (surpriseAudio.currentTime / surpriseAudio.duration) * 100));
  fill.style.width = `${pct}%`;
});

surpriseAudio.addEventListener('ended', () => {
  if (!isSlidePlaying) return;
  playTrack((currentCardIdx + 1) % surpriseCards.length);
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

  const cur = surpriseCards[currentCardIdx];
  modalContent.innerHTML = `
    <div class="pl-header">
      <div>
        <div class="pl-header-title">আফরিনের জন্য সারপ্রাইজ</div>
        <div class="pl-header-sub">মোট ${surpriseCards.length}টি ভালোবাসার গান</div>
      </div>
    </div>

    <div class="pl-visualizer-wrap">
      <canvas id="pl-visualizer"></canvas>
    </div>

    <div class="pl-carousel-wrap">
      <button class="pl-nav-btn prev" id="pl-scroll-prev" aria-label="বামে স্ক্রল">‹</button>
      <div class="pl-track-row" id="pl-track-row">${cardsHtml}</div>
      <button class="pl-nav-btn next" id="pl-scroll-next" aria-label="ডানে স্ক্রল">›</button>
    </div>

    <div class="pl-dock">
      <div class="pl-dock-row">
        <div class="pl-now">
          <img class="pl-thumb" id="pl-now-thumb" src="${cur.image}" alt="${cur.shortTitle}" />
          <div>
            <div class="pl-now-title" id="pl-now-title">${cur.shortTitle}</div>
            <div class="pl-now-sub" id="pl-now-sub">ট্র্যাক ${currentCardIdx + 1} / ${surpriseCards.length}</div>
          </div>
        </div>
        <div class="pl-controls">
          <button class="pl-ctrl-btn" id="pl-prev-btn" aria-label="আগের গান">⏮</button>
          <button class="pl-ctrl-btn pl-play-main" id="pl-play-main" aria-label="প্লে বা পজ">▶</button>
          <button class="pl-ctrl-btn" id="pl-next-btn" aria-label="পরের গান">⏭</button>
        </div>
      </div>
      <div class="pl-progress-track" id="pl-progress-track">
        <div class="pl-progress-fill" id="pl-progress-fill"></div>
      </div>
    </div>
  `;

  const row = document.getElementById('pl-track-row');
  document.getElementById('pl-scroll-prev').addEventListener('click', () => row.scrollBy({ left: -240, behavior: 'smooth' }));
  document.getElementById('pl-scroll-next').addEventListener('click', () => row.scrollBy({ left: 240, behavior: 'smooth' }));

  document.querySelectorAll('.pl-card').forEach((el) => {
    el.addEventListener('click', () => {
      const idx = Number(el.dataset.idx);
      if (idx === currentCardIdx && isSlidePlaying) stopSurprisePlayback();
      else playTrack(idx);
    });
  });

  document.getElementById('pl-play-main').addEventListener('click', toggleMainPlay);
  document.getElementById('pl-prev-btn').addEventListener('click', () => playTrack(currentCardIdx - 1));
  document.getElementById('pl-next-btn').addEventListener('click', () => playTrack(currentCardIdx + 1));

  document.getElementById('pl-progress-track').addEventListener('click', (e) => {
    if (!surpriseAudio.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    surpriseAudio.currentTime = ratio * surpriseAudio.duration;
  });

  let isDown = false, startX = 0, scrollLeft = 0;
  row.addEventListener('mousedown', (e) => { isDown = true; row.classList.add('dragging'); startX = e.pageX - row.offsetLeft; scrollLeft = row.scrollLeft; });
  row.addEventListener('mouseleave', () => { isDown = false; row.classList.remove('dragging'); });
  row.addEventListener('mouseup', () => { isDown = false; row.classList.remove('dragging'); });
  row.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - row.offsetLeft;
    row.scrollLeft = scrollLeft - (x - startX) * 1.4;
  });

  startVisualizerLoop();
  launchHearts();
}

const overlay = document.getElementById('modal-overlay');
const modalContent = document.getElementById('modal-content');
const modalCard = document.getElementById('modal-card');
const closeBtn = document.getElementById('modal-close');

function openModal(key) {
  stopRain();
  stopSurprisePlayback();
  stopVisualizerLoop();
  modalCard.classList.remove('surprise-mode');
  document.getElementById('heart-burst-layer').innerHTML = '';

  if (key === 'surprise') {
    renderSurpriseModal();
  } else {
    const data = storyData[key];
    if (!data) return;
    modalContent.innerHTML = `<span class="modal-badge">${data.badge}</span><h2>${data.title}</h2>${data.html}`;
    if (data.rain) setTimeout(startRain, 120);
  }
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
  stopRain();
  stopSurprisePlayback();
  stopVisualizerLoop();
}

dockItems.forEach((item) => item.addEventListener('click', (e) => {
  if (item.tagName === 'A' && item.getAttribute('href')) {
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
  if (e.key === 'Escape') closeModal();
  if (overlay.classList.contains('open') && modalCard.classList.contains('surprise-mode')) {
    if (e.key === 'ArrowRight') playTrack(currentCardIdx + 1);
    if (e.key === 'ArrowLeft') playTrack(currentCardIdx - 1);
    if (e.key === ' ') { e.preventDefault(); toggleMainPlay(); }
  }
});