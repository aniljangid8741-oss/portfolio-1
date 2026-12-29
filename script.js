const canvas = document.getElementById('neural-canvas');
const ctx = canvas.getContext('2d');
let width, height, points = [], raf;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth; height = window.innerHeight;
  canvas.width = width * dpr; canvas.height = height * dpr;
  canvas.style.width = width + 'px'; canvas.style.height = height + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const count = Math.min(75, Math.max(28, Math.floor(width * height / 19000)));
  points = Array.from({length: count}, () => ({
    x: Math.random() * width, y: Math.random() * height,
    vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22,
    r: Math.random() * 1.4 + .5
  }));
}
function draw() {
  ctx.clearRect(0, 0, width, height);
  for (let i = 0; i < points.length; i++) {
    const p = points[i];
    if (!reducedMotion) { p.x += p.vx; p.y += p.vy; }
    if (p.x < 0 || p.x > width) p.vx *= -1;
    if (p.y < 0 || p.y > height) p.vy *= -1;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(101,245,220,.55)'; ctx.fill();
    for (let j = i + 1; j < points.length; j++) {
      const q = points[j], dx = p.x - q.x, dy = p.y - q.y, dist = Math.hypot(dx, dy);
      if (dist < 145) {
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
        ctx.strokeStyle = `rgba(101,245,220,${(1 - dist / 145) * .13})`;
        ctx.lineWidth = .7; ctx.stroke();
      }
    }
  }
  if (!reducedMotion) raf = requestAnimationFrame(draw);
}
resize(); draw();
window.addEventListener('resize', () => { cancelAnimationFrame(raf); resize(); draw(); });

const toggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
toggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();
