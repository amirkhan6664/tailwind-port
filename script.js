// ================== Mobile Menu Toggle code for click the hamberg menu shows the mobile menu ==================
const btn = document.getElementById('menu-btn');
const menu = document.getElementById('mobile-menu');
const navLinks = document.querySelectorAll('#mobile-menu a');

// Toggle menu
btn.addEventListener('click', () => {
  menu.classList.toggle('hidden');
});

// Close menu when link clicked
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (!menu.classList.contains('hidden')) {
      menu.classList.add('hidden');
    }
  });
});























const modal = document.getElementById('welcomeModal');
const modalContent = document.getElementById('modalContent');
const closeBtn = document.getElementById('closeModal');
const exploreBtn = document.getElementById('exploreBtn');

// Show modal with animation
function showWelcomeModal() {
    modal.classList.remove('hidden');
    setTimeout(() => {
        modal.classList.remove('opacity-0');
        modal.classList.add('opacity-100');
    }, 50); // slight delay for smooth fade-in

    modalContent.classList.remove('animate-slide-out');
    modalContent.classList.add('animate-slide-in');

    // Auto-hide after 4 seconds
    setTimeout(() => {
        hideModal();
    }, 4000);
}

// Hide modal with exit animation
function hideModal() {
    modalContent.classList.remove('animate-slide-in');
    modalContent.classList.add('animate-slide-out');
    modal.classList.remove('opacity-100');
    modal.classList.add('opacity-0');

    // Wait for animation to finish before hiding container
    modalContent.addEventListener('transitionend', () => {
        modal.classList.add('hidden');
    }, { once: true });
}

// Close on cross click
closeBtn.addEventListener('click', hideModal);

// Close and scroll to home on explore button click
exploreBtn.addEventListener('click', () => {
    hideModal();

    // Smooth scroll to #home section
    const homeSection = document.querySelector('#home');
    if (homeSection) {
        homeSection.scrollIntoView({ behavior: 'smooth' });
    }
});

// Show modal on page load (simulate login)
window.addEventListener('load', showWelcomeModal);

// Optional: Close modal on clicking outside content
modal.addEventListener('click', (e) => {
    if (e.target === modal) hideModal();
});

// Optional: Close modal on pressing ESC
document.addEventListener('keydown', (e) => {
    if (e.key === "Escape") hideModal();
});

















// Hero code for adding background particles and cursor glow

const canvas = document.getElementById("particles-canvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

let particles = [];
const mouse = { x: null, y: null };

window.addEventListener("mousemove", function (event) {
    const rect = canvas.getBoundingClientRect();
    mouse.x = event.clientX - rect.left;
    mouse.y = event.clientY - rect.top;
});

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }

    draw() {
        ctx.fillStyle = "#00f5ff";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function connectParticles() {
    for (let a = 0; a < particles.length; a++) {
        for (let b = a; b < particles.length; b++) {
            let dx = particles[a].x - particles[b].x;
            let dy = particles[a].y - particles[b].y;
            let distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 100) {
                ctx.strokeStyle = "rgba(162, 123, 92, 0.25)";
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(particles[a].x, particles[a].y);
                ctx.lineTo(particles[b].x, particles[b].y);
                ctx.stroke();
            }
        }
    }
}

// 🎯 Pointer Shadow Effect
function drawPointerShadow() {
    if (mouse.x !== null && mouse.y !== null) {
        const gradient = ctx.createRadialGradient(
            mouse.x,
            mouse.y,
            0,
            mouse.x,
            mouse.y,
            20
        );

        gradient.addColorStop(0, "rgba(0, 245, 255, 0.25)");
        gradient.addColorStop(1, "rgba(0, 245, 255, 0)");

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 120, 0, Math.PI * 2);
        ctx.fill();
    }
}

function init() {
    particles = [];
    for (let i = 0; i < 90; i++) {
        particles.push(new Particle());
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
        p.update();
        p.draw();
    });

    connectParticles();
    drawPointerShadow();

    requestAnimationFrame(animate);
}

init();
animate();

































// ================== ABout section particles code backround ==================
const aboutCanvas = document.getElementById("about-particles");
const aboutCtx = aboutCanvas.getContext("2d");

