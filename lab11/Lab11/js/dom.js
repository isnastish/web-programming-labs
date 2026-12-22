// Finds a required element and fails loudly if the markup does not have it.
export function requireElement(selector, root = document) {
    const element = root.querySelector(selector);
    if (element === null) {
        throw new Error(`Required element not found: ${selector}`);
    }
    return element;
}
//# sourceMappingURL=dom.js.map