// Pure functions: values in, strings out. No DOM access.
const LOCALE = 'uk-UA';
const numberFormat = new Intl.NumberFormat(LOCALE);
const averageFormat = new Intl.NumberFormat(LOCALE, { maximumFractionDigits: 1 });
// Dates are parsed as midnight UTC, so they are formatted in UTC too;
// otherwise a time zone behind UTC would show the previous day.
const dateFormat = new Intl.DateTimeFormat(LOCALE, { dateStyle: 'long', timeZone: 'UTC' });
const pluralRules = new Intl.PluralRules(LOCALE);
const GENRE_LABELS = {
    classic: 'Класика',
    modern: 'Сучасна проза',
    'sci-fi': 'Фантастика',
    fantasy: 'Фентезі',
    poetry: 'Поезія',
    detective: 'Детектив',
    programming: 'Програмування',
};
export const GENRES = Object.keys(GENRE_LABELS);
const STATUS_FILTER_LABELS = { all: 'Усі', read: 'Прочитані', unread: 'Непрочитані' };
export const STATUS_FILTERS = Object.keys(STATUS_FILTER_LABELS);
const SYMBOL_FORMS = { one: 'символ', few: 'символи', many: 'символів', other: 'символу' };
const BOOK_FORMS = { one: 'книга', few: 'книги', many: 'книг', other: 'книги' };
export function formatNumber(value) {
    return numberFormat.format(value);
}
export function formatAverage(value) {
    return averageFormat.format(value);
}
export function formatDate(isoDate) {
    return dateFormat.format(new Date(isoDate));
}
// YYYY-MM-DD in the local time zone; toISOString() would give the UTC day
export function toIsoDate(date) {
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${date.getFullYear()}-${month}-${day}`;
}
export function pluralize(count, forms) {
    return forms[pluralRules.select(count)];
}
export function formatBookCount(count) {
    return `${formatNumber(count)} ${pluralize(count, BOOK_FORMS)}`;
}
export function formatSymbolCount(count) {
    return `${formatNumber(count)} ${pluralize(count, SYMBOL_FORMS)}`;
}
export function formatFoundCount(found, total) {
    return `Знайдено: ${formatBookCount(found)} з ${formatNumber(total)}.`;
}
export function formatGenre(genre) {
    return GENRE_LABELS[genre] ?? genre;
}
export function formatStatusFilter(status) {
    return STATUS_FILTER_LABELS[status] ?? status;
}
export function formatReadStatus(isRead) {
    return isRead ? 'Прочитано' : 'Не прочитано';
}
// baseUrl is a parameter, so the function does not depend on the current page.
export function buildDetailsUrl(id, baseUrl) {
    const url = new URL('details.html', baseUrl);
    url.searchParams.set('id', id);
    return url.href;
}
//# sourceMappingURL=format.js.map