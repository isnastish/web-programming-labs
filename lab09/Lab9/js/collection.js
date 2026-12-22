// Pure functions for the book collection: no DOM, no global state,
// arguments are never changed.

const LOCALE = 'uk-UA';

export function normalize(text) {
  return text.trim().toLocaleLowerCase(LOCALE);
}

// needle must already be normalized
export function matchesQuery(book, needle) {
  return needle === ''
    || normalize(book.title).includes(needle)
    || normalize(book.author).includes(needle);
}

export function filterByQuery(books, query) {
  const needle = normalize(query);
  return books.filter((book) => matchesQuery(book, needle));
}

export function filterByCategory(books, genre) {
  return genre === 'all' ? books : books.filter((book) => book.genre === genre);
}

export function filterByStatus(books, status) {
  return status === 'all' ? books : books.filter((book) => book.isRead === (status === 'read'));
}
