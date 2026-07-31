const reasons = [
  "You smile like you're secretly trying to steal my heart.",
  "I lose arguments because you're cute.",
  "Your voice is dangerously addictive.",
  "You somehow make every day lighter.",
  "I'm convinced you were created just to distract me.",
  "You make silence feel comfortable.",
  "Your laugh fixes my mood faster than anything.",
  "You are sweet in ways you don't even notice.",
  "You make normal moments feel cinematic.",
  "You have the prettiest kind of chaos.",
  "You remember tiny things and make them matter.",
  "You make me want to be softer.",
  "You are my favourite reason to smile at my phone.",
  "Your eyes should come with a warning.",
  "You make teasing feel like a love language.",
  "You are cute when you're dramatic.",
  "You make home sound like a person.",
  "Your presence calms parts of me I never talk about.",
  "You are unfairly pretty.",
  "You make my day better by existing in it.",
  "You are both peace and butterflies.",
  "You make me proud in quiet ways.",
  "You turn little memories into treasures.",
  "You make forever sound less scary.",
  "You are simply, stupidly, wonderfully you."
];

const catchMessages = [
  "You owe me a hug.", "I miss you.", "You stole another heartbeat.", "I smile because of you.",
  "You're my favourite notification.", "Caught: one tiny blush.", "That heart was already yours.",
  "You make me soft.", "I like you more than I planned.", "Your laugh lives rent-free in my head.",
  "I would pick you in every queue.", "You are my comfort person.", "One kiss has been scheduled.",
  "You are dangerously adorable.", "I miss your voice.", "You make my brain sparkle.",
  "My day improves when you appear.", "You are the plot twist I wanted.", "Hug pending.",
  "I love your tiny reactions.", "You are my sweetest distraction.", "I am smiling again. Suspicious.",
  "You win. Obviously.", "My heart is biased toward you.", "You are impossible to ignore.",
  "You make distance feel rude.", "I like your face a lot.", "You are my favourite thought.",
  "You deserve flowers and forehead kisses.", "You make me want to write better.",
  "Your name looks good in my day.", "I am proud of you.", "You are my happy place.",
  "You make everything warmer.", "You are magic with a cute attitude.", "Another heartbeat gone.",
  "You are the reason this exists.", "I adore you.", "You make waiting worth it.",
  "You are my favourite yes."
];

const quiz = [
  {
    q: "What makes me smile fastest?",
    options: ["Your message", "A normal Tuesday", "A spreadsheet"],
    answer: 0,
    compliment: "Correct. You are my instant mood upgrade."
  },
  {
    q: "What do I secretly want most?",
    options: ["More time with you", "A boring chair", "To lose every argument"],
    answer: 0,
    compliment: "Correct. Time with you is the prize."
  },
  {
    q: "What happens when you smile?",
    options: ["My brain forgets its job", "Nothing", "The moon resigns"],
    answer: 0,
    compliment: "Correct. I become useless, respectfully."
  },
  {
    q: "Who is illegally pretty?",
    options: ["You", "Also you", "Still you"],
    answer: 0,
    compliment: "Correct, but all answers were suspiciously true."
  },
  {
    q: "What would I choose again?",
    options: ["You", "You, but louder", "Still you"],
    answer: 0,
    compliment: "Correct. Every version of the answer is you."
  }
];

const truths = [
  "What was the first thing about me that made you smile?", "What tiny thing do you secretly like about us?",
  "When did you last miss me?", "What is one memory you want us to repeat?", "What compliment makes you blush?",
  "What should I tease you about forever?", "What song feels like us?", "What is one thing you want me to know?",
  "What is your favourite kind of date?", "What is one habit of mine you secretly notice?",
  "What would make today perfect?", "What is a future memory you want?", "What do you like hearing from me?",
  "What is your cutest weakness?", "What is one thing I do that feels comforting?", "When do you feel most loved?",
  "What is one silly thing you want us to do?", "What should our next adventure be?", "What makes you feel safe?",
  "What is one thing you never get tired of?"
];

const dares = [
  "Send me your cutest selfie.", "Smile for ten seconds. No cheating.", "Say 'I miss you' dramatically.",
  "Pick our next date idea.", "Send me one voice note.", "Accept one imaginary forehead kiss.",
  "Tell me one thing you like about me.", "Make a heart with your hands.", "Pretend this button gave you a hug.",
  "Choose a movie for us.", "Send one flirty text.", "Say my name and smile.", "Plan a snack date.",
  "Save one compliment from this page.", "Admit you are cute.", "Tell me what color suits us.",
  "Make a wish for us.", "Send a tiny rant about missing me.", "Promise one future coffee date.",
  "Take one deep breath and think of me."
];

