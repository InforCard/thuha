/* ===========================
   Pet Interaction
   =========================== */
(function () {
  const pet = document.getElementById('pet');
  const petSpeech = document.getElementById('petSpeech');

  const speeches = [
    "Hello! 👋",
    "Welcome!",
    "Baa~! 🐐",
    "Have fun! ✨",
    "Nice to meet you!",
    "Mee mee~! 🎶",
    "Follow me! 🐐",
    "Yay! 🎉"
  ];

  let speechTimeout = null;

  if (pet && petSpeech) {
    pet.addEventListener('click', function () {
      // Bounce animation
      pet.classList.remove('bounce');
      // Trigger reflow to restart animation
      void pet.offsetWidth;
      pet.classList.add('bounce');

      // Show random speech bubble
      const msg = speeches[Math.floor(Math.random() * speeches.length)];
      petSpeech.textContent = msg;
      petSpeech.classList.add('show');

      // Clear previous timeout
      if (speechTimeout) clearTimeout(speechTimeout);

      // Hide speech after 2s
      speechTimeout = setTimeout(function () {
        petSpeech.classList.remove('show');
      }, 2000);

      // Remove bounce class after animation
      setTimeout(function () {
        pet.classList.remove('bounce');
      }, 500);
    });
  }

  /* ===========================
     Sparkle Particles (subtle)
     =========================== */
  var sparkleContainer = document.getElementById('sparkleContainer');
  var sparkleEmojis = ['✨', '⭐', '💫', '🌟'];
  var maxSparkles = 15;
  var sparkleCount = 0;

  function createSparkle() {
    if (!sparkleContainer) return;
    if (sparkleCount >= maxSparkles) return;

    var el = document.createElement('span');
    el.className = 'sparkle-particle';
    el.textContent = sparkleEmojis[Math.floor(Math.random() * sparkleEmojis.length)];
    el.style.left = Math.random() * 100 + '%';
    el.style.top = (30 + Math.random() * 60) + '%';
    el.style.fontSize = (0.5 + Math.random() * 0.8) + 'rem';

    var duration = 3 + Math.random() * 4;
    el.style.animationDuration = duration + 's';

    sparkleContainer.appendChild(el);
    sparkleCount++;

    setTimeout(function () {
      if (el.parentNode) {
        el.parentNode.removeChild(el);
        sparkleCount--;
      }
    }, duration * 1000);
  }

  // Create sparkles periodically
  setInterval(createSparkle, 1200);

  // Create a few initial sparkles with delay
  for (var i = 0; i < 5; i++) {
    setTimeout(createSparkle, i * 400);
  }

  /* ===========================
     Subtle mouse parallax on card (desktop only)
     =========================== */
  var card = document.getElementById('bioCard');
  if (card && window.matchMedia('(min-width: 769px)').matches) {
    document.addEventListener('mousemove', function (e) {
      var x = (e.clientX / window.innerWidth - 0.5) * 8;
      var y = (e.clientY / window.innerHeight - 0.5) * 8;
      card.style.transform = 'translateY(0) rotateY(' + x + 'deg) rotateX(' + (-y) + 'deg)';
    });

    document.addEventListener('mouseleave', function () {
      card.style.transform = 'translateY(0) rotateY(0deg) rotateX(0deg)';
    });
  }
})();