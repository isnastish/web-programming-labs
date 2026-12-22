import { createCard } from './card.js';
import { formatGenre, formatStatusFilter } from './format.js';
import type { Book } from './types/book.js';
import type { FilterState } from './types/filter-state.js';

export interface CatalogView {
  state: FilterState;
  total: number;                   // size of the whole catalog
  favorites: ReadonlySet<string>;  // book ids
  formId: string;
}

export function createEmptyState(message: string): HTMLLIElement {
  const item = document.createElement('li');
  item.className = 'catalog__empty';
  const text = document.createElement('p');
  text.textContent = message;
  item.append(text);
  return item;
}

// Names the conditions, for example: запит «кава», жанр «Детектив»
export function describeFilters(state: FilterState): string {
  const parts: string[] = [];
  const query = state.query.trim();
  if (query !== '') {
    parts.push(`запит «${query}»`);
  }
  parts.push(state.genre === 'all' ? 'усі жанри' : `жанр «${formatGenre(state.genre)}»`);
  if (state.status !== 'all') {
    parts.push(`стан «${formatStatusFilter(state.status)}»`);
  }
  return parts.join(', ');
}

// type="reset" with the form attribute resets the filter form from outside it
function createResetButton(formId: string): HTMLButtonElement {
  const button = document.createElement('button');
  button.type = 'reset';
  button.setAttribute('form', formId);
  button.className = 'button button--secondary';
  button.textContent = 'Скинути фільтри';
  return button;
}

export function createNothingFound(state: FilterState, formId: string): HTMLLIElement {
  const item = createEmptyState(`Нічого не знайдено: ${describeFilters(state)}.`);
  item.append(createResetButton(formId));
  return item;
}

// Replaces the whole list in one call. The total tells "no books at all" from "no books for these filters".
export function renderCatalog(
  list: HTMLUListElement,
  books: readonly Book[],
  template: HTMLTemplateElement,
  { state, total, favorites, formId }: CatalogView,
): void {
  if (total === 0) {
    list.replaceChildren(createEmptyState('У каталозі ще немає книг.'));
    return;
  }
  if (books.length === 0) {
    list.replaceChildren(createNothingFound(state, formId));
    return;
  }
  list.replaceChildren(...books.map((book) => createCard(book, template, {
    query: state.query,
    isFavorite: favorites.has(book.id),
  })));
}
