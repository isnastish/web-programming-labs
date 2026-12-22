// Entry point of the review form on details.html.
import { requireElement } from './dom.js';
import { setupFormValidation } from './form-validation.js';
import { toIsoDate } from './format.js';
import { REVIEW_RULES } from './validators.js';
const form = requireElement('#review-form', HTMLFormElement);
const status = requireElement('#review-status', HTMLParagraphElement);
setupFormValidation(form, {
    rules: new Map(Object.entries(REVIEW_RULES)),
    summary: requireElement('#review-form-summary', HTMLElement),
    getContext: () => ({ items: [], currentId: null, today: toIsoDate(new Date()) }),
    onValid: () => {
        // reset() clears the old status too, so the new text comes after it
        form.reset();
        status.textContent = 'Дякуємо за відгук! Поки що він нікуди не надсилається: сервер з\'явиться пізніше.';
    },
    onInvalid: () => { status.textContent = ''; },
    onReset: () => { status.textContent = ''; },
});
//# sourceMappingURL=feedback.js.map