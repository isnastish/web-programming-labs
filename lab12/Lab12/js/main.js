// Entry point of the catalog page: finds elements, keeps the state,
// registers handlers and redraws the page from the state.
import { createCatalogClickHandler } from './actions.js';
import { renderCatalog } from './catalog.js';
import { applyFilters } from './collection.js';
import { books } from './data.js';
import { debounce } from './debounce.js';
import { requireElement } from './dom.js';
import { buildFilterUrl, parseFilterState, readFilterState, writeFilterState, } from './filters.js';
import { formatFoundCount } from './format.js';
import { renderStats } from './stats.js';
import { DEFAULT_STATE } from './types/filter-state.js';
const SEARCH_DELAY_MS = 250;
const form = requireElement('#filters-form', HTMLFormElement);
const list = requireElement('#book-list', HTMLUListElement);
const template = requireElement('#book-card-template', HTMLTemplateElement);
const stats = requireElement('#catalog-stats', HTMLDListElement);
const catalogCount = requireElement('#catalog-count', HTMLParagraphElement);
const favoritesCount = requireElement('#favorites-count', HTMLParagraphElement);
const favorites = new Set();
let state = parseFilterState(window.location.search);
function updatePage(nextState) {
    state = nextState;
    const found = applyFilters(books, state);
    renderCatalog(list, found, template, {
        state,
        total: books.length,
        favorites,
        formId: form.id,
    });
    renderStats(stats, found);
    catalogCount.textContent = formatFoundCount(found.length, books.length);
    history.replaceState(null, '', buildFilterUrl(state, window.location.href));
}
const updateAfterPause = debounce(() => updatePage(readFilterState(form)), SEARCH_DELAY_MS);
// Radio buttons and the list also fire "input", but only typing has to wait
form.addEventListener('input', (event) => {
    if (event.target.name === 'query') {
        updateAfterPause();
    }
});
// The search field fires "change" when it loses focus. Its text is already
// applied, and rebuilding the cards at that moment would lose a click on them.
form.addEventListener('change', (event) => {
    if (event.target.name !== 'query') {
        updatePage(readFilterState(form));
    }
});
form.addEventListener('submit', (event) => {
    event.preventDefault();
    updatePage(readFilterState(form));
});
// "reset" fires before the fields change, so they still hold the old values
form.addEventListener('reset', () => {
    const isButtonInList = list.contains(document.activeElement);
    updatePage(DEFAULT_STATE);
    if (isButtonInList) {
        // The pressed button is gone with the empty state; do not lose the focus
        form.elements.query.focus();
    }
});
list.addEventListener('click', createCatalogClickHandler(favoritesCount, favorites));
writeFilterState(form, state);
updatePage(state);
//# sourceMappingURL=main.js.map