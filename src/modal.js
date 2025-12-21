// === МОДАЛЬНЕ ВІКНО ===
export function openModal() {
  document.getElementById('request-modal').style.display = 'flex';
}

export function closeModal() {
  document.getElementById('request-modal').style.display = 'none';
}

document.addEventListener('DOMContentLoaded', () => {
  const closeBtn = document.querySelector('.close-btn');
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
});

