// Entry point of the catalog page: finds elements and connects the modules.
import { renderCatalog } from './catalog.js';
import { books } from './data.js';
import { requireElement } from './dom.js';
import { formatBookCount } from './format.js';

const list = requireElement('#book-list');
const template = requireElement('#book-card-template');
const catalogCount = requireElement('#catalog-count');

const shown = renderCatalog(list, books, template);
catalogCount.textContent = `У каталозі ${formatBookCount(shown)}.`;
