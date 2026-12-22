# Словник полів моделі

Назви полів (атрибут `name`) однакові в розмітці форм, у валідації на JavaScript, в інтерфейсах TypeScript (`src/types/`) і в ключах JSON під час обміну з API.

## Книга (`Book`) — форми `admin.html` і `admin-edit.html`

Вбудовані обмеження записано в розмітці, власні правила — у `src/validators.ts` (`BOOK_RULES`).

| `name` | Що це | Тип даних | Тип TypeScript | Елемент керування | Вбудовані обмеження | Власні правила (ЛР10) |
|---|---|---|---|---|---|---|
| `id` | ідентифікатор книги | рядок | `string` (`readonly`) | `input type="hidden"` (лише у формі редагування) | — | нова книга отримує `crypto.randomUUID()` |
| `title` | назва | рядок | `string` | `input type="text"` | `required`, `minlength="1"`, `maxlength="120"` | довжина після `trim`; унікальна в межах одного автора |
| `author` | автор | рядок | `string` | `input type="text"` + `datalist` наявних авторів | `required`, `minlength="2"`, `maxlength="100"` | довжина після `trim`; зміна автора повторно перевіряє `title` |
| `isbn` | ISBN одного з видань | рядок | `string` | `input type="text"` | `required`, `pattern="97[89](-?[0-9]){10}"`: 13 цифр, починається з 978 або 979, дефіси необов'язкові | контрольна цифра ISBN-13 |
| `genre` | жанр | рядок з переліку: `classic`, `modern`, `sci-fi`, `fantasy`, `poetry`, `detective`, `programming` | `Genre` | `select` з порожнім першим пунктом | `required` | — |
| `year` | рік першого видання | ціле число | `number` | `input type="number"` | `required`, `min="1450"`, `max="2099"`, `step="1"` | не пізніше поточного року |
| `pages` | кількість сторінок | ціле число | `number` | `input type="number"` | `required`, `min="1"`, `max="5000"`, `step="1"` | — |
| `addedAt` | дата додавання до каталогу | дата `YYYY-MM-DD` | `string` | `input type="date"` | `required`, `min="2024-01-01"`, `max="2099-12-31"` | не в майбутньому |
| `cover` | обкладинка | файл (на сервері — шлях до зображення) або `null` | `string \| null` | `input type="file"` | `accept=".jpg,.jpeg,.webp,.avif"`, необов'язкове | розширення файлу зі списку `accept` |
| `description` | опис на картці | рядок або `null` | `string \| null` | `textarea` | `maxlength="500"`, необов'язкове | — |
| `isRead` | прочитано | логічне значення | `boolean` | `input type="checkbox" value="true"` | без відмітки поле не надсилається, тобто `false` | — |

### Поля, яких немає у формах

Є лише в даних `src/data.ts`, у формах адміністрування їх поки немає. Поле `series` додано в ЛР11, решту — у ЛР8. На сторінках серія поки не показується. Поле `cover` у даних — шлях до зображення шириною 320 px.

| Поле | Що це | Тип даних | Тип TypeScript |
|---|---|---|---|
| `series` | серія, до якої належить книга, або `null` | рядок або `null` | `string \| null` |
| `coverLarge` | шлях до обкладинки шириною 640 px | рядок | `string \| null` |
| `imageAlt` | альтернативний текст: що зображено на обкладинці | рядок | `string` |
| `originalLanguage` | мова оригіналу | рядок | `Language` |
| `fullDescription` | абзаци для сторінки книги, доповнюють `description` | масив рядків | `readonly string[]` |
| `editions` | видання для таблиці на сторінці книги | масив об'єктів `Edition` | `readonly Edition[]` |
| `sourceUrl` | сторінка книги в Open Library, звідки взято видання | рядок | `string` |

`Edition`:

| Поле | Що це | Тип даних | Тип TypeScript |
|---|---|---|---|
| `name` | видавництво, місто, примітка | рядок | `string` |
| `year` | рік видання | ціле число | `number` |
| `pages` | кількість сторінок | ціле число | `number` |
| `language` | мова видання | рядок | `Language` |

## Відгук (`Review`) — форма на `details.html`

Власні правила — `REVIEW_RULES` у `src/validators.ts`.

| `name` | Що це | Тип даних | Тип TypeScript | Елемент керування | Вбудовані обмеження | Власні правила (ЛР10) |
|---|---|---|---|---|---|---|
| `bookId` | книга, до якої відгук | рядок | `string` (`readonly`) | `input type="hidden"` | значення `id` книги | — |
| `name` | ім'я відвідувача | рядок | `string \| null` | `input type="text"` | `autocomplete="name"`, `maxlength="60"`, необов'язкове | — |
| `email` | електронна пошта | рядок | `string` | `input type="email"` | `required`, `autocomplete="email"`, `maxlength="254"` | — |
| `phone` | телефон | рядок | `string \| null` | `input type="tel"` | `autocomplete="tel"`, `pattern="\+380[0-9]{9}"`, необов'язкове | — |
| `rating` | оцінка | ціле число 1–5 | `Rating` | 5 перемикачів `radio` у `fieldset` | `required` | — |
| `format` | у якому форматі читали | рядок | `string \| null` | `input type="text"` + `datalist` (паперова, електронна, аудіокнига) | `maxlength="40"`, необов'язкове | — |
| `comment` | коментар | рядок | `string \| null` | `textarea` | `minlength="20"`, `maxlength="500"`, необов'язкове | якщо заповнено — довжина після `trim` |
| `recommend` | рекомендую книгу | логічне значення | `boolean` | `input type="checkbox" value="true"` | необов'язкове | — |
| `consent` | згода з правилами публікації | логічне значення | `boolean` | `input type="checkbox" value="true"` | `required` | — |

## Переліки значень

Тип кожного переліку виведено з масиву `as const`, тому значення записано в коді один раз.

| Масив | Тип | Значення | Файл |
|---|---|---|---|
| `GENRES` | `Genre` | `classic`, `modern`, `sci-fi`, `fantasy`, `poetry`, `detective`, `programming` | `src/types/book.ts` |
| `LANGUAGES` | `Language` | англійська, іспанська, німецька, польська, португальська, угорська, українська, французька | `src/types/book.ts` |
| `RATINGS` | `Rating` | 1, 2, 3, 4, 5 | `src/types/review.ts` |
| `SORT_KEYS` | `SortKey` | `title-asc`, `year-asc`, `pages-asc`, `pages-desc`, `date-desc` | `src/types/filter-state.ts` |
| `STATUS_FILTERS` | `StatusFilter` | `all`, `read`, `unread` | `src/types/filter-state.ts` |

`NewBook` — книга без `id`: `Omit<Book, 'id'>`. `BookDraft` — лише ті поля `NewBook`, які є у формах адміністрування (`Pick`).
