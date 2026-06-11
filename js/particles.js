// ===== PARTICLES ANIMATION =====
(function () {
  const canvas = document.getElementById('particles-canvas');
  const ctx    = canvas.getContext('2d');
  const COLORS = ['#0be779', '#008a3e', '#a3ffce'];
  let particles = [];

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(); }

    reset() {
      this.x       = Math.random() * canvas.width;
      this.y       = Math.random() * canvas.height;
      this.r       = Math.random() * 20 + 5;
      this.dx      = (Math.random() - 0.5) * 0.8;
      this.dy      = (Math.random() - 0.5) * 0.8;
      this.color   = COLORS[Math.floor(Math.random() * COLORS.length)];
      this.opacity = Math.random() * 0.4 + 0.2;
    }

    draw() {
      const alpha = Math.floor(this.opacity * 255).toString(16).padStart(2, '0');
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.color + alpha;
      ctx.fill();
    }

    update() {
      this.x += this.dx;
      this.y += this.dy;
      if (this.x < 0 || this.x > canvas.width)  this.dx *= -1;
      if (this.y < 0 || this.y > canvas.height)  this.dy *= -1;
    }
  }

  for (let i = 0; i < 20; i++) particles.push(new Particle());

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const d = Math.hypot(
          particles[i].x - particles[j].x,
          particles[i].y - particles[j].y
        );
        if (d < 450) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(255,255,255,${0.05 * (1 - d / 450)})`;
          ctx.lineWidth   = 1;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();
    requestAnimationFrame(animate);
  }

  animate();
})();
