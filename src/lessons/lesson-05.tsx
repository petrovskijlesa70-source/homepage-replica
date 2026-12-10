import { ArrowUpRight, Check, Link2, Lightbulb } from "lucide-react";
import type { LessonExercise } from "../features/practice/model/exercise";

type LessonExercisesByMode = Record<"practice" | "homework", LessonExercise[]>;

export const lesson05Exercises: LessonExercisesByMode = {
  practice: [
    {
      id: "lesson-05-practice-first-link",
      title: "Создай первую ссылку",
      description:
        "Ссылка создаётся тегом <a>. Адрес, по которому она ведёт, указывается в атрибуте href.",
      requirements: [
        "Добавь ссылку с помощью парного тега <a>.",
        "Укажи непустой адрес в атрибуте href.",
        "Добавь понятный текст ссылки между тегами.",
      ],
      placeholder: '<a href="https://example.com">Открыть сайт</a>',
      solution: '<a href="https://example.com">Открыть учебный сайт</a>',
      hint: 'Адрес напиши в открывающем теге: <a href="адрес">Текст ссылки</a>.',
      checks: [
        { type: "element", selector: "a", error: "Добавь ссылку с помощью тега <a>." },
        {
          type: "attribute",
          selector: "a",
          name: "href",
          nonEmpty: true,
          error: "Укажи адрес в непустом атрибуте href.",
        },
        {
          type: "elementText",
          selector: "a",
          minLength: 2,
          error: "Добавь понятный текст между тегами <a> и </a>.",
        },
      ],
    },
    {
      id: "lesson-05-practice-links-in-paragraph",
      title: "Добавь ссылку в абзац",
      description:
        "Ссылку можно разместить внутри предложения в абзаце, чтобы она стала его частью.",
      requirements: [
        "Создай один абзац <p> с предложением.",
        "Внутри абзаца добавь ссылку <a> с атрибутом href.",
        "Добавь к ссылке текст, объясняющий, куда она ведёт.",
      ],
      placeholder: '<p>Я изучаю <a href="https://example.com">основы HTML</a> каждый день.</p>',
      solution:
        '<p>Я изучаю <a href="https://example.com">основы HTML</a> и создаю первые страницы.</p>',
      hint: "Помести открывающий и закрывающий теги ссылки внутрь абзаца <p>.",
      checks: [
        { type: "paragraphs", count: 1, minLength: 8, error: "Добавь абзац <p> с предложением." },
        { type: "element", selector: "p a", error: "Добавь ссылку внутрь абзаца." },
        {
          type: "attribute",
          selector: "p a",
          name: "href",
          nonEmpty: true,
          error: "Укажи адрес ссылки в атрибуте href.",
        },
        {
          type: "elementText",
          selector: "p a",
          minLength: 2,
          error: "Добавь текст, объясняющий назначение ссылки.",
        },
      ],
    },
    {
      id: "lesson-05-practice-navigation",
      title: "Собери блок навигации",
      description:
        "Собери небольшую навигацию из заголовка и двух ссылок с разными адресами и подписями.",
      requirements: [
        "Добавь заголовок <h1> для блока ссылок.",
        "Добавь две ссылки <a> с непустыми атрибутами href.",
        "Укажи для ссылок понятные текстовые подписи.",
      ],
      placeholder:
        '<h1>Полезные сайты</h1>\n<a href="https://example.com">Первый сайт</a>\n<a href="https://example.org">Второй сайт</a>',
      solution:
        '<h1>Полезные сайты</h1>\n<a href="https://example.com">Учебные материалы</a>\n<a href="https://example.org">Справочник HTML</a>',
      hint: 'Каждая ссылка должна иметь свой открывающий тег <a href="адрес"> и свой текст.',
      checks: [
        { type: "heading", heading: "h1", error: "Добавь заголовок <h1>." },
        {
          type: "element",
          selector: "a",
          count: 2,
          error: "Добавь две ссылки <a>.",
        },
        {
          type: "attribute",
          selector: "a",
          name: "href",
          nonEmpty: true,
          error: "Добавь непустой href к первой ссылке.",
        },
        {
          type: "attribute",
          selector: "a:nth-of-type(2)",
          name: "href",
          nonEmpty: true,
          error: "Добавь непустой href ко второй ссылке.",
        },
        {
          type: "elementText",
          selector: "a",
          minLength: 2,
          error: "Добавь понятные подписи ссылок.",
        },
      ],
    },
  ],
  homework: [
    {
      id: "lesson-05-homework-resources",
      title: "Полезные ресурсы",
      description: "Создай страницу со списком полезных для учёбы ссылок.",
      requirements: [
        "Добавь заголовок <h1> о полезных ресурсах.",
        "Добавь два абзаца <p>.",
        "В каждый абзац помести ссылку <a> с непустым href и понятным текстом.",
      ],
      placeholder:
        '<h1>Мои ресурсы</h1>\n<p><a href="https://example.com">Учебный сайт</a></p>\n<p><a href="https://example.org">Справочник</a></p>',
      solution:
        '<h1>Мои ресурсы</h1>\n<p><a href="https://example.com">Материалы для изучения HTML</a></p>\n<p><a href="https://example.org">Справочник по тегам</a></p>',
    },
    {
      id: "lesson-05-homework-travel",
      title: "Места, которые я хочу посетить",
      description: "Расскажи о двух интересных местах и добавь ссылки на их сайты.",
      requirements: [
        "Добавь заголовок <h1> о путешествиях.",
        "Создай два абзаца с описанием мест.",
        "В каждый абзац добавь ссылку с адресом и текстовой подписью.",
      ],
      placeholder:
        '<h1>Мои путешествия</h1>\n<p>Я хочу узнать о <a href="https://example.com">горах</a>.</p>\n<p>Мне интересно посетить <a href="https://example.org">старый город</a>.</p>',
      solution:
        '<h1>Мои путешествия</h1>\n<p>Я хочу узнать о <a href="https://example.com">горных маршрутах</a>.</p>\n<p>Мне интересно посетить <a href="https://example.org">исторический центр</a>.</p>',
    },
    {
      id: "lesson-05-homework-page",
      title: "Мини-страница с навигацией",
      description:
        "Собери страницу по выбранной теме и добавь ссылки, которые помогут узнать больше.",
      requirements: [
        "Добавь заголовок <h1> и абзац <p> о выбранной теме.",
        "Добавь две ссылки <a> с непустыми адресами href.",
        "Используй понятный текст для каждой ссылки.",
      ],
      placeholder:
        '<h1>Учусь создавать сайты</h1>\n<p>Полезные материалы:</p>\n<a href="https://example.com">Введение в HTML</a>\n<a href="https://example.org">Примеры страниц</a>',
      solution:
        '<h1>Учусь создавать сайты</h1>\n<p>Полезные материалы:</p>\n<a href="https://example.com">Введение в HTML</a>\n<a href="https://example.org">Примеры страниц</a>',
    },
  ],
};

