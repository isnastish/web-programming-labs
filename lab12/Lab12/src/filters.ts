// State of the filters: from the form or the address and back.
import { setFieldValue } from './form-fields.js';
import { readText } from './form-values.js';
import { isGenreFilter, isSortKey, isStatusFilter } from './guards.js';
import { DEFAULT_STATE } from './types/filter-state.js';
import type { FilterState } from './types/filter-state.js';

const MAX_QUERY_LENGTH = 100;

const FILTER_KEYS = ['query', 'genre', 'status', 'sort'] as const satisfies readonly (keyof FilterState)[];

// Both the form and the address can be edited by anyone,
// so unknown values become the defaults
function toFilterState(values: Record<keyof FilterState, string>): FilterState {
  const { query, genre, status, sort } = values;
  return {
    query,
    genre: isGenreFilter(genre) ? genre : DEFAULT_STATE.genre,
    status: isStatusFilter(status) ? status : DEFAULT_STATE.status,
    sort: isSortKey(sort) ? sort : DEFAULT_STATE.sort,
  };
}

export function readFilterState(data: FormData): FilterState {
  return toFilterState({
    query: readText(data, 'query'),
    genre: readText(data, 'genre'),
    status: readText(data, 'status'),
    sort: readText(data, 'sort'),
  });
}

export function parseFilterState(search: string): FilterState {
  const params = new URLSearchParams(search);
  return toFilterState({
    query: (params.get('query') ?? '').slice(0, MAX_QUERY_LENGTH),
    genre: params.get('genre') ?? '',
    status: params.get('status') ?? '',
    sort: params.get('sort') ?? '',
  });
}

// Returns a new address with only those values that differ from the defaults.
export function buildFilterUrl(state: FilterState, currentUrl: string): string {
  const url = new URL(currentUrl);
  url.search = '';
  for (const key of FILTER_KEYS) {
    if (state[key] !== DEFAULT_STATE[key]) {
      url.searchParams.set(key, state[key]);
    }
  }
  return url.href;
}

export function writeFilterState(form: HTMLFormElement, state: FilterState): void {
  for (const key of FILTER_KEYS) {
    setFieldValue(form, key, state[key]);
  }
}
