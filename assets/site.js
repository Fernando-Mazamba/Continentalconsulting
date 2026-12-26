(() => {
  const menu = document.getElementById('menu');
  const nav = document.getElementById('nav');
  const set = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
  menu.addEventListener('click', () => set(!nav.classList.contains('open')));
  nav.addEventListener('click', event => { if (event.target.closest('a')) set(false); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') set(false); });

  // Un clic en una norma la deja elegida en el formulario.
  document.querySelectorAll('[data-norm]').forEach(link => link.addEventListener('click', () => {
    document.getElementById('norma').value = link.dataset.norm;
  }));
  document.getElementById('year').textContent = new Date().getFullYear();
})();
