// Conversion between form values and the book model (docs/model.md).
import { setFieldValue } from './form-fields.js';
import { parseOptionalNumber, readFile, readText } from './form-values.js';
import { normalizeText } from './format.js';
import { isGenre } from './guards.js';
import type { Book, BookDraft } from './types/book.js';

export type ParseResult =
  | { ok: true; item: BookDraft }
  | { ok: false; field: keyof BookDraft };

const PARSE_MESSAGES: Partial<Record<keyof BookDraft, string>> = {
  genre: 'Такого жанру немає в каталозі. Оберіть жанр зі списку',
  year: 'Введіть рік числом',
  pages: 'Введіть кількість сторінок числом',
};

export function getParseMessage(field: keyof BookDraft): string {
  return PARSE_MESSAGES[field] ?? 'Заповніть це поле';
}

// Validation has already checked the fields, but the markup can be changed,
// and the compiler sees only strings. So the values are checked here again.
export function formDataToItem(data: FormData): ParseResult {
  const title = normalizeText(readText(data, 'title'));
  if (title === '') {
    return { ok: false, field: 'title' };
  }
  const author = normalizeText(readText(data, 'author'));
  if (author === '') {
    return { ok: false, field: 'author' };
  }
  const isbn = normalizeText(readText(data, 'isbn'));
  if (isbn === '') {
    return { ok: false, field: 'isbn' };
  }
  const genre = readText(data, 'genre');
  if (!isGenre(genre)) {
    return { ok: false, field: 'genre' };
  }
  const year = parseOptionalNumber(readText(data, 'year'));
  if (year === null) {
    return { ok: false, field: 'year' };
  }
  const pages = parseOptionalNumber(readText(data, 'pages'));
  if (pages === null) {
    return { ok: false, field: 'pages' };
  }
  const addedAt = readText(data, 'addedAt');
  if (addedAt === '') {
    return { ok: false, field: 'addedAt' };
  }
  const description = normalizeText(readText(data, 'description'));
  return {
    ok: true,
    item: {
      title,
      author,
      isbn,
      genre,
      year,
      pages,
      addedAt,
      cover: readFile(data, 'cover')?.name ?? null,
      description: description === '' ? null : description,
      // An unchecked checkbox is not in FormData
      isRead: data.has('isRead'),
    },
  };
}

// Sets properties, not attributes: current values change, defaults do not.
// A script may only clear a file field.
export function fillForm(form: HTMLFormElement, book: Book): void {
  const values = {
    id: book.id,
    title: book.title,
    author: book.author,
    isbn: book.isbn,
    genre: book.genre,
    year: String(book.year),
    pages: String(book.pages),
    addedAt: book.addedAt,
    cover: '',
    description: book.description ?? '',
  } satisfies Record<'id' | Exclude<keyof BookDraft, 'isRead'>, string>;
  for (const [name, value] of Object.entries(values)) {
    setFieldValue(form, name, value);
  }
  const isRead = form.elements.namedItem('isRead');
  if (isRead instanceof HTMLInputElement) {
    isRead.checked = book.isRead;
  }
}
