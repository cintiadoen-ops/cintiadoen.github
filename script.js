document.addEventListener('DOMContentLoaded', function () {
  const pages = Array.from(document.querySelectorAll('.page'));
  const navLinks = Array.from(document.querySelectorAll('a[data-route]'));
  const hamburger = document.querySelector('.hamburger');
  const yearEl = document.getElementById('year');
  yearEl.textContent = new Date().getFullYear();

  function showPage(id) {
    pages.forEach(p => {
      if (p.id === id) {
        p.classList.add('active');
        p.focus();
      } else {
        p.classList.remove('active');
      }
    });
    navLinks.forEach(a => {
      if (a.getAttribute('href') === '#' + id) a.classList.add('active');
      else a.classList.remove('active');
    });
  }

  function handleRoute() {
    const hash = window.location.hash.replace('#', '') || 'about';
    showPage(hash);
  }

  navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const target = this.getAttribute('href');
      if (history.pushState) {
        history.pushState(null, '', target);
        handleRoute();
      } else {
        window.location.hash = target;
      }
      if (window.innerWidth < 768) {
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('nav-open');
      }
    });
  });

  window.addEventListener('popstate', handleRoute);
  window.addEventListener('hashchange', handleRoute);
  handleRoute();

  hamburger.addEventListener('click', function () {
    const expanded = this.getAttribute('aria-expanded') === 'true';
    this.setAttribute('aria-expanded', String(!expanded));
    document.body.classList.toggle('nav-open');
  });
});
