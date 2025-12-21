import { openModal, closeModal } from './modal.js';
window.openModal = openModal;
window.closeModal = closeModal;


// === Плавна поява секцій ===
const revealEls = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // ⏳ невелика затримка для природності
        setTimeout(() => {
          entry.target.classList.add('is-visible');
        }, 300); // 300 мс — можна змінити на 200–600
        obs.unobserve(entry.target);
      }
    });
  }, { 
    threshold: 0.2, 
    rootMargin: '0px 0px -20% 0px' // елемент має зайти трохи глибше у вікно
  });

  revealEls.forEach(el => io.observe(el));
} else {
  // fallback для старих браузерів
  revealEls.forEach(el => el.classList.add('is-visible'));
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


// === Плавна поява hero при завантаженні ===
window.addEventListener('load', () => {
  setTimeout(() => {
    document.querySelectorAll('#hero .reveal')
      .forEach(el => el.classList.add('is-visible'));
  }, 300); // також можна трохи змінити для кращого таймінгу
});




// === Повноекранні картки послуг ===
const cards = document.querySelectorAll('.service-card');
const detail = document.querySelector('#service-detail');
const detailTitle = document.querySelector('#detail-title');
const detailText = document.querySelector('#detail-text');
const servicesGrid = document.querySelector('.services-grid');

const serviceInfo = {
  0: { title: 'Підбір авто за бюджетом', text: 'Ми допоможемо знайти найкращий автомобіль саме під ваш бюджет. Ви вказуєте суму, а ми підбираємо оптимальні варіанти з Європи, враховуючи стан авто, пробіг, рік випуску та ваші побажання. Проводимо перевірку історії, технічного стану та чесності пробігу. Ви отримуєте готовий список перевірених варіантів без ризику переплат і зайвих витрат.' },
  1: { title: 'Технічний огляд', text: 'Перед купівлею ми проводимо детальний технічний огляд автомобіля в Європі. Перевіряємо двигун, коробку передач, ходову частину, електроніку, кузов і салон. Фіксуємо всі недоліки та реальний стан авто у звіті з фото й відео. Ви отримуєте повну картину технічного стану, щоб прийняти впевнене рішення про покупку.' },
  2: { title: 'Доставка з Європи', text: 'Організовуємо повну логістику доставки автомобіля з будь-якої країни Європи до України. Беремо на себе всі етапи — від оформлення документів до транспортування авто автовозом чи своїм ходом. Ви отримуєте автомобіль швидко, безпечно та без зайвих турбот, з гарантією збереження його стану під час перевезення.' },
  3: { title: 'Митне оформлення', text: 'Повністю беремо на себе процес розмитнення автомобіля. Готуємо всі необхідні документи, розраховуємо вартість митних платежів, супроводжуємо авто під час проходження митниці. Ви економите час і уникаєте бюрократії — отримуєте авто, готове до офіційної реєстрації в Україні.' },
  4: { title: 'Сертифікація', text: 'Після доставки ми проводимо повну сертифікацію автомобіля відповідно до українських стандартів. Перевіряємо технічний стан, екологічні норми та відповідність вимогам безпеки. Готуємо всі документи для реєстрації в сервісному центрі МВС. Ви отримуєте авто, повністю готове до експлуатації на території України.' },
  5: { title: 'Страхування', text: 'Допоможемо оформити надійне страхування для вашого авто — як обов’язкове (ОСЦПВ), так і добровільне (КАСКО). Підберемо найвигідніші умови серед перевірених страхових компаній, пояснимо всі деталі договору та супроводимо під час оформлення. Ви отримуєте повний захист від непередбачуваних ситуацій уже з першого дня володіння автомобілем.' }
};

// === Відкриття картки ===
cards.forEach((card, i) => {
  card.addEventListener('click', () => {
    // Прибираємо попередній напрямок
    detail.classList.remove('from-left', 'from-right', 'from-top', 'from-bottom');

    // Визначаємо напрям появи
    if (i === 0 || i === 3) detail.classList.add('from-left');
    else if (i === 1) detail.classList.add('from-top');
    else if (i === 2 || i === 4) detail.classList.add('from-right');
    else if (i === 5) detail.classList.add('from-bottom');

    // Наповнення текстом
    detailTitle.textContent = serviceInfo[i].title;
    detailText.textContent = serviceInfo[i].text;

    // Показуємо картку
    detail.classList.add('active');
    servicesGrid.classList.add('inactive');
  });
});

// === Закриття при кліку поза карткою ===
detail.addEventListener('click', (e) => {
  if (e.target === detail) {
    detail.classList.remove('active');
    servicesGrid.classList.remove('inactive');
  }
});

  new Splide('#catalog-slider', {
    type: 'loop',
    perPage: 3,
    focus: 'center',
    autoplay: true,
    interval: 3000,
    pauseOnHover: true,
    speed: 1000,
    gap: '2rem',
    breakpoints: {
      768: { perPage: 1 },
      1024: { perPage: 2 },
    },
  }).mount();


  document.querySelectorAll('.car-card').forEach(card => {
  const video = card.querySelector('.car-video');

  card.addEventListener('mouseenter', () => {
    if (video) {
      video.currentTime = 0;
      video.play();
    }
  });

  card.addEventListener('mouseleave', () => {
    if (video) video.pause();
  });
});





// === Відкриття/закриття карток відгуків ===
function toggleReviewCardZoom() {
  const isMobile = window.matchMedia("(max-width: 768px)").matches;

  if (isMobile) {
    document.removeEventListener('click', handleClick);
    return;
  }

  document.addEventListener('click', handleClick);
}

toggleReviewCardZoom();
window.addEventListener("resize", toggleReviewCardZoom);


let activeCard = null;
let originalCard = null;
let isReturning = false;

function handleClick(e) {
  const card = e.target.closest('.review-card');

  // [1] Якщо клік по картці
  if (card && !activeCard && !isReturning) {
    openCard(card);
    return;
  }

  // [2] Якщо клік по фону — закриваємо
  if (activeCard && !activeCard.contains(e.target) && !isReturning) {
    closeCard();
  }
}

function openCard(card) {
  originalCard = card;
  const rect = card.getBoundingClientRect();

  const clone = card.cloneNode(true);
  activeCard = clone;
  clone.classList.add('transitioning');
  document.body.appendChild(clone);

  Object.assign(clone.style, {
    position: 'fixed',
    top: rect.top + 'px',
    left: rect.left + 'px',
    width: rect.width + 'px',
    height: rect.height + 'px',
    transformOrigin: 'center center',
    transition: 'transform 0.5s ease, top 0.5s ease, left 0.5s ease',
    zIndex: 1001,
    borderRadius: '20px',
  });

  originalCard.style.opacity = '0';
  originalCard.style.pointerEvents = 'none';

  document.body.classList.add('overlay-active');

  requestAnimationFrame(() => {
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const translateX = centerX - (rect.left + rect.width / 2);
    const translateY = centerY - (rect.top + rect.height / 2);
    clone.style.transform = `translate(${translateX}px, ${translateY}px) scale(1.5)`;
  });
}

function closeCard() {
  if (!activeCard || !originalCard) return;
  isReturning = true;

  const rect = originalCard.getBoundingClientRect();
  activeCard.style.transform = 'translate(0,0) scale(1)';
  activeCard.style.top = rect.top + 'px';
  activeCard.style.left = rect.left + 'px';
  activeCard.style.zIndex = '1';
  document.body.classList.remove('overlay-active');

  activeCard.addEventListener(
    'transitionend',
    () => {
      // [NEW] заміна оригіналу клонованою версією
      originalCard.replaceWith(activeCard);

      // очищаємо стилі, щоб картка знову поводилася як звичайна
      activeCard.style.position = '';
      activeCard.style.top = '';
      activeCard.style.left = '';
      activeCard.style.width = '';
      activeCard.style.height = '';
      activeCard.style.transform = '';
      activeCard.style.transition = '';
      activeCard.style.zIndex = '';
      activeCard.style.borderRadius = '';
      activeCard.style.pointerEvents = '';
      activeCard.style.opacity = '1';

      // скидаємо стани
      activeCard = null;
      originalCard = null;
      isReturning = false;
    },
    { once: true }
  );
}


// === Плавний скрол по якорях з урахуванням фіксованого хедера ===
// 1) обчислюємо висоту хедера (якщо він fixed)
const header = document.querySelector('header');
function headerOffset() {
  return header ? header.offsetHeight - 10 : 0;
}

// 2) універсальна функція скролу до елемента
function smoothScrollTo(hash) {
  if (!hash || hash === '#') return;
  const target = document.querySelector(hash);
  if (!target) return;

  const y = target.getBoundingClientRect().top + window.pageYOffset - (headerOffset() + 8); // + невеликий зазор
  window.scrollTo({ top: y, behavior: 'smooth' });
}

// 3) меню: всі <a href="#..."> в <nav>
document.querySelectorAll('nav a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    smoothScrollTo(link.getAttribute('href'));
  });
});

