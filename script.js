// Theme Toggle
const htmlEl = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('jd-theme');

if (savedTheme) {
  htmlEl.setAttribute('data-theme', savedTheme);
} else if (window.matchMedia?.('(prefers-color-scheme: light)').matches) {
  htmlEl.setAttribute('data-theme', 'light');
}

themeToggle?.addEventListener('click', () => {
  const current = htmlEl.getAttribute('data-theme') || 'dark';
  const next = current === 'dark' ? 'light' : 'dark';
  htmlEl.setAttribute('data-theme', next);
  localStorage.setItem('jd-theme', next);
});

// Mobile Menu + Outside Click + Escape
const navbar = document.getElementById('navbar');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

const closeMobileMenu = () => {
  navLinks?.classList.remove('open');
  mobileMenuBtn?.setAttribute('aria-expanded', 'false');
};

mobileMenuBtn?.addEventListener('click', (e) => {
  e.stopPropagation();
  const isOpen = navLinks?.classList.toggle('open');
  mobileMenuBtn.setAttribute('aria-expanded', String(Boolean(isOpen)));
});

navLinks?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMobileMenu);
});

document.addEventListener('click', (e) => {
  if (navLinks?.classList.contains('open') && navbar && !navbar.contains(e.target)) {
    closeMobileMenu();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMobileMenu();
});

// Skill Filters (Click + Keyboard Arrows)
const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
const skillPills = document.querySelectorAll('.skill-pill');

function applySkillFilter(btn) {
  filterBtns.forEach((b) => {
    const active = b === btn;
    b.classList.toggle('active', active);
    b.setAttribute('aria-selected', String(active));
  });

  const filter = btn.getAttribute('data-filter');
  skillPills.forEach((pill) => {
    const cat = pill.getAttribute('data-cat');
    pill.classList.toggle('hidden', !(filter === 'all' || cat === filter));
  });

  btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
}

filterBtns.forEach((btn, idx) => {
  btn.addEventListener('click', () => applySkillFilter(btn));
  btn.addEventListener('keydown', (e) => {
    let nextIdx = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % filterBtns.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + filterBtns.length) % filterBtns.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = filterBtns.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      filterBtns[nextIdx].focus();
      applySkillFilter(filterBtns[nextIdx]);
    }
  });
});

// Toast & Copy Button
const toastEl = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('show');
  }, 2200);
}

document.querySelectorAll('.contact-copy-btn').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const value = btn.getAttribute('data-copy');
    if (!value) return;

    try {
      await navigator.clipboard.writeText(value);
      btn.textContent = 'Copied ✓';
      btn.classList.add('is-copied');
      showToast(`Copied: ${value}`);
      setTimeout(() => {
        btn.textContent = 'Copy';
        btn.classList.remove('is-copied');
      }, 2000);
    } catch {
      showToast('Copy unavailable — click email to compose');
    }
  });
});

// Scroll Progress & Active Nav Highlight
const scrollProgress = document.getElementById('scrollProgress');
const sections = Array.from(document.querySelectorAll('main section[id]'));
const navItems = document.querySelectorAll('.nav-links a');

function updateScrollUI() {
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  if (scrollProgress) {
    const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    scrollProgress.style.width = `${Math.min(100, Math.max(0, progress))}%`;
  }

  let activeId = sections[0]?.getAttribute('id') || 'hero';
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24) {
    activeId = sections[sections.length - 1]?.getAttribute('id') || activeId;
  } else {
    const offset = window.scrollY + 140;
    for (const sec of sections) {
      if (sec.offsetTop <= offset) {
        activeId = sec.getAttribute('id') || activeId;
      }
    }
  }

  navItems.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
  });
}

window.addEventListener('scroll', updateScrollUI, { passive: true });
updateScrollUI();

// Scroll Reveal
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08 }
);

revealEls.forEach((el) => revealObserver.observe(el));

// Save PDF / Print
document.getElementById('printBtn')?.addEventListener('click', () => {
  window.print();
});

// Current Year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}
