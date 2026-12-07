/* =========================================================
   ByTM AI — Site interactions
   ========================================================= */

// WhatsApp number used by the demo form and the floating chat button
// (country code + number, no "+" or spaces)
const WHATSAPP_NUMBER = "919895501234";

const page = window.location.pathname.split('/').pop() || 'index.html';

/* ---------- Nav: scrolled state + active link ---------- */
const nav = document.querySelector('.nav');
const onScroll = () => nav && nav.classList.toggle('scrolled', window.scrollY > 12);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

document.querySelectorAll('.nav-links a').forEach(a => {
  if (a.getAttribute('href') === page) a.classList.add('active');
});

/* ---------- Mobile menu ---------- */
(() => {
  const burger = document.querySelector('.hamburger');
  if (!burger) return;
  const links = [
    ['Home', 'index.html'],
    ['Features', 'features.html'],
    ['About Us', 'about.html'],
    ['Contact', 'about.html#contact'],
  ];
  const menu = document.createElement('div');
  menu.className = 'mobile-nav';
  menu.innerHTML = `
    <div>${links.map(([l, h]) => `<a class="m-link${h === page ? ' active' : ''}" href="${h}">${l}<i class="fa-solid fa-arrow-right"></i></a>`).join('')}</div>
    <a href="about.html#contact" class="btn btn-primary">Book a Free Demo <i class="fa-solid fa-arrow-right"></i></a>`;
  document.body.appendChild(menu);

  const toggle = (open) => {
    menu.classList.toggle('open', open);
    burger.classList.toggle('active', open);
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
  };
  burger.addEventListener('click', () => toggle(!menu.classList.contains('open')));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggle(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });
})();

/* ---------- Scroll reveal ---------- */
(() => {
  const els = document.querySelectorAll('.reveal, .panel');
  if (!('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('in')); return; }
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => io.observe(el));
})();

/* ---------- FAQ accordion ---------- */
document.querySelectorAll('.faq-item').forEach(item => {
  const q = item.querySelector('.faq-q');
  const a = item.querySelector('.faq-a');
  q.addEventListener('click', () => {
    const open = item.classList.toggle('open');
    q.setAttribute('aria-expanded', String(open));
    a.style.maxHeight = open ? a.scrollHeight + 'px' : '0';
  });
});

/* ---------- Features page: sticky sub-nav scrollspy ---------- */
(() => {
  const navLinks = document.querySelectorAll('.feat-nav a');
  if (!navLinks.length) return;
  const bar = document.querySelector('.feat-nav');
  const wrap = document.querySelector('.feat-nav-wrap');
  const sections = [...navLinks].map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);

  // Height of the fixed top nav + sticky feature bar, so sections land just below them
  const offset = () => (nav ? nav.offsetHeight : 0) + (wrap ? wrap.offsetHeight : 0) + 8;

  let current = null;
  const setActive = (id) => {
    if (id === current) return;
    current = id;
    navLinks.forEach(a => {
      const on = a.getAttribute('href') === '#' + id;
      a.classList.toggle('active', on);
      // Scroll only the chip bar horizontally; never touch the page's vertical scroll
      if (on && bar) bar.scrollTo({ left: a.offsetLeft - (bar.clientWidth - a.offsetWidth) / 2, behavior: 'smooth' });
    });
  };

  // Which section is under the sticky bar right now
  const spy = () => {
    const y = window.scrollY + offset() + 2;
    let id = sections[0].id;
    for (const s of sections) if (s.offsetTop <= y) id = s.id;
    // At the very bottom of the page, the last section wins
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) id = sections[sections.length - 1].id;
    setActive(id);
  };

  // While a click-triggered scroll is running, keep the clicked chip highlighted
  // (released when scrolling stops; long safety timeout for browsers without `scrollend`)
  let locked = false, lockTimer = 0, idleTimer = 0;
  const unlock = () => { locked = false; clearTimeout(lockTimer); spy(); };
  window.addEventListener('scroll', () => {
    if (!locked) { spy(); return; }
    clearTimeout(idleTimer);
    idleTimer = setTimeout(unlock, 180); // fallback: scroll has been idle
  }, { passive: true });
  window.addEventListener('scrollend', () => { if (locked) unlock(); });

  const goTo = (id, smooth) => {
    const s = document.getElementById(id);
    if (!s) return;
    const top = Math.max(0, s.offsetTop - offset() + 2);
    setActive(id);
    if (Math.abs(window.scrollY - top) < 2) return;
    locked = true;
    clearTimeout(lockTimer);
    lockTimer = setTimeout(unlock, 4000);
    window.scrollTo({ top, behavior: smooth ? 'smooth' : 'auto' });
  };

  navLinks.forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    const id = a.getAttribute('href').slice(1);
    history.replaceState(null, '', '#' + id);
    goTo(id, true);
  }));

  // Arriving with a hash (e.g. from the footer links)
  if (location.hash && document.getElementById(location.hash.slice(1))) {
    window.addEventListener('load', () => goTo(location.hash.slice(1), false));
  }
  spy();
})();

/* ---------- Demo request form → WhatsApp ---------- */
(() => {
  const form = document.querySelector('#demo-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const d = Object.fromEntries(new FormData(form).entries());
    const msg =
`Hello ByTM AI team, I'd like to book a demo.

Name: ${d.name}
Organisation: ${d.company || '-'}
Email: ${d.email}
Phone: ${d.phone}
I am a: ${d.role}
Message: ${d.message || '-'}`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    const win = window.open(url, '_blank');
    if (win) win.opener = null;
    else window.location.href = url; // popup blocked: open WhatsApp in this tab instead
    form.closest('.form-card').classList.add('sent');
  });
})();

/* ---------- Floating WhatsApp button + footer year ---------- */
(() => {
  const wa = document.createElement('a');
  wa.className = 'wa-float';
  wa.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I'd like to know more about ByTM AI.")}`;
  wa.target = '_blank'; wa.rel = 'noopener';
  wa.setAttribute('aria-label', 'Chat with us on WhatsApp');
  wa.innerHTML = '<i class="fa-brands fa-whatsapp"></i>';
  document.body.appendChild(wa);
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
})();
