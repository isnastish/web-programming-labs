// Pure functions: values in, strings out. No DOM access.

import type { Genre } from './types/book.js';
import type { StatusFilter } from './types/filter-state.js';

const LOCALE = 'uk-UA';

const numberFormat = new Intl.NumberFormat(LOCALE);
const averageFormat = new Intl.NumberFormat(LOCALE, { maximumFractionDigits: 1 });
// Dates are parsed as midnight UTC, so they are formatted in UTC too;
// otherwise a time zone behind UTC would show the previous day.
const dateFormat = new Intl.DateTimeFormat(LOCALE, { dateStyle: 'long', timeZone: 'UTC' });
const pluralRules = new Intl.PluralRules(LOCALE);

const STATUS_FILTER_LABELS: Record<StatusFilter, string> = {
  all: 'Усі',
  read: 'Прочитані',
  unread: 'Непрочитані',
};

// The plural categories that exist in Ukrainian
export interface PluralForms {
  one: string;
  few: string;
  many: string;
  other: string;
}

const SYMBOL_FORMS: PluralForms = { one: 'символ', few: 'символи', many: 'символів', other: 'символу' };
const BOOK_FORMS: PluralForms = { one: 'книга', few: 'книги', many: 'книг', other: 'книги' };

// Trims the text and replaces repeated spaces with one
export function normalizeText(text: string): string {
  return text.trim().replace(/\s+/g, ' ');
}

export function formatNumber(value: number): string {
  return numberFormat.format(value);
}

export function formatAverage(value: number): string {
  return averageFormat.format(value);
}

export function formatDate(isoDate: string): string {
  return dateFormat.format(new Date(isoDate));
}

// YYYY-MM-DD in the local time zone; toISOString() would give the UTC day
export function toIsoDate(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

// select() is typed for all languages, so "zero" and "two" need a branch too
export function pluralize(count: number, forms: PluralForms): string {
  const rule = pluralRules.select(count);
  switch (rule) {
    case 'one':
    case 'few':
    case 'many':
      return forms[rule];
    default:
      return forms.other;
  }
}

export function formatBookCount(count: number): string {
  return `${formatNumber(count)} ${pluralize(count, BOOK_FORMS)}`;
}

export function formatSymbolCount(count: number): string {
  return `${formatNumber(count)} ${pluralize(count, SYMBOL_FORMS)}`;
}

export function formatFoundCount(found: number, total: number): string {
  return `Знайдено: ${formatBookCount(found)} з ${formatNumber(total)}.`;
}

// A genre without its own case makes the assignment to never an error
export function formatGenre(genre: Genre): string {
  switch (genre) {
    case 'classic':
      return 'Класика';
    case 'modern':
      return 'Сучасна проза';
    case 'sci-fi':
      return 'Фантастика';
    case 'fantasy':
      return 'Фентезі';
    case 'poetry':
      return 'Поезія';
    case 'detective':
      return 'Детектив';
    case 'programming':
      return 'Програмування';
    default: {
      const unexpected: never = genre;
      return unexpected;
    }
  }
}

export function formatStatusFilter(status: StatusFilter): string {
  return STATUS_FILTER_LABELS[status];
}

export function formatReadAction(isRead: boolean): string {
  return isRead ? 'Позначити непрочитаною' : 'Позначити прочитаною';
}

export function formatReadStatus(isRead: boolean): string {
  return isRead ? 'Прочитано' : 'Не прочитано';
}

export function formatPageTitle(text: string): string {
  return `${text} – Моя бібліотека`;
}

// baseUrl is a parameter, so the function does not depend on the current page.
export function buildDetailsUrl(id: string, baseUrl: string): string {
  const url = new URL('details.html', baseUrl);
  url.searchParams.set('id', id);
  return url.href;
}
