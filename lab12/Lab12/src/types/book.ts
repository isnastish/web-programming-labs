// The book model from docs/model.md. Field names match the name attributes
// of the form fields and the keys in data.ts.

export const GENRES = [
  'classic', 'modern', 'sci-fi', 'fantasy', 'poetry', 'detective', 'programming',
] as const;

export type Genre = (typeof GENRES)[number];

// The values are shown on the page as they are
export const LANGUAGES = [
  'англійська', 'іспанська', 'німецька', 'польська', 'португальська', 'угорська', 'українська', 'французька',
] as const;

export type Language = (typeof LANGUAGES)[number];

export interface Edition {
  name: string;
  year: number;
  pages: number;
  language: Language;
}

export interface Book {
  readonly id: string;
  title: string;
  author: string;
  isbn: string;
  genre: Genre;
  year: number;
  pages: number;
  series: string | null;       // null: not a part of a series
  originalLanguage: Language;
  addedAt: string;             // YYYY-MM-DD
  cover: string | null;        // null: no cover yet
  coverLarge: string | null;
  imageAlt: string;
  description: string | null;  // optional in the form
  fullDescription: readonly string[];
  isRead: boolean;
  editions: readonly Edition[];
  sourceUrl: string;
}

export type NewBook = Omit<Book, 'id'>;

// The fields of the forms on admin.html and admin-edit.html.
// The rest of NewBook has no fields in the forms yet.
export type BookDraft = Pick<NewBook,
  | 'title' | 'author' | 'isbn' | 'genre' | 'year' | 'pages'
  | 'addedAt' | 'cover' | 'description' | 'isRead'
>;
