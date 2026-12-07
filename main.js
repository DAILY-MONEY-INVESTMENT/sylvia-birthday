// Fireworks / Confetti Explosion
function fireConfetti() {
  var duration = 4 * 1000;
  var end = Date.now() + duration;
  (function frame() {
    confetti({ particleCount: 10, angle: 60, spread: 70, origin: { x: 0 }, colors: ['#F8C8DC', '#C94C5C', '#E8B86D', '#FFF9F5', '#FFD700', '#FF69B4'] });
    confetti({ particleCount: 10, angle: 120, spread: 70, origin: { x: 1 }, colors: ['#F8C8DC', '#C94C5C', '#E8B86D', '#FFF9F5', '#FFD700', '#FF69B4'] });
    if (Date.now() < end) { requestAnimationFrame(frame); }
  }());
}

// Custom Pop-up
function showCustomAlert() {
  document.getElementById('custom-alert').style.display = 'flex';
  fireConfetti();
}

// Runaway Button Trick
let noBtnClickCount = 0;
function runAway() {
  const btn = document.getElementById('no-btn');
  if (noBtnClickCount > 3) {
    btn.innerText = "Okay fine, you caught me! 😂";
    btn.style.transform = 'scale(1)';
    return;
  }
  noBtnClickCount++;
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;
  btn.style.transform = `translate(${x}px, ${y}px)`;
  btn.innerText = "Are you sure? 🏃‍♂️💨";
}

// Floating Hearts (Runs on every page)
document.addEventListener("DOMContentLoaded", function() {
  const container = document.querySelector('.hearts-container');
  if(container) {
    const heartSymbols = ['❤️', '💖', '💘', '🥰', '✨', '💝'];
    setInterval(() => {
      const heart = document.createElement('div');
      heart.classList.add('heart');
      heart.innerText = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
      heart.style.left = Math.random() * 100 + 'vw';
      heart.style.animationDuration = (Math.random() * 3 + 5) + 's';
      heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
      container.appendChild(heart);
      setTimeout(() => heart.remove(), 8000);
    }, 300);
  }
});