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
// satisfies checks that every sort key has a function
const COMPARATORS = {
    'title-asc': compareByTitle,
    'year-asc': compareByYearAsc,
    'pages-asc': compareByPagesAsc,
    'pages-desc': (a, b) => compareByPagesAsc(b, a),
    'date-desc': compareByDateDesc,
};
export function getComparator(sortKey) {
    return COMPARATORS[sortKey];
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
// Every genre must be listed, so a genre without books is counted as 0
function createEmptyCounts() {
    return {
        classic: 0,
        modern: 0,
        'sci-fi': 0,
        fantasy: 0,
        poetry: 0,
        detective: 0,
        programming: 0,
    };
}
export function countByCategory(books) {
    const counts = createEmptyCounts();
    for (const book of books) {
        counts[book.genre] += 1;
    }
    return counts;
}
// Returns a new array: the data itself is never changed
export function setReadStatus(books, id, isRead) {
    return books.map((book) => (book.id === id ? { ...book, isRead } : book));
}
export function findById(items, id) {
    return items.find((item) => item.id === id);
}
// id comes from the address: it may be missing or unknown
export function lookupItem(items, id) {
    const item = id === null ? undefined : findById(items, id);
    return item === undefined ? { status: 'not-found', id } : { status: 'found', item };
}
//# sourceMappingURL=collection.js.map