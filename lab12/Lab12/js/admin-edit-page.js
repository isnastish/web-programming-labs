// Entry point of admin-edit.html?id=<book id>: the form filled with a book.
import { lookupItem } from './collection.js';
import { books } from './data.js';
import { renderNotFound } from './details.js';
import { requireElement } from './dom.js';
import { fillForm, formDataToItem, getParseMessage } from './form-data.js';
import { rejectField, setupFormValidation } from './form-validation.js';
import { readFile, readItemId } from './form-values.js';
import { formatPageTitle, toIsoDate } from './format.js';
import { renderPreview } from './preview.js';
import { BOOK_DEPENDENTS, BOOK_RULES } from './validators.js';
const root = requireElement('#edit-root', HTMLElement);
const breadcrumb = requireElement('.breadcrumbs [aria-current="page"]', HTMLElement);
function setPageTitle(text) {
    document.title = formatPageTitle(text);
    breadcrumb.textContent = text;
}
function showBook(book) {
    const form = requireElement('#book-edit-form', HTMLFormElement);
    const summary = requireElement('#book-edit-form-summary', HTMLElement);
    const preview = requireElement('#book-edit-form-preview', HTMLElement);
    const template = requireElement('#book-card-template', HTMLTemplateElement);
    const title = `Редагування: ${book.title}`;
    setPageTitle(title);
    requireElement('h1', HTMLHeadingElement, root).textContent = title;
    requireElement('[data-current-cover]', HTMLElement).textContent = book.cover?.split('/').at(-1) ?? 'немає';
    fillForm(form, book);
    setupFormValidation(form, {
        rules: new Map(Object.entries(BOOK_RULES)),
        dependents: new Map(Object.entries(BOOK_DEPENDENTS)),
        summary,
        getContext: () => ({ items: books, currentId: book.id, today: toIsoDate(new Date()) }),
        onValid: (data) => {
            const result = formDataToItem(data);
            if (!result.ok) {
                preview.hidden = true;
                rejectField(form, summary, result.field, getParseMessage(result.field));
                return;
            }
            // No new file: the book keeps its cover
            const item = { id: book.id, ...result.item, cover: result.item.cover ?? book.cover };
            renderPreview(preview, item, { template, file: readFile(data, 'cover'), currentCover: book });
        },
        onInvalid: () => { preview.hidden = true; },
        // The default reset would leave the form empty
        onReset: (event) => {
            event.preventDefault();
            fillForm(form, book);
            preview.hidden = true;
        },
    });
}
const result = lookupItem(books, readItemId(window.location.search));
if (result.status === 'not-found') {
    setPageTitle('Позицію не знайдено');
    renderNotFound(root, { url: 'admin.html', text: 'Повернутися до адміністрування' });
}
else {
    showBook(result.item);
}
//# sourceMappingURL=admin-edit-page.js.map