document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  if (navToggle && mainNav){
    navToggle.addEventListener('click', () => {
      const ul = mainNav.querySelector('ul');
      if (!ul) return;
      if (ul.style.display === 'flex' || ul.style.display === 'block') {
        ul.style.display = 'none';
      } else {

        if (window.innerWidth <= 900) {
          ul.style.display = 'block';
          ul.style.flexDirection = 'column';
          ul.style.gap = '8px';
        } else {
          ul.style.display = 'flex';
        }
      }
    });
  }

  window.addEventListener('resize', () => {
    const ul = mainNav ? mainNav.querySelector('ul') : null;
    if (!ul) return;
    if (window.innerWidth > 900) {
      ul.style.display = 'flex';
      ul.style.flexDirection = '';
    } else {
      ul.style.display = 'none';
    }
  });
});
