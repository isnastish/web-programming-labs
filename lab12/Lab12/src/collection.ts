// Pure functions for the book collection: no DOM, no global state,
// arguments are never changed.

import type { Book, Genre } from './types/book.js';
import type { FilterState, SortKey, StatusFilter } from './types/filter-state.js';

export type Comparator<T> = (a: T, b: T) => number;

// null: there are no books to calculate from
export interface CatalogStats {
  count: number;
  averagePages: number | null;
  minPages: number | null;
  maxPages: number | null;
  oldestYear: number | null;
  newestYear: number | null;
  readCount: number;
}

export type LookupResult =
  | { status: 'found'; item: Book }
  | { status: 'not-found'; id: string | null };

const LOCALE = 'uk-UA';

// Created once: a new collator for every comparison would be slow
const collator = new Intl.Collator(LOCALE);

export function normalize(text: string): string {
  return text.trim().toLocaleLowerCase(LOCALE);
}

// needle must already be normalized
export function matchesQuery(book: Book, needle: string): boolean {
  return needle === ''
    || normalize(book.title).includes(needle)
    || normalize(book.author).includes(needle);
}

export function filterByQuery(books: readonly Book[], query: string): Book[] {
  const needle = normalize(query);
  return books.filter((book) => matchesQuery(book, needle));
}

export function filterByCategory(books: readonly Book[], genre: FilterState['genre']): readonly Book[] {
  return genre === 'all' ? books : books.filter((book) => book.genre === genre);
}

export function filterByStatus(books: readonly Book[], status: StatusFilter): readonly Book[] {
  return status === 'all' ? books : books.filter((book) => book.isRead === (status === 'read'));
}

export function compareByTitle(a: Book, b: Book): number {
  return collator.compare(a.title, b.title);
}

export function compareByPagesAsc(a: Book, b: Book): number {
  return a.pages - b.pages;
}

export function compareByYearAsc(a: Book, b: Book): number {
  return a.year - b.year;
}

// Dates are YYYY-MM-DD strings, so alphabetical order is chronological
export function compareByDateDesc(a: Book, b: Book): number {
  return b.addedAt.localeCompare(a.addedAt);
}

// satisfies checks that every sort key has a function
const COMPARATORS = {
  'title-asc': compareByTitle,
  'year-asc': compareByYearAsc,
  'pages-asc': compareByPagesAsc,
  'pages-desc': (a, b) => compareByPagesAsc(b, a),
  'date-desc': compareByDateDesc,
} satisfies Record<SortKey, Comparator<Book>>;

export function getComparator(sortKey: SortKey): Comparator<Book> {
  return COMPARATORS[sortKey];
}

// Filters first, then sorts what is left. Always returns a new array.
export function applyFilters(books: readonly Book[], state: FilterState): Book[] {
  const found = filterByQuery(books, state.query);
  return filterByStatus(filterByCategory(found, state.genre), state.status)
    .toSorted(getComparator(state.sort));
}

// One pass over the array. An empty array gives null instead of NaN or Infinity.
export function calculateStats(books: readonly Book[]): CatalogStats {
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
function createEmptyCounts(): Record<Genre, number> {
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

export function countByCategory(books: readonly Book[]): Record<Genre, number> {
  const counts = createEmptyCounts();
  for (const book of books) {
    counts[book.genre] += 1;
  }
  return counts;
}

// Returns a new array: the data itself is never changed
export function setReadStatus(books: readonly Book[], id: string, isRead: boolean): Book[] {
  return books.map((book) => (book.id === id ? { ...book, isRead } : book));
}

export function findById<T extends { id: string }>(items: readonly T[], id: string): T | undefined {
  return items.find((item) => item.id === id);
}

// id comes from the address: it may be missing or unknown
export function lookupItem(items: readonly Book[], id: string | null): LookupResult {
  const item = id === null ? undefined : findById(items, id);
  return item === undefined ? { status: 'not-found', id } : { status: 'found', item };
}
