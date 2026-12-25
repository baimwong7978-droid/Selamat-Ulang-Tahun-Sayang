// ==========================================
// 1. PENGATURAN & KONTEN
// ==========================================
const CONFIG = {
  pin: "111126",
  recipientLabel: "Kamu",
  senderLabel: "Aku",
  dateLabel: "19 Februari 2026",
  heroTitle: "Selamat Ulang Tahun",
  heroSubtitle: "Semoga hari ini penuh hal baik, tawa, dan momen berkesan yang selalu kamu harapkan.",
  bgmUrl: "sound/backsound.mp4",
  bgmVolume: 1.00,
  letterParagraphs: [
    "Selamat ulang tahun! Semoga di hari spesial ini kamu dikelilingi suasana yang hangat dan menyenangkan.",
    "Terima kasih atas obrolan, tawa, dan cerita seru yang sudah terukir. Semoga setiap langkah dan rencana yang kamu jalani ke depan selalu diberi kemudahan.",
    "Tetap jaga kesehatan dan terus semangat mengejar hal-hal yang kamu sukai."
  ]
};

const FLOWER_MESSAGES = [
  { emoji: "🌹", name: "Mawar", text: "Semoga hari-harimu selalu dipenuhi semangat dan hal baik." },
  { emoji: "🌷", name: "Tulip", text: "Semoga setiap pagi yang kamu mulai terasa ringan dan cerah." },
  { emoji: "🌸", name: "Sakura", text: "Semoga selalu ada cerita manis yang bikin kamu tersenyum." },
  { emoji: "🌻", name: "Matahari", text: "Semoga energi positifmu terus bertumbuh di usia yang baru." },
  { emoji: "💐", name: "Buket", text: "Selamat merayakan hari ulang tahunmu dengan penuh kebahagiaan!" }
];

const MEMORIES = [
  {
    photo: "img/image1.jpeg",
    emoji: "☕",
    caption: "pagi yang ceria",
    date: "04/10/26",
    rot: "-2.5deg"
  },
  {
    photo: "img/image2.jpeg",
    emoji: "🌇",
    caption: "Cerita santai sambil ngopi",
    date: "08/12/26",
    rot: "2deg"
  },
  {
    photo: "img/image3.jpeg",
    emoji: "🎂",
    caption: "Perayaan hari spesial",
    date: "11/11/26",
    rot: "-1.5deg"
  }
];

const STORY_TIMELINE = [
  { date: "Awal", title: "Mulai Saling Kenal", desc: "Awal mula bertukar cerita dan obrolan seru." },
  { date: "Proses", title: "Banyak Cerita Baru", desc: "Melewati berbagai hari dengan tawa dan dukungan." },
  { date: "Sekarang", title: "Ulang Tahun", desc: "Merayakan momen bertambahnya usia dan harapan baru." }
];

const PLAYLIST = [
  {
    title: "Tunggu Aku Di Jakarta",
    artist: "sheila on 7",
    src: "sound/tunggu aku di jakartamu.mp4"
  },
  {
    title: "About To You",
    artist: "The 1975",
    src: "sound/about you.mp4"
  },
  {
    title: "Flashlight",
    artist: "Jessie J",
    src: "sound/flashlight.mp4"
  }
];

const GRATEFUL_REASONS = [
  "Selalu ada cerita seru dan obrolan yang menyegarkan.",
  "Tawa dan canda yang bikin suasana jadi lebih hidup.",
  "Semangat dan cara pandang positif dalam menghadapi hari.",
  "Perhatian kecil yang selalu terasa berarti.",
  "Momen kebersamaan yang bikin hari-hari makin berkesan."
];

// ==========================================
// 2. MUSIK LATAR (BACKGROUND MUSIC)
// ==========================================
const bgmAudio = document.getElementById("bgm");
const bgmBtn = document.getElementById("bgm-toggle");
let audioCtx = null;
let bgmStarted = false;
let synthLoopTimer = null;

if (bgmAudio && CONFIG.bgmUrl) {
  bgmAudio.src = CONFIG.bgmUrl;
  bgmAudio.volume = CONFIG.bgmVolume;
}

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

function updateBgmButton(isPlaying) {
  if (!bgmBtn) return;
  bgmBtn.classList.toggle("playing", isPlaying);
  bgmBtn.textContent = isPlaying ? "🔊" : "🔇";
}

function startAmbientSynthLoop() {
  if (synthLoopTimer) return;
  const chordNotes = [261.63, 329.63, 392.00, 493.88];
  let step = 0;

  const playSoftNote = () => {
    const ctx = getAudioContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = chordNotes[step % chordNotes.length];
    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0.0008, now);
    gain.gain.exponentialRampToValueAtTime(0.03, now + 0.25);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.8);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 1.85);
    step++;
  };

  playSoftNote();
  synthLoopTimer = setInterval(playSoftNote, 1300);
}

