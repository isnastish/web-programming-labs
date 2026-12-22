// Pure conversion between form values and the book model (docs/model.md).
// Trims the text and replaces repeated spaces with one
export function normalizeText(text) {
    return text.trim().replace(/\s+/g, ' ');
}
function toText(value) {
    const text = normalizeText(String(value ?? ''));
    return text === '' ? null : text;
}
// Number('') is 0, so an empty field has to be handled separately
function toNumber(value) {
    const text = String(value ?? '').trim();
    return text === '' ? null : Number(text);
}
function toFileName(file) {
    return file instanceof File && file.size > 0 ? file.name : null;
}
// Empty optional fields become null; an unchecked checkbox is not in FormData.
export function formDataToItem(formData, id) {
    return {
        id,
        title: toText(formData.get('title')),
        author: toText(formData.get('author')),
        isbn: toText(formData.get('isbn')),
        genre: toText(formData.get('genre')),
        year: toNumber(formData.get('year')),
        pages: toNumber(formData.get('pages')),
        addedAt: toText(formData.get('addedAt')),
        cover: toFileName(formData.get('cover')),
        description: toText(formData.get('description')),
        isRead: formData.has('isRead'),
    };
}
// Sets properties, not attributes: current values change, defaults do not
export function fillForm(form, item) {
    for (const [name, value] of Object.entries(item)) {
        const field = form.elements[name];
        if (field === undefined) {
            continue;
        }
        if (field.type === 'checkbox') {
            field.checked = value;
        }
        else if (field.type === 'file') {
            // A script may only clear a file field
            field.value = '';
        }
        else {
            field.value = value ?? '';
        }
    }
}
//# sourceMappingURL=form-data.js.map