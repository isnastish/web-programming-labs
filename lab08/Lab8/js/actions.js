import { formatBookCount } from './format.js';

export function toggleFavorite(button) {
  const isPressed = button.getAttribute('aria-pressed') === 'true';
  button.setAttribute('aria-pressed', String(!isPressed));
}

export function toggleDescription(button, card) {
  const isExpanded = button.getAttribute('aria-expanded') === 'true';
  button.setAttribute('aria-expanded', String(!isExpanded));
  button.textContent = isExpanded ? 'Показати опис' : 'Сховати опис';
  card.querySelector('.book-card__description').hidden = isExpanded;
}

// Only the text changes: the live region itself is always in the markup.
export function updateFavoritesCounter(counter, list) {
  const count = list.querySelectorAll('[data-action="favorite"][aria-pressed="true"]').length;
  counter.textContent = `У вибраному ${formatBookCount(count)}`;
}

// One click handler for all cards, including those rendered later.
export function createCatalogClickHandler(counter) {
  return function handleCatalogClick(event) {
    const list = event.currentTarget;
    const button = event.target.closest('[data-action]');
    if (button === null || !list.contains(button)) {
      return;
    }
    if (button.dataset.action === 'favorite') {
      toggleFavorite(button);
      updateFavoritesCounter(counter, list);
    } else if (button.dataset.action === 'toggle-description') {
      toggleDescription(button, button.closest('.book-card'));
    }
  };
}
