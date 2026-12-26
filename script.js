'use strict';
const menu = document.getElementById('menu');
const nav = document.getElementById('nav');
function closeMenu() { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); }
menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded',String(open)); });
nav.querySelectorAll('a').forEach(link => link.addEventListener('click',closeMenu));
document.addEventListener('keydown',e => { if(e.key === 'Escape') closeMenu(); });
window.addEventListener('resize',() => { if(window.innerWidth > 850) closeMenu(); });
document.getElementById('year').textContent = new Date().getFullYear();
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => { entries.forEach(entry => { if(entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }); }, {threshold:0.08});
  document.querySelectorAll('.section').forEach(section => { section.classList.add('reveal'); observer.observe(section); });
}
