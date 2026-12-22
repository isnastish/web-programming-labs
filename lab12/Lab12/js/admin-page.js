// Entry point of admin.html: the form for a new book.
import { books } from './data.js';
import { requireElement } from './dom.js';
import { formDataToItem, getParseMessage } from './form-data.js';
import { rejectField, setupFormValidation } from './form-validation.js';
import { readFile } from './form-values.js';
import { toIsoDate } from './format.js';
import { renderPreview } from './preview.js';
import { BOOK_DEPENDENTS, BOOK_RULES } from './validators.js';
const form = requireElement('#book-form', HTMLFormElement);
const summary = requireElement('#book-form-summary', HTMLElement);
const preview = requireElement('#book-form-preview', HTMLElement);
const template = requireElement('#book-card-template', HTMLTemplateElement);
function hidePreview() {
    preview.hidden = true;
}
setupFormValidation(form, {
    rules: new Map(Object.entries(BOOK_RULES)),
    dependents: new Map(Object.entries(BOOK_DEPENDENTS)),
    summary,
    getContext: () => ({ items: books, currentId: null, today: toIsoDate(new Date()) }),
    // The catalog itself does not change: the new book is only shown
    onValid: (data) => {
        const result = formDataToItem(data);
        if (result.ok) {
            const item = { id: crypto.randomUUID(), ...result.item };
            renderPreview(preview, item, { template, file: readFile(data, 'cover') });
        }
        else {
            hidePreview();
            rejectField(form, summary, result.field, getParseMessage(result.field));
        }
    },
    onInvalid: hidePreview,
    onReset: hidePreview,
});
//# sourceMappingURL=admin-page.js.map