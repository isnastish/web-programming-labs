import { SORT_KEYS } from './collection.js';
import { GENRES, STATUS_FILTERS } from './format.js';
// State of the filters. Its keys are the name attributes of the form fields,
// and DEFAULT_STATE repeats the initial values in the markup.
export const DEFAULT_STATE = Object.freeze({
    query: '',
    genre: 'all',
    status: 'all',
    sort: 'title-asc',
});
export function readFilterState(form) {
    const data = new FormData(form);
    return {
        query: String(data.get('query') ?? DEFAULT_STATE.query),
        genre: String(data.get('genre') ?? DEFAULT_STATE.genre),
        status: String(data.get('status') ?? DEFAULT_STATE.status),
        sort: String(data.get('sort') ?? DEFAULT_STATE.sort),
    };
}
const MAX_QUERY_LENGTH = 100;
const ALLOWED_VALUES = {
    genre: ['all', ...GENRES],
    status: STATUS_FILTERS,
    sort: SORT_KEYS,
};
// The address can be edited by anyone, so unknown values become the defaults.
export function parseFilterState(search) {
    const params = new URLSearchParams(search);
    const pick = (key) => {
        const value = params.get(key);
        return ALLOWED_VALUES[key].includes(value) ? value : DEFAULT_STATE[key];
    };
    return {
        query: (params.get('query') ?? DEFAULT_STATE.query).slice(0, MAX_QUERY_LENGTH),
        genre: pick('genre'),
        status: pick('status'),
        sort: pick('sort'),
    };
}
// Returns a new address with only those values that differ from the defaults.
export function buildFilterUrl(state, currentUrl) {
    const url = new URL(currentUrl);
    url.search = '';
    for (const [key, value] of Object.entries(state)) {
        if (value !== DEFAULT_STATE[key]) {
            url.searchParams.set(key, value);
        }
    }
    return url.href;
}
export function writeFilterState(form, state) {
    for (const [key, value] of Object.entries(state)) {
        form.elements[key].value = value;
    }
}
//# sourceMappingURL=filters.js.map