export function Lesson05Theory() {
  return (
    <article className="lesson-theory">
      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon">
            <Link2 className="h-4 w-4" />
          </span>
          <div>
            <span className="lesson-theory-kicker">ССЫЛКИ В HTML</span>
            <h2>Элемент a и адрес href</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            Ссылка помогает перейти на другую страницу или сайт. Для неё используют парный тег{" "}
            <code>&lt;a&gt;</code>. Адрес перехода указывают в атрибуте <code>href</code>.
          </p>
          <div className="lesson-code">
            <div className="lesson-code-header">
              <span>Ссылка на страницу</span>
              <span>HTML</span>
            </div>
            <pre>
              <code>{`<a href="https://example.com">Открыть сайт</a>`}</code>
            </pre>
          </div>
          <p>
            Текст между открывающим <code>&lt;a&gt;</code> и закрывающим <code>&lt;/a&gt;</code>{" "}
            тегами — это подпись, на которую посетитель может нажать. Атрибут <code>href</code>{" "}
            записывается внутри открывающего тега.
          </p>
          <p>
            В <code>href</code> можно указать полный адрес внешнего сайта или путь к другой странице
            проекта. Внешний адрес обычно начинается с <code>https://</code>, а путь внутри сайта
            ведёт к материалу, который находится в том же проекте.
          </p>
          <div className="lesson-theory-note">
            <Lightbulb className="h-4 w-4" />
            <p>
              Делай подпись ссылки понятной: посетителю должно быть ясно, куда она ведёт. В
              упражнениях используем только ссылку <code>a</code> и её атрибут <code>href</code>.
            </p>
          </div>
        </div>
      </section>

      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon">
            <ArrowUpRight className="h-4 w-4" />
          </span>
          <div>
            <span className="lesson-theory-kicker">ССЫЛКА В ТЕКСТЕ</span>
            <h2>Ссылки внутри абзаца</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            Ссылку можно поставить прямо внутрь абзаца. Тогда она становится частью предложения, а
            окружающий текст объясняет, почему этот переход полезен.
          </p>
          <div className="lesson-code lesson-code-compact">
            <div className="lesson-code-header">
              <span>Ссылка в предложении</span>
              <span>HTML</span>
            </div>
            <pre>
              <code>{`<p>Я изучаю <a href="https://example.com">HTML</a>.</p>`}</code>
            </pre>
          </div>
          <p>
            Здесь <code>&lt;a&gt;</code> находится между открывающим и закрывающим тегами{" "}
            <code>&lt;p&gt;</code>. Порядок элементов важен: ссылка должна быть внутри абзаца, если
            она относится к его предложению.
          </p>
          <p>
            Подпись ссылки должна иметь смысл даже без окружающего предложения. Например, «Открыть
            справочник HTML» понятнее, чем «Нажми сюда»: так посетитель заранее понимает назначение
            перехода.
          </p>
        </div>
      </section>

      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon">
            <Check className="h-4 w-4" />
          </span>
          <div>
            <span className="lesson-theory-kicker">ЗАПОМНИ</span>
            <h2>У ссылки две важные части</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <div className="lesson-concept-list">
            <div>
              <code>&lt;a&gt;</code>
              <p>Создаёт ссылку и содержит её текстовую подпись.</p>
            </div>
            <div>
              <code>href</code>
              <p>Задаёт адрес, на который ведёт ссылка.</p>
            </div>
            <div>
              <code>Текст ссылки</code>
              <p>Объясняет посетителю, куда он перейдёт.</p>
            </div>
          </div>
          <div className="lesson-theory-takeaway">
            <strong>Запомни</strong>
            <p>
              Тег <code>&lt;a&gt;</code> создаёт ссылку, атрибут <code>href</code> задаёт её адрес,
              а текст внутри тега объясняет назначение. В практике соберём отдельные ссылки и ссылки
              внутри абзацев.
            </p>
          </div>
        </div>
      </section>
    </article>
  );
}
