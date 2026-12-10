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

1. Создайте проект на supabase.com.
2. Откройте SQL Editor и выполните миграцию из `supabase/migrations/202612080001_create_codespace_progress.sql`.
3. В настройках проекта откройте `API` и возьмите Project URL и Publishable/Anon key.
4. Создайте `homepage-replica/.env.local`:

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your_supabase_publishable_or_anon_key
```

После перезапуска dev-сервера регистрация и вход будут использовать Supabase. Прогресс синхронизируется в таблицу `learning_progress` и защищается Row Level Security.

Публичный судейский режим доступен с экрана входа и открывает все уроки. Его прогресс хранится
только в отдельном локальном пространстве браузера и не синхронизируется с Supabase. Локальная
регистрация без настроенного Supabase не является серверной аутентификацией и хранит аккаунт только
в текущем браузере.

## Публикация на Netlify

Проект настроен на Netlify через официальный плагин TanStack Start. Подключите этот репозиторий и
оставьте базовую папку по умолчанию — там же находятся `package.json` и `netlify.toml`. Команда
сборки и каталог публикации уже указаны в `netlify.toml` (`npm run build`, `dist/client`).

В настройках сайта Netlify добавьте переменные окружения из `.env.example`:

- `VITE_SUPABASE_URL` — URL проекта Supabase.
- `VITE_SUPABASE_ANON_KEY` — публичный Publishable/Anon key. Не добавляйте `service_role` или другие
  секретные ключи в переменные `VITE_*`.

После добавления или изменения переменных запустите новую сборку. В Supabase задайте URL сайта
Netlify как Site URL и добавьте адрес сайта в разрешённые redirect URLs. Убедитесь, что миграции
базы данных применены и RLS включён. Без этих переменных приложение явно переключится на локальное
хранение в браузере; вход и прогресс между устройствами работать не будут.

Перед публикацией локально выполните `npm test`, `npm run lint`, `npx tsc --noEmit` и `npm run build`.
