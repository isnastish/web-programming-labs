// Entry point of admin-edit.html?id=<book id>: the form filled with a book.
import { lookupItem } from './collection.js';
import { books } from './data.js';
import { renderNotFound } from './details.js';
import { requireElement } from './dom.js';
import { fillForm, formDataToItem } from './form-data.js';
import { setupFormValidation } from './form-validation.js';
import { toIsoDate } from './format.js';
import { renderPreview } from './preview.js';
import { BOOK_DEPENDENTS, BOOK_RULES } from './validators.js';
const SITE_NAME = 'Моя бібліотека';
const root = requireElement('#edit-root', HTMLElement);
const breadcrumb = requireElement('.breadcrumbs [aria-current="page"]', HTMLElement);
function setPageTitle(text) {
    document.title = `${text} – ${SITE_NAME}`;
    breadcrumb.textContent = text;
}
function showBook(book) {
    const form = requireElement('#book-edit-form', HTMLFormElement);
    const preview = requireElement('#book-edit-form-preview', HTMLElement);
    const template = requireElement('#book-card-template', HTMLTemplateElement);
    const title = `Редагування: ${book.title}`;
    setPageTitle(title);
    requireElement('h1', HTMLHeadingElement, root).textContent = title;
    requireElement('[data-current-cover]', HTMLElement).textContent = book.cover.split('/').at(-1);
    fillForm(form, book);
    setupFormValidation(form, {
        rules: new Map(Object.entries(BOOK_RULES)),
        dependents: new Map(Object.entries(BOOK_DEPENDENTS)),
        summary: requireElement('#book-edit-form-summary', HTMLElement),
        getContext: () => ({ items: books, currentId: book.id, today: toIsoDate(new Date()) }),
        onValid: (formData) => {
            const item = formDataToItem(formData, formData.get('id'));
            // No new file: the book keeps its cover
            renderPreview(preview, { ...item, cover: item.cover ?? book.cover }, {
                template,
                file: formData.get('cover'),
                currentCover: { cover: book.cover, coverLarge: book.coverLarge, imageAlt: book.imageAlt },
            });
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
const result = lookupItem(books, new URLSearchParams(window.location.search).get('id'));
if (result.status === 'not-found') {
    setPageTitle('Позицію не знайдено');
    renderNotFound(root, { url: 'admin.html', text: 'Повернутися до адміністрування' });
}
else {
    showBook(result.item);
}
//# sourceMappingURL=admin-edit-page.js.map