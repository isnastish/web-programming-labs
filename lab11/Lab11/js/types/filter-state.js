// The values of the sort list in the filter form
export const SORT_KEYS = [
    'title-asc', 'year-asc', 'pages-asc', 'pages-desc', 'date-desc',
];
export const STATUS_FILTERS = ['all', 'read', 'unread'];
// Repeats the initial values in the markup
export const DEFAULT_STATE = Object.freeze({
    query: '',
    genre: 'all',
    status: 'all',
    sort: 'title-asc',
});
//# sourceMappingURL=filter-state.js.map