export function isFormField(value) {
    return value instanceof HTMLInputElement
        || value instanceof HTMLSelectElement
        || value instanceof HTMLTextAreaElement;
}
// One field per name: a radio group is represented by its first button.
// willValidate is false for hidden inputs.
export function getFields(form) {
    const names = new Set();
    return Array.from(form.elements).filter(isFormField).filter((field) => {
        if (field.name === '' || !field.willValidate || names.has(field.name)) {
            return false;
        }
        names.add(field.name);
        return true;
    });
}
// namedItem() returns a RadioNodeList for a group of radio buttons
export function setFieldValue(form, name, value) {
    const field = form.elements.namedItem(name);
    if (!(field instanceof RadioNodeList) && !isFormField(field)) {
        throw new Error(`У формі немає поля ${name}`);
    }
    field.value = value;
}
//# sourceMappingURL=form-fields.js.map