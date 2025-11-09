// === МОДАЛЬНЕ ВІКНО ===
function openModal() {
  const modal = document.getElementById('request-modal');
  modal.style.display = 'flex';
}

function closeModal() {
  const modal = document.getElementById('request-modal');
  modal.style.display = 'none';
}

// коли сторінка завантажена
document.addEventListener('DOMContentLoaded', () => {
  const closeBtn = document.querySelector('.close-btn');

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }
});
