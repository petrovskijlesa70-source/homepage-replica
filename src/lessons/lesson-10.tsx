import { Check, LayoutTemplate, Lightbulb } from "lucide-react";
import type { LessonExercise } from "../features/practice/model/exercise";

type LessonExercisesByMode = Record<"practice" | "homework", LessonExercise[]>;

export const lesson10Exercises: LessonExercisesByMode = {
  practice: [
    {
      id: "lesson-10-practice-page-regions",
      title: "Разметь части страницы",
      description:
        "Семантические теги описывают назначение частей страницы. Используй header для верхней части, main для основного содержимого и footer для нижней.",
      requirements: [
        "Добавь контейнер <header> с заголовком <h1>.",
        "Добавь основной раздел <main> с абзацем <p>.",
        "Добавь нижнюю часть страницы <footer> с коротким текстом.",
      ],
      placeholder:
        "<header>\n  <h1>Моя страница</h1>\n</header>\n<main>\n  <p>Основное содержимое страницы.</p>\n</main>\n<footer>\n  Контактная информация\n</footer>",
      solution:
        "<header>\n  <h1>Моя страница</h1>\n</header>\n<main>\n  <p>Основное содержимое страницы.</p>\n</main>\n<footer>\n  Контактная информация\n</footer>",
      hint: "Помести заголовок в header, основное содержимое в main, а заключительный текст в footer.",
      checks: [
        { type: "element", selector: "header", error: "Добавь верхнюю часть страницы <header>." },
        { type: "heading", heading: "h1", error: "Добавь заголовок <h1>." },
        { type: "element", selector: "main", error: "Добавь основную часть <main>." },
        { type: "paragraphs", count: 1, minLength: 8, error: "Добавь абзац в основной раздел." },
        { type: "element", selector: "footer", error: "Добавь нижнюю часть страницы <footer>." },
        { type: "elementText", selector: "footer", minLength: 3, error: "Добавь текст в footer." },
      ],
    },
    {
      id: "lesson-10-practice-sections",
      title: "Раздели статью на секции",
      description:
        "Внутри основного содержимого тег section обозначает самостоятельный тематический раздел.",
      requirements: [
        "Добавь заголовок страницы <h1> внутри <header>.",
        "Размести основной материал внутри <main>.",
        "Добавь в main две секции <section>, каждая с заголовком <h2> и абзацем <p>.",
      ],
      placeholder:
        "<header><h1>Мой город</h1></header>\n<main>\n  <section>\n    <h2>Парки</h2>\n    <p>В городе много зелёных парков.</p>\n  </section>\n  <section>\n    <h2>Музеи</h2>\n    <p>В музеях можно узнать историю города.</p>\n  </section>\n</main>",
      solution:
        "<header><h1>Мой город</h1></header>\n<main>\n  <section>\n    <h2>Парки</h2>\n    <p>В городе много зелёных парков.</p>\n  </section>\n  <section>\n    <h2>Музеи</h2>\n    <p>В музеях можно узнать историю города.</p>\n  </section>\n</main>",
      hint: "Каждую тему оберни в отдельный section и помести обе секции внутрь main.",
      checks: [
        { type: "element", selector: "header h1", error: "Добавь заголовок страницы в <header>." },
        { type: "element", selector: "main", error: "Добавь основное содержимое <main>." },
        {
          type: "element",
          selector: "main > section",
          count: 2,
          error: "Добавь две секции внутрь main.",
        },
        {
          type: "element",
          selector: "main > section h2",
          count: 2,
          error: "Добавь заголовок <h2> в каждую секцию.",
        },
        {
          type: "element",
          selector: "main > section p",
          count: 2,
          error: "Добавь абзац <p> в каждую секцию.",
        },
      ],
    },
    {
      id: "lesson-10-practice-semantic-page",
      title: "Собери семантическую страницу",
      description:
        "Собери простую страницу о хобби: шапка, основная часть с двумя тематическими секциями и подвал.",
      requirements: [
        "Добавь <header> с главным заголовком <h1>.",
        "Внутри <main> создай две секции <section> с заголовками <h2> и абзацами.",
        "Добавь <footer> с завершающей информацией.",
      ],
      placeholder:
        "<header><h1>Моё хобби — чтение</h1></header>\n<main>\n  <section><h2>Любимые книги</h2><p>Мне нравятся приключенческие истории.</p></section>\n  <section><h2>Когда я читаю</h2><p>Обычно я читаю по вечерам.</p></section>\n</main>\n<footer>Спасибо за визит!</footer>",
      solution:
        "<header><h1>Моё хобби — чтение</h1></header>\n<main>\n  <section><h2>Любимые книги</h2><p>Мне нравятся приключенческие истории.</p></section>\n  <section><h2>Когда я читаю</h2><p>Обычно я читаю по вечерам.</p></section>\n</main>\n<footer>Спасибо за визит!</footer>",
      hint: "Проверь вложенность: section должны быть внутри main, а footer находится после main.",
      checks: [
        { type: "element", selector: "header h1", error: "Добавь главный заголовок в header." },
        { type: "element", selector: "main", error: "Добавь основной контейнер main." },
        {
          type: "element",
          selector: "main > section",
          count: 2,
          error: "Добавь две секции внутрь main.",
        },
        {
          type: "element",
          selector: "main > section h2",
          count: 2,
          error: "Добавь заголовки для обеих секций.",
        },
        {
          type: "element",
          selector: "main > section p",
          count: 2,
          error: "Добавь поясняющие абзацы в обе секции.",
        },
        {
          type: "element",
          selector: "footer",
          error: "Добавь footer после основного содержимого.",
        },
        {
          type: "elementText",
          selector: "footer",
          minLength: 3,
          error: "Добавь завершающий текст в footer.",
        },
      ],
    },
  ],
  homework: [
    {
      id: "lesson-10-homework-profile",
      title: "Семантический профиль",
      description: "Оформи страницу профиля смысловыми частями.",
      requirements: [
        "Добавь <header> с главным заголовком <h1>.",
        "Внутри <main> размести секцию <section> с подзаголовком <h2> и абзацем.",
        "Добавь <footer> с завершающей информацией.",
      ],
      placeholder:
        "<header><h1>Обо мне</h1></header>\n<main>\n  <section>\n    <h2>Мои интересы</h2>\n    <p>Я люблю изучать веб-разработку.</p>\n  </section>\n</main>\n<footer>Моя страница</footer>",
      solution:
        "<header><h1>Обо мне</h1></header>\n<main>\n  <section>\n    <h2>Мои интересы</h2>\n    <p>Я люблю изучать веб-разработку.</p>\n  </section>\n</main>\n<footer>Моя страница</footer>",
    },
    {
      id: "lesson-10-homework-travel",
      title: "Страница о путешествии",
      description: "Расскажи о поездке, разделив материал на смысловые части.",
      requirements: [
        "Создай <header> с заголовком страницы.",
        "В <main> помести две секции <section>, у каждой должны быть <h2> и <p>.",
        "Заверши страницу элементом <footer>.",
      ],
      placeholder:
        "<header><h1>Поездка к морю</h1></header>\n<main>\n  <section><h2>Дорога</h2><p>Мы отправились в путь рано утром.</p></section>\n  <section><h2>Побережье</h2><p>На берегу мы гуляли и отдыхали.</p></section>\n</main>\n<footer>Путешествие, которое запомнилось</footer>",
      solution:
        "<header><h1>Поездка к морю</h1></header>\n<main>\n  <section><h2>Дорога</h2><p>Мы отправились в путь рано утром.</p></section>\n  <section><h2>Побережье</h2><p>На берегу мы гуляли и отдыхали.</p></section>\n</main>\n<footer>Путешествие, которое запомнилось</footer>",
    },
    {
      id: "lesson-10-homework-hobby",
      title: "Моя тематическая страница",
      description: "Придумай тему страницы и собери её из шапки, тематических секций и подвала.",
      requirements: [
        "Добавь <header> с <h1>.",
        "Внутри <main> создай две тематические секции с заголовками и абзацами.",
        "Добавь <footer> с коротким заключением.",
      ],
      placeholder:
        "<header><h1>Мир растений</h1></header>\n<main>\n  <section><h2>Комнатные цветы</h2><p>Растения украшают комнату.</p></section>\n  <section><h2>Уход</h2><p>Цветам нужны свет и вода.</p></section>\n</main>\n<footer>Берегите природу</footer>",
      solution:
        "<header><h1>Мир растений</h1></header>\n<main>\n  <section><h2>Комнатные цветы</h2><p>Растения украшают комнату.</p></section>\n  <section><h2>Уход</h2><p>Цветам нужны свет и вода.</p></section>\n</main>\n<footer>Берегите природу</footer>",
    },
  ],
};

