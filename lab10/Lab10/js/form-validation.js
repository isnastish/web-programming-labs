// Checks fields, shows errors and manages the error summary.
import { getNativeMessage } from './messages.js';

// One field per name: a radio group is represented by its first button.
// willValidate is false for hidden inputs and fieldsets.
export function getFields(form) {
  const names = new Set();
  return [...form.elements].filter((field) => {
    if (field.name === '' || !field.willValidate || names.has(field.name)) {
      return false;
    }
    names.add(field.name);
    return true;
  });
}

// Returns the error text or ''. The built-in constraints go first, then own
// rules until the first error.
export function validateField(field, rules, context) {
  // An old custom message would keep the field invalid forever
  field.setCustomValidity('');
  const nativeMessage = getNativeMessage(field);
  if (nativeMessage !== '') {
    return nativeMessage;
  }
  const fieldContext = {
    ...context,
    values: Object.fromEntries(new FormData(field.form)),
    minLength: field.minLength,
    accept: field.accept,
  };
  for (const rule of rules[field.name] ?? []) {
    const message = rule(field.value, fieldContext);
    if (message !== '') {
      field.setCustomValidity(message);
      return message;
    }
  }
  return '';
}

// The error of a radio group belongs to the whole fieldset
function getErrorTarget(field) {
  return field.type === 'radio' ? field.closest('fieldset') : field;
}

function getErrorElement(field) {
  const ids = (getErrorTarget(field).getAttribute('aria-describedby') ?? '').split(' ');
  return ids
    .map((id) => document.getElementById(id))
    .find((element) => element?.classList.contains('form__error')) ?? null;
}

export function hasShownError(field) {
  return getErrorTarget(field).getAttribute('aria-invalid') === 'true';
}

export function showFieldError(field, message) {
  const element = getErrorElement(field);
  if (element !== null) {
    element.textContent = message;
  }
  getErrorTarget(field).setAttribute('aria-invalid', 'true');
}

export function clearFieldError(field) {
  const element = getErrorElement(field);
  if (element !== null) {
    element.textContent = '';
  }
  getErrorTarget(field).removeAttribute('aria-invalid');
}

// Checks one field and shows or removes its error
export function updateField(field, rules, context) {
  const message = validateField(field, rules, context);
  if (message === '') {
    clearFieldError(field);
  } else {
    showFieldError(field, message);
  }
  return message;
}

// Checks all fields and returns [{ field, message }] for those with errors
export function validateForm(form, rules, context) {
  return getFields(form)
    .map((field) => ({ field, message: updateField(field, rules, context) }))
    .filter(({ message }) => message !== '');
}

function getFieldLabel(field) {
  const label = field.type === 'radio' ? field.closest('fieldset').querySelector('legend') : field.labels[0];
  return label.textContent.trim();
}

// The links lead to the fields, so following one moves the focus there
export function renderErrorSummary(summary, errors) {
  summary.hidden = errors.length === 0;
  if (errors.length === 0) {
    summary.replaceChildren();
    return;
  }
  const heading = document.createElement('h3');
  heading.id = `${summary.id}-heading`;
  heading.textContent = `У формі є помилки: ${errors.length}`;
  const list = document.createElement('ul');
  list.append(...errors.map(({ field, message }) => {
    const link = document.createElement('a');
    link.href = `#${field.id}`;
    link.textContent = `${getFieldLabel(field)}: ${message}`;
    const item = document.createElement('li');
    item.append(link);
    return item;
  }));
  summary.setAttribute('aria-labelledby', heading.id);
  summary.replaceChildren(heading, list);
}
