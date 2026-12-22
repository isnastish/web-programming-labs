// Actions of the card buttons. The names are the values of data-action.
import { showReadStatus } from './card.js';
import { requireElement } from './dom.js';
import { formatBookCount } from './format.js';

export const CARD_ACTIONS = ['favorite', 'toggle-description', 'mark-read'] as const;

export type CardAction = (typeof CARD_ACTIONS)[number];

// The page keeps the results: every filter rebuilds the cards
export interface CardCallbacks {
  onFavorite: (id: string, isFavorite: boolean) => void;
  onRead: (id: string, isRead: boolean) => void;
}

export function isCardAction(value: string | undefined): value is CardAction {
  return CARD_ACTIONS.some((action) => action === value);
}

export function toggleFavorite(button: HTMLButtonElement): boolean {
  const isFavorite = button.getAttribute('aria-pressed') !== 'true';
  button.setAttribute('aria-pressed', String(isFavorite));
  return isFavorite;
}

export function toggleDescription(button: HTMLButtonElement, card: HTMLElement): void {
  const isExpanded = button.getAttribute('aria-expanded') === 'true';
  button.setAttribute('aria-expanded', String(!isExpanded));
  button.textContent = isExpanded ? 'Показати опис' : 'Сховати опис';
  requireElement('.book-card__description', HTMLParagraphElement, card).hidden = isExpanded;
}

export function toggleRead(card: HTMLElement): boolean {
  const isRead = card.dataset.read !== 'true';
  showReadStatus(card, isRead);
  return isRead;
}

// Only the text changes: the live region itself is always in the markup.
export function updateFavoritesCounter(counter: HTMLElement, count: number): void {
  counter.textContent = `У вибраному ${formatBookCount(count)}`;
}

function runAction(
  action: CardAction,
  button: HTMLButtonElement,
  card: HTMLElement,
  callbacks: CardCallbacks,
): void {
  const id = card.dataset.id ?? '';
  switch (action) {
    case 'favorite':
      callbacks.onFavorite(id, toggleFavorite(button));
      break;
    case 'toggle-description':
      toggleDescription(button, card);
      break;
    case 'mark-read':
      callbacks.onRead(id, toggleRead(card));
      break;
    default: {
      const unreachable: never = action;
      throw new Error(`Невідома дія ${String(unreachable)}`);
    }
  }
}

// One click handler for all cards, including those rendered later.
// The target may be any node, so its class is checked step by step.
export function handleCatalogClick(
  event: MouseEvent,
  list: HTMLElement,
  callbacks: CardCallbacks,
): void {
  if (!(event.target instanceof Element)) {
    return;
  }
  const button = event.target.closest('[data-action]');
  if (!(button instanceof HTMLButtonElement) || !list.contains(button)) {
    return;
  }
  const card = button.closest('.book-card');
  const { action } = button.dataset;
  if (card instanceof HTMLElement && isCardAction(action)) {
    runAction(action, button, card, callbacks);
  }
}
