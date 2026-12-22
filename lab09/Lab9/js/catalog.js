import { createCard } from './card.js';

export function createEmptyState(message = 'Нічого не знайдено') {
  const item = document.createElement('li');
  item.className = 'catalog__empty';
  item.textContent = message;
  return item;
}

// Replaces the whole list in one call and returns the number of cards.
export function renderCatalog(list, books, template) {
  if (books.length === 0) {
    list.replaceChildren(createEmptyState());
    return 0;
  }
  const cards = books.map((book) => createCard(book, template));
  list.replaceChildren(...cards);
  return cards.length;
}