const promises = [
  "I promise to annoy you forever.", "I promise to always cheer you up.", "I promise to remember tiny details.",
  "I promise to never stop flirting.", "I promise to always choose us.", "I promise to listen properly.",
  "I promise to protect your smile.", "I promise to celebrate your wins.", "I promise to be soft with your heart.",
  "I promise to make ordinary days special.", "I promise to miss you honestly.", "I promise to keep learning you.",
  "I promise to show up.", "I promise to make you laugh after bad days.", "I promise to be your safest place.",
  "I promise to hold your hand in every season.", "I promise to write you words when feelings overflow.",
  "I promise to love your tiny moods.", "I promise to dream with you.", "I promise to keep choosing you."
];

const complimentStarts = [
  "If beauty were illegal", "When you smile", "I still don't understand how", "You make my brain",
  "I hope mirrors", "Your laugh", "Your eyes", "The universe", "My heart", "Every soft song",
  "The moon", "My phone", "Coffee", "Rain", "Sunsets", "My day", "Every little moment",
  "My thoughts", "The stars", "This website", "My patience", "Distance", "Every compliment",
  "My mood", "The weather"
];

const complimentEnds = [
  "I'd have to bail you out.", "suddenly the weather changes.", "someone can be this pretty.",
  "forget English.", "thank you every day.", "could fix a terrible day.", "are unfair competition.",
  "was showing off when it made you.", "has your name written all over it.", "sounds better because of you.",
  "gets jealous of your glow.", "gets lucky when your name appears.", "tastes sweeter with you around.",
  "feels romantic because of you.", "looks like it is practicing for you.", "starts properly when you text me.",
  "becomes a memory when you're in it.", "keeps wandering back to you.", "look like background dancers for you.",
  "exists because you are worth the effort.", "loses every time you act cute.", "is rude because you are not here.",
  "feels too small for you.", "improves the second you exist in it.", "should ask your permission first."
];

const vaultLines = [
  "You are my favourite hello.", "Your name makes my day softer.", "I like you past logic.",
  "You are the cutest interruption.", "My heart recognizes you.", "You make waiting feel romantic.",
  "I adore your tiny expressions.", "You are my favourite kind of trouble.", "I like your soul and your face.",
  "You are the reason I overthink sweetly.", "You make my silence smile.", "You are comfort with sparkles.",
  "I want more ordinary days with you.", "You are my softest thought.", "You make my world less heavy.",
  "I like choosing you.", "You are the best part of this page.", "Your smile deserves a fan club.",
  "I am biased toward you.", "You make me want to be better.", "You are my secret favourite everything.",
  "I hope you know how loved you are.", "You are gentle magic.", "I miss you in advance.",
  "You already won my heart."
];

const canvas = document.getElementById("skyCanvas");
const ctx = canvas.getContext("2d");
const gate = document.getElementById("gate");
const site = document.getElementById("site");
const welcome = document.getElementById("welcome");
const mainHeart = document.getElementById("mainHeart");
const typewriter = document.getElementById("typewriter");
const gateMessage = document.getElementById("gateMessage");
const secretNote = document.getElementById("secretNote");
const musicToggle = document.querySelector(".music-toggle");
const startJourney = document.getElementById("startJourney");

let stars = [];
let floaters = [];
let burst = [];
let audioCtx;
let masterGain;
let musicTimer;
let musicOn = false;

