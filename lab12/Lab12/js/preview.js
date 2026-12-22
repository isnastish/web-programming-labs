import { createCard } from './card.js';
const NO_COVER = {
    cover: 'images/covers/no-cover-320.jpg',
    coverLarge: 'images/covers/no-cover-640.jpg',
    imageAlt: 'Обкладинки ще немає',
};
let fileUrl = null;
// A chosen file is shown from the browser memory: nothing is uploaded
function createFileCover(file, title) {
    if (fileUrl !== null) {
        URL.revokeObjectURL(fileUrl);
    }
    fileUrl = URL.createObjectURL(file);
    return { cover: fileUrl, coverLarge: fileUrl, imageAlt: `Обкладинка книги «${title}»` };
}
// Shows the card and the JSON that will be sent to the server in lab 15.
// currentCover is the cover the book already has (edit form).
export function renderPreview(section, item, { template, file, currentCover = NO_COVER }) {
    const coverData = file.size > 0 ? createFileCover(file, item.title) : currentCover;
    const listItem = createCard({ ...item, ...coverData }, template);
    // The book is not in the catalog, so its page and actions do not work yet
    const link = listItem.querySelector('.book-card__title a');
    link.replaceWith(...link.childNodes);
    listItem.querySelector('.book-card__actions').replaceChildren();
    listItem.querySelector('.book-card__description').hidden = false;
    section.querySelector('.catalog__list').replaceChildren(listItem);
    section.querySelector('.preview__json').textContent = JSON.stringify(item, null, 2);
    section.hidden = false;
    section.focus();
}
//# sourceMappingURL=preview.js.map