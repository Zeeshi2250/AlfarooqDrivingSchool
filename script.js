document.addEventListener('DOMContentLoaded', () => {
  // Set year safely
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.innerText = new Date().getFullYear();

  // Slider
  const slides = Array.from(document.querySelectorAll('.slide'));
  if (slides.length) {
    let idx = 0;
    slides[idx].classList.add('active');
    setInterval(() => {
      slides[idx].classList.remove('active');
      idx = (idx + 1) % slides.length;
      slides[idx].classList.add('active');
    }, 4800);
  }

  // Slogans
  const slogans = [
    "Drive Smart, Drive Safe with Alfarooq.",
    "Your Road to Safe Driving Starts Here.",
    "Learn Today, Drive for Life."
  ];
  const sloganEl = document.getElementById('sloganText');
  if (sloganEl) {
    let i = 0;
    sloganEl.textContent = slogans[i];
    setInterval(() => {
      i = (i + 1) % slogans.length;
      sloganEl.textContent = slogans[i];
    }, 3200);
  }

  // Drawer functions first (so smooth scroll can use them)
  const hamburger = document.getElementById('hamburger');
  const drawer = document.getElementById('mobileDrawer');
  const drawerClose = document.getElementById('drawerClose');

  function openDrawer() {
    if (!drawer) return;
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    hamburger?.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    hamburger?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger?.addEventListener('click', () => {
    if (drawer?.classList.contains('open')) closeDrawer();
    else openDrawer();
  });
  drawerClose?.addEventListener('click', closeDrawer);
  document.querySelectorAll('.mobile-drawer .m-link, .mobile-drawer .m-links a')
    .forEach(a => a.addEventListener('click', closeDrawer));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });

  // Smooth Scroll
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href.length > 1) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          closeDrawer();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  // Counters
  const targets = { exp: 10, stu: 1250, pass: 980 };
  const elExp = document.getElementById('countExp');
  const elStu = document.getElementById('countStu');
  const elPass = document.getElementById('countPass');
  const duration = 1700;

  function animate(el, to) {
    const startTime = performance.now();
    function step(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = t * (2 - t);
      el.innerText = Math.floor(eased * to);
      if (t < 1) requestAnimationFrame(step);
      else el.innerText = to.toLocaleString();
    }
    requestAnimationFrame(step);
  }

  function onVisible(element, cb) {
    const obs = new IntersectionObserver((entries, o) => {
      entries.forEach(en => {
        if (en.isIntersecting) { cb(); o.disconnect(); }
      });
    }, { threshold: 0.5 });
    obs.observe(element);
  }

  if (elExp && elStu && elPass) {
    onVisible(elExp, () => animate(elExp, targets.exp));
    onVisible(elStu, () => animate(elStu, targets.stu));
    onVisible(elPass, () => animate(elPass, targets.pass));
  }

  // Floating Action Buttons
  document.querySelectorAll('.fab').forEach(f => {
    f.addEventListener('focus', () => f.querySelector('.tip')?.classList.add('show'));
    f.addEventListener('blur', () => f.querySelector('.tip')?.classList.remove('show'));
  });

  // Close drawer if resized to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 880) closeDrawer();
  });
});