function resizeAboutCanvas() {
    aboutCanvas.width = aboutCanvas.offsetWidth;
    aboutCanvas.height = aboutCanvas.offsetHeight;
}
resizeAboutCanvas();
window.addEventListener("resize", resizeAboutCanvas);

let aboutParticles = [];

class AboutParticle {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * aboutCanvas.width;
        this.y = Math.random() * aboutCanvas.height;
        this.size = Math.random() * 2 + 2; // 0.3px se 1.5px
        this.speedY = Math.random() * 0.8 + 0.02; // very slow upward drift
        this.opacity = Math.random() * 0.5 + 0.1; // subtle opacity
        this.alphaDirection = Math.random() > 0.5 ? 1 : -1; // for shimmer effect
    }

    update() {
        this.y -= this.speedY;

        // Shimmer fade effect
        this.opacity += 0.005 * this.alphaDirection;
        if (this.opacity > 0.6) this.alphaDirection = -1;
        if (this.opacity < 0.1) this.alphaDirection = 1;

        if (this.y < 0) {
            this.y = aboutCanvas.height;
            this.x = Math.random() * aboutCanvas.width;
        }
    }

    draw() {
        aboutCtx.beginPath();
        aboutCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        aboutCtx.fillStyle = `rgba(162, 123, 92, ${this.opacity})`;
        aboutCtx.fill();
    }
}

function initAboutParticles() {
    aboutParticles = [];
    for (let i = 0; i < 120; i++) { // Increased density
        aboutParticles.push(new AboutParticle());
    }
}

function animateAboutParticles() {
    aboutCtx.clearRect(0, 0, aboutCanvas.width, aboutCanvas.height);

    aboutParticles.forEach(p => {
        p.update();
        p.draw();
    });

    requestAnimationFrame(animateAboutParticles);
}

initAboutParticles();
animateAboutParticles();

























// ================== Skills Section Particles ==================
const skillsCanvas = document.getElementById('skills-bg');
if (skillsCanvas) {
  const skillsCtx = skillsCanvas.getContext('2d');
  skillsCanvas.width = window.innerWidth;
  skillsCanvas.height = window.innerHeight;

  const skillsParticles = [];
  const skillsParticleCount = 50;

  for (let i = 0; i < skillsParticleCount; i++) {
    skillsParticles.push({
      x: Math.random() * skillsCanvas.width,
      y: Math.random() * skillsCanvas.height,
      radius: Math.random() * 3 + 1,
      speedX: Math.random() * 1 - 0.5,
      speedY: Math.random() * 1 - 0.5,
      color: `rgba(255,255,255,${Math.random() * 0.3 + 0.1})`
    });
  }

  function animateSkillsParticles() {
    skillsCtx.clearRect(0, 0, skillsCanvas.width, skillsCanvas.height);
    skillsParticles.forEach(p => {
      p.x += p.speedX;
      p.y += p.speedY;

      if (p.x < 0 || p.x > skillsCanvas.width) p.speedX *= -1;
      if (p.y < 0 || p.y > skillsCanvas.height) p.speedY *= -1;

      skillsCtx.beginPath();
      skillsCtx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      skillsCtx.fillStyle = p.color;
      skillsCtx.fill();
    });
    requestAnimationFrame(animateSkillsParticles);
  }

  animateSkillsParticles();

  window.addEventListener('resize', () => {
    skillsCanvas.width = window.innerWidth;
    skillsCanvas.height = window.innerHeight;
  });
}





// ================== Floating Icons Animation (The skills card icone enimate 360deg auto ) ==================
const icons = document.querySelectorAll('.floating-icon');
icons.forEach(icon => {
  let angle = 0;
  setInterval(() => {
    angle += 1; // rotation speed
    icon.style.transform = `translateY(${Math.sin(angle * 0.1) * 8}px) rotateY(${angle}deg)`;
  }, 20);
});




















// ================== Mobile Click & Hover Animation ==================
const cards = document.querySelectorAll('.project-card');

