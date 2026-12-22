// Runtime checks for values that come from outside: forms, attributes, address.
// The lists are the same arrays that the types are made from.
import { GENRES, LANGUAGES } from './types/book.js';
import type { Genre, Language } from './types/book.js';
import { SORT_KEYS, STATUS_FILTERS } from './types/filter-state.js';
import type { FilterState, SortKey, StatusFilter } from './types/filter-state.js';

// some(), not includes(): includes() of a literal array accepts only its literals
export function isGenre(value: string): value is Genre {
  return GENRES.some((genre) => genre === value);
}

export function isLanguage(value: string): value is Language {
  return LANGUAGES.some((language) => language === value);
}

export function isGenreFilter(value: string): value is FilterState['genre'] {
  return value === 'all' || isGenre(value);
}

export function isStatusFilter(value: string): value is StatusFilter {
  return STATUS_FILTERS.some((status) => status === value);
}

export function isSortKey(value: string): value is SortKey {
  return SORT_KEYS.some((key) => key === value);
}
