import { Check, FileCode2, Lightbulb, Link2, Palette } from "lucide-react";
import type { LessonExercise } from "../features/practice/model/exercise";

type LessonExercisesByMode = Record<"practice" | "homework", LessonExercise[]>;

export const lessonCss01Exercises: LessonExercisesByMode = {
  practice: [
    {
      id: "lesson-css-01-practice-first-rule",
      title: "Оформи главный заголовок",
      description: "Добавь CSS-правило, которое изменит цвет заголовка страницы.",
      requirements: [
        "Добавь на страницу заголовок <h1> с текстом.",
        "Создай элемент <style> и помести его внутрь документа.",
        "Задай для h1 свойство color со значением navy.",
      ],
      placeholder: "<!-- Добавь заголовок и правило CSS для него -->",
      solution: `<style>
h1 {
  color: navy;
}
</style>
<h1>Моя страница</h1>`,
      hint: "Правило CSS записывается так: селектор, фигурные скобки и пары свойство: значение.",
      checks: [
        { type: "element", selector: "style", error: "Добавь элемент <style> с CSS-правилом." },
        { type: "heading", heading: "h1", error: "Добавь заголовок <h1>." },
        {
          type: "styleRule",
          selector: "h1",
          property: "color",
          value: "navy",
          error: "Задай для h1 свойство color со значением navy.",
        },
      ],
    },
    {
      id: "lesson-css-01-practice-page-rules",
      title: "Добавь оформление текста",
      description: "Оформи заголовок и абзац с помощью двух CSS-правил.",
      requirements: [
        "Добавь заголовок <h1> и абзац <p>.",
        "Внутри <style> создай отдельное правило для h1 и для p.",
        "Задай заголовку цвет teal, а абзацу размер шрифта 18px.",
      ],
      placeholder: "<!-- Добавь заголовок, абзац и два правила CSS -->",
      solution: `<style>
h1 {
  color: teal;
}

p {
  font-size: 18px;
}
</style>
<h1>Моё увлечение</h1>
<p>Я люблю читать и узнавать новое.</p>`,
      hint: "У каждого селектора должны быть собственные фигурные скобки и CSS-свойства.",
      checks: [
        { type: "element", selector: "style", error: "Добавь элемент <style>." },
        { type: "heading", heading: "h1", error: "Добавь заголовок <h1>." },
        { type: "paragraphs", count: 1, minLength: 8, error: "Добавь описывающий абзац <p>." },
        {
          type: "styleRule",
          selector: "h1",
          property: "color",
          value: "teal",
          error: "Добавь правило h1 с цветом teal.",
        },
        {
          type: "styleRule",
          selector: "p",
          property: "font-size",
          value: "18px",
          error: "Задай для абзаца размер шрифта 18px.",
        },
      ],
    },
    {
      id: "lesson-css-01-practice-full-page",
      title: "Собери страницу с CSS",
      description: "Создай полный HTML-документ и добавь к нему несколько CSS-правил.",
      requirements: [
        'Начни документ с <!doctype html> и добавь <html lang="ru">.',
        "Внутри <head> размести title и элемент <style>.",
        "Внутри <body> добавь заголовок и абзац.",
        "Задай для body светлый фон, а для h1 цвет darkgreen.",
      ],
      placeholder: "<!-- Собери HTML-страницу с CSS-оформлением -->",
      solution: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Страница с оформлением</title>
    <style>
body {
  background-color: #f0f8f0;
}

h1 {
  color: darkgreen;
}
    </style>
  </head>
  <body>
    <h1>Мой сад</h1>
    <p>Я выращиваю цветы и зелень.</p>
  </body>
</html>`,
      hint: "Настройки CSS помести в <style> внутри <head>, а видимые элементы — в <body>.",
      checks: [
        { type: "doctype", error: "Добавь <!doctype html> в начало документа." },
        { type: "rootLang", lang: "ru", error: 'Укажи lang="ru" у элемента <html>.' },
        { type: "headBody", error: "Добавь в документ разделы <head> и <body>." },
        { type: "element", selector: "style", error: "Добавь элемент <style> внутрь <head>." },
        { type: "title", text: "Страница с оформлением", error: "Добавь подходящий title." },
        { type: "heading", heading: "h1", error: "Добавь заголовок страницы в <body>." },
        { type: "paragraphs", count: 1, minLength: 8, error: "Добавь описание в абзаце <p>." },
        {
          type: "styleRule",
          selector: "body",
          property: "background-color",
          value: "#f0f8f0",
          error: "Задай для body светлый фон #f0f8f0.",
        },
        {
          type: "styleRule",
          selector: "h1",
          property: "color",
          value: "darkgreen",
          error: "Задай для h1 цвет darkgreen.",
        },
      ],
    },
  ],
  homework: [
    {
      id: "lesson-css-01-homework-profile",
      title: "Оформи страницу профиля",
      description: "Создай HTML-документ профиля и добавь к его элементам CSS-оформление.",
      requirements: [
        'Добавь полный документ с <!doctype html> и <html lang="ru">.',
        "Внутри <head> укажи кодировку, title и элемент <style>.",
        "Внутри <body> создай заголовок и два абзаца о себе.",
        "Задай заголовку цвет purple, а абзацам размер шрифта 17px.",
      ],
      placeholder: "<!-- Создай страницу профиля и оформи её через CSS -->",
      solution: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <title>Мой профиль</title>
    <style>
h1 {
  color: purple;
}

p {
  font-size: 17px;
}
    </style>
  </head>
  <body>
    <h1>Обо мне</h1>
    <p>Меня зовут Аня, я учусь создавать сайты.</p>
    <p>В свободное время я люблю рисовать.</p>
  </body>
</html>`,
      checks: [
        { type: "doctype", error: "Добавь объявление <!doctype html>." },
        { type: "rootLang", lang: "ru", error: 'Укажи язык документа: lang="ru".' },
        { type: "headBody", error: "Добавь разделы <head> и <body>." },
        { type: "element", selector: "style", error: "Добавь правила CSS в элемент <style>." },
        { type: "title", text: "Мой профиль", error: "Задай название вкладки «Мой профиль»." },
        { type: "heading", heading: "h1", error: "Добавь заголовок профиля <h1>." },
        { type: "paragraphs", count: 2, minLength: 8, error: "Добавь два абзаца о себе." },
        {
          type: "styleRule",
          selector: "h1",
          property: "color",
          value: "purple",
          error: "Оформи заголовок цветом purple.",
        },
        {
          type: "styleRule",
          selector: "p",
          property: "font-size",
          value: "17px",
          error: "Задай абзацам размер шрифта 17px.",
        },
      ],
    },
    {
      id: "lesson-css-01-homework-recipe",
      title: "Сделай карточку рецепта",
      description: "Подготовь страницу с рецептом и выдели CSS-правилом её название и описание.",
      requirements: [
        "Добавь полный HTML-документ на русском языке.",
        "Добавь в <head> заголовок вкладки и блок <style>.",
        "В <body> размести название рецепта и описание.",
        "Окрась h1 в firebrick, а для body задай цвет фона #fff8f0.",
      ],
      placeholder: "<!-- Собери страницу рецепта и добавь CSS-оформление -->",
      solution: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <title>Любимый рецепт</title>
    <style>
body {
  background-color: #fff8f0;
}

h1 {
  color: firebrick;
}
    </style>
  </head>
  <body>
    <h1>Яблочный пирог</h1>
    <p>Для пирога нужны яблоки, мука и немного корицы.</p>
  </body>
</html>`,
      checks: [
        { type: "doctype", error: "Добавь <!doctype html> в начале." },
        { type: "rootLang", lang: "ru", error: 'Укажи lang="ru" у <html>.' },
        { type: "headBody", error: "Структура должна содержать <head> и <body>." },
        { type: "element", selector: "style", error: "Добавь <style> с правилами оформления." },
        { type: "title", text: "Любимый рецепт", error: "Задай title «Любимый рецепт»." },
        { type: "heading", heading: "h1", error: "Добавь заголовок с названием рецепта." },
        { type: "paragraphs", count: 1, minLength: 8, error: "Добавь описание рецепта в <p>." },
        {
          type: "styleRule",
          selector: "body",
          property: "background-color",
          value: "#fff8f0",
          error: "Задай фону страницы цвет #fff8f0.",
        },
        {
          type: "styleRule",
          selector: "h1",
          property: "color",
          value: "firebrick",
          error: "Окрась заголовок в firebrick.",
        },
      ],
    },
    {
      id: "lesson-css-01-homework-hobby",
      title: "Страница о любимом занятии",
      description: "Сверстай небольшую страницу о хобби и самостоятельно подбери для неё стиль.",
      requirements: [
        "Создай полный HTML-документ с языком ru.",
        "Добавь title и CSS-блок <style> в раздел <head>.",
        "В разделе <body> расскажи о хобби с помощью заголовка и двух абзацев.",
        "Используй правило для h1 с color и правило для p с font-size.",
      ],
      placeholder: "<!-- Сделай страницу о хобби и оформи её собственными цветами -->",
      solution: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <title>Моё хобби</title>
    <style>
h1 {
  color: royalblue;
}

p {
  font-size: 18px;
}
    </style>
  </head>
  <body>
    <h1>Я люблю фотографировать</h1>
    <p>На прогулках я снимаю природу и городские улицы.</p>
    <p>Потом выбираю лучшие снимки и делюсь ими с друзьями.</p>
  </body>
</html>`,
      checks: [
        { type: "doctype", error: "Начни документ с <!doctype html>." },
        { type: "rootLang", lang: "ru", error: 'Добавь к <html> атрибут lang="ru".' },
        { type: "headBody", error: "Добавь отдельные разделы <head> и <body>." },
        { type: "element", selector: "style", error: "Добавь блок CSS <style>." },
        { type: "title", text: "Моё хобби", error: "Задай title «Моё хобби»." },
        { type: "heading", heading: "h1", error: "Добавь заголовок о выбранном хобби." },
        { type: "paragraphs", count: 2, minLength: 8, error: "Добавь два абзаца о хобби." },
        {
          type: "styleRule",
          selector: "h1",
          property: "color",
          error: "Добавь CSS-правило с селектором h1 и свойством color.",
        },
        {
          type: "styleRule",
          selector: "p",
          property: "font-size",
          error: "Добавь CSS-правило с селектором p и свойством font-size.",
        },
      ],
    },
  ],
};

