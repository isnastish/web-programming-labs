# Словник полів моделі

Назви полів (атрибут `name`) однакові в розмітці форм, у валідації на JavaScript, в інтерфейсах TypeScript і в ключах JSON під час обміну з API.

## Книга (`Book`) — форми `admin.html` і `admin-edit.html`

| `name` | Що це | Тип даних | Елемент керування | Обмеження |
|---|---|---|---|---|
| `id` | ідентифікатор книги | рядок | `input type="hidden"` (лише у формі редагування) | латиниця, цифри, дефіс: `1984`, `great-gatsby` |
| `title` | назва | рядок | `input type="text"` | `required`, `minlength="1"`, `maxlength="120"` |
| `author` | автор | рядок | `input type="text"` + `datalist` наявних авторів | `required`, `minlength="2"`, `maxlength="100"` |
| `isbn` | ISBN одного з видань | рядок | `input type="text"` | `required`, `pattern="97[89](-?[0-9]){10}"`: 13 цифр, починається з 978 або 979, дефіси необов'язкові |
| `genre` | жанр | рядок з переліку: `classic`, `sci-fi`, `fantasy`, `poetry`, `programming` | `select` з порожнім першим пунктом | `required` |
| `year` | рік першого видання | ціле число | `input type="number"` | `required`, `min="1450"`, `max="2026"`, `step="1"` |
| `pages` | кількість сторінок | ціле число | `input type="number"` | `required`, `min="1"`, `max="5000"`, `step="1"` |
| `addedAt` | дата додавання до каталогу | дата `YYYY-MM-DD` | `input type="date"` | `required`, `min="2024-01-01"`, `max="2026-12-31"` |
| `cover` | обкладинка | файл (на сервері — шлях до зображення) | `input type="file"` | `accept=".jpg,.jpeg,.webp,.avif"`, необов'язкове |
| `description` | короткий опис | рядок | `textarea` | `maxlength="500"` |
| `isRead` | прочитано | логічне значення | `input type="checkbox" value="true"` | без відмітки поле не надсилається, тобто `false` |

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