// 4) будь-які кнопки/елементи з data-scroll="#id"
document.querySelectorAll('[data-scroll]').forEach(el => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    smoothScrollTo(el.dataset.scroll);
  });
});

document.getElementById("request-form").addEventListener("submit", function(e) {
  e.preventDefault();

  const form = e.target;
  fetch(form.action, {
    method: "POST",
    body: new FormData(form),
    headers: { 'Accept': 'application/json' }
  }).then(response => {
    if (response.ok) {
      alert("✅ Заявку успішно відправлено!");
      form.reset();
      closeModal();
    } else {
      alert("❌ Помилка при відправленні!");
    }
  });
});


// ===== MOBILE MENU TOGGLE =====
const burgerBtn = document.getElementById('burgerBtn');
const mobileMenu = document.getElementById('mobileMenu');
const menuClose = document.getElementById('menuClose');

function openMobileMenu() {
  if (!mobileMenu) return;
  mobileMenu.classList.add('is-open');
  mobileMenu.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
  if (!mobileMenu) return;
  mobileMenu.classList.remove('is-open');
  mobileMenu.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

burgerBtn?.addEventListener('click', openMobileMenu);
menuClose?.addEventListener('click', closeMobileMenu);

// закривати меню при кліку на пункт
document.querySelectorAll('.mobile-menu a[href^="#"]').forEach(a => {
  a.addEventListener('click', () => closeMobileMenu());
});





// ініціалізація Splide (тільки коли мобілка)
let reviewsMobileSplide = null;

function mountReviewsMobileSplide() {
  const el = document.querySelector("#reviewsSplideMobile");
  if (!el) return;

  const isMobile = window.matchMedia("(max-width: 768px)").matches;

  // якщо мобілка — монтуємо (якщо ще не змонтовано)
  if (isMobile && !reviewsMobileSplide) {
    reviewsMobileSplide = new Splide(el, {
      type: "loop",
      perPage: 1,
      perMove: 1,
      gap: "16px",
      pagination: true,
      arrows: true,
      autoplay: true,
      interval: 3500,
      pauseOnHover: true,
      pauseOnFocus: true,
    });

    reviewsMobileSplide.mount();
  }

  // якщо НЕ мобілка — зносимо
  if (!isMobile && reviewsMobileSplide) {
    reviewsMobileSplide.destroy(true);
    reviewsMobileSplide = null;
  }
}

window.addEventListener("load", mountReviewsMobileSplide);
window.addEventListener("resize", mountReviewsMobileSplide);

new Splide(el, {
  type: "loop",
  perPage: 1,
  perMove: 1,
  gap: "18px",
  peek: { before: 0, after: 70 }, // видно частину наступної картки
  pagination: true,
  arrows: false,
  autoplay: true,
  interval: 3500,
  pauseOnHover: true,
  pauseOnFocus: true,
}).mount();