export function LessonCss01Theory() {
  return (
    <article className="lesson-theory">
      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon">
            <Palette className="h-4 w-4" />
          </span>
          <div>
            <span className="lesson-theory-kicker">БЛОК 2 · HTML + CSS</span>
            <h2>Зачем странице CSS</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            HTML задаёт структуру страницы и смысл её элементов, а CSS управляет внешним видом:
            цветами, размерами текста, отступами и расположением. Чтобы браузер применил оформление,
            CSS нужно подключить к HTML-документу.
          </p>
          <div className="lesson-code">
            <div className="lesson-code-header">
              <span>HTML и стиль в одном документе</span>
              <span>HTML + CSS</span>
            </div>
            <pre>
              <code>{`<head>
  <style>
    h1 {
      color: royalblue;
    }
  </style>
</head>
<body>
  <h1>Моя страница</h1>
</body>`}</code>
            </pre>
          </div>
          <p>
            Элемент <code>&lt;style&gt;</code> содержит CSS-код. Когда браузер встречает его в
            документе, правила применяются к подходящим HTML-элементам. Для небольших примеров
            удобно хранить стиль прямо в HTML.
          </p>
          <div className="lesson-theory-note">
            <Lightbulb className="h-4 w-4" />
            <p>
              HTML и CSS решают разные задачи: не добавляй в HTML элементы только ради их цвета или
              размера — опиши оформление правилом CSS.
            </p>
          </div>
        </div>
      </section>

      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon">
            <FileCode2 className="h-4 w-4" />
          </span>
          <div>
            <span className="lesson-theory-kicker">ПРАВИЛО CSS</span>
            <h2>Селектор, свойство и значение</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            CSS-правило начинается с селектора — он выбирает элементы HTML. В фигурных скобках
            записывают свойства и их значения. Например, селектор <code>h1</code> выбирает заголовки
            первого уровня, а <code>color</code> задаёт цвет текста.
          </p>
          <div className="lesson-code lesson-code-compact">
            <div className="lesson-code-header">
              <span>Части правила</span>
              <span>CSS</span>
            </div>
            <pre>
              <code>{`h1 {
  color: royalblue;
  font-size: 32px;
}`}</code>
            </pre>
          </div>
          <div className="lesson-concept-list">
            <div>
              <code>h1</code>
              <p>Селектор: выбирает заголовки первого уровня.</p>
            </div>
            <div>
              <code>color</code>
              <p>Свойство, которое отвечает за цвет текста.</p>
            </div>
            <div>
              <code>royalblue</code>
              <p>Значение свойства — выбранный цвет.</p>
            </div>
          </div>
          <p>
            После каждого свойства ставят двоеточие, а в конце объявления — точку с запятой.
            Фигурные скобки объединяют объявления одного правила. Несколько свойств можно записать
            для одного селектора.
          </p>
        </div>
      </section>

      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon">
            <Link2 className="h-4 w-4" />
          </span>
          <div>
            <span className="lesson-theory-kicker">ПОДКЛЮЧЕНИЕ ФАЙЛА</span>
            <h2>Внешняя таблица стилей</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            В проектах обычно хранят стили в отдельном файле с расширением <code>.css</code>. Чтобы
            подключить его, в <code>&lt;head&gt;</code> добавляют одиночный элемент{" "}
            <code>&lt;link&gt;</code>.
          </p>
          <div className="lesson-code lesson-code-compact">
            <div className="lesson-code-header">
              <span>Подключение файла styles.css</span>
              <span>HTML</span>
            </div>
            <pre>
              <code>{`<head>
  <link rel="stylesheet" href="styles.css">
</head>`}</code>
            </pre>
          </div>
          <div className="lesson-concept-list">
            <div>
              <code>rel="stylesheet"</code>
              <p>Сообщает браузеру, что подключённый файл содержит таблицу стилей.</p>
            </div>
            <div>
              <code>href="styles.css"</code>
              <p>Задаёт путь к CSS-файлу относительно HTML-документа.</p>
            </div>
          </div>
          <div className="lesson-theory-takeaway">
            <strong>Запомни</strong>
            <p>
              Для небольшого примера можно использовать <code>&lt;style&gt;</code>, а для сайта с
              несколькими страницами удобнее подключить общий CSS-файл через{" "}
              <code>&lt;link&gt;</code>.
            </p>
          </div>
        </div>
      </section>

      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon">
            <Check className="h-4 w-4" />
          </span>
          <div>
            <span className="lesson-theory-kicker">ПРОВЕРКА</span>
            <h2>Убедись, что стиль подключён</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>Если оформление не появилось, проверь несколько вещей:</p>
          <div className="lesson-concept-list">
            <div>
              <code>style внутри документа</code>
              <p>Проверь, что CSS находится в элементе style или подключённом файле.</p>
            </div>
            <div>
              <code>селектор совпадает</code>
              <p>Селектор должен выбирать существующий элемент, например h1 или p.</p>
            </div>
            <div>
              <code>свойства записаны верно</code>
              <p>Проверь двоеточие, точку с запятой и фигурные скобки.</p>
            </div>
          </div>
          <div className="lesson-theory-takeaway">
            <strong>Попробуй сам</strong>
            <p>
              Добавь правило для заголовка и измени значение <code>color</code>. Затем создай
              отдельное правило для абзаца и задай ему другое свойство.
            </p>
          </div>
        </div>
      </section>
    </article>
  );
}
