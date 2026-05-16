/* =============================================
   VOYAGO — Main JavaScript
   ============================================= */

// ── Hamburger Menu ──
const hamburger = document.querySelector('.hamburger');
const navLinks  = document.querySelector('.nav-links');
if (hamburger) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('active');
  });
}

// ── Active nav link ──
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
  if (link.getAttribute('href') === currentPage) link.classList.add('active');
});

// ── Scroll fade-in ──
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12 });
document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// ── Toast notification ──
function showToast(msg, type = 'success') {
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.classList.add('show'), 50);
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 400); }, 3500);
}

// ── Filter Tabs (Packages page) ──
document.querySelectorAll('.filter-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const filter = tab.dataset.filter;
    document.querySelectorAll('.pkg-card').forEach(card => {
      card.style.display = (filter === 'all' || card.dataset.cat === filter) ? '' : 'none';
    });
  });
});

// ── Search Form ──
const searchForm = document.getElementById('searchForm');
if (searchForm) {
  searchForm.addEventListener('submit', e => {
    e.preventDefault();
    const dest = document.getElementById('destination')?.value;
    if (!dest) { showToast('Please enter a destination', 'error'); return; }
    showToast(`Searching trips to ${dest}... ✈️`);
    setTimeout(() => { window.location.href = 'pages/packages.html'; }, 1200);
  });
}

// ── Contact Form ──
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    showToast('Message sent! We\'ll reply within 24 hours 🎉');
    contactForm.reset();
  });
}

// ── Booking Multi-step ──
let currentStep = 1;
const totalSteps = 3;

function updateSteps() {
  document.querySelectorAll('.step').forEach((s, i) => {
    s.classList.remove('active', 'done');
    if (i + 1 === currentStep) s.classList.add('active');
    if (i + 1 < currentStep)  s.classList.add('done');
  });
  document.querySelectorAll('.step-panel').forEach((p, i) => {
    p.style.display = (i + 1 === currentStep) ? '' : 'none';
  });
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  if (prevBtn) prevBtn.style.display = currentStep === 1 ? 'none' : '';
  if (nextBtn) nextBtn.textContent = currentStep === totalSteps ? 'Confirm Booking' : 'Next →';
}

const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
if (nextBtn) {
  nextBtn.addEventListener('click', () => {
    if (currentStep < totalSteps) { currentStep++; updateSteps(); }
    else {
      showToast('Booking confirmed! Check your email 🎉');
      setTimeout(() => { window.location.href = '../index.html'; }, 2000);
    }
  });
}
if (prevBtn) {
  prevBtn.addEventListener('click', () => {
    if (currentStep > 1) { currentStep--; updateSteps(); }
  });
}
if (document.querySelector('.step-bar')) updateSteps();

// ── Sticky navbar shadow on scroll ──
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (navbar) navbar.style.boxShadow = window.scrollY > 20 ? '0 4px 24px rgba(26,26,46,0.12)' : '';
});

// ── Smooth scroll for anchor links ──
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});
