// === Плавна поява секцій ===
const revealEls = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  revealEls.forEach(el => io.observe(el));
}

// === Меню, яке ховає кнопку для активної секції ===
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        const sectionName = link.dataset.section;
        if (sectionName === id) {
          link.classList.add('hidden');
        } else {
          link.classList.remove('hidden');
        }
      });
    }
  });
}, { threshold: 0.6 });

sections.forEach(section => observer.observe(section));

// === Хедер зникає на hero ===
const header = document.querySelector('header');
const hero = document.querySelector('#hero');

window.addEventListener('scroll', () => {
  const heroBottom = hero.getBoundingClientRect().bottom;
  header.style.opacity = heroBottom < 100 ? '1' : '0';
});
