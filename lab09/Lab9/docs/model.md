# Словник полів моделі

Назви полів (атрибут `name`) однакові в розмітці форм, у валідації на JavaScript, в інтерфейсах TypeScript і в ключах JSON під час обміну з API.

## Книга (`Book`) — форми `admin.html` і `admin-edit.html`

| `name` | Що це | Тип даних | Елемент керування | Обмеження |
|---|---|---|---|---|
| `id` | ідентифікатор книги | рядок | `input type="hidden"` (лише у формі редагування) | латиниця, цифри, дефіс: `1984`, `great-gatsby` |
| `title` | назва | рядок | `input type="text"` | `required`, `minlength="1"`, `maxlength="120"` |
| `author` | автор | рядок | `input type="text"` + `datalist` наявних авторів | `required`, `minlength="2"`, `maxlength="100"` |
| `isbn` | ISBN одного з видань | рядок | `input type="text"` | `required`, `pattern="97[89](-?[0-9]){10}"`: 13 цифр, починається з 978 або 979, дефіси необов'язкові |
| `genre` | жанр | рядок з переліку: `classic`, `modern`, `sci-fi`, `fantasy`, `poetry`, `detective`, `programming` | `select` з порожнім першим пунктом | `required` |
| `year` | рік першого видання | ціле число | `input type="number"` | `required`, `min="1450"`, `max="2026"`, `step="1"` |
| `pages` | кількість сторінок | ціле число | `input type="number"` | `required`, `min="1"`, `max="5000"`, `step="1"` |
| `addedAt` | дата додавання до каталогу | дата `YYYY-MM-DD` | `input type="date"` | `required`, `min="2024-01-01"`, `max="2026-12-31"` |
| `cover` | обкладинка | файл (на сервері — шлях до зображення) | `input type="file"` | `accept=".jpg,.jpeg,.webp,.avif"`, необов'язкове |
| `description` | опис на картці | рядок | `textarea` | `maxlength="500"` |
| `isRead` | прочитано | логічне значення | `input type="checkbox" value="true"` | без відмітки поле не надсилається, тобто `false` |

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

| `name` | Що це | Тип даних | Елемент керування | Обмеження |
|---|---|---|---|---|
| `bookId` | книга, до якої відгук | рядок | `input type="hidden"` | значення `id` книги |
| `name` | ім'я відвідувача | рядок | `input type="text"` | `autocomplete="name"`, `maxlength="60"`, необов'язкове |
| `email` | електронна пошта | рядок | `input type="email"` | `required`, `autocomplete="email"`, `maxlength="254"` |
| `phone` | телефон | рядок | `input type="tel"` | `autocomplete="tel"`, `pattern="\+380[0-9]{9}"`, необов'язкове |
| `rating` | оцінка | ціле число 1–5 | 5 перемикачів `radio` у `fieldset` | `required` |
| `format` | у якому форматі читали | рядок | `input type="text"` + `datalist` (паперова, електронна, аудіокнига) | `maxlength="40"`, необов'язкове |
| `comment` | коментар | рядок | `textarea` | `minlength="10"`, `maxlength="500"`, необов'язкове |
| `recommend` | рекомендую книгу | логічне значення | `input type="checkbox" value="true"` | необов'язкове |
| `consent` | згода з правилами публікації | логічне значення | `input type="checkbox" value="true"` | `required` |
