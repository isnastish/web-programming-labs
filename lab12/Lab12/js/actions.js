import { formatBookCount } from './format.js';
export function toggleFavorite(button) {
    const isPressed = button.getAttribute('aria-pressed') === 'true';
    button.setAttribute('aria-pressed', String(!isPressed));
    return !isPressed;
}
export function toggleDescription(button, card) {
    const isExpanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!isExpanded));
    button.textContent = isExpanded ? 'Показати опис' : 'Сховати опис';
    card.querySelector('.book-card__description').hidden = isExpanded;
}
// Only the text changes: the live region itself is always in the markup.
export function updateFavoritesCounter(counter, count) {
    counter.textContent = `У вибраному ${formatBookCount(count)}`;
}
// One click handler for all cards, including those rendered later.
// favorites is a Set of ids: it outlives the cards, which every filter rebuilds.
export function createCatalogClickHandler(counter, favorites) {
    return function handleCatalogClick(event) {
        const list = event.currentTarget;
        const button = event.target.closest('[data-action]');
        if (button === null || !list.contains(button)) {
            return;
        }
        const card = button.closest('.book-card');
        if (button.dataset.action === 'favorite') {
            if (toggleFavorite(button)) {
                favorites.add(card.dataset.id);
            }
            else {
                favorites.delete(card.dataset.id);
            }
            updateFavoritesCounter(counter, favorites.size);
        }
        else if (button.dataset.action === 'toggle-description') {
            toggleDescription(button, card);
        }
    };
}
//# sourceMappingURL=actions.js.map