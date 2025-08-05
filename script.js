const sky = document.getElementById("sky");
const messageBox = document.getElementById("messageBox");
const loveMessage = document.getElementById("loveMessage");

const reasons = [
  "You always support me.",
  "Your smile lights up my world.",
  "You're my brightest star.",
  "You believe in me.",
  "Your voice calms my heart.",
  "You never give up on me.",
  "You're the first person I want to talk to every morning.",
  "You make my world meaningful.",
  "You're my favorite hello and hardest goodbye.",
  "You hold my hand through tough times.",
  "You laugh at my worst jokes.",
  "You inspire me to grow.",
  "You understand me even when I don’t speak.",
  "You make me feel loved every single day.",
  "You believe in my dreams.",
  "You care about the little things.",
  "You're my person.",
  "Your hugs feel like home.",
  "You make even ordinary days magical.",
  "Your heart is beautiful.",
  "You're irreplaceable.",
  "You accept my flaws.",
  "You're always honest with me.",
  "You're kind to everyone.",
  "You're thoughtful in every way.",
  "You’re the reason I smile so much.",
  "You're beautiful inside and out.",
  "You listen without judging.",
  "You're patient and understanding.",
  "You never stop loving me.",
  "You're my dream come true.",
  "You stay even when things are hard.",
  "You're fun to be around.",
  "You take care of me.",
  "You’re my sunshine on cloudy days.",
  "You make my heart race.",
  "You're my best friend.",
  "You love me for who I am.",
  "You make every moment special.",
  "You're my safe place.",
  "You're my biggest cheerleader.",
  "You're sweet even when you’re mad.",
  "You’re honest and sincere.",
  "You make me a better person.",
  "You're the music in my silence.",
  "You never let me feel alone.",
  "You're my inspiration.",
  "You complete me.",
  "You share your dreams with me.",
  "You're full of surprises.",
  "You always come back to me.",
  "You have a soft heart.",
  "You're always learning and growing.",
  "You’re strong yet gentle.",
  "You’re creative and talented.",
  "You're the calm in my chaos.",
  "You bring peace to my mind.",
  "You’re loyal and true.",
  "You’re everything I prayed for.",
  "You know how to make me laugh.",
  "You make my heart feel light.",
  "You’re the most special part of my life.",
  "You're my home.",
  "You’re the light in my darkest nights.",
  "You make life feel easy.",
  "You’re simply perfect to me.",
  "You care deeply.",
  "You never let me give up.",
  "You see beauty in the world.",
  "You’re my moon and stars.",
  "You bring out the best in me.",
  "You’re my love story.",
  "You forgive easily.",
  "You make everything feel right.",
  "You’re the reason I believe in love.",
  "You smile even when it’s hard.",
  "You're full of warmth.",
  "You're generous with your love.",
  "You make me proud.",
  "You let me be myself.",
  "You’re the best thing that ever happened to me.",
  "You treat me like I matter.",
  "You're my forever.",
  "You’re my favorite person.",
  "You bring joy into my life.",
  "You love unconditionally.",
  "You make life beautiful.",
  "You're my destiny.",
  "You're my daily happiness.",
  "You're the sweetest part of my day.",
  "You're my missing piece.",
  "You're the reason for my hope.",
  "You're my miracle.",
  "You're my comfort zone.",
  "You're the fire in my heart.",
  "You're my peace.",
  "You're the only one I see.",
  "You're my one in a million.",
  "You're the one I love endlessly.",
  "You're my always.",
  "You're the one I want to grow old with.",
  "You're mine — always will be.",
  "I love you endlessly.",
  "I love you because you’re you."
];

function createStars() {
  for (let i = 0; i < reasons.length; i++) {
    const star = document.createElement("div");
    star.classList.add("star");
    star.style.top = `${Math.random() * 90 + 5}%`;
    star.style.left = `${Math.random() * 90 + 5}%`;
    star.setAttribute("data-index", i);
    star.addEventListener("click", showMessage);
    sky.appendChild(star);
  }
}

function showMessage(event) {
  const star = event.target;
  const index = star.getAttribute("data-index");
  loveMessage.textContent = reasons[index];
  messageBox.classList.remove("hidden");
  setTimeout(() => {
    messageBox.classList.add("show");
  }, 10);
  star.classList.add("clicked");
  spawnHeart(star);
}

function closeMessage() {
  messageBox.classList.remove("show");
  setTimeout(() => {
    messageBox.classList.add("hidden");
  }, 300);
}

function createBackgroundStars(count = 300) {
  const container = document.getElementById("backgroundStars");
  for (let i = 0; i < count; i++) {
    const star = document.createElement("div");
    star.classList.add("bg-star");
    star.style.top = `${Math.random() * 100}%`;
    star.style.left = `${Math.random() * 100}%`;
    const size = Math.random() * 2 + 1;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    container.appendChild(star);
  }
}

function createShootingStars() {
  setInterval(() => {
    const container = document.getElementById("shootingStars");
    const star = document.createElement("div");
    star.classList.add("shooting-star");
    container.appendChild(star);
    setTimeout(() => star.remove(), 1000);
  }, 8000); // Every 8 seconds
}

function spawnHeart(star) {
  const heart = document.createElement("div");
  heart.className = "heart";
  const rect = star.getBoundingClientRect();
  heart.style.top = `${rect.top + window.scrollY}px`;
  heart.style.left = `${rect.left + window.scrollX}px`;
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 1500);
}

// Init
createStars();
createBackgroundStars();
createShootingStars();

// Auto-play music after any user interaction
window.addEventListener("click", function startMusic() {
  const music = document.getElementById("bgMusic");
  music.play().catch(() => {}); // Catch prevents error in console
  window.removeEventListener("click", startMusic); // Only once
});

// Fix autoplay block by browsers
document.addEventListener("DOMContentLoaded", () => {
  const audio = document.getElementById("background-music");

  // Play after first user interaction
  const enableAudio = () => {
    audio.play().catch((e) => {
      console.log("Audio autoplay blocked until interaction.");
    });
    document.removeEventListener("click", enableAudio);
    document.removeEventListener("keydown", enableAudio);
  };

  document.addEventListener("click", enableAudio);
  document.addEventListener("keydown", enableAudio);
});

document.querySelectorAll(".reason").forEach((el) => observer.observe(el));
