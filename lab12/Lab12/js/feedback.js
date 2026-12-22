// Entry point of the review form on details.html.
import { requireElement } from './dom.js';
import { setupFormValidation } from './form-validation.js';
import { REVIEW_RULES } from './validators.js';
const form = requireElement('#review-form');
const status = requireElement('#review-status');
setupFormValidation(form, {
    rules: REVIEW_RULES,
    summary: requireElement('#review-form-summary'),
    getContext: () => ({}),
    onValid: () => {
        // reset() clears the old status too, so the new text comes after it
        form.reset();
        status.textContent = 'Дякуємо за відгук! Поки що він нікуди не надсилається: сервер з\'явиться пізніше.';
    },
    onInvalid: () => { status.textContent = ''; },
    onReset: () => { status.textContent = ''; },
});
//# sourceMappingURL=feedback.js.map