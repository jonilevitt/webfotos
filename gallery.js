const carousel = document.querySelector('.hero-carousel');
const slides = carousel.querySelectorAll('img');
const title = document.querySelector('.hero-title');
const category = document.querySelector('.hero-category');
const pauseButton = document.querySelector('.carousel-pause');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let current = 0;
let paused = reducedMotion.matches;
let timer;
function updateButton() {
  pauseButton.innerHTML = paused
    ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 11 7-11 7Z" fill="currentColor"/></svg>'
    : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14" fill="none" stroke="currentColor" stroke-width="3"/></svg>';
  pauseButton.title = paused ? 'Reproducir carrusel' : 'Pausar carrusel';
  pauseButton.setAttribute('aria-pressed', String(paused));
  pauseButton.setAttribute('aria-label', paused ? 'Reproducir carrusel' : 'Pausar carrusel');
}
function advance(direction = 1) {
  current = (current + direction + slides.length) % slides.length;
  carousel.classList.toggle("show-fabrics", current === 2);
  slides.forEach((slide, index) => {
    slide.classList.toggle('is-active', index === current);
    slide.setAttribute('aria-hidden', String(index !== current));
  });
  title.textContent = ['Luz de hogar', 'Color y materia', 'Rosa y mostaza'][current];
  category.textContent = current === 0 ? 'Interiores' : 'Textiles';
}
function schedule() {
  clearInterval(timer);
  if (!paused && !document.hidden) timer = setInterval(() => advance(), 4500);
}
pauseButton.addEventListener('click', () => { paused = !paused; updateButton(); schedule(); });
document.addEventListener('visibilitychange', schedule);
reducedMotion.addEventListener('change', event => { paused = event.matches; updateButton(); schedule(); });
slides.forEach((slide, index) => { slide.classList.toggle('is-active', index === 0); slide.setAttribute('aria-hidden', String(index !== 0)); });
updateButton();
schedule();

document.querySelector('.slide-prev').addEventListener('click', () => { advance(-1); schedule(); });
document.querySelector('.slide-next').addEventListener('click', () => { advance(1); schedule(); });
document.querySelectorAll('.site-menu nav a').forEach(link => link.addEventListener('click', () => { document.querySelector('.site-menu').open = false; }));
document.addEventListener('keydown', event => { if(event.key === 'Escape') document.querySelector('.site-menu').open = false; });

const categoryNames = {all:'Portfolio',producto:'Producto',video:'Video',retratos:'Retratos',contenido:'Contenido',personal:'Personal'};
document.querySelectorAll('[data-category]').forEach(link => link.addEventListener('click', () => {
  const category = link.dataset.category;
  let visible = 0;
  document.querySelectorAll('[data-work-category]').forEach(work => {
    const matches = category === 'all' || work.dataset.workCategory === category;
    work.hidden = !matches;
    if(matches) visible++;
  });
  document.querySelector('.portfolio-heading h2').textContent = categoryNames[category];
  const empty = document.querySelector('.portfolio-empty');
  empty.hidden = visible > 0;
  empty.textContent = category === 'personal' ? 'Próximamente, una selección de proyectos personales.' : 'Próximamente, una selección de trabajos de esta categoría.';
  document.querySelector('.photo-pair').hidden = visible === 0;
}));
