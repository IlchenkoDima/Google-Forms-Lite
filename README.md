# Google Forms Lite Clone (Monorepo)

## Стек технологій
- **Frontend:** React, TypeScript, Redux Toolkit (RTK Query), React Router.
- **Backend:** Node.js, GraphQL (Apollo Server), In-memory storage.
- **Инструменти:** Vite, concurrently.

## Запуск проекту
1. В корені: `npm install` (якщо є workspace) або окремо в папках.
2. Сервер: `cd server && npm run dev` (порт 4000).
3. Клієнт: `cd client && npm run dev` (порт 5173).

## Особливості реалізації
- Використано **RTK Query** для менеджменту стану та взаємодії з GraphQL.
- Бізнес-логіку винесено в окремі хуки та сервіси.
- Реалізовано динамічний конструктор питань з підтримкою варіантів відповідей.