cards.forEach(card => {
  card.addEventListener('click', function (e) {

    // Prevent toggle if clicked on button
    if (e.target.tagName === "A") return;

    const overlay = this.querySelector('.project-overlay');
    const isActive = overlay.classList.contains('opacity-100');

    // Close all overlays first
    document.querySelectorAll('.project-overlay').forEach(o => {
      o.classList.remove('opacity-100', 'scale-100', 'translate-y-0');
      o.classList.add('opacity-0', 'scale-95', 'translate-y-6');
    });

    // Open overlay if not already active
    if (!isActive) {
      overlay.classList.remove('opacity-0', 'scale-95', 'translate-y-6');
      overlay.classList.add('opacity-100', 'scale-100', 'translate-y-0');
    }
  });
});

// ================== Ripple Effect for Buttons ==================
document.querySelectorAll('.ripple').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const circle = document.createElement('span');
    circle.classList.add('ripple-effect');
    this.appendChild(circle);

    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    circle.style.width = circle.style.height = size + 'px';
    circle.style.left = e.clientX - rect.left - size/2 + 'px';
    circle.style.top = e.clientY - rect.top - size/2 + 'px';

    setTimeout(() => {
      circle.remove();
    }, 600);
  });
});



















// ================== Projects Section Particles ==================
const projectsCanvas = document.getElementById("projects-particles");
if (projectsCanvas) {
  const projectsCtx = projectsCanvas.getContext("2d");

  function resizeProjectsCanvas() {
    projectsCanvas.width = projectsCanvas.offsetWidth;
    projectsCanvas.height = projectsCanvas.offsetHeight;
  }
  window.addEventListener("resize", resizeProjectsCanvas);
  resizeProjectsCanvas();

  const projectsParticles = [];
  for (let i = 0; i < 80; i++) {
    projectsParticles.push({
      x: Math.random() * projectsCanvas.width,
      y: Math.random() * projectsCanvas.height,
      r: Math.random() * 4  + 3,
      dx: Math.random() * 0.8 - 1,
      dy: Math.random() * 1 - 0.9
    });
  }

  function drawProjectsParticles() {
    projectsCtx.clearRect(0, 0, projectsCanvas.width, projectsCanvas.height);
    projectsParticles.forEach(p => {
      projectsCtx.beginPath();
      projectsCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      projectsCtx.fillStyle = "rgba(255,255,255,0.05)";
      projectsCtx.fill();
      p.x += p.dx;
      p.y += p.dy;

      if (p.x < 0 || p.x > projectsCanvas.width) p.dx *= -1;
      if (p.y < 0 || p.y > projectsCanvas.height) p.dy *= -1;
    });
    requestAnimationFrame(drawProjectsParticles);
  }
  drawProjectsParticles();
}
















// ================== Contact Section Particles ==================
const contactCanvas = document.getElementById("contact-particles");
if (contactCanvas) {
  const ctx = contactCanvas.getContext("2d");

  function resizeContactCanvas() {
    contactCanvas.width = contactCanvas.offsetWidth;
    contactCanvas.height = contactCanvas.offsetHeight;
  }
  window.addEventListener("resize", resizeContactCanvas);
  resizeContactCanvas();

  const contactParticles = [];
  for (let i = 0; i < 60; i++) {
    contactParticles.push({
      x: Math.random() * contactCanvas.width,
      y: Math.random() * contactCanvas.height,
      r: Math.random() * 2 + 1,
      dx: Math.random() * 0.5 - 0.25,
      dy: Math.random() * 0.5 - 0.25
    });
  }

  function drawContactParticles() {
    ctx.clearRect(0, 0, contactCanvas.width, contactCanvas.height);
    contactParticles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,0.05)";
      ctx.fill();
      p.x += p.dx;
      p.y += p.dy;

      if (p.x < 0 || p.x > contactCanvas.width) p.dx *= -1;
      if (p.y < 0 || p.y > contactCanvas.height) p.dy *= -1;
    });
    requestAnimationFrame(drawContactParticles);
  }
  drawContactParticles();
}



// ================== Ripple Effect on Button ==================
document.querySelectorAll(".ripple").forEach(btn => {
  btn.addEventListener("click", e => {
    const circle = document.createElement("span");
    circle.classList.add("ripple-circle");
    const rect = btn.getBoundingClientRect();
    circle.style.left = `${e.clientX - rect.left}px`;
    circle.style.top = `${e.clientY - rect.top}px`;
    btn.appendChild(circle);
    setTimeout(() => circle.remove(), 600);
  });
});