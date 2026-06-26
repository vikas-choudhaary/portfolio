/* ─────────────────────────────────────────
   MAIN.JS — Scroll reveals + nav highlight
   ───────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {

  // ── Scroll-reveal observer ──────────────────────────────────
  const revealEls = document.querySelectorAll([
    '.hero__label',
    '.hero__name',
    '.hero__meta',
    '.band__statement',
    '.featured__title',
    '.about__label',
    '.about__body',
    '.skills__header',
    '.skills__group',
    '.projects__label',
    '.project-table__row',
    '.project-block__title',
    '.project-block__tags',
    '.project-block__bullets',
    '.education__label',
    '.education__entry',
    '.certifications__label',
    '.cert',
    '.quote-band__text',
    '.contact__label',
    '.contact__heading',
    '.contact__links',
    '.contact__location',
  ].join(','));

  revealEls.forEach((el) => el.classList.add('reveal'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));

  // ── Staggered children reveal ──────────────────────────────
  const staggerGroups = document.querySelectorAll('.skills__grid, .certifications__list, .education__entries, .contact__links');

  staggerGroups.forEach((group) => {
    const children = group.querySelectorAll('.skills__group, .cert, .education__entry, .contact__link');
    children.forEach((child, i) => {
      child.style.transitionDelay = `${i * 80}ms`;
    });
  });

  // ── Nav active state on scroll ─────────────────────────────
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link');

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            const href = link.getAttribute('href').replace('#', '');
            link.style.opacity = href === id ? '1' : '0.6';
          });
        }
      });
    },
    { threshold: 0.3, rootMargin: '-60px 0px -40% 0px' }
  );

  sections.forEach((section) => navObserver.observe(section));

  // ── Smooth hero name entrance ──────────────────────────────
  const heroName = document.querySelector('.hero__name');
  if (heroName) {
    heroName.style.opacity = '0';
    heroName.style.transform = 'translateY(30px)';
    heroName.style.transition = 'opacity 1s ease 0.2s, transform 1s ease 0.2s';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        heroName.style.opacity = '1';
        heroName.style.transform = 'translateY(0)';
      });
    });
  }

  const heroLabel = document.querySelector('.hero__label');
  if (heroLabel) {
    heroLabel.style.opacity = '0';
    heroLabel.style.transition = 'opacity 0.8s ease 0.05s';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        heroLabel.style.opacity = '0.6';
      });
    });
  }

  const heroMeta = document.querySelector('.hero__meta');
  if (heroMeta) {
    heroMeta.style.opacity = '0';
    heroMeta.style.transform = 'translateY(12px)';
    heroMeta.style.transition = 'opacity 0.8s ease 0.5s, transform 0.8s ease 0.5s';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        heroMeta.style.opacity = '0.7';
        heroMeta.style.transform = 'translateY(0)';
      });
    });
  }

  // ── Nav scroll background opacity ─────────────────────────
  const nav = document.getElementById('nav');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const current = window.scrollY;
    if (current > lastScroll && current > 100) {
      nav.style.transform = 'translateY(-100%)';
      nav.style.transition = 'transform 0.3s ease';
    } else {
      nav.style.transform = 'translateY(0)';
      nav.style.transition = 'transform 0.3s ease';
    }
    lastScroll = current;
  }, { passive: true });

});
