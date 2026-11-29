// Theme Toggle
const htmlEl = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('jd-theme');

if (savedTheme) {
  htmlEl.setAttribute('data-theme', savedTheme);
}

themeToggle?.addEventListener('click', () => {
  const current = htmlEl.getAttribute('data-theme') || 'dark';
  const next = current === 'dark' ? 'light' : 'dark';
  htmlEl.setAttribute('data-theme', next);
  localStorage.setItem('jd-theme', next);
});

// Mobile Menu
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

mobileMenuBtn?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
});

navLinks?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    mobileMenuBtn?.setAttribute('aria-expanded', 'false');
  });
});

// Skill Filters
const filterBtns = document.querySelectorAll('.filter-btn');
const skillPills = document.querySelectorAll('.skill-pill');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.getAttribute('data-filter');

    skillPills.forEach((pill) => {
      const cat = pill.getAttribute('data-cat');
      if (filter === 'all' || cat === filter) {
        pill.classList.remove('hidden');
      } else {
        pill.classList.add('hidden');
      }
    });
  });
});

// Copy Phone Number
document.querySelectorAll('.copy-btn').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const value = btn.getAttribute('data-copy');
    const labelEl = document.getElementById('phoneText');
    if (!value || !labelEl) return;

    try {
      await navigator.clipboard.writeText(value);
      const original = labelEl.textContent;
      labelEl.textContent = 'Copied to clipboard!';
      setTimeout(() => {
        labelEl.textContent = original;
      }, 1800);
    } catch {
      window.location.href = `tel:${value.replace(/\s+/g, '')}`;
    }
  });
});

// Scroll Reveal
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealEls.forEach((el) => observer.observe(el));

// Current Year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}
