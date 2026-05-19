/* ============================================================
   CRAFTED — main.js
   ============================================================ */

// -- Nav scroll & hamburger ----------------------------------
const nav     = document.querySelector('.nav');
const ham     = document.querySelector('.nav__ham');
const drawer  = document.querySelector('.nav__drawer');

function updateNav() {
  if (window.scrollY > 30) {
    nav.classList.add('nav--scrolled');
  } else {
    nav.classList.remove('nav--scrolled');
  }
}
updateNav();
window.addEventListener('scroll', updateNav, { passive: true });

ham?.addEventListener('click', () => {
  const open = ham.classList.toggle('open');
  drawer?.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
});

document.querySelectorAll('.nav__drawer-link').forEach(link => {
  link.addEventListener('click', () => {
    ham?.classList.remove('open');
    drawer?.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// Close drawer on outside click
document.addEventListener('click', e => {
  if (drawer?.classList.contains('open') &&
      !drawer.contains(e.target) &&
      !ham?.contains(e.target)) {
    ham?.classList.remove('open');
    drawer.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// -- Active nav link -----------------------------------------
(function markActive() {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link, .nav__drawer-link').forEach(a => {
    const href = a.getAttribute('href') || '';
    if (href === page || (page === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
})();

// -- Scroll animations (Intersection Observer) ---------------
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('vis');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });

document.querySelectorAll('.fade-up, .fade-in, .stagger').forEach(el => io.observe(el));

// -- FAQ accordion -------------------------------------------
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item   = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// -- Contact form --------------------------------------------
const form     = document.getElementById('quote-form');
const formBody = document.getElementById('form-body');
const success  = document.getElementById('form-success');

form?.addEventListener('submit', e => {
  e.preventDefault();
  const btn = form.querySelector('.form-submit-btn');
  if (btn) {
    btn.textContent = 'Sending…';
    btn.disabled = true;
  }
  setTimeout(() => {
    if (formBody)  formBody.style.display = 'none';
    if (success)   success.classList.add('show');
  }, 1100);
});

// -- Smooth-scroll for same-page anchors ---------------------
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id  = a.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
