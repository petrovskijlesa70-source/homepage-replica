# CodeSpace

CodeSpace — образовательная платформа для изучения программирования с каталогом курсов,
Learning Map, теоретическими уроками и HTML-практикой.

## Технологии

- React 19 и TypeScript
- TanStack Router / TanStack Start
- Vite
- Tailwind CSS
- Vitest и Testing Library
- LocalStorage для клиентского прогресса
- Supabase Auth и PostgreSQL для аккаунтов и синхронизации прогресса

## Установка

```sh
npm install
```

## Запуск

```sh
npm run dev
```

Приложение доступно на адресе Vite dev-сервера, обычно `http://localhost:5173`.

## Основные команды

```sh
npm run lint
npm test
npm run test:watch
npx tsc --noEmit
npm run build
npm run preview
```

## Подключение Supabase

Проект уже содержит публичные URL и publishable/anon key внутри клиента Supabase.
Переменные окружения для запуска или деплой не нужны.

Перед публикацией убедитесь, что миграция `supabase/migrations/202612080001_create_codespace_progress.sql`
применена в Supabase. Прогресс синхронизируется в таблицу `learning_progress` и защищается Row Level Security.

Публичный судейский режим доступен с экрана входа и открывает все уроки. Его прогресс хранится
только в отдельном локальном пространстве браузера и не синхронизируется с Supabase. Локальная
регистрация без настроенного Supabase не является серверной аутентификацией и хранит аккаунт только
в текущем браузере.

## Публикация на Vercel

Проект настроен для деплой на Vercel через Nitro preset `vercel`.
Подключите репозиторий к Vercel с корневой папкой `homepage-replica`; команда сборки —
`npm run build`. Переменные окружения не нужны.

После получения адреса Vercel добавьте его в Supabase как Site URL и в разрешённые redirect URLs.

Перед публикацией локально выполните `npm test`, `npm run lint`, `npx tsc --noEmit` и `npm run build`.
