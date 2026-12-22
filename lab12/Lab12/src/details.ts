import { NO_COVER } from './card.js';
import type { LookupResult } from './collection.js';
import { requireElement } from './dom.js';
import { formatDate, formatGenre, formatNumber, formatPageTitle, formatReadStatus } from './format.js';
import type { Book, Edition, Genre } from './types/book.js';

const NOT_FOUND_TEXT = 'Позицію не знайдено';

// Elements of details.html that depend on the book
export interface DetailsPage {
  container: HTMLElement;
  template: HTMLTemplateElement;
  breadcrumbs: HTMLElement;
  review: HTMLElement;
}

export interface PageLink {
  url: string;
  text: string;
}

function createParagraph(text: string): HTMLParagraphElement {
  const paragraph = document.createElement('p');
  paragraph.textContent = text;
  return paragraph;
}

function createTime(dateTime: string, text: string): HTMLTimeElement {
  const time = document.createElement('time');
  time.dateTime = dateTime;
  time.textContent = text;
  return time;
}

function createNumber(value: number): HTMLDataElement {
  const data = document.createElement('data');
  data.value = String(value);
  data.textContent = formatNumber(value);
  return data;
}

// One term/value pair of the list
function createCharacteristic(term: string, content: string | Node, className = ''): HTMLDivElement {
  const pair = document.createElement('div');
  const dt = document.createElement('dt');
  const dd = document.createElement('dd');
  dt.textContent = term;
  dd.append(content);
  if (className !== '') {
    dd.className = className;
  }
  pair.append(dt, dd);
  return pair;
}

function createCharacteristics(book: Book): HTMLDivElement[] {
  return [
    createCharacteristic('Автор', book.author),
    createCharacteristic('Жанр', formatGenre(book.genre)),
    createCharacteristic('Рік першого видання', createTime(String(book.year), String(book.year))),
    createCharacteristic('Кількість сторінок', createNumber(book.pages)),
    createCharacteristic('Мова оригіналу', book.originalLanguage),
    createCharacteristic('ISBN одного з видань', book.isbn),
    createCharacteristic('Додано до каталогу', createTime(book.addedAt, formatDate(book.addedAt))),
    createCharacteristic('Стан', formatReadStatus(book.isRead), book.isRead ? 'status status--read' : 'status'),
  ];
}

function createCell(content: string | Node, className = ''): HTMLTableCellElement {
  const cell = document.createElement('td');
  cell.className = className;
  cell.append(content);
  return cell;
}

function createEditionRow(edition: Edition): HTMLTableRowElement {
  const row = document.createElement('tr');
  const name = document.createElement('th');
  name.scope = 'row';
  name.textContent = edition.name;
  row.append(
    name,
    createCell(createTime(String(edition.year), String(edition.year)), 'data-table__num'),
    createCell(createNumber(edition.pages), 'data-table__num'),
    createCell(edition.language),
  );
  return row;
}

export function renderDetails(container: HTMLElement, book: Book, template: HTMLTemplateElement): void {
  const fragment = document.importNode(template.content, true);
  const article = requireElement('.book-details', HTMLElement, fragment);

  article.id = `book-${book.id}`;
  article.dataset.genre = book.genre;
  article.dataset.read = String(book.isRead);
  requireElement('#book-title', HTMLHeadingElement, article).textContent = book.title;
  requireElement('.book-details__author', HTMLParagraphElement, article).textContent = book.author;

  const cover = requireElement('.book-details__figure img', HTMLImageElement, article);
  cover.alt = book.imageAlt;
  cover.src = book.coverLarge ?? NO_COVER.coverLarge;

  requireElement('.meta-list', HTMLDListElement, article).replaceChildren(...createCharacteristics(book));
  const paragraphs = [book.description, ...book.fullDescription].filter((text) => text !== null);
  requireElement('#description', HTMLElement, article).append(...paragraphs.map(createParagraph));

  requireElement('caption', HTMLTableCaptionElement, article)
    .textContent = `Видання книги «${book.title}»: рік, кількість сторінок і мова`;
  requireElement('tbody', HTMLTableSectionElement, article)
    .replaceChildren(...book.editions.map(createEditionRow));
  requireElement('.book-details__source a', HTMLAnchorElement, article).href = book.sourceUrl;

  container.replaceChildren(fragment);
}

// The link shows where to go from here
export function renderNotFound(container: HTMLElement, { url, text }: PageLink): void {
  const heading = document.createElement('h1');
  heading.textContent = NOT_FOUND_TEXT;
  const link = document.createElement('a');
  link.href = url;
  link.textContent = text;
  const back = document.createElement('p');
  back.append(link);
  container.replaceChildren(
    heading,
    createParagraph('Такої книги в каталозі немає. Перевірте адресу сторінки.'),
    back,
  );
}

// The last item is the current page; the genre link is shown only for a book.
export function updateBreadcrumbs(
  breadcrumbs: HTMLElement,
  currentText: string,
  genre: Genre | null = null,
): void {
  requireElement('[aria-current="page"]', HTMLElement, breadcrumbs).textContent = currentText;
  const genreItem = requireElement('[data-crumb="genre"]', HTMLElement, breadcrumbs);
  genreItem.hidden = genre === null;
  if (genre !== null) {
    const link = requireElement('a', HTMLAnchorElement, genreItem);
    const url = new URL('index.html', breadcrumbs.baseURI);
    url.searchParams.set('genre', genre);
    link.href = url.href;
    link.textContent = formatGenre(genre);
  }
}

// The links lead back to the card of this book, not to the top of the catalog.
export function updateBackLinks(links: Iterable<Element>, book: Book): void {
  for (const link of links) {
    if (link instanceof HTMLAnchorElement) {
      link.hash = `book-${book.id}`;
    }
  }
}

export function showReview(section: HTMLElement, book: Book): void {
  requireElement('[name="bookId"]', HTMLInputElement, section).value = book.id;
  requireElement('[data-book-title]', HTMLElement, section).textContent = book.title;
  section.hidden = false;
}

// item exists only in the "found" branch, and the compiler checks that
export function renderDetailsPage(page: DetailsPage, result: LookupResult): void {
  switch (result.status) {
    case 'found':
      document.title = formatPageTitle(result.item.title);
      updateBreadcrumbs(page.breadcrumbs, result.item.title, result.item.genre);
      renderDetails(page.container, result.item, page.template);
      showReview(page.review, result.item);
      updateBackLinks(document.querySelectorAll('.back-link a'), result.item);
      break;
    case 'not-found':
      document.title = formatPageTitle(NOT_FOUND_TEXT);
      updateBreadcrumbs(page.breadcrumbs, NOT_FOUND_TEXT);
      renderNotFound(page.container, { url: 'index.html', text: 'Повернутися до каталогу' });
      break;
    default: {
      const unreachable: never = result;
      throw new Error(`Невідомий результат ${String(unreachable)}`);
    }
  }
}
