// Messages for the built-in constraints. Limits are read from the attributes,
// so a message always matches the markup.
import { formatDate, formatSymbolCount } from './format.js';
const formatLimit = (field, limit) => (field.type === 'date' ? formatDate(limit) : limit);
// The order matters: text in a number field is both badInput and valueMissing
const MESSAGES = {
    badInput: (field) => (field.type === 'date' ? 'Введіть дату повністю' : 'Введіть число'),
    valueMissing: (field) => field.dataset.missingMessage ?? 'Заповніть це поле',
    typeMismatch: (field) => (field.type === 'email'
        ? 'Введіть адресу у форматі name@example.com'
        : 'Введіть значення у правильному форматі'),
    patternMismatch: (field) => field.dataset.patternMessage ?? 'Введіть значення у форматі з підказки',
    tooShort: (field) => `Введіть щонайменше ${formatSymbolCount(field.minLength)}`,
    tooLong: (field) => `Введіть не більше ніж ${formatSymbolCount(field.maxLength)}`,
    rangeUnderflow: (field) => `Значення має бути не менше ніж ${formatLimit(field, field.min)}`,
    rangeOverflow: (field) => `Значення має бути не більше ніж ${formatLimit(field, field.max)}`,
    stepMismatch: (field) => (field.step === '1' ? 'Введіть ціле число' : `Значення має бути кратним ${field.step}`),
};
export function getNativeMessage(field) {
    const failed = Object.keys(MESSAGES).find((key) => field.validity[key]);
    return failed === undefined ? '' : MESSAGES[failed](field);
}
//# sourceMappingURL=messages.js.map