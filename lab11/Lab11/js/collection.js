// Pure functions for the book collection: no DOM, no global state,
// arguments are never changed.
const LOCALE = 'uk-UA';
// Created once: a new collator for every comparison would be slow
const collator = new Intl.Collator(LOCALE);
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
export function compareByTitle(a, b) {
    return collator.compare(a.title, b.title);
}
export function compareByPagesAsc(a, b) {
    return a.pages - b.pages;
}
export function compareByYearAsc(a, b) {
    return a.year - b.year;
}
// Dates are YYYY-MM-DD strings, so alphabetical order is chronological
export function compareByDateDesc(a, b) {
    return b.addedAt.localeCompare(a.addedAt);
}
// Keys are the values of the sort list in the filter form
const COMPARATORS = {
    'title-asc': compareByTitle,
    'year-asc': compareByYearAsc,
    'pages-asc': compareByPagesAsc,
    'pages-desc': (a, b) => compareByPagesAsc(b, a),
    'date-desc': compareByDateDesc,
};
export const SORT_KEYS = Object.keys(COMPARATORS);
export function getComparator(sortKey) {
    return COMPARATORS[sortKey] ?? compareByTitle;
}
// Filters first, then sorts what is left. Always returns a new array.
export function applyFilters(books, state) {
    const found = filterByQuery(books, state.query);
    return filterByStatus(filterByCategory(found, state.genre), state.status)
        .toSorted(getComparator(state.sort));
}
// One pass over the array. An empty array gives null instead of NaN or Infinity.
export function calculateStats(books) {
    const initial = {
        count: 0,
        totalPages: 0,
        minPages: Infinity,
        maxPages: -Infinity,
        oldestYear: Infinity,
        newestYear: -Infinity,
        readCount: 0,
    };
    const result = books.reduce((acc, book) => ({
        count: acc.count + 1,
        totalPages: acc.totalPages + book.pages,
        minPages: Math.min(acc.minPages, book.pages),
        maxPages: Math.max(acc.maxPages, book.pages),
        oldestYear: Math.min(acc.oldestYear, book.year),
        newestYear: Math.max(acc.newestYear, book.year),
        readCount: acc.readCount + (book.isRead ? 1 : 0),
    }), initial);
    const isEmpty = result.count === 0;
    return {
        count: result.count,
        averagePages: isEmpty ? null : result.totalPages / result.count,
        minPages: isEmpty ? null : result.minPages,
        maxPages: isEmpty ? null : result.maxPages,
        oldestYear: isEmpty ? null : result.oldestYear,
        newestYear: isEmpty ? null : result.newestYear,
        readCount: result.readCount,
    };
}
// { genre: number of books }; a genre without books has no key
export function countByCategory(books) {
    return books.reduce((counts, book) => ({
        ...counts,
        [book.genre]: (counts[book.genre] ?? 0) + 1,
    }), {});
}
//# sourceMappingURL=collection.js.map