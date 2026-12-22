// Finds a required element and checks its class while the page is running.
// instanceof is false for null too, so one check covers both cases.
export function requireElement(selector, type, root = document) {
    const element = root.querySelector(selector);
    if (!(element instanceof type)) {
        throw new Error(`Не знайдено елемент ${selector} потрібного типу`);
    }
    return element;
}
//# sourceMappingURL=dom.js.map