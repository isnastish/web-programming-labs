// Entry point of the catalog page: finds elements, keeps the state,
// registers handlers and redraws the page from the state.
import { handleCatalogClick, updateFavoritesCounter } from './actions.js';
import { renderCatalog } from './catalog.js';
import { applyFilters, setReadStatus } from './collection.js';
import { books } from './data.js';
import { debounce } from './debounce.js';
import { requireElement } from './dom.js';
import {
  buildFilterUrl,
  parseFilterState,
  readFilterState,
  writeFilterState,
} from './filters.js';
import { formatFoundCount } from './format.js';
import { renderStats } from './stats.js';
import type { Book } from './types/book.js';
import { DEFAULT_STATE } from './types/filter-state.js';
import type { FilterState } from './types/filter-state.js';

const SEARCH_DELAY_MS = 250;

const form = requireElement('#filters-form', HTMLFormElement);
const queryField = requireElement('#filter-query', HTMLInputElement);
const list = requireElement('#book-list', HTMLUListElement);
const template = requireElement('#book-card-template', HTMLTemplateElement);
const stats = requireElement('#catalog-stats', HTMLDListElement);
const catalogCount = requireElement('#catalog-count', HTMLParagraphElement);
const favoritesCount = requireElement('#favorites-count', HTMLParagraphElement);

const favorites = new Set<string>();
let library = books;
let shown: readonly Book[] = [];
let state = parseFilterState(window.location.search);

function updatePage(nextState: FilterState): void {
  state = nextState;
  shown = applyFilters(library, state);
  renderCatalog(list, shown, template, {
    state,
    total: library.length,
    favorites,
    formId: form.id,
  });
  renderStats(stats, shown);
  catalogCount.textContent = formatFoundCount(shown.length, library.length);
  history.replaceState(null, '', buildFilterUrl(state, window.location.href));
}

function changeFavorite(id: string, isFavorite: boolean): void {
  if (isFavorite) {
    favorites.add(id);
  } else {
    favorites.delete(id);
  }
  updateFavoritesCounter(favoritesCount, favorites.size);
}

// The card is already updated. The list is not rebuilt, so the pressed button
// keeps the focus and the card stays until the filters change.
function changeReadStatus(id: string, isRead: boolean): void {
  library = setReadStatus(library, id, isRead);
  shown = setReadStatus(shown, id, isRead);
  renderStats(stats, shown);
}

const updateAfterPause = debounce(() => updatePage(readFilterState(new FormData(form))), SEARCH_DELAY_MS);

// Radio buttons and the list also fire "input", but only typing has to wait
form.addEventListener('input', (event) => {
  if (event.target === queryField) {
    updateAfterPause();
  }
});

// The search field fires "change" when it loses focus. Its text is already
// applied, and rebuilding the cards at that moment would lose a click on them.
form.addEventListener('change', (event) => {
  if (event.target !== queryField) {
    updatePage(readFilterState(new FormData(form)));
  }
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  updatePage(readFilterState(new FormData(form)));
});

// "reset" fires before the fields change, so they still hold the old values
form.addEventListener('reset', () => {
  const isButtonInList = list.contains(document.activeElement);
  updatePage(DEFAULT_STATE);
  if (isButtonInList) {
    // The pressed button is gone with the empty state; do not lose the focus
    queryField.focus();
  }
});

list.addEventListener('click', (event) => handleCatalogClick(event, list, {
  onFavorite: changeFavorite,
  onRead: changeReadStatus,
}));

writeFilterState(form, state);
updatePage(state);
