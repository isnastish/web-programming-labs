import { buildDetailsUrl, formatDate, formatGenre, formatNumber, formatReadStatus } from './format.js';
import { createHighlightedText } from './highlight.js';
// Builds one catalog item from book data and returns it without inserting.
// Data goes only through text nodes, attributes and properties.
export function createCard(book, template, { query = '', isFavorite = false } = {}) {
    const fragment = template.content.cloneNode(true);
    const card = fragment.querySelector('.book-card');
    const titleId = `book-${book.id}-title`;
    card.id = `book-${book.id}`;
    card.dataset.id = book.id;
    card.dataset.genre = book.genre;
    card.dataset.read = String(book.isRead);
    card.setAttribute('aria-labelledby', titleId);
    const title = card.querySelector('.book-card__title');
    title.id = titleId;
    const link = title.querySelector('a');
    link.href = buildDetailsUrl(book.id, template.baseURI);
    link.replaceChildren(...createHighlightedText(book.title, query));
    const cover = card.querySelector('.book-card__cover');
    cover.alt = book.imageAlt;
    cover.srcset = `${book.cover} 320w, ${book.coverLarge} 640w`;
    cover.src = book.cover;
    card.querySelector('.book-card__author')
        .replaceChildren(...createHighlightedText(book.author, query));
    card.querySelector('.book-card__genre').textContent = formatGenre(book.genre);
    const status = card.querySelector('.book-card__status');
    status.textContent = formatReadStatus(book.isRead);
    status.classList.add(book.isRead ? 'book-card__status--read' : 'book-card__status--unread');
    const pages = card.querySelector('.book-card__pages data');
    pages.value = String(book.pages);
    pages.textContent = formatNumber(book.pages);
    const year = card.querySelector('.book-card__year time');
    year.dateTime = String(book.year);
    year.textContent = String(book.year);
    const added = card.querySelector('.book-card__added time');
    added.dateTime = book.addedAt;
    added.textContent = formatDate(book.addedAt);
    const description = card.querySelector('.book-card__description');
    description.id = `description-${book.id}`;
    description.textContent = book.description;
    // The buttons have the same text in every card, so each refers to its title
    for (const button of card.querySelectorAll('[data-action]')) {
        button.setAttribute('aria-describedby', titleId);
    }
    card.querySelector('[data-action="favorite"]').setAttribute('aria-pressed', String(isFavorite));
    card.querySelector('[data-action="toggle-description"]').setAttribute('aria-controls', description.id);
    return fragment.firstElementChild;
}
//# sourceMappingURL=card.js.map