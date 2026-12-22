import { createCard, NO_COVER } from './card.js';
import { requireElement } from './dom.js';
import type { Book, BookDraft } from './types/book.js';

type CoverData = Pick<Book, 'cover' | 'coverLarge' | 'imageAlt'>;

export interface PreviewOptions {
  template: HTMLTemplateElement;
  file: File | null;
  currentCover?: CoverData;  // the cover the book already has (edit form)
}

let fileUrl: string | null = null;

// A chosen file is shown from the browser memory: nothing is uploaded
function createFileCover(file: File, title: string): CoverData {
  if (fileUrl !== null) {
    URL.revokeObjectURL(fileUrl);
  }
  fileUrl = URL.createObjectURL(file);
  return { cover: fileUrl, coverLarge: fileUrl, imageAlt: `Обкладинка книги «${title}»` };
}

// Shows the card and the JSON that will be sent to the server in lab 15.
export function renderPreview(
  section: HTMLElement,
  item: BookDraft & Pick<Book, 'id'>,
  { template, file, currentCover = NO_COVER }: PreviewOptions,
): void {
  const coverData = file === null ? currentCover : createFileCover(file, item.title);
  const { cover, coverLarge, imageAlt } = coverData;
  const listItem = createCard({ ...item, cover, coverLarge, imageAlt }, template);

  // The book is not in the catalog, so its page and actions do not work yet
  const link = requireElement('.book-card__title a', HTMLAnchorElement, listItem);
  link.replaceWith(...link.childNodes);
  requireElement('.book-card__actions', HTMLElement, listItem).replaceChildren();
  requireElement('.book-card__description', HTMLParagraphElement, listItem).hidden = false;

  requireElement('.catalog__list', HTMLUListElement, section).replaceChildren(listItem);
  requireElement('.preview__json', HTMLPreElement, section).textContent = JSON.stringify(item, null, 2);
  section.hidden = false;
  section.focus();
}
