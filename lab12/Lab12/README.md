# Лабораторна робота № 12 — Типізація роботи з DOM і подіями: завершення переведення проєкту на TypeScript

**Дисципліна:** Клієнтські технології вебпрограмування
**Виконавець:** Євтушенко Олексій, група ІНЗ-41с
**Проєкт семестру:** варіант 1 — бібліотека книг

## Опис
Увесь код у `src/` написано на TypeScript, параметри `allowJs` і `checkJs` вилучено. Сайт працює так само, як після ЛР10; у картці з'явилася кнопка «Позначити прочитаною».

- `requireElement` перевіряє клас елемента під час виконання;
- значення з форм, адреси й атрибутів проходять перевірки з `guards.ts`;
- дії картки — перелік `as const` і вичерпний `switch`;
- `formDataToItem` повертає книгу або назву поля з помилкою.

## Структура
```
Lab12/
├── index.html, details.html, about.html, admin.html, admin-edit.html
├── css/main.css
├── src/
│   ├── types/            – book.ts, review.ts, filter-state.ts, validation.ts
│   ├── data.ts, format.ts, collection.ts, debounce.ts, validators.ts
│   ├── guards.ts, form-values.ts, form-fields.ts, dom.ts
│   ├── card.ts, catalog.ts, stats.ts, highlight.ts, actions.ts, filters.ts, details.ts
│   ├── messages.ts, form-validation.ts, form-data.ts, preview.ts
│   └── main.ts, details-page.ts, admin-page.ts, admin-edit-page.ts, feedback.ts – точки входу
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
