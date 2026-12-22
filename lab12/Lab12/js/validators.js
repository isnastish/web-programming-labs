// Own validation rules: pure functions (value, context) => error text or ''.
// Everything that can change comes in the context: catalog, today's date,
// values of other fields and limits from the field attributes.
import { normalize } from './collection.js';
import { formatSymbolCount, normalizeText } from './format.js';
function isSameText(a, b) {
    return normalize(normalizeText(a)) === normalize(normalizeText(b));
}
// minlength counts spaces and ignores values set by a script; this rule does not
export function validateTrimmedLength(value, context) {
    if (value === '') {
        return '';
    }
    const { length } = normalizeText(value);
    if (length === 0) {
        return 'Введіть текст, а не лише пробіли';
    }
    return length < context.minLength
        ? `Введіть щонайменше ${formatSymbolCount(context.minLength)} без пробілів на краях`
        : '';
}
// Depends on two fields: the same title by another author is allowed
export function validateTitleUnique(value, context) {
    const { author } = context.values;
    // A form value may also be a file or be missing
    if (typeof author !== 'string') {
        return '';
    }
    const isDuplicate = context.items.some((item) => item.id !== context.currentId
        && isSameText(item.title, value)
        && isSameText(item.author, author));
    return isDuplicate ? 'Книга цього автора з такою назвою вже є в каталозі' : '';
}
// ISBN-13: digits multiplied by 1, 3, 1, 3… must add up to a multiple of 10
export function hasValidIsbnChecksum(isbn) {
    const digits = isbn.replace(/\D/g, '');
    const sum = [...digits].reduce((total, digit, i) => total + Number(digit) * (i % 2 === 0 ? 1 : 3), 0);
    return digits.length === 13 && sum % 10 === 0;
}
export function validateIsbnChecksum(value) {
    return value === '' || hasValidIsbnChecksum(value)
        ? ''
        : 'Перевірте цифри ISBN: остання, контрольна, не збігається з рештою';
}
export function validateYearNotInFuture(value, context) {
    const currentYear = Number(context.today.slice(0, 4));
    return value !== '' && Number(value) > currentYear
        ? `Рік видання має бути не пізніше ${currentYear}`
        : '';
}
// YYYY-MM-DD strings are compared alphabetically, which is chronological
export function validateNotInFuture(value, context) {
    return value !== '' && value > context.today
        ? 'Дата додавання не може бути в майбутньому'
        : '';
}
// The accept attribute only filters the file dialog, it does not check the file
export function validateFileType(value, context) {
    const extensions = context.accept.split(',');
    return value === '' || extensions.some((extension) => value.toLowerCase().endsWith(extension))
        ? ''
        : `Оберіть файл одного з типів: ${extensions.join(', ')}`;
}
// satisfies checks that every key is a field of the model
export const BOOK_RULES = {
    title: [validateTrimmedLength, validateTitleUnique],
    author: [validateTrimmedLength],
    isbn: [validateIsbnChecksum],
    year: [validateYearNotInFuture],
    addedAt: [validateNotInFuture],
    cover: [validateFileType],
};
// When the key field changes, the listed fields are checked again
export const BOOK_DEPENDENTS = {
    author: ['title'],
};
export const REVIEW_RULES = {
    comment: [validateTrimmedLength],
};
//# sourceMappingURL=validators.js.map