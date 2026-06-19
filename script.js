// Portfolio page interactions and animated effects

const loader = document.getElementById('loader');
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('load', () => {
  window.setTimeout(() => {
    loader.classList.add('hide');
  }, 700);
});

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

navItems.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

const animatedElements = document.querySelectorAll('[data-animate]');
const progressBars = document.querySelectorAll('.progress-bar');

const observerOptions = {
  threshold: 0.18,
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) {
      return;
    }
    entry.target.classList.add('visible');

    const progress = entry.target.querySelector('.progress-bar');
    if (progress) {
      progress.style.width = progress.dataset.progress;
    }
  });
}, observerOptions);

animatedElements.forEach((element) => revealObserver.observe(element));

// Animate skill bars for users who scroll directly to Skills section
const skillSection = document.getElementById('skills');
if (skillSection) {
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        progressBars.forEach((bar) => {
          bar.style.width = bar.dataset.progress;
        });
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.25 });

  skillObserver.observe(skillSection);
}
const canvas = document.getElementById("bubbleCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let bubbles = [];

class Bubble {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = Math.random() * 8 + 2;
    this.speedY = Math.random() * 2 + 1;
    this.alpha = 1;
  }

  update() {
    this.y -= this.speedY;
    this.alpha -= 0.02;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(0, 200, 255, ${this.alpha})`;
    ctx.fill();
  }
}

window.addEventListener("mousemove", (e) => {
  for (let i = 0; i < 2; i++) {
    bubbles.push(new Bubble(e.clientX, e.clientY));
  }
});
