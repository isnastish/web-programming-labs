// Entry point of the catalog page: finds elements and connects the modules.
import { createCatalogClickHandler } from './actions.js';
import { renderCatalog } from './catalog.js';
import { books } from './data.js';
import { requireElement } from './dom.js';
import { formatBookCount } from './format.js';
import { renderStats } from './stats.js';

const list = requireElement('#book-list');
const template = requireElement('#book-card-template');
const catalogCount = requireElement('#catalog-count');
const favoritesCount = requireElement('#favorites-count');
const stats = requireElement('#catalog-stats');

list.addEventListener('click', createCatalogClickHandler(favoritesCount));

const shown = renderCatalog(list, books, template);
catalogCount.textContent = `У каталозі ${formatBookCount(shown)}.`;
renderStats(stats, books);
