import { normalize } from './collection.js';
// Returns strings and a <mark> element for replaceChildren().
// Data never becomes markup: strings are inserted as text nodes.
export function createHighlightedText(text, query) {
    const needle = normalize(query);
    const index = text.toLocaleLowerCase('uk-UA').indexOf(needle);
    if (needle === '' || index === -1) {
        return [text];
    }
    const end = index + needle.length;
    const mark = document.createElement('mark');
    mark.textContent = text.slice(index, end);
    return [text.slice(0, index), mark, text.slice(end)];
}
//# sourceMappingURL=highlight.js.map