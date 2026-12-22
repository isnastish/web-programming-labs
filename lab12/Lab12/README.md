# Лабораторна робота № 11 — Переведення клієнтського коду на TypeScript

**Дисципліна:** Клієнтські технології вебпрограмування
**Виконавець:** Євтушенко Олексій, група ІНЗ-41с
**Проєкт семестру:** варіант 1 — бібліотека книг

## Опис
Модулі без звернень до DOM переведено на TypeScript. Модулі DOM і точки входу лишилися на JavaScript до ЛР12. Сайт працює так само, як після ЛР10.

- типи моделі, стану фільтрів і контексту валідації — у `src/types/`, словник — у `docs/model.md`;
- переліки значень записано один раз масивами `as const`, типи виведено з них;
- компілятор перевіряє, що кожен жанр має підпис і лічильник, а кожен ключ сортування — функцію;
- `lookupItem` повертає розрізнюване об'єднання «знайдено / не знайдено».

## Структура
```
Lab11/
├── index.html, details.html, about.html, admin.html, admin-edit.html
├── css/main.css
├── src/                  – вихідний код
│   ├── types/            – book.ts, review.ts, filter-state.ts, validation.ts
│   ├── data.ts, format.ts, collection.ts, debounce.ts, validators.ts
│   └── *.js              – модулі DOM і точки входу (до ЛР12)
├── js/                   – результат компіляції, не редагувати
├── docs/model.md         – словник полів моделі
├── package.json, package-lock.json, tsconfig.json
├── favicon.ico, images/, media/
└── README.md
```
Каталог `js/` зберігається в репозиторії, бо GitHub Pages публікує сайт без збирання.

## Запуск
1. `npm install` — встановити TypeScript.
2. `npm run build` — скомпілювати `src/` у `js/`; `npm run watch` — після кожної зміни; `npm run typecheck` — лише перевірити типи.
3. Відкрити `index.html` через Live Server.

`npm run checks` виконує тимчасовий модуль `src/checks.ts`; після перевірок його видалено.
