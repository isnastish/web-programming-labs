// Entry point of admin.html: the form for a new book.
import { books } from './data.js';
import { requireElement } from './dom.js';
import { formDataToItem } from './form-data.js';
import { setupFormValidation } from './form-validation.js';
import { toIsoDate } from './format.js';
import { renderPreview } from './preview.js';
import { BOOK_DEPENDENTS, BOOK_RULES } from './validators.js';
const form = requireElement('#book-form', HTMLFormElement);
const preview = requireElement('#book-form-preview', HTMLElement);
const template = requireElement('#book-card-template', HTMLTemplateElement);
function hidePreview() {
    preview.hidden = true;
}
setupFormValidation(form, {
    rules: new Map(Object.entries(BOOK_RULES)),
    dependents: new Map(Object.entries(BOOK_DEPENDENTS)),
    summary: requireElement('#book-form-summary', HTMLElement),
    getContext: () => ({ items: books, currentId: null, today: toIsoDate(new Date()) }),
    // The catalog itself does not change: the new book is only shown
    onValid: (formData) => {
        const item = formDataToItem(formData, crypto.randomUUID());
        renderPreview(preview, item, { template, file: formData.get('cover') });
    },
    onInvalid: hidePreview,
    onReset: hidePreview,
});
//# sourceMappingURL=admin-page.js.map