function stopAmbientSynthLoop() {
  if (synthLoopTimer) {
    clearInterval(synthLoopTimer);
    synthLoopTimer = null;
  }
}

function startBgmOnInteraction() {
  if (bgmStarted) return;
  bgmStarted = true;

  if (CONFIG.bgmUrl && bgmAudio) {
    bgmAudio
      .play()
      .then(() => updateBgmButton(true))
      .catch(() => {
        startAmbientSynthLoop();
        updateBgmButton(true);
      });
  } else {
    startAmbientSynthLoop();
    updateBgmButton(true);
  }
}

function toggleBgm() {
  if (CONFIG.bgmUrl && bgmAudio && bgmAudio.src) {
    if (bgmAudio.paused) {
      bgmAudio.play().then(() => updateBgmButton(true)).catch(() => {});
    } else {
      bgmAudio.pause();
      updateBgmButton(false);
    }
    return;
  }

  if (synthLoopTimer) {
    stopAmbientSynthLoop();
    updateBgmButton(false);
  } else {
    startAmbientSynthLoop();
    updateBgmButton(true);
  }
}

// ==========================================
// 3. LOGIKA APLIKASI
// ==========================================
let enteredPin = "";
const pinDotsEl = document.getElementById("pin-dots");
const keypadEl = document.getElementById("keypad");
const pinErrorEl = document.getElementById("pin-error");

const lockHintEl = document.getElementById("lock-hint-text");
if (lockHintEl && CONFIG.pinHint) {
  lockHintEl.textContent = CONFIG.pinHint;
}
document.getElementById("hero-date").textContent = CONFIG.dateLabel;
document.getElementById("hero-title").textContent = `${CONFIG.heroTitle}, ${CONFIG.recipientLabel}`;
document.getElementById("hero-subtitle").textContent = CONFIG.heroSubtitle;
updateBgmButton(false);

// Render PIN dots
for (let i = 0; i < CONFIG.pin.length; i++) {
  const dot = document.createElement("div");
  dot.className = "pin-dot";
  pinDotsEl.appendChild(dot);
}

// Render Keypad
["1", "2", "3", "4", "5", "6", "7", "8", "9", "C", "0", "⌫"].forEach((k) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "key-btn" + (isNaN(k) ? " ghost" : "");
  btn.textContent = k;
  btn.onclick = () => {
    startBgmOnInteraction();
    handleKey(k);
  };
  keypadEl.appendChild(btn);
});

function handleKey(key) {
  pinErrorEl.textContent = "";
  if (key === "C") {
    enteredPin = "";
  } else if (key === "⌫") {
    enteredPin = enteredPin.slice(0, -1);
  } else if (enteredPin.length < CONFIG.pin.length) {
    enteredPin += key;
  }

  updateDots();

  if (enteredPin.length === CONFIG.pin.length) {
    if (enteredPin === CONFIG.pin) {
      setTimeout(() => {
        document.getElementById("lock-screen").classList.remove("active");
        document.getElementById("gift-screen").classList.add("active");
      }, 200);
    } else {
      pinDotsEl.classList.add("shake");
      pinErrorEl.textContent = "PIN belum tepat, coba lagi.";
      setTimeout(() => {
        pinDotsEl.classList.remove("shake");
        enteredPin = "";
        updateDots();
      }, 400);
    }
  }
}

function updateDots() {
  [...pinDotsEl.children].forEach((dot, idx) => {
    dot.classList.toggle("filled", idx < enteredPin.length);
  });
}

