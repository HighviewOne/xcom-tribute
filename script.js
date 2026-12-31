  // ── Mobile nav toggle ──
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  function setNavOpen(isOpen) {
    navLinks.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  }

  navToggle.addEventListener('click', () => {
    setNavOpen(!navLinks.classList.contains('open'));
  });

  // Close mobile nav on link click or Escape
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setNavOpen(false));
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      setNavOpen(false);
      navToggle.focus();
    }
  });

  // Close it when focus or a click moves outside the nav, so it never covers the page
  const navbar = document.getElementById('navbar');
  navbar.addEventListener('focusout', e => {
    if (e.relatedTarget && !navbar.contains(e.relatedTarget)) setNavOpen(false);
  });
  document.addEventListener('click', e => {
    if (!navbar.contains(e.target)) setNavOpen(false);
  });

  // ── Active nav highlight ──
  // The current section is the last one whose top has passed 45% of the viewport.
  // Sections without a nav link (the quote) keep the previous link lit; the hero lights none.
  const navTargets = [...navLinks.querySelectorAll('a')].map(link => ({
    link, section: document.querySelector(link.getAttribute('href'))
  }));
  function updateActiveNav() {
    const line = window.innerHeight * 0.45;
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    let current = navTargets.filter(t => t.section.getBoundingClientRect().top <= line).pop();
    if (atBottom && window.scrollY > 0) current = navTargets[navTargets.length - 1];
    navTargets.forEach(t => {
      const isActive = t === current;
      t.link.classList.toggle('active', isActive);
      if (isActive) t.link.setAttribute('aria-current', 'location');
      else t.link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', updateActiveNav, { passive: true });
  window.addEventListener('resize', updateActiveNav);
  updateActiveNav();

  // ── Scroll fade-in ──
  const fadeObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));

  // ── Back to top ──
  const backBtn = document.getElementById('back-to-top');
  const updateBackBtn = () => backBtn.classList.toggle('visible', window.scrollY > 400);
  window.addEventListener('scroll', updateBackBtn, { passive: true });
  updateBackBtn();
  backBtn.addEventListener('click', () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    document.querySelector('.nav-logo').focus({ preventScroll: true });
  });
