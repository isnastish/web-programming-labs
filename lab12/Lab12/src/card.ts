import { requireElement } from './dom.js';
import { buildDetailsUrl, formatDate, formatGenre, formatNumber, formatReadAction, formatReadStatus } from './format.js';
import { createHighlightedText } from './highlight.js';
import type { Book } from './types/book.js';

// The card shows only a part of the book, so the preview of a new book fits too
export type CardBook = Pick<Book,
  | 'id' | 'title' | 'author' | 'genre' | 'year' | 'pages' | 'addedAt'
  | 'cover' | 'coverLarge' | 'imageAlt' | 'description' | 'isRead'
>;

export interface CardOptions {
  query?: string;
  isFavorite?: boolean;
}

export const NO_COVER = {
  cover: 'images/covers/no-cover-320.jpg',
  coverLarge: 'images/covers/no-cover-640.jpg',
  imageAlt: 'Обкладинки ще немає',
};

// Also used by the "mark-read" action
export function showReadStatus(card: HTMLElement, isRead: boolean): void {
  card.dataset.read = String(isRead);
  const status = requireElement('.book-card__status', HTMLElement, card);
  status.textContent = formatReadStatus(isRead);
  status.classList.toggle('book-card__status--read', isRead);
  status.classList.toggle('book-card__status--unread', !isRead);
  requireElement('[data-action="mark-read"]', HTMLButtonElement, card)
    .textContent = formatReadAction(isRead);
}

// Builds one catalog item from book data and returns it without inserting.
// Data goes only through text nodes, attributes and properties.
export function createCard(
  book: CardBook,
  template: HTMLTemplateElement,
  { query = '', isFavorite = false }: CardOptions = {},
): HTMLLIElement {
  // importNode() keeps the type: a DocumentFragment, not just a Node
  const fragment = document.importNode(template.content, true);
  const item = requireElement('.catalog__item', HTMLLIElement, fragment);
  const card = requireElement('.book-card', HTMLElement, item);
  const titleId = `book-${book.id}-title`;

  card.id = `book-${book.id}`;
  card.dataset.id = book.id;
  card.dataset.genre = book.genre;
  showReadStatus(card, book.isRead);
  card.setAttribute('aria-labelledby', titleId);

  const title = requireElement('.book-card__title', HTMLHeadingElement, card);
  title.id = titleId;
  const link = requireElement('a', HTMLAnchorElement, title);
  link.href = buildDetailsUrl(book.id, template.baseURI);
  link.replaceChildren(...createHighlightedText(book.title, query));

  const coverUrl = book.cover ?? NO_COVER.cover;
  const cover = requireElement('.book-card__cover', HTMLImageElement, card);
  cover.alt = book.imageAlt;
  cover.srcset = `${coverUrl} 320w, ${book.coverLarge ?? NO_COVER.coverLarge} 640w`;
  cover.src = coverUrl;

  requireElement('.book-card__author', HTMLParagraphElement, card)
    .replaceChildren(...createHighlightedText(book.author, query));
  requireElement('.book-card__genre', HTMLElement, card).textContent = formatGenre(book.genre);

  const pages = requireElement('.book-card__pages data', HTMLDataElement, card);
  pages.value = String(book.pages);
  pages.textContent = formatNumber(book.pages);

  const year = requireElement('.book-card__year time', HTMLTimeElement, card);
  year.dateTime = String(book.year);
  year.textContent = String(book.year);

  const added = requireElement('.book-card__added time', HTMLTimeElement, card);
  added.dateTime = book.addedAt;
  added.textContent = formatDate(book.addedAt);

  const description = requireElement('.book-card__description', HTMLParagraphElement, card);
  description.id = `description-${book.id}`;
  description.textContent = book.description;

  // The buttons have the same text in every card, so each refers to its title
  for (const button of card.querySelectorAll('[data-action]')) {
    button.setAttribute('aria-describedby', titleId);
  }
  requireElement('[data-action="favorite"]', HTMLButtonElement, card)
    .setAttribute('aria-pressed', String(isFavorite));
  requireElement('[data-action="toggle-description"]', HTMLButtonElement, card)
    .setAttribute('aria-controls', description.id);

  return item;
}