document.body.classList.add("locked");

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(innerWidth * dpr);
  canvas.height = Math.floor(innerHeight * dpr);
  canvas.style.width = `${innerWidth}px`;
  canvas.style.height = `${innerHeight}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  stars = Array.from({ length: Math.min(180, Math.floor(innerWidth / 5)) }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    r: Math.random() * 1.7 + 0.2,
    a: Math.random(),
    s: Math.random() * 0.018 + 0.005
  }));
  floaters = Array.from({ length: 48 }, () => makeFloater());
}

function makeFloater() {
  return {
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    r: Math.random() * 2.8 + 1,
    vx: (Math.random() - 0.5) * 0.25,
    vy: Math.random() * -0.35 - 0.08,
    hue: Math.random() > 0.5 ? 44 : 334
  };
}

function drawHeart(x, y, size, color, alpha) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 28, size / 28);
  ctx.beginPath();
  ctx.moveTo(0, 8);
  ctx.bezierCurveTo(-22, -8, -10, -24, 0, -11);
  ctx.bezierCurveTo(10, -24, 22, -8, 0, 8);
  ctx.fillStyle = color.replace("ALPHA", alpha);
  ctx.shadowColor = color.replace("ALPHA", Math.min(alpha + 0.25, 1));
  ctx.shadowBlur = 14;
  ctx.fill();
  ctx.restore();
}

function animateSky() {
  const light = document.body.classList.contains("light");
  const gradient = ctx.createLinearGradient(0, 0, 0, innerHeight);
  gradient.addColorStop(0, light ? "#fff4f8" : "#120b28");
  gradient.addColorStop(0.5, light ? "#ffe7f0" : "#2a1647");
  gradient.addColorStop(1, light ? "#f2e9ff" : "#5b214d");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, innerWidth, innerHeight);

  for (const star of stars) {
    star.a += star.s;
    ctx.globalAlpha = 0.35 + Math.sin(star.a) * 0.35;
    ctx.fillStyle = light ? "#d779a2" : "#fff8da";
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  for (const floater of floaters) {
    floater.x += floater.vx;
    floater.y += floater.vy;
    if (floater.y < -20 || floater.x < -20 || floater.x > innerWidth + 20) Object.assign(floater, makeFloater(), { y: innerHeight + 20 });
    ctx.fillStyle = `hsla(${floater.hue}, 100%, 74%, 0.75)`;
    ctx.shadowColor = `hsla(${floater.hue}, 100%, 70%, 0.9)`;
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.arc(floater.x, floater.y, floater.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
  }

  for (let i = burst.length - 1; i >= 0; i -= 1) {
    const p = burst[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.018;
    p.life -= 0.012;
    if (p.life <= 0) {
      burst.splice(i, 1);
    } else if (p.heart) {
      drawHeart(p.x, p.y, p.size, "rgba(255, 101, 158, ALPHA)", p.life);
    } else {
      ctx.fillStyle = `rgba(255, ${Math.floor(160 + Math.random() * 70)}, 205, ${p.life})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  requestAnimationFrame(animateSky);
}

function typeText(text, target) {
  let i = 0;
  const tick = () => {
    target.textContent = text.slice(0, i);
    i += 1;
    if (i <= text.length) setTimeout(tick, 52);
  };
  tick();
}

function explodeThousands() {
  const rect = mainHeart.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  for (let i = 0; i < 2400; i += 1) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 8 + 1.5;
    burst.push({
      x: cx,
      y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: Math.random() * 8 + 1.2,
      life: Math.random() * 0.6 + 0.55,
      heart: Math.random() > 0.68
    });
  }
}

function createAudio() {
  if (audioCtx) return;
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  masterGain = audioCtx.createGain();
  masterGain.gain.value = 0;
  masterGain.connect(audioCtx.destination);
}

function playSoftMusic() {
  createAudio();
  if (musicOn) return;
  musicOn = true;
  const notes = [261.63, 329.63, 392.0, 523.25, 440.0, 349.23];
  let step = 0;
  masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
  masterGain.gain.linearRampToValueAtTime(0.08, audioCtx.currentTime + 2.8);
  musicTimer = setInterval(() => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.value = notes[step % notes.length];
    gain.gain.value = 0;
    osc.connect(gain);
    gain.connect(masterGain);
    const now = audioCtx.currentTime;
    gain.gain.linearRampToValueAtTime(0.15, now + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.8);
    osc.start(now);
    osc.stop(now + 1.9);
    step += 1;
  }, 620);
}

function toggleMusic() {
  createAudio();
  if (musicOn) {
    masterGain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.5);
    clearInterval(musicTimer);
    musicOn = false;
    musicToggle.textContent = "♪";
  } else {
    playSoftMusic();
    musicToggle.textContent = "×";
  }
}

function unlockSite() {
  mainHeart.classList.add("fast");
  document.body.classList.add("unlocking");
  explodeThousands();
  playSoftMusic();
  setTimeout(() => {
    gate.classList.add("hidden");
    welcome.classList.remove("hidden");
  }, 1000);
  setTimeout(() => {
    welcome.classList.add("hidden");
    site.classList.remove("hidden");
    document.body.classList.remove("locked", "unlocking");
    document.getElementById("hero").scrollIntoView();
  }, 3000);
}

startJourney.addEventListener("click", () => {
  gateMessage.textContent = "";
  unlockSite();
});