export function Lesson10Theory() {
  return (
    <article className="lesson-theory">
      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon">
            <LayoutTemplate className="h-4 w-4" />
          </span>
          <div>
            <span className="lesson-theory-kicker">СМЫСЛОВЫЕ ОБЛАСТИ</span>
            <h2>Шапка, основная часть и подвал</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            Семантические элементы описывают назначение содержимого. <code>&lt;header&gt;</code>{" "}
            обычно содержит заголовок страницы, <code>&lt;main&gt;</code> — её главное содержимое, а{" "}
            <code>&lt;footer&gt;</code> — заключительную информацию.
          </p>
          <div className="lesson-code">
            <div className="lesson-code-header">
              <span>Основные части страницы</span>
              <span>HTML</span>
            </div>
            <pre>
              <code>{`<header><h1>Мой сайт</h1></header>
<main><p>Главное содержимое</p></main>
<footer>Контакты</footer>`}</code>
            </pre>
          </div>
          <p>
            Эти теги помогают организовать документ так, чтобы роль каждой области была понятна
            браузеру, разработчику и вспомогательным технологиям.
          </p>
          <p>
            Элемент <code>header</code> может относиться не только ко всей странице, но и к
            отдельному разделу. <code>main</code> обозначает главное содержимое документа; обычно на
            странице используют одну такую основную область, чтобы её было легко найти.
          </p>
          <div className="lesson-concept-list">
            <div>
              <code>&lt;header&gt;</code>
              <p>Обозначает верхнюю часть страницы или раздела.</p>
            </div>
            <div>
              <code>&lt;main&gt;</code>
              <p>Содержит основное содержимое страницы.</p>
            </div>
            <div>
              <code>&lt;footer&gt;</code>
              <p>Содержит заключительную информацию.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon">
            <Lightbulb className="h-4 w-4" />
          </span>
          <div>
            <span className="lesson-theory-kicker">ТЕМАТИЧЕСКИЕ ЧАСТИ</span>
            <h2>Разделы section</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            Если в основной части несколько отдельных тем, каждую можно оформить элементом{" "}
            <code>&lt;section&gt;</code>. Обычно у такого раздела есть собственный заголовок.
          </p>
          <div className="lesson-code lesson-code-compact">
            <div className="lesson-code-header">
              <span>Раздел внутри main</span>
              <span>HTML</span>
            </div>
            <pre>
              <code>{`<main>
  <section>
    <h2>Моё увлечение</h2>
    <p>Я люблю читать.</p>
  </section>
</main>`}</code>
            </pre>
          </div>
          <div className="lesson-theory-note">
            <Check className="h-4 w-4" />
            <p>
              Используй <code>section</code> для самостоятельной темы, а не просто как замену любому
              контейнеру. В практике повторим только <code>header</code>, <code>main</code>,{" "}
              <code>section</code>, <code>footer</code> и знакомые заголовки с абзацами.
            </p>
          </div>
          <p>
            Элемент <code>section</code> объединяет содержимое, которое раскрывает одну тему. Если
            группу нельзя кратко назвать заголовком и она не образует отдельную тему, возможно, ей
            не нужен отдельный <code>section</code>. Сначала продумай структуру и смысл частей, а
            уже затем выбирай теги.
          </p>
          <div className="lesson-theory-takeaway">
            <strong>Запомни</strong>
            <p>
              Используй семантический элемент по назначению: основные области задают{" "}
              <code>header</code>, <code>main</code> и <code>footer</code>, а самостоятельные темы —{" "}
              <code>section</code>.
            </p>
          </div>
        </div>
      </section>
    </article>
  );
}
