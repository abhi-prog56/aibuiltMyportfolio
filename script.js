// Mobile nav toggle
const navToggleButton = document.querySelector('.nav-toggle');
const navList = document.querySelector('.nav-list');

if (navToggleButton && navList) {
  navToggleButton.addEventListener('click', () => {
    const isOpen = navList.classList.toggle('open');
    navToggleButton.setAttribute('aria-expanded', String(isOpen));
  });
}

// Smooth scroll for same-page anchors
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (event) => {
    const href = anchor.getAttribute('href');
    if (!href || href.length < 2) return;
    const elementId = href.substring(1);
    const target = document.getElementById(elementId);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      navList?.classList.remove('open');
      navToggleButton?.setAttribute('aria-expanded', 'false');
    }
  });
});

// Contact form: open mail client
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = /** @type {HTMLInputElement} */ (document.getElementById('name')).value.trim();
    const email = /** @type {HTMLInputElement} */ (document.getElementById('email')).value.trim();
    const message = /** @type {HTMLTextAreaElement} */ (document.getElementById('message')).value.trim();

    const subject = encodeURIComponent(`Portfolio Contact - ${name || 'No Name'}`);
    const bodyLines = [
      `Name: ${name}`,
      `Email: ${email}`,
      '',
      message,
    ];
    const body = encodeURIComponent(bodyLines.join('\n'));
    const mailto = `mailto:abhihp91102@gmail.com?subject=${subject}&body=${body}`;
    window.location.href = mailto;
  });
}

// Year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// Active section highlighting in sidebar
const sectionIds = ['about', 'skills', 'projects', 'education', 'achievements', 'experience', 'contact'];
const sections = sectionIds
  .map((id) => document.getElementById(id))
  .filter((el) => !!el);
const sidebarLinks = sectionIds
  .map((id) => document.querySelector(`.nav-list a[href="#${id}"]`))
  .filter((el) => !!el);

if (sections.length && sidebarLinks.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const id = entry.target.getAttribute('id');
        const link = document.querySelector(`.nav-list a[href="#${id}"]`);
        if (!link) return;
        if (entry.isIntersecting) {
          sidebarLinks.forEach((l) => l.classList.remove('active'));
          link.classList.add('active');
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px', threshold: 0.01 }
  );
  sections.forEach((sec) => observer.observe(sec));
}

