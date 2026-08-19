/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║         NAVARASA SPIN CHALLENGE — script.js                  ║
 * ╠══════════════════════════════════════════════════════════════╣
 * ║  HOW TO CONFIGURE YOUR VIDEO FILES                           ║
 * ║  ──────────────────────────────────────────────────────────  ║
 * ║  1. Create a folder called  "vid"  next to index.html.       ║
 * ║  2. Name your clips:  1.mp4 · 2.mp4 · … · 7.mp4            ║
 * ║     (or whatever extension you use — see VIDEO_EXT below)    ║
 * ║  3. Three easy-to-find constants at the top let you change:  ║
 * ║       VIDEO_FOLDER  — the subfolder name                     ║
 * ║       VIDEO_EXT     — file extension  (.mp4 / .mov / .mkv…) ║
 * ║       VIDEO_COUNT   — how many videos (currently 30)         ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

"use strict";

/* ════════════════════════════════════════════════════════════════
   ▶  USER CONFIGURATION — edit these three constants as needed
   ════════════════════════════════════════════════════════════════ */

/** Folder that holds your video files, relative to index.html. */
const VIDEO_FOLDER = "./vid/";

/**
 * File extension for your videos.
 * Change to  ".mov"  or  ".mkv"  or  ".webm"  etc. if needed.
 * The <source> element's  type  attribute is also updated automatically.
 */
const VIDEO_EXT = ".mp4";

/** Total number of videos — must match the segments on Wheel 1. */
const VIDEO_COUNT = 30;

/* ════════════════════════════════════════════════════════════════
   MIME-TYPE MAP (used to set the <source type="…"> correctly)
   Add more entries if you need other formats.
   ════════════════════════════════════════════════════════════════ */
const MIME_TYPES = {
  ".mp4":  "video/mp4",
  ".mov":  "video/quicktime",
  ".mkv":  "video/x-matroska",
  ".webm": "video/webm",
  ".avi":  "video/x-msvideo",
  ".ogv":  "video/ogg",
};

/**
 * Builds the full src path for a given video number (1-based).
 * Example: videoPath(3)  →  "./vid/3.mp4"
 */
function videoPath(n) {
  return `${VIDEO_FOLDER}${n}${VIDEO_EXT}`;
}

/* ════════════════════════════════════════════════════════════════
   NAVARASA DATA
   Each entry has a name, English meaning, and a representative colour.
   ════════════════════════════════════════════════════════════════ */
const NAVARASAS = [
  { name: "Sringaram",  meaning: "Love & Beauty",       color: "#FF69B4" },
  { name: "Hasyam",     meaning: "Laughter & Comedy",   color: "#FFD700" },
  { name: "Roudram",    meaning: "Anger",                color: "#DC143C" },
  { name: "Karunyam",   meaning: "Compassion & Sorrow", color: "#4169E1" },
  { name: "Bhibatsam",  meaning: "Disgust",              color: "#6B8E23" },
  { name: "Bhayanakam", meaning: "Horror & Fear",        color: "#6A0DAD" },
  { name: "Veeram",     meaning: "Courage & Heroism",   color: "#FF8C00" },
  { name: "Adbhutam",   meaning: "Wonder & Surprise",   color: "#00CED1" },
  { name: "Shantham",   meaning: "Peace & Tranquility", color: "#3CB371" },
];

/* ════════════════════════════════════════════════════════════════
   COLOUR PALETTES FOR WHEELS
   ════════════════════════════════════════════════════════════════ */

/** One colour per video segment (30 vivid festival colours). */
const VIDEO_COLORS = [
  "#FF4500", // Video 1  — orange-red
  "#FF8C00", // Video 2  — dark orange
  "#FFD700", // Video 3  — gold
  "#DC143C", // Video 4  — crimson
  "#8B00FF", // Video 5  — violet
  "#00CED1", // Video 6  — dark turquoise
  "#2E8B57", // Video 7  — sea green
  "#FF1493", // Video 8  — deep pink
  "#1E90FF", // Video 9  — dodger blue
  "#FF6347", // Video 10 — tomato
  "#9400D3", // Video 11 — dark violet
  "#00FA9A", // Video 12 — medium spring green
  "#FF69B4", // Video 13 — hot pink
  "#4169E1", // Video 14 — royal blue
  "#FFA500", // Video 15 — orange
  "#32CD32", // Video 16 — lime green
  "#C71585", // Video 17 — medium violet-red
  "#00BFFF", // Video 18 — deep sky blue
  "#FF4081", // Video 19 — pink accent
  "#7FFF00", // Video 20 — chartreuse
  "#8B0000", // Video 21 — dark red
  "#40E0D0", // Video 22 — turquoise
  "#FF7518", // Video 23 — saffron
  "#6A0DAD", // Video 24 — purple
  "#ADFF2F", // Video 25 — green-yellow
  "#E91E63", // Video 26 — pink
  "#00897B", // Video 27 — teal
  "#F57F17", // Video 28 — amber dark
  "#AB47BC", // Video 29 — medium purple
  "#D32F2F", // Video 30 — deep red
];

