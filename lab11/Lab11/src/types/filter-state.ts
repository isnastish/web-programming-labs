import type { Genre } from './book.js';

// The values of the sort list in the filter form
export const SORT_KEYS = [
  'title-asc', 'year-asc', 'pages-asc', 'pages-desc', 'date-desc',
] as const;

export type SortKey = (typeof SORT_KEYS)[number];

export const STATUS_FILTERS = ['all', 'read', 'unread'] as const;

export type StatusFilter = (typeof STATUS_FILTERS)[number];

// The keys are the name attributes of the form fields
export interface FilterState {
  query: string;
  genre: Genre | 'all';
  status: StatusFilter;
  sort: SortKey;
}

// Repeats the initial values in the markup
export const DEFAULT_STATE: Readonly<FilterState> = Object.freeze({
  query: '',
  genre: 'all',
  status: 'all',
  sort: 'title-asc',
});
