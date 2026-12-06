// Theme switcher (remembers your choice)
const root = document.documentElement;
const themeButtons = document.querySelectorAll('.themes button');
function setTheme(name) {
  root.dataset.theme = name;
  themeButtons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.set === name)));
  try { localStorage.setItem('theme', name); } catch (e) {}
}
let saved = null;
try { saved = localStorage.getItem('theme'); } catch (e) {}
setTheme(saved || 'navy');
themeButtons.forEach(b => b.addEventListener('click', () => setTheme(b.dataset.set)));

// Project filters
const cards = document.querySelectorAll('.card');
document.querySelectorAll('.filters button').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filters button').forEach(b => b.classList.toggle('on', b === btn));
    const f = btn.dataset.filter;
    cards.forEach(c => { c.hidden = f !== 'all' && !c.dataset.cat.split(' ').includes(f); });
  });
});

// Fade sections in as they scroll into view
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.feature, .card, .about .cols > div').forEach(el => {
    el.classList.add('reveal');
    io.observe(el);
  });
}

// Click a screenshot to see it full size
const box = document.querySelector('.lightbox');
if (box) {
  const big = box.querySelector('img');
  document.querySelectorAll('a.zoom').forEach(a => a.addEventListener('click', e => {
    e.preventDefault(); big.src = a.href; big.alt = a.querySelector('img').alt; box.hidden = false;
  }));
  const close = () => { box.hidden = true; big.src = ''; };
  box.addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden) close(); });
}