/** Navarasa colours are pulled from NAVARASAS[i].color above. */
const RASA_COLORS = NAVARASAS.map(r => r.color);

/* ════════════════════════════════════════════════════════════════
   ANIMATION CONSTANTS
   ════════════════════════════════════════════════════════════════ */

/**
 * Spin duration in milliseconds.
 * ⚠ This MUST match the `transition: transform Xs …` value in style.css.
 * If you change one, change both.
 */
const SPIN_DURATION = 5000; // 5 seconds

/* ════════════════════════════════════════════════════════════════
   DOM REFERENCES
   ════════════════════════════════════════════════════════════════ */
const cvVideo       = document.getElementById("cv-video");
const cvRasa        = document.getElementById("cv-rasa");
const btnVideo      = document.getElementById("btn-video");
const btnRasa       = document.getElementById("btn-rasa");
const btnReset      = document.getElementById("btn-reset");
const videoSection  = document.getElementById("video-section");
const player        = document.getElementById("player");
const playerSrc     = document.getElementById("player-src");
const vidLabel      = document.getElementById("vid-label");
const rasaSection   = document.getElementById("rasa-section");
const rasaCard      = document.getElementById("rasa-card");
const rasaName      = document.getElementById("rasa-name");
const rasaMeaning   = document.getElementById("rasa-meaning");
const msgVideo      = document.getElementById("msg-video");
const msgRasa       = document.getElementById("msg-rasa");
const fxCanvas      = document.getElementById("fx-canvas");
const stepEls       = [
  document.getElementById("s1"),
  document.getElementById("s2"),
  document.getElementById("s3"),
  document.getElementById("s4"),
];

const ctxV = cvVideo.getContext("2d");
const ctxR = cvRasa.getContext("2d");

/* ════════════════════════════════════════════════════════════════
   STATE
   ════════════════════════════════════════════════════════════════ */
let videoDeg  = 0;   // cumulative CSS rotation degrees for Video Wheel
let rasaDeg   = 0;   // cumulative CSS rotation degrees for Navarasa Wheel
let isSpinning = false; // prevents double-tapping during animation

/* ════════════════════════════════════════════════════════════════
   FLOATING PARTICLE BACKGROUND
   Symbols drift upward like festival lanterns / embers.
   ════════════════════════════════════════════════════════════════ */
