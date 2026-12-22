// Entry point of the book page: details.html?id=<book id>
import { lookupItem } from './collection.js';
import { books } from './data.js';
import { renderDetailsPage } from './details.js';
import { requireElement } from './dom.js';
import { readItemId } from './form-values.js';
renderDetailsPage({
    container: requireElement('#book-root', HTMLElement),
    template: requireElement('#book-details-template', HTMLTemplateElement),
    breadcrumbs: requireElement('.breadcrumbs', HTMLElement),
    review: requireElement('#review', HTMLElement),
}, lookupItem(books, readItemId(window.location.search)));
//# sourceMappingURL=details-page.js.map