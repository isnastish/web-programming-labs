import type { Book } from './book.js';

// Everything a rule may need besides the value itself
export interface ValidationContext {
  items: readonly Book[];
  currentId: string | null;    // null: a new book
  today: string;               // YYYY-MM-DD
  values: Readonly<Record<string, FormDataEntryValue>>;  // all fields of the form
  minLength: number;           // limits from the attributes of the field
  accept: string;
}

// Returns the error text or ''
export type Validator = (value: string, context: ValidationContext) => string;
