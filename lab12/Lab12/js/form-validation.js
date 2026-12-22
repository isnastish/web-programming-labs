// Checks fields, shows errors and manages the error summary.
import { getFields, isFormField } from './form-fields.js';
import { getNativeMessage } from './messages.js';
// A field name is any string, so the rules are found in a Map, not in an object
export function getRules(rules, name) {
    return rules.get(name) ?? [];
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
        values: Object.fromEntries(new FormData(field.form ?? undefined)),
        minLength: field instanceof HTMLSelectElement ? 0 : field.minLength,
        accept: field instanceof HTMLInputElement ? field.accept : '',
    };
    for (const rule of getRules(rules, field.name)) {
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
    return (field.type === 'radio' ? field.closest('fieldset') : null) ?? field;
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
// The errors that are on the page now
function getShownErrors(form) {
    return getFields(form)
        .filter(hasShownError)
        .map((field) => ({ field, message: getErrorElement(field)?.textContent ?? '' }));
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
    }
    else {
        showFieldError(field, message);
    }
    return message;
}
// Checks all fields and returns those with errors
export function validateForm(form, rules, context) {
    return getFields(form)
        .map((field) => ({ field, message: updateField(field, rules, context) }))
        .filter(({ message }) => message !== '');
}
function getFieldLabel(field) {
    const label = field.type === 'radio'
        ? field.closest('fieldset')?.querySelector('legend')
        : field.labels?.[0];
    return (label?.textContent ?? field.name).trim();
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
// The values were valid, but could not become a book: shows why at the field
export function rejectField(form, summary, name, message) {
    const field = getFields(form).find((candidate) => candidate.name === name);
    if (field === undefined) {
        throw new Error(`У формі немає поля ${name}`);
    }
    showFieldError(field, message);
    renderErrorSummary(summary, getShownErrors(form));
    summary.focus();
}
const CHOICE_TYPES = ['radio', 'checkbox', 'select-one', 'file'];
function isChoice(field) {
    return CHOICE_TYPES.includes(field.type);
}
// Late to complain, quick to forgive: a field is first checked when the user
// leaves it; while its error is shown, it is checked on every input.
export function setupFormValidation(form, options) {
    const { rules, dependents, getContext, summary, onValid, onInvalid, onReset } = options;
    // Fields checked at least once: the others are not to be complained about yet
    const checkedNames = new Set();
    // Without JavaScript this line does not run and the browser checks the form
    form.noValidate = true;
    function update(field) {
        checkedNames.add(field.name);
        updateField(field, rules, getContext());
    }
    function updateDependents(field, isNeeded) {
        const names = dependents?.get(field.name) ?? [];
        getFields(form)
            .filter((dependent) => names.includes(dependent.name) && isNeeded(dependent))
            .forEach(update);
    }
    // Corrected fields disappear from the summary
    function refreshSummary() {
        if (!summary.hidden) {
            renderErrorSummary(summary, getShownErrors(form));
        }
    }
    form.addEventListener('focusout', (event) => {
        const field = event.target;
        // An error that appears during a click would move the button away from the
        // pointer; the buttons check or reset the whole form themselves
        const next = event.relatedTarget;
        const isButtonNext = next instanceof Element && next.closest('button')?.form === form;
        if (!isFormField(field) || !getFields(form).includes(field) || isChoice(field) || isButtonNext) {
            return;
        }
        update(field);
        updateDependents(field, (dependent) => checkedNames.has(dependent.name));
        refreshSummary();
    });
    form.addEventListener('input', (event) => {
        const field = event.target;
        if (!isFormField(field)) {
            return;
        }
        if (!isChoice(field) && hasShownError(field)) {
            update(field);
        }
        updateDependents(field, hasShownError);
        refreshSummary();
    });
    form.addEventListener('change', (event) => {
        const field = event.target;
        if (isFormField(field) && isChoice(field)) {
            update(field);
            refreshSummary();
        }
    });
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const errors = validateForm(form, rules, getContext());
        getFields(form).forEach((field) => checkedNames.add(field.name));
        renderErrorSummary(summary, errors);
        if (errors.length > 0) {
            onInvalid?.();
            summary.focus();
        }
        else {
            onValid(new FormData(form));
        }
    });
    form.addEventListener('reset', (event) => {
        for (const field of getFields(form)) {
            field.setCustomValidity('');
            clearFieldError(field);
        }
        checkedNames.clear();
        renderErrorSummary(summary, []);
        onReset?.(event);
    });
}
//# sourceMappingURL=form-validation.js.map