function openGift() {
  startBgmOnInteraction();
  const wrapper = document.getElementById("gift-wrapper");
  if (wrapper.classList.contains("open")) return;
  wrapper.classList.add("open");
  launchConfetti();
  setTimeout(() => {
    document.getElementById("gift-screen").classList.remove("active");
    document.getElementById("main-screen").classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 900);
}

// Render Bouquet
const bouquetGrid = document.getElementById("bouquet-grid");
const flowerMsg = document.getElementById("flower-message");
FLOWER_MESSAGES.forEach((f) => {
  const card = document.createElement("div");
  card.className = "flower-card";
  card.innerHTML = `<span class="flower-emoji">${f.emoji}</span><span class="flower-name">${f.name}</span>`;
  card.onclick = () => {
    flowerMsg.textContent = `"${f.text}"`;
  };
  bouquetGrid.appendChild(card);
});

// Render Letter
const letterEl = document.getElementById("letter-content");
letterEl.innerHTML =
  CONFIG.letterParagraphs.map((p) => `<p>${p}</p>`).join("") +
  `<div class="letter-sign">— ${CONFIG.senderLabel}</div>`;

// Render Polaroids
const polaroidGrid = document.getElementById("polaroid-grid");
MEMORIES.forEach((m) => {
  const div = document.createElement("div");
  div.className = "polaroid";
  div.style.setProperty("--rot", m.rot);

  const fallbackEmoji = m.emoji || "📷";
  const mediaHtml = m.photo
    ? `<img src="${m.photo}" alt="${m.caption}" loading="lazy" onerror="this.remove(); this.parentElement.textContent='${fallbackEmoji}';" />`
    : fallbackEmoji;

  div.innerHTML = `
    <div class="polaroid-img">${mediaHtml}</div>
    <div class="polaroid-caption">${m.caption}</div>
    <div class="polaroid-date">${m.date}</div>
  `;
  polaroidGrid.appendChild(div);
});

// Render Timeline
const timelineEl = document.getElementById("timeline-list");
STORY_TIMELINE.forEach((item) => {
  const div = document.createElement("div");
  div.className = "timeline-item";
  div.innerHTML = `<div class="timeline-date">${item.date}</div><h3>${item.title}</h3><p>${item.desc}</p>`;
  timelineEl.appendChild(div);
});

// Render Playlist
const playlistEl = document.getElementById("playlist-list");
const trackPlayer = new Audio();
let activeCard = null;

function resetAllTrackButtons() {
  document.querySelectorAll(".track-card").forEach((c) => c.classList.remove("playing"));
  document.querySelectorAll(".track-card .play-btn").forEach((b) => {
    b.textContent = "▶";
  });
}

function toggleTrack(track, cardEl, btnEl) {
  if (!track.src) {
    btnEl.textContent = "!";
    return;
  }

  const isSameTrack = activeCard === cardEl;

  if (isSameTrack && !trackPlayer.paused) {
    trackPlayer.pause();
    cardEl.classList.remove("playing");
    btnEl.textContent = "▶";
    return;
  }

  resetAllTrackButtons();

  if (!isSameTrack) {
    trackPlayer.src = track.src;
    trackPlayer.currentTime = 0;
  }

  if (bgmAudio && !bgmAudio.paused) {
    bgmAudio.pause();
    updateBgmButton(false);
  }
  stopAmbientSynthLoop();

  trackPlayer
    .play()
    .then(() => {
      activeCard = cardEl;
      cardEl.classList.add("playing");
      btnEl.textContent = "⏸";
    })
    .catch(() => {
      btnEl.textContent = "▶";
    });
}

trackPlayer.addEventListener("ended", () => {
  resetAllTrackButtons();
  activeCard = null;
});

PLAYLIST.forEach((t) => {
  const card = document.createElement("div");
  card.className = "track-card";
  card.innerHTML = `
    <div class="track-info"><h4>${t.title}</h4><p>${t.artist}</p></div>
    <button type="button" class="play-btn">▶</button>
  `;
  const btn = card.querySelector(".play-btn");
  card.onclick = () => toggleTrack(t, card, btn);
  playlistEl.appendChild(card);
});

// Grateful Jar
let lastReasonIdx = -1;
function pickReason() {
  let idx;
  do {
    idx = Math.floor(Math.random() * GRATEFUL_REASONS.length);
  } while (idx === lastReasonIdx && GRATEFUL_REASONS.length > 1);
  lastReasonIdx = idx;
  document.getElementById("jar-note").textContent = `"${GRATEFUL_REASONS[idx]}"`;
}

// Confetti Burst
function launchConfetti() {
  const colors = ["#e06c88", "#f7c6d0", "#fff4ec", "#a83256", "#ffd166"];
  for (let i = 0; i < 60; i++) {
    const c = document.createElement("div");
    c.className = "confetti";
    c.style.left = Math.random() * 100 + "vw";
    c.style.background = colors[Math.floor(Math.random() * colors.length)];
    c.style.animationDuration = (2.2 + Math.random() * 2) + "s";
    c.style.opacity = Math.random() * 0.9 + 0.1;
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 4500);
  }
}

// Ambient Canvas Particles
const canvas = document.getElementById("ambient-canvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

for (let i = 0; i < 36; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2.2 + 0.8,
    dy: Math.random() * 0.4 + 0.15,
    a: Math.random() * 0.45 + 0.15
  });
}

function animateAmbient() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p) => {
    p.y -= p.dy;
    if (p.y < -10) {
      p.y = canvas.height + 10;
      p.x = Math.random() * canvas.width;
    }
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(247, 198, 208, ${p.a})`;
    ctx.fill();
  });
  requestAnimationFrame(animateAmbient);
}
animateAmbient();