(function initParticles() {
  const ctx = fxCanvas.getContext("2d");
  let W, H, particles;
  const SYMBOLS = ["✦","✧","❋","ॐ","◆","✿","🌸","⭐","🪔","🌺","🔱","💫"];

  function resize() {
    W = fxCanvas.width  = window.innerWidth;
    H = fxCanvas.height = window.innerHeight;
  }

  function newParticle() {
    return {
      x:      Math.random() * W,
      y:      H + 20,
      size:   Math.random() * 18 + 8,
      speed:  Math.random() * 0.55 + 0.18,
      drift:  (Math.random() - 0.5) * 0.35,
      alpha:  Math.random() * 0.45 + 0.2,
      fade:   Math.random() * 0.0007 + 0.0003,
      symbol: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
      hue:    Math.random() * 60 + 15,   // warm gold-saffron range
    };
  }

  function init() {
    const count = Math.min(55, Math.floor(W / 24));
    particles = Array.from({ length: count }, () => {
      const p = newParticle();
      p.y = Math.random() * H;  // scatter on load so screen isn't empty
      return p;
    });
  }

  function tick() {
    ctx.clearRect(0, 0, W, H);
    for (const p of particles) {
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle   = `hsl(${p.hue}, 100%, 65%)`;
      ctx.font        = `${p.size}px serif`;
      ctx.fillText(p.symbol, p.x, p.y);
      p.y     -= p.speed;
      p.x     += p.drift;
      p.alpha -= p.fade;
      if (p.y < -30 || p.alpha <= 0) Object.assign(p, newParticle());
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(tick);
  }

  window.addEventListener("resize", () => { resize(); init(); });
  resize();
  init();
  tick();
})();

/* ════════════════════════════════════════════════════════════════
   WHEEL DRAWING
   Draws all segments with fill, border, and radial text label.
   ════════════════════════════════════════════════════════════════ */

/**
 * @param {CanvasRenderingContext2D} ctx
 * @param {number}   size    – canvas width/height (square canvas assumed)
 * @param {string[]} labels  – one label string per segment
 * @param {string[]} colors  – one hex/rgb color per segment
 */
function drawWheel(ctx, size, labels, colors) {
  const R   = size / 2;
  const N   = labels.length;
  const arc = (2 * Math.PI) / N;

  ctx.clearRect(0, 0, size, size);

  for (let i = 0; i < N; i++) {
    const a0 = i * arc;
    const a1 = a0 + arc;

    /* Segment fill */
    ctx.beginPath();
    ctx.moveTo(R, R);
    ctx.arc(R, R, R - 4, a0, a1);
    ctx.closePath();
    ctx.fillStyle = colors[i % colors.length];
    ctx.fill();

    /* Segment border */
    ctx.strokeStyle = "rgba(255,255,255,0.3)";
    ctx.lineWidth   = 1.8;
    ctx.stroke();

    /* Radial label */
    ctx.save();
    ctx.translate(R, R);
    ctx.rotate(a0 + arc / 2);

    // Font size scales with number of segments to avoid overlap
    const fs = N <= 9 ? 15 : N <= 16 ? 13 : 11;
    ctx.font         = `bold ${fs}px Poppins, sans-serif`;
    ctx.fillStyle    = "#FFFFFF";
    ctx.textAlign    = "right";
    ctx.textBaseline = "middle";
    ctx.shadowColor  = "rgba(0,0,0,0.8)";
    ctx.shadowBlur   = 5;

    // Nudge text inward from the rim
    const tr = R * (N <= 9 ? 0.72 : 0.78);
    ctx.fillText(labels[i], tr, 0);
    ctx.restore();
  }
}

/* ── Build label arrays ── */
// Wheel 1: "Video 1" … "Video 7"
const videoLabels = Array.from({ length: VIDEO_COUNT }, (_, i) => `Video ${i + 1}`);

// Wheel 2: Navarasa names
const rasaLabels = NAVARASAS.map(r => r.name);

/* Initial renders */
drawWheel(ctxV, cvVideo.width, videoLabels, VIDEO_COLORS);
drawWheel(ctxR, cvRasa.width,  rasaLabels,  RASA_COLORS);

/* ════════════════════════════════════════════════════════════════
   STEP TRACKER HELPER
   ════════════════════════════════════════════════════════════════ */
function setStep(active /* 0-based index, or -1 to reset all */) {
  stepEls.forEach((el, i) => {
    el.classList.toggle("active", i === active);
    el.classList.toggle("done",   i < active);
  });
}

/* ════════════════════════════════════════════════════════════════
   CONFETTI HELPERS
   ════════════════════════════════════════════════════════════════ */
function burstSmall() {
  confetti({
    particleCount: 130,
    spread: 90,
    origin: { y: 0.55 },
    colors: ["#FFD700","#FF7518","#DC143C","#FF69B4","#00CED1","#8B00FF"],
  });
}

function burstBig() {
  const end  = Date.now() + 3800;
  const cols = ["#FFD700","#FF7518","#FF4500","#DC143C","#FF1493","#8B00FF","#00CED1"];
  (function frame() {
    confetti({ particleCount: 14, angle: 60,  spread: 58, origin: { x: 0   }, colors: cols });
    confetti({ particleCount: 14, angle: 120, spread: 58, origin: { x: 1   }, colors: cols });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}

/* ════════════════════════════════════════════════════════════════
   SPIN CORE FUNCTION
   Uses CSS transition (set on canvas in style.css) for smooth
   deceleration. The winning segment is calculated geometrically
   after the animation completes.
   ════════════════════════════════════════════════════════════════ */

/**
 * Spins a wheel canvas and calls onDone(winnerIndex, newCumulativeDeg).
 *
 * @param {HTMLCanvasElement} canvas
 * @param {number} currentDeg   – total degrees the wheel has rotated so far
 * @param {number} segCount     – number of segments
 * @param {function} onDone     – callback when spin settles
 * @returns {number} new cumulative degrees (store this back in state)
 */
function spinWheel(canvas, currentDeg, segCount, onDone) {
  // Pick 7–12 full extra revolutions so it feels satisfying
  const fullSpins   = (Math.floor(Math.random() * 6) + 7) * 360;
  // Land on a random segment, slightly off-centre for realism
  const sliceDeg    = 360 / segCount;
  const targetSlice = Math.floor(Math.random() * segCount);
  const jitter      = (Math.random() * 0.7 - 0.35) * sliceDeg; // ±35% of slice
  const newDeg      = currentDeg + fullSpins + targetSlice * sliceDeg + jitter;

  // Kick off the CSS transition
  canvas.style.transform = `rotate(${newDeg}deg)`;

  // After the CSS transition finishes, figure out the winning segment.
  // The pointer pin sits at the TOP (12 o'clock).
  // Canvas 0 ° = 3 o'clock, so the pointer maps to 270° in canvas space.
  setTimeout(() => {
    const normalized   = ((newDeg % 360) + 360) % 360;   // keep in 0–360
    const pointerAngle = (270 - normalized + 360) % 360;  // map pointer to canvas angle
    const winnerIdx    = Math.floor(pointerAngle / sliceDeg) % segCount;
    onDone(winnerIdx, newDeg);
  }, SPIN_DURATION);

  return newDeg; // caller should save this value
}

/* ════════════════════════════════════════════════════════════════
   EVENT — SPIN VIDEO WHEEL
   ════════════════════════════════════════════════════════════════ */
btnVideo.addEventListener("click", () => {
  if (isSpinning) return;
  isSpinning = true;

  // Disable both spin buttons during animation
  btnVideo.disabled = true;
  btnRasa.disabled  = true;

  // Clear previous results
  videoSection.classList.add("hidden");
  rasaSection.classList.add("hidden");
  player.pause();
  playerSrc.src = "";
  player.load();

  msgVideo.textContent = "Spinning…";
  setStep(0);

  videoDeg = spinWheel(cvVideo, videoDeg, VIDEO_COUNT, (winIdx, newDeg) => {
    videoDeg   = newDeg;
    isSpinning = false;

    // winIdx is 0-based; video files are named 1.mp4, 2.mp4 …
    const videoNumber = winIdx + 1;

    /* ── Update the video player ──
       videoPath() uses VIDEO_FOLDER and VIDEO_EXT (set at the top of this file).
       To swap to .mov files, just change  VIDEO_EXT = ".mov"  above.         */
    playerSrc.setAttribute("src",  videoPath(videoNumber));
    playerSrc.setAttribute("type", MIME_TYPES[VIDEO_EXT] || "video/mp4");
    player.load();

    vidLabel.textContent = `Video ${videoNumber}`;
    videoSection.classList.remove("hidden");
    videoSection.scrollIntoView({ behavior: "smooth", block: "center" });

    msgVideo.textContent = `🎬 Landed on Video ${videoNumber}!`;
    msgRasa.textContent  = "Now spin for your Navarasa!";

    // Allow both buttons again — player can re-spin or move to Navarasa wheel
    btnVideo.disabled = false;
    btnRasa.disabled  = false;

    setStep(1);
    burstSmall();
  });
});

/* ════════════════════════════════════════════════════════════════
   EVENT — SPIN NAVARASA WHEEL
   ════════════════════════════════════════════════════════════════ */
btnRasa.addEventListener("click", () => {
  if (isSpinning) return;
  isSpinning = true;

  btnVideo.disabled = true;
  btnRasa.disabled  = true;
  rasaSection.classList.add("hidden");

  msgRasa.textContent = "Spinning…";
  setStep(2);

  rasaDeg = spinWheel(cvRasa, rasaDeg, NAVARASAS.length, (winIdx, newDeg) => {
    rasaDeg    = newDeg;
    isSpinning = false;

    const rasa = NAVARASAS[winIdx];

    // Populate banner
    rasaName.textContent    = rasa.name;
    rasaMeaning.textContent = rasa.meaning;

    // Tint the card border and glow to that Navarasa's colour
    rasaCard.style.borderColor = rasa.color;
    rasaCard.style.boxShadow   =
      `0 0 55px ${rasa.color}99, 0 0 110px ${rasa.color}44, inset 0 0 60px rgba(0,0,0,0.3)`;

    rasaSection.classList.remove("hidden");
    rasaSection.scrollIntoView({ behavior: "smooth", block: "center" });

    msgRasa.textContent = `🎭 Your Navarasa: ${rasa.name}!`;

    setStep(3);
    burstBig();

    // Lock spin buttons until reset (one Navarasa per round)
    // Remove this block if you want players to be able to re-spin
  });
});

/* ════════════════════════════════════════════════════════════════
   EVENT — RESET GAME
   Clears all results so the next player can start fresh.
   The wheels stay at their last position (no visual snap-back).
   ════════════════════════════════════════════════════════════════ */
btnReset.addEventListener("click", () => {
  // Stop video playback
  player.pause();
  playerSrc.src = "";
  player.load();

  // Hide result panels
  videoSection.classList.add("hidden");
  rasaSection.classList.add("hidden");

  // Clear dynamic styles on the Navarasa card
  rasaCard.style.borderColor = "";
  rasaCard.style.boxShadow   = "";
  rasaName.textContent       = "—";
  rasaMeaning.textContent    = "—";

  // Re-enable the video spin button; lock the Navarasa spin button
  btnVideo.disabled = false;
  btnRasa.disabled  = true;
  isSpinning        = false;

  // Reset hint messages
  msgVideo.textContent = "Spin to pick your video!";
  msgRasa.textContent  = "Watch the clip first!";

  // Reset step indicator
  setStep(0);
});

/* ── Initial step state ── */
setStep(0);
