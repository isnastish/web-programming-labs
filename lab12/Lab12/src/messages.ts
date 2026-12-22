// Messages for the built-in constraints. Limits are read from the attributes,
// so a message always matches the markup.
import type { FormField } from './form-fields.js';
import { formatDate, formatSymbolCount } from './format.js';

function formatLimit(field: HTMLInputElement, limit: string): string {
  return field.type === 'date' ? formatDate(limit) : limit;
}

// A list has no minLength and maxLength
function getLengthMessage(field: HTMLInputElement | HTMLTextAreaElement): string {
  if (field.validity.tooShort) {
    return `Введіть щонайменше ${formatSymbolCount(field.minLength)}`;
  }
  return field.validity.tooLong ? `Введіть не більше ніж ${formatSymbolCount(field.maxLength)}` : '';
}

// Only an input has min, max and step
function getRangeMessage(field: HTMLInputElement): string {
  if (field.validity.rangeUnderflow) {
    return `Значення має бути не менше ніж ${formatLimit(field, field.min)}`;
  }
  if (field.validity.rangeOverflow) {
    return `Значення має бути не більше ніж ${formatLimit(field, field.max)}`;
  }
  if (field.validity.stepMismatch) {
    return field.step === '1' ? 'Введіть ціле число' : `Значення має бути кратним ${field.step}`;
  }
  return '';
}

// The order matters: text in a number field is both badInput and valueMissing
export function getNativeMessage(field: FormField): string {
  if (field.validity.badInput) {
    return field.type === 'date' ? 'Введіть дату повністю' : 'Введіть число';
  }
  if (field.validity.valueMissing) {
    return field.dataset.missingMessage ?? 'Заповніть це поле';
  }
  if (field.validity.typeMismatch) {
    return field.type === 'email'
      ? 'Введіть адресу у форматі name@example.com'
      : 'Введіть значення у правильному форматі';
  }
  if (field.validity.patternMismatch) {
    return field.dataset.patternMessage ?? 'Введіть значення у форматі з підказки';
  }
  if (field instanceof HTMLSelectElement) {
    return '';
  }
  const lengthMessage = getLengthMessage(field);
  return lengthMessage === '' && field instanceof HTMLInputElement ? getRangeMessage(field) : lengthMessage;
}
