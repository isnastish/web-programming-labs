import { formatDate, formatGenre, formatNumber, formatReadStatus } from './format.js';
// Pure: returns the book with this id or null (also when id is null).
export function findBook(books, id) {
    return books.find((book) => book.id === id) ?? null;
}
function createParagraph(text) {
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    return paragraph;
}
function createTime(dateTime, text) {
    const time = document.createElement('time');
    time.dateTime = dateTime;
    time.textContent = text;
    return time;
}
function createNumber(value) {
    const data = document.createElement('data');
    data.value = String(value);
    data.textContent = formatNumber(value);
    return data;
}
// One term/value pair of the list; content is a string or an element.
function createCharacteristic(term, content) {
    const pair = document.createElement('div');
    const dt = document.createElement('dt');
    const dd = document.createElement('dd');
    dt.textContent = term;
    dd.append(content);
    pair.append(dt, dd);
    return pair;
}
function createCharacteristics(book) {
    const status = createCharacteristic('Стан', formatReadStatus(book.isRead));
    status.lastElementChild.className = book.isRead ? 'status status--read' : 'status';
    return [
        createCharacteristic('Автор', book.author),
        createCharacteristic('Жанр', formatGenre(book.genre)),
        createCharacteristic('Рік першого видання', createTime(String(book.year), String(book.year))),
        createCharacteristic('Кількість сторінок', createNumber(book.pages)),
        createCharacteristic('Мова оригіналу', book.originalLanguage),
        createCharacteristic('ISBN одного з видань', book.isbn),
        createCharacteristic('Додано до каталогу', createTime(book.addedAt, formatDate(book.addedAt))),
        status,
    ];
}
function createCell(content, className = '') {
    const cell = document.createElement('td');
    cell.className = className;
    cell.append(content);
    return cell;
}
function createEditionRow(edition) {
    const row = document.createElement('tr');
    const name = document.createElement('th');
    name.scope = 'row';
    name.textContent = edition.name;
    row.append(name, createCell(createTime(String(edition.year), String(edition.year)), 'data-table__num'), createCell(createNumber(edition.pages), 'data-table__num'), createCell(edition.language));
    return row;
}
export function renderDetails(container, book, template) {
    const fragment = template.content.cloneNode(true);
    const article = fragment.querySelector('.book-details');
    article.id = `book-${book.id}`;
    article.dataset.genre = book.genre;
    article.dataset.read = String(book.isRead);
    article.querySelector('#book-title').textContent = book.title;
    article.querySelector('.book-details__author').textContent = book.author;
    const cover = article.querySelector('.book-details__figure img');
    cover.alt = book.imageAlt;
    cover.src = book.coverLarge;
    article.querySelector('.meta-list').replaceChildren(...createCharacteristics(book));
    article.querySelector('#description').append(...[book.description, ...book.fullDescription].map(createParagraph));
    article.querySelector('caption').textContent = `Видання книги «${book.title}»: рік, кількість сторінок і мова`;
    article.querySelector('tbody').replaceChildren(...book.editions.map(createEditionRow));
    article.querySelector('.book-details__source a').href = book.sourceUrl;
    container.replaceChildren(fragment);
}
// link: { url, text } – where to go from here
export function renderNotFound(container, { url, text }) {
    const heading = document.createElement('h1');
    heading.textContent = 'Позицію не знайдено';
    const link = document.createElement('a');
    link.href = url;
    link.textContent = text;
    const back = document.createElement('p');
    back.append(link);
    container.replaceChildren(heading, createParagraph('Такої книги в каталозі немає. Перевірте адресу сторінки.'), back);
}
// The last item is the current page; the genre link is shown only for a book.
export function updateBreadcrumbs(breadcrumbs, currentText, genre = null) {
    breadcrumbs.querySelector('[aria-current="page"]').textContent = currentText;
    const genreItem = breadcrumbs.querySelector('[data-crumb="genre"]');
    genreItem.hidden = genre === null;
    if (genre !== null) {
        const link = genreItem.querySelector('a');
        const url = new URL('index.html', breadcrumbs.baseURI);
        url.searchParams.set('genre', genre);
        link.href = url.href;
        link.textContent = formatGenre(genre);
    }
}
// The links lead back to the card of this book, not to the top of the catalog.
export function updateBackLinks(links, book) {
    for (const link of links) {
        link.hash = `book-${book.id}`;
    }
}
export function showReview(section, book) {
    section.querySelector('[name="bookId"]').value = book.id;
    section.querySelector('[data-book-title]').textContent = book.title;
    section.hidden = false;
}
//# sourceMappingURL=details.js.map