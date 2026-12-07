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

// Custom iOS Notification
function showCustomAlert() {
  document.getElementById('custom-alert').style.display = 'flex';
  fireConfetti();
}

// Magnetic "No" Button
function runAway() {
  const btn = document.getElementById('no-btn');
  if (!btn) return;
  const x = Math.random() * 150 - 75;
  const y = Math.random() * 150 - 75;
  btn.style.transform = `translate(${x}px, ${y}px)`;
  btn.innerText = "Are you sure? 🏃‍♂️💨";
}

// Staggered Word Reveal (Runs on promise.html)
document.addEventListener("DOMContentLoaded", function() {
  const textContainer = document.getElementById('letter-text');
  if(textContainer) {
    const paragraphs = textContainer.querySelectorAll('p');
    paragraphs.forEach(p => {
      const text = p.innerHTML;
      const words = text.split(/(\s+)/);
      p.innerHTML = '';
      words.forEach((word, index) => {
        if(word.trim() === '') {
          p.appendChild(document.createTextNode(' '));
        } else {
          const span = document.createElement('span');
          span.className = 'word';
          span.innerText = word;
          span.style.animationDelay = `${index * 0.07}s`;
          p.appendChild(span);
        }
      });
    });
  }

  // Floating Hearts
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