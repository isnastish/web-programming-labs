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