function makeCard(text, className) {
  const card = document.createElement("article");
  card.className = className;
  card.textContent = text;
  return card;
}

function fillContent() {
  const reasonGrid = document.getElementById("reasonGrid");
  reasons.forEach((reason) => reasonGrid.appendChild(makeCard(reason, "flip-card")));
  const promiseGrid = document.getElementById("promiseGrid");
  promises.forEach((promise) => promiseGrid.appendChild(makeCard(promise, "promise")));
  const vault = document.getElementById("vaultLines");
  vaultLines.forEach((line) => vault.appendChild(makeCard(line, "promise")));
}

function setupFlirtMeter() {
  const slider = document.getElementById("flirtSlider");
  const value = document.getElementById("flirtValue");
  const verdict = document.getElementById("flirtVerdict");
  slider.addEventListener("input", () => {
    slider.value = 100;
    value.textContent = "100000000%";
    verdict.innerHTML = "Yep.<br />You're illegally attractive.";
  });
}

function spawnFallingHeart() {
  const box = document.getElementById("gameBox");
  const heart = document.createElement("button");
  heart.className = "falling-heart";
  heart.type = "button";
  heart.textContent = "♥";
  heart.style.left = `${Math.random() * 88}%`;
  heart.style.top = "-42px";
  box.appendChild(heart);
  let y = -42;
  const fall = setInterval(() => {
    y += 2.4;
    heart.style.top = `${y}px`;
    if (y > box.clientHeight + 50) {
      clearInterval(fall);
      heart.remove();
    }
  }, 16);
  heart.addEventListener("click", () => {
    document.getElementById("gameMessage").textContent = catchMessages[Math.floor(Math.random() * catchMessages.length)];
    clearInterval(fall);
    heart.remove();
    sprinkle(innerWidth / 2, innerHeight / 2, 32);
  });
}

function setupQuiz() {
  const quizBox = document.getElementById("quizBox");
  let index = 0;
  const render = () => {
    const item = quiz[index];
    quizBox.innerHTML = `<div class="quiz-card"><p>${item.q}</p><div class="quiz-options"></div><p class="quiz-feedback"></p></div>`;
    const options = quizBox.querySelector(".quiz-options");
    const feedback = quizBox.querySelector(".quiz-feedback");
    item.options.forEach((option, optionIndex) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = option;
      button.addEventListener("click", () => {
        if (optionIndex === item.answer) {
          feedback.textContent = item.compliment;
          setTimeout(() => {
            index = (index + 1) % quiz.length;
            render();
          }, 1200);
        } else {
          feedback.textContent = "Wrong, but cute enough to receive partial credit.";
        }
      });
      options.appendChild(button);
    });
  };
  render();
}

function setupCalculator() {
  document.getElementById("calcLove").addEventListener("click", () => {
    const result = document.getElementById("calcResult");
    const text = document.getElementById("calcText");
    result.animate([{ transform: "scale(0.4)", opacity: 0 }, { transform: "scale(1.12)", opacity: 1 }, { transform: "scale(1)", opacity: 1 }], { duration: 900 });
    text.innerHTML = "System tried calculating our love.<br />It crashed.<br />Infinity was the closest answer.";
  });
}

function setupTruthDare() {
  document.querySelector(".truth").addEventListener("click", (event) => {
    const kind = event.target.dataset.kind;
    if (!kind) return;
    const source = kind === "truth" ? truths : dares;
    document.getElementById("truthText").textContent = source[Math.floor(Math.random() * source.length)];
  });
}

function setupStealHeart() {
  const zone = document.getElementById("stealZone");
  const winning = Math.floor(Math.random() * 12);
  for (let i = 0; i < 12; i += 1) {
    const heart = document.createElement("button");
    heart.className = "steal-heart";
    heart.type = "button";
    heart.textContent = "♥";
    heart.style.left = `${Math.random() * 82}%`;
    heart.style.top = `${Math.random() * 72}%`;
    heart.style.animationDelay = `${Math.random() * -2}s`;
    heart.addEventListener("click", () => {
      document.getElementById("stealText").textContent = i === winning
        ? "You already stole it a long time ago."
        : "That one is dramatic, but not the secret one.";
    });
    zone.appendChild(heart);
  }
}

function buildCompliments() {
  const list = [];
  complimentStarts.forEach((start, i) => {
    complimentEnds.forEach((end, j) => {
      if ((i + j) % 5 === 0) list.push(`${start}, ${end}`);
    });
  });
  return list.slice(0, 125);
}

function setupBlush() {
  const compliments = buildCompliments();
  let i = 0;
  document.getElementById("blushBtn").addEventListener("click", () => {
    document.getElementById("blushText").textContent = compliments[i % compliments.length];
    i += 1;
  });
}

function sprinkle(x, y, count = 80) {
  for (let i = 0; i < count; i += 1) {
    const el = document.createElement("span");
    el.className = "rain-heart";
    el.textContent = Math.random() > 0.25 ? "♥" : "✦";
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    document.body.appendChild(el);
    const dx = (Math.random() - 0.5) * innerWidth;
    const dy = (Math.random() - 0.5) * innerHeight;
    el.animate([
      { transform: "translate(0, 0) scale(0.6)", opacity: 1 },
      { transform: `translate(${dx}px, ${dy}px) scale(${Math.random() * 1.8 + 0.4})`, opacity: 0 }
    ], { duration: Math.random() * 1200 + 900, easing: "cubic-bezier(.2,.7,.1,1)" }).onfinish = () => el.remove();
  }
}

function setupEasterEggs() {
  let moonTaps = 0;
  document.getElementById("moon").addEventListener("click", () => {
    moonTaps += 1;
    if (moonTaps === 7) {
      secretNote.classList.add("show");
      setTimeout(() => secretNote.classList.remove("show"), 5200);
    }
  });
  document.querySelectorAll(".photo-frame").forEach((photo) => {
    let press;
    photo.addEventListener("pointerdown", () => {
      press = setTimeout(() => {
        photo.textContent = "I still can't stop looking at you.";
      }, 650);
    });
    photo.addEventListener("pointerup", () => clearTimeout(press));
    photo.addEventListener("pointerleave", () => clearTimeout(press));
  });
  document.addEventListener("dblclick", (event) => sprinkle(event.clientX, event.clientY, 46));
  document.getElementById("tinyHeart").addEventListener("click", () => document.getElementById("vault").classList.remove("hidden"));
  document.getElementById("closeVault").addEventListener("click", () => document.getElementById("vault").classList.add("hidden"));
  setTimeout(() => {
    if (!site.classList.contains("hidden")) {
      secretNote.textContent = "Still here? I guess you like spending time with me too. ❤️";
      secretNote.classList.add("show");
      setTimeout(() => secretNote.classList.remove("show"), 5200);
    }
  }, 60000);
  new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      document.getElementById("hiddenFinal").classList.add("revealed");
    }
  }, { threshold: 0.55 }).observe(document.querySelector(".final"));
}

function setupCursor() {
  const cursor = document.querySelector(".cursor-heart");
  document.addEventListener("pointermove", (event) => {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
    cursor.style.opacity = "0.8";
    if (Math.random() > 0.82) {
      const trail = document.createElement("span");
      trail.className = "trail-heart";
      trail.textContent = "♥";
      trail.style.left = `${event.clientX}px`;
      trail.style.top = `${event.clientY}px`;
      document.body.appendChild(trail);
      trail.animate([
        { transform: "translate(-50%, -50%) scale(0.8)", opacity: 0.8 },
        { transform: "translate(-50%, -82px) scale(0.2)", opacity: 0 }
      ], { duration: 900 }).onfinish = () => trail.remove();
    }
  });
}

function setupFinalEffects() {
  document.getElementById("heartRain").addEventListener("click", () => sprinkle(innerWidth / 2, innerHeight / 2, 220));
  document.getElementById("loveBtn").addEventListener("click", () => {
    sprinkle(innerWidth / 2, innerHeight / 2, 320);
    if (masterGain && musicOn) masterGain.gain.linearRampToValueAtTime(0.035, audioCtx.currentTime + 1.4);
  });
  document.querySelector(".scroll-next").addEventListener("click", () => {
    document.querySelector(".talk").scrollIntoView({ behavior: "smooth" });
  });
  musicToggle.addEventListener("click", toggleMusic);
  document.addEventListener("keydown", (event) => {
    if (event.key.toLowerCase() === "l") document.body.classList.toggle("light");
  });
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
animateSky();
typeText("Someone very special is trying to enter...", typewriter);
fillContent();
setupFlirtMeter();
setupQuiz();
setupCalculator();
setupTruthDare();
setupStealHeart();
setupBlush();
setupEasterEggs();
setupCursor();
setupFinalEffects();
setInterval(spawnFallingHeart, 1050);
