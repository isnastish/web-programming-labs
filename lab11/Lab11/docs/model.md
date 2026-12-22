# Словник полів моделі

Назви полів (атрибут `name`) однакові в розмітці форм, у валідації на JavaScript, в інтерфейсах TypeScript і в ключах JSON під час обміну з API.

## Книга (`Book`) — форми `admin.html` і `admin-edit.html`

Вбудовані обмеження записано в розмітці, власні правила — у `js/validators.js` (`BOOK_RULES`).

| `name` | Що це | Тип даних | Елемент керування | Вбудовані обмеження | Власні правила (ЛР10) |
|---|---|---|---|---|---|
| `id` | ідентифікатор книги | рядок | `input type="hidden"` (лише у формі редагування) | — | нова книга отримує `crypto.randomUUID()` |
| `title` | назва | рядок | `input type="text"` | `required`, `minlength="1"`, `maxlength="120"` | довжина після `trim`; унікальна в межах одного автора |
| `author` | автор | рядок | `input type="text"` + `datalist` наявних авторів | `required`, `minlength="2"`, `maxlength="100"` | довжина після `trim`; зміна автора повторно перевіряє `title` |
| `isbn` | ISBN одного з видань | рядок | `input type="text"` | `required`, `pattern="97[89](-?[0-9]){10}"`: 13 цифр, починається з 978 або 979, дефіси необов'язкові | контрольна цифра ISBN-13 |
| `genre` | жанр | рядок з переліку: `classic`, `modern`, `sci-fi`, `fantasy`, `poetry`, `detective`, `programming` | `select` з порожнім першим пунктом | `required` | — |
| `year` | рік першого видання | ціле число | `input type="number"` | `required`, `min="1450"`, `max="2099"`, `step="1"` | не пізніше поточного року |
| `pages` | кількість сторінок | ціле число | `input type="number"` | `required`, `min="1"`, `max="5000"`, `step="1"` | — |
| `addedAt` | дата додавання до каталогу | дата `YYYY-MM-DD` | `input type="date"` | `required`, `min="2024-01-01"`, `max="2099-12-31"` | не в майбутньому |
| `cover` | обкладинка | файл (на сервері — шлях до зображення) або `null` | `input type="file"` | `accept=".jpg,.jpeg,.webp,.avif"`, необов'язкове | розширення файлу зі списку `accept` |
| `description` | опис на картці | рядок або `null` | `textarea` | `maxlength="500"`, необов'язкове | — |
| `isRead` | прочитано | логічне значення | `input type="checkbox" value="true"` | без відмітки поле не надсилається, тобто `false` | — |

### Поля, додані в ЛР8

Є лише в даних `js/data.js`, у формах адміністрування їх поки немає. Поле `cover` у даних — шлях до зображення шириною 320 px.

| Поле | Що це | Тип даних |
|---|---|---|
| `coverLarge` | шлях до обкладинки шириною 640 px | рядок |
| `imageAlt` | альтернативний текст: що зображено на обкладинці | рядок |
| `originalLanguage` | мова оригіналу | рядок |
| `fullDescription` | абзаци для сторінки книги, доповнюють `description` | масив рядків |
| `editions` | видання для таблиці на сторінці книги | масив об'єктів `Edition` |
| `sourceUrl` | сторінка книги в Open Library, звідки взято видання | рядок |

`Edition`:

| Поле | Що це | Тип даних |
|---|---|---|
| `name` | видавництво, місто, примітка | рядок |
| `year` | рік видання | ціле число |
| `pages` | кількість сторінок | ціле число |
| `language` | мова видання | рядок |

## Відгук (`Review`) — форма на `details.html`

Власні правила — `REVIEW_RULES` у `js/validators.js`.

| `name` | Що це | Тип даних | Елемент керування | Вбудовані обмеження | Власні правила (ЛР10) |
|---|---|---|---|---|---|
| `bookId` | книга, до якої відгук | рядок | `input type="hidden"` | значення `id` книги | — |
| `name` | ім'я відвідувача | рядок | `input type="text"` | `autocomplete="name"`, `maxlength="60"`, необов'язкове | — |
| `email` | електронна пошта | рядок | `input type="email"` | `required`, `autocomplete="email"`, `maxlength="254"` | — |
| `phone` | телефон | рядок | `input type="tel"` | `autocomplete="tel"`, `pattern="\+380[0-9]{9}"`, необов'язкове | — |
| `rating` | оцінка | ціле число 1–5 | 5 перемикачів `radio` у `fieldset` | `required` | — |
| `format` | у якому форматі читали | рядок | `input type="text"` + `datalist` (паперова, електронна, аудіокнига) | `maxlength="40"`, необов'язкове | — |
| `comment` | коментар | рядок | `textarea` | `minlength="20"`, `maxlength="500"`, необов'язкове | якщо заповнено — довжина після `trim` |
| `recommend` | рекомендую книгу | логічне значення | `input type="checkbox" value="true"` | необов'язкове | — |
| `consent` | згода з правилами публікації | логічне значення | `input type="checkbox" value="true"` | `required` | — |
