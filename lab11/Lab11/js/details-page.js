// Entry point of the book page: details.html?id=<book id>
import { books } from './data.js';
import { findBook, renderDetails, renderNotFound, showReview, updateBackLinks, updateBreadcrumbs } from './details.js';
import { requireElement } from './dom.js';
const SITE_NAME = 'Моя бібліотека';
const container = requireElement('#book-root');
const template = requireElement('#book-details-template');
const breadcrumbs = requireElement('.breadcrumbs');
const review = requireElement('#review');
// The id comes from the visitor, so it is only compared with known ids
const id = new URLSearchParams(window.location.search).get('id');
const book = findBook(books, id);
if (book === null) {
    document.title = `Позицію не знайдено – ${SITE_NAME}`;
    updateBreadcrumbs(breadcrumbs, 'Позицію не знайдено');
    renderNotFound(container, { url: 'index.html', text: 'Повернутися до каталогу' });
}
else {
    document.title = `${book.title} – ${SITE_NAME}`;
    updateBreadcrumbs(breadcrumbs, book.title, book.genre);
    renderDetails(container, book, template);
    showReview(review, book);
    updateBackLinks(document.querySelectorAll('.back-link a'), book);
}
//# sourceMappingURL=details-page.js.map