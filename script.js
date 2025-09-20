// Animacja tekstu w nagłówku
const text = "Non-Stop-Pop FM";
const animatedText = document.getElementById("animatedText");
let index = 0;

function animateText() {
  if (index <= text.length) {
    animatedText.innerHTML = text.substring(0, index);
    index++;
    setTimeout(animateText, 300);
  }
}

// Obsługa audio i przycisków
window.onload = () => {
  animateText();

  const music = document.getElementById("music");
  const playBtn = document.getElementById("playBtn");
  const backBtn = document.getElementById("backBtn");
  const forwardBtn = document.getElementById("forwardBtn");
  const volumeSlider = document.getElementById("volumeSlider");

  let isPlaying = false;

  playBtn.addEventListener("click", () => {
    if (!isPlaying) {
      music.play().then(() => {
        isPlaying = true;
        playBtn.innerHTML = "🛑 Stop Playing";
      }).catch(error => {
        alert("Nie można odtworzyć muzyki: " + error);
      });
    } else {
      music.pause();
      isPlaying = false;
      playBtn.innerHTML = "▶️ Play Radio";
    }
  });

  backBtn.addEventListener("click", () => {
    if (music.duration) {
      music.currentTime = Math.max(0, music.currentTime - 60);
    }
  });

  forwardBtn.addEventListener("click", () => {
    if (music.duration) {
      music.currentTime = Math.min(music.duration, music.currentTime + 60);
    }
  });

  // Kontrola głośności
  volumeSlider.addEventListener("input", () => {
    music.volume = volumeSlider.value;
  });
};

// DVD style bouncing text "by Adam"
const dvdText = document.getElementById("dvdText");
let x = 100, y = 100;
let dx = 1, dy = 1;

function moveDVDText() {
  const screenWidth = window.innerWidth;
  const screenHeight = window.innerHeight;
  const textWidth = dvdText.offsetWidth;
  const textHeight = dvdText.offsetHeight;

  x += dx;
  y += dy;

  if (x + textWidth >= screenWidth || x <= 0) dx = -dx;
  if (y + textHeight >= screenHeight || y <= 0) dy = -dy;

  dvdText.style.left = x + "px";
  dvdText.style.top = y + "px";

  requestAnimationFrame(moveDVDText);
}

moveDVDText();
