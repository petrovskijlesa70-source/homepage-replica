import { Check, Eye, FileCode2, Layers3, Lightbulb, Tags } from "lucide-react";

type LessonExercise = {
  id: string;
  title: string;
  description: string;
  requirements: string[];
  placeholder: string;
  solution: string;
  hint?: string;
  checks?: ExerciseCheck[];
};

type ExerciseCheck =
  | { type: "heading"; heading?: "h1" | "h2" | "h3"; notContains?: string[]; error: string }
  | { type: "paragraphs"; count: number; minLength?: number; error: string }
  | { type: "doctype"; error: string }
  | { type: "rootLang"; lang: string; error: string }
  | { type: "headBody"; error: string }
  | { type: "metaCharset"; error: string }
  | { type: "metaViewport"; error: string }
  | { type: "title"; text: string; error: string }
  | { type: "noCssJs"; error: string };

type LessonExercisesByMode = Record<"practice" | "homework", LessonExercise[]>;

export const lesson02Exercises: LessonExercisesByMode = {
  practice: [
    {
      id: "lesson-02-practice-skeleton",
      title: "Собери каркас документа",
      description:
        "Создай пустой, но правильно организованный HTML-документ для русскоязычной страницы.",
      requirements: [
        "Начни файл с <!doctype html>.",
        "Добавь корневой элемент html с языком ru.",
        "Внутри html размести head и body, закрывая их в правильном порядке.",
      ],
      placeholder: "<!-- Напиши каркас: doctype, html, head и body -->",
      solution: `<!doctype html>
<html lang="ru">
  <head>
  </head>
  <body>
  </body>
</html>`,
      hint: 'Добавь <!doctype html> в начале, затем элементы <html lang="ru">, <head> и <body>.',
      checks: [
        { type: "doctype", error: "В начале документа отсутствует <!doctype html>." },
        {
          type: "rootLang",
          lang: "ru",
          error: 'Для корневого тега <html> установи атрибут lang="ru".',
        },
        {
          type: "headBody",
          error:
            "Внутри <html> должны быть элементы <head> и <body>, закрытые в правильном порядке.",
        },
      ],
    },
    {
      id: "lesson-02-practice-head",
      title: "Добавь настройки в head",
      description:
        "Заполни раздел head документа, чтобы настроить кодировку, отображение на устройствах и название вкладки.",
      requirements: [
        "Добавь meta charset со значением UTF-8.",
        "Добавь meta viewport с настройкой ширины устройства.",
        "Добавь title со словами «Моя первая страница».",
      ],
      placeholder: "<!-- Внутри head добавь meta charset, viewport и title -->",
      solution: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Моя первая страница</title>
  </head>
  <body>
  </body>
</html>`,
      hint: "Настройки страницы помещаются только внутрь <head>: meta charset, meta viewport и title.",
      checks: [
        { type: "doctype", error: "В начале документа отсутствует <!doctype html>." },
        { type: "metaCharset", error: 'Добавь внутри <head> тег <meta charset="UTF-8">.' },
        {
          type: "metaViewport",
          error: "Добавь meta-тег viewport с настройкой width=device-width.",
        },
        {
          type: "title",
          text: "Моя первая страница",
          error: "Внутри <head> добавь title «Моя первая страница».",
        },
      ],
    },
    {
      id: "lesson-02-practice-full-page",
      title: "Полная страница о хобби",
      description:
        "Объедини каркас, настройки документа и видимое содержимое в одном самостоятельном HTML-файле.",
      requirements: [
        'Добавь doctype и html с lang="ru".',
        "В head добавь кодировку, viewport и title «Моё хобби».",
        "В body добавь заголовок о хобби и один описывающий его абзац.",
      ],
      placeholder: "<!-- Собери полный HTML-документ страницы о хобби -->",
      solution: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Моё хобби</title>
  </head>
  <body>
    <h1>Моё хобби — рисование</h1>
    <p>Я люблю рисовать пейзажи и придумывать персонажей.</p>
  </body>
</html>`,
      hint: "Сначала собери каркас и настройки в <head>, а заголовок и абзац размести внутри <body>.",
      checks: [
        { type: "doctype", error: "В начале документа отсутствует <!doctype html>." },
        { type: "rootLang", lang: "ru", error: 'Для корневого тега <html> установи lang="ru".' },
        { type: "metaCharset", error: "В <head> добавь meta-тег charset со значением UTF-8." },
        { type: "metaViewport", error: "В <head> добавь meta-тег viewport." },
        { type: "title", text: "Моё хобби", error: "Заголовок вкладки должен быть «Моё хобби»." },
        { type: "heading", heading: "h1", error: "Внутри <body> добавь заголовок <h1> о хобби." },
        {
          type: "paragraphs",
          count: 1,
          minLength: 8,
          error: "Внутри <body> добавь абзац <p> с описанием хобби.",
        },
      ],
    },
  ],
  homework: [
    {
      id: "lesson-02-homework-profile",
      title: "Документ для страницы профиля",
      description:
        "Создай полный HTML-документ профиля. Раздели настройки браузера и содержимое для посетителя.",
      requirements: [
        "В начале укажи doctype, затем html с языком ru.",
        "В head размести charset UTF-8, viewport и title «Мой профиль».",
        "В body добавь заголовок «Обо мне» и два абзаца: представление и увлечение.",
      ],
      placeholder: "<!-- Создай полный HTML-документ страницы профиля -->",
      solution: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Мой профиль</title>
  </head>
  <body>
    <h1>Обо мне</h1>
    <p>Меня зовут Анна, я изучаю веб-разработку.</p>
    <p>В свободное время я люблю читать книги.</p>
  </body>
</html>`,
    },
    {
      id: "lesson-02-homework-recipe",
      title: "Страница любимого рецепта",
      description:
        "Подготовь HTML-документ для рецепта, соблюдая структуру и расположение содержимого.",
      requirements: [
        "Добавь doctype и html с русским языком.",
        "В head укажи кодировку, viewport и title «Любимый рецепт».",
        "В body помести заголовок рецепта и абзац с кратким описанием.",
      ],
      placeholder: "<!-- Собери HTML-документ рецепта -->",
      solution: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Любимый рецепт</title>
  </head>
  <body>
    <h1>Овсяное печенье</h1>
    <p>Это простой рецепт вкусного домашнего печенья.</p>
  </body>
</html>`,
    },
    {
      id: "lesson-02-homework-repair",
      title: "Исправь расположение частей документа",
      description:
        "Представь, что заголовок страницы случайно поместили в head. Перепиши документ правильно: настройки оставь в head, а видимое содержимое перенеси в body.",
      requirements: [
        'Собери полный документ с doctype и html lang="ru".',
        "Оставь title «Мой отзыв» внутри head вместе с настройками charset и viewport.",
        "Размести видимый заголовок «Мой отзыв» и абзац с текстом отзыва внутри body.",
      ],
      placeholder: "<!-- Напиши исправленную версию полного HTML-документа -->",
      solution: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Мой отзыв</title>
  </head>
  <body>
    <h1>Мой отзыв</h1>
    <p>Мне понравилась эта книга: у неё интересный сюжет.</p>
  </body>
</html>`,
    },
  ],
};
export function Lesson02Theory() {
  return (
    <article className="lesson-theory">
      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon">
            <FileCode2 className="h-4 w-4" />
          </span>
          <div>
            <span className="lesson-theory-kicker">ШАБЛОН КАЖДОЙ СТРАНИЦЫ</span>
            <h2>Полная структура HTML-документа</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            В первом уроке мы узнали, что HTML описывает содержимое веб-страницы. Теперь соберём это
            содержимое в полноценный документ. У большинства HTML-страниц есть общий каркас: в нём
            отдельно находятся настройки документа и содержимое, которое увидит посетитель.
          </p>
          <div className="lesson-code">
            <div className="lesson-code-header">
              <span>Базовый шаблон страницы</span>
              <span>HTML</span>
            </div>
            <pre>
              <code>{`<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Моя страница</title>
  </head>
  <body>
    <h1>Привет!</h1>
    <p>Это содержимое страницы.</p>
  </body>
</html>`}</code>
            </pre>
          </div>
          <div className="lesson-theory-note">
            <Lightbulb className="h-4 w-4" />
            <p>
              Читай шаблон сверху вниз: сначала браузер узнаёт тип документа, затем начинается общая
              оболочка, внутри неё идут настройки и только потом — содержимое страницы.
            </p>
          </div>
          <p>
            Такой каркас помогает браузеру одинаково понимать документ и на компьютере, и на
            телефоне. Когда добавляешь новый элемент, сначала проверь, относится ли он к настройкам
            страницы или к тому, что увидит посетитель: это подскажет, поместить его в{" "}
            <code>head</code> или в <code>body</code>.
          </p>
        </div>
      </section>

      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon">
            <Tags className="h-4 w-4" />
          </span>
          <div>
            <span className="lesson-theory-kicker">НАЧАЛО ДОКУМЕНТА</span>
            <h2>DOCTYPE и язык страницы</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            Самая первая строка <code>&lt;!doctype html&gt;</code> сообщает браузеру, что
            используется современный HTML. Это объявление документа, а не содержимое страницы; его
            ставят один раз в самом начале файла.
          </p>
          <p>
            После объявления открывается корневой элемент <code>html</code>. Он оборачивает весь
            документ и содержит две главные части — <code>head</code> и <code>body</code>. Атрибут{" "}
            <code>lang="ru"</code> задаёт основной язык страницы. Он нужен не для перевода текста, а
            чтобы браузеры и вспомогательные программы правильно понимали язык содержимого.
          </p>
          <div className="lesson-code lesson-code-compact">
            <div className="lesson-code-header">
              <span>Начало и оболочка документа</span>
              <span>HTML</span>
            </div>
            <pre>
              <code>{`<!doctype html>
<html lang="ru">
  <!-- head и body находятся внутри html -->
</html>`}</code>
            </pre>
          </div>
        </div>
      </section>

      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon">
            <Layers3 className="h-4 w-4" />
          </span>
          <div>
            <span className="lesson-theory-kicker">НАСТРОЙКИ И ОПИСАНИЕ</span>
            <h2>Раздел head</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            Внутри <code>head</code> хранятся сведения и настройки страницы для браузера. Обычно они
            не отображаются как основной текст в окне сайта. Для начала важно добавить три вещи:
          </p>
          <div className="lesson-concept-list">
            <div>
              <code>charset="UTF-8"</code>
              <p>
                Указывает кодировку текста, чтобы символы, включая русские буквы, отображались
                корректно.
              </p>
            </div>
            <div>
              <code>name="viewport"</code>
              <p>Помогает странице учитывать ширину экрана телефона или другого устройства.</p>
            </div>
            <div>
              <code>title</code>
              <p>
                Задаёт название вкладки браузера. Оно может отличаться от видимого заголовка внутри
                страницы.
              </p>
            </div>
          </div>
          <p>
            Две настройки записываются с помощью элементов <code>meta</code>, а название вкладки — с
            помощью элемента <code>title</code>. Не переживай, если эти строки пока выглядят
            непривычно: сейчас важно понимать, что они находятся в <code>head</code> и выполняют
            настройки документа.
          </p>
          <div className="lesson-theory-note lesson-theory-note-muted">
            <Lightbulb className="h-4 w-4" />
            <p>
              <code>title</code> — это название вкладки, а не главный заголовок, который посетитель
              читает в теле страницы.
            </p>
          </div>
          <p>
            Атрибуты элементов <code>meta</code> описывают конкретную настройку: например, сочетание{" "}
            <code>name="viewport"</code> и <code>content</code> сообщает браузеру, как соотнести
            ширину страницы с экраном устройства. Сам элемент <code>meta</code> не содержит текст
            между тегами.
          </p>
        </div>
      </section>

      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon">
            <Eye className="h-4 w-4" />
          </span>
          <div>
            <span className="lesson-theory-kicker">ВИДИМАЯ ЧАСТЬ</span>
            <h2>Раздел body</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            Внутри <code>body</code> размещают то, что должно появиться на самой странице:
            заголовки, текст, изображения, списки и другие элементы. Когда создаёшь видимое
            содержимое, добавляй его в <code>body</code>, а настройки документа оставляй в{" "}
            <code>head</code>.
          </p>
          <div className="lesson-code lesson-code-compact">
            <div className="lesson-code-header">
              <span>Настройки отдельно, содержимое отдельно</span>
              <span>HTML</span>
            </div>
            <pre>
              <code>{`<head>
  <title>Моё хобби</title>
</head>
<body>
  <h1>Моё хобби</h1>
  <p>Я люблю рисовать и читать.</p>
</body>`}</code>
            </pre>
          </div>
          <p>
            Здесь название вкладки находится в <code>head</code>, а заголовок и абзац для посетителя
            — в <code>body</code>. Такое разделение помогает не путать настройки страницы с её
            содержимым.
          </p>
          <p>
            При проверке документа убедись, что <code>head</code> и <code>body</code> расположены
            внутри <code>html</code>, а видимые заголовки не оказались среди настроек. Отступы
            помогают заметить вложенность, но сами по себе не меняют смысл HTML-разметки.
          </p>
        </div>
      </section>

      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon">
            <Check className="h-4 w-4" />
          </span>
          <div>
            <span className="lesson-theory-kicker">ВЛОЖЕННОСТЬ И ПОРЯДОК</span>
            <h2>Как проверить структуру</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            Разделы <code>head</code> и <code>body</code> находятся внутри <code>html</code>.
            Поэтому их открывают после <code>&lt;html&gt;</code> и закрывают до{" "}
            <code>&lt;/html&gt;</code>. Вложенные элементы закрывают в обратном порядке: сначала
            тот, который открыли последним. Отступы не обязательны для браузера, но помогают
            человеку увидеть эту структуру и быстрее найти пропущенный тег.
          </p>
          <div className="lesson-concept-list">
            <div>
              <code>Документ начинается правильно</code>
              <p>
                Перед элементом <code>html</code> стоит <code>&lt;!doctype html&gt;</code>.
              </p>
            </div>
            <div>
              <code>Настройки на своём месте</code>
              <p>
                <code>head</code> содержит кодировку, viewport и название вкладки.
              </p>
            </div>
            <div>
              <code>Содержимое на своём месте</code>
              <p>
                Заголовки и основной текст страницы находятся в <code>body</code>.
              </p>
            </div>
            <div>
              <code>Элементы закрыты</code>
              <p>
                Каждый открытый парный элемент имеет закрывающий тег, а порядок вложенности
                сохранён.
              </p>
            </div>
          </div>
          <div className="lesson-theory-takeaway">
            <strong>Запомни схему</strong>
            <p>
              DOCTYPE → <code>html</code> → <code>head</code> с настройками → <code>body</code> с
              видимым содержимым → закрытие документа. Это основа, на которую будут опираться
              следующие уроки.
            </p>
          </div>
        </div>
      </section>
    </article>
  );
}
