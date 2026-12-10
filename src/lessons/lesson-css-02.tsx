import { Check, FileCode2, Lightbulb, Target } from "lucide-react";
import type { LessonExercise } from "../features/practice/model/exercise";

type LessonExercisesByMode = Record<"practice" | "homework", LessonExercise[]>;

export const lessonCss02Exercises: LessonExercisesByMode = {
  practice: [
    {
      id: "lesson-css-02-practice-element-selector",
      title: "Оформи заголовки",
      description: "Используй селектор по названию HTML-тега, чтобы оформить все заголовки h2.",
      requirements: [
        "Добавь в документ блок <style> и элемент <h2> с текстом.",
        "Создай CSS-правило с селектором h2.",
        "Задай заголовкам цвет crimson.",
      ],
      placeholder: "<!-- Добавь h2 и CSS-правило для его оформления -->",
      solution: `<style>
h2 {
  color: crimson;
}
</style>
<h2>Мои заметки</h2>`,
      hint: "Для выбора элементов по названию тега достаточно написать его имя перед фигурными скобками.",
      checks: [
        { type: "element", selector: "style", error: "Добавь блок <style>." },
        { type: "element", selector: "h2", error: "Добавь заголовок <h2>." },
        {
          type: "styleRule",
          selector: "h2",
          property: "color",
          value: "crimson",
          error: "Создай правило h2 и задай color: crimson.",
        },
      ],
    },
    {
      id: "lesson-css-02-practice-class-selector",
      title: "Выдели важную мысль",
      description: "Примени класс, чтобы одинаково оформить выбранные абзацы.",
      requirements: [
        'Добавь два абзаца и назначь одному из них class="highlight".',
        "В блоке <style> создай правило для селектора .highlight.",
        "Задай выделенному элементу фон #fff2cc.",
      ],
      placeholder: "<!-- Добавь абзацы и выдели один классом highlight -->",
      solution: `<style>
.highlight {
  background-color: #fff2cc;
}
</style>
<p>Обычный абзац.</p>
<p class="highlight">Это важная мысль.</p>`,
      hint: "В HTML класс записывают в атрибуте class, а в CSS перед его именем ставят точку.",
      checks: [
        { type: "element", selector: "style", error: "Добавь блок <style>." },
        { type: "paragraphs", count: 2, minLength: 5, error: "Добавь два абзаца." },
        {
          type: "attribute",
          selector: "p.highlight",
          name: "class",
          value: "highlight",
          error: 'Назначь одному абзацу class="highlight".',
        },
        {
          type: "styleRule",
          selector: ".highlight",
          property: "background-color",
          value: "#fff2cc",
          error: "Создай правило .highlight с фоном #fff2cc.",
        },
      ],
    },
    {
      id: "lesson-css-02-practice-id-and-group",
      title: "Собери страницу с разными селекторами",
      description: "Оформи уникальный заголовок по id, а заголовки и абзацы — общим правилом.",
      requirements: [
        'Добавь полный HTML-документ с заголовком id="page-title", заголовком h2 и абзацем.',
        "Создай правило #page-title со свойством color: navy.",
        "Создай общее правило h2, p со свойством font-family: Arial.",
      ],
      placeholder: "<!-- Создай страницу и добавь правила для id и группы селекторов -->",
      solution: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <title>Мои заметки</title>
    <style>
#page-title {
  color: navy;
}

h2, p {
  font-family: Arial;
}
    </style>
  </head>
  <body>
    <h1 id="page-title">Мои заметки</h1>
    <h2>Планы</h2>
    <p>Сегодня я изучаю CSS-селекторы.</p>
  </body>
</html>`,
      hint: "Для id поставь перед именем решётку. Несколько селекторов можно перечислить через запятую.",
      checks: [
        { type: "doctype", error: "Добавь <!doctype html>." },
        { type: "rootLang", lang: "ru", error: 'Укажи lang="ru" у <html>.' },
        { type: "headBody", error: "Добавь разделы <head> и <body>." },
        { type: "element", selector: "style", error: "Добавь блок <style>." },
        { type: "title", text: "Мои заметки", error: "Добавь title «Мои заметки»." },
        {
          type: "attribute",
          selector: "h1",
          name: "id",
          value: "page-title",
          error: 'Добавь к h1 атрибут id="page-title".',
        },
        { type: "element", selector: "h2", error: "Добавь подзаголовок <h2>." },
        { type: "paragraphs", count: 1, minLength: 8, error: "Добавь абзац с текстом." },
        {
          type: "styleRule",
          selector: "#page-title",
          property: "color",
          value: "navy",
          error: "Создай правило #page-title с цветом navy.",
        },
        {
          type: "styleRule",
          selector: "h2",
          property: "font-family",
          value: "Arial",
          error: "Добавь общее правило h2, p со шрифтом Arial.",
        },
      ],
    },
  ],
  homework: [
    {
      id: "lesson-css-02-homework-profile",
      title: "Оформи карточку профиля",
      description: "Используй классы, чтобы выделить имя и описание в карточке профиля.",
      requirements: [
        "Создай полный HTML-документ с заголовком и двумя абзацами.",
        "Назначь заголовку класс profile-name, а одному абзацу — profile-bio.",
        "Задай для .profile-name цвет darkslateblue, а для .profile-bio размер шрифта 18px.",
      ],
      placeholder: "<!-- Создай страницу профиля с двумя CSS-классами -->",
      solution: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <title>Мой профиль</title>
    <style>
.profile-name {
  color: darkslateblue;
}

.profile-bio {
  font-size: 18px;
}
    </style>
  </head>
  <body>
    <h1 class="profile-name">Аня</h1>
    <p class="profile-bio">Я учусь создавать сайты и люблю рисовать.</p>
    <p>Это моя страница профиля.</p>
  </body>
</html>`,
      checks: [
        { type: "doctype", error: "Добавь объявление <!doctype html>." },
        { type: "rootLang", lang: "ru", error: 'Укажи lang="ru".' },
        { type: "headBody", error: "Добавь разделы <head> и <body>." },
        { type: "element", selector: "style", error: "Добавь CSS-блок <style>." },
        { type: "title", text: "Мой профиль", error: "Задай title «Мой профиль»." },
        {
          type: "attribute",
          selector: "h1",
          name: "class",
          value: "profile-name",
          error: 'Назначь заголовку class="profile-name".',
        },
        {
          type: "attribute",
          selector: "p.profile-bio",
          name: "class",
          value: "profile-bio",
          error: 'Назначь абзацу class="profile-bio".',
        },
        { type: "paragraphs", count: 2, minLength: 8, error: "Добавь два абзаца." },
        {
          type: "styleRule",
          selector: ".profile-name",
          property: "color",
          value: "darkslateblue",
          error: "Окрась .profile-name в darkslateblue.",
        },
        {
          type: "styleRule",
          selector: ".profile-bio",
          property: "font-size",
          value: "18px",
          error: "Задай для .profile-bio размер шрифта 18px.",
        },
      ],
    },
    {
      id: "lesson-css-02-homework-menu",
      title: "Стилизуй меню кафе",
      description: "Примени групповой селектор, чтобы одинаково оформить пункты меню.",
      requirements: [
        "Создай полный HTML-документ с заголовком и двумя абзацами меню.",
        "Добавь правило h1, p и задай ему цвет saddlebrown.",
        'Добавь правило для id="special" с фоном #fff0d9.',
      ],
      placeholder: "<!-- Создай меню и используй групповой селектор и id -->",
      solution: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <title>Меню кафе</title>
    <style>
h1, p {
  color: saddlebrown;
}

#special {
  background-color: #fff0d9;
}
    </style>
  </head>
  <body>
    <h1>Меню кафе</h1>
    <p>Какао с молоком — 180 рублей.</p>
    <p id="special">Фирменный пирог — 220 рублей.</p>
  </body>
</html>`,
      checks: [
        { type: "doctype", error: "Начни с <!doctype html>." },
        { type: "rootLang", lang: "ru", error: 'Укажи lang="ru".' },
        { type: "headBody", error: "Добавь структуру <head> и <body>." },
        { type: "element", selector: "style", error: "Добавь блок <style>." },
        { type: "title", text: "Меню кафе", error: "Задай title «Меню кафе»." },
        { type: "heading", heading: "h1", error: "Добавь заголовок меню." },
        { type: "paragraphs", count: 2, minLength: 8, error: "Добавь два пункта меню." },
        {
          type: "attribute",
          selector: "p#special",
          name: "id",
          value: "special",
          error: 'Назначь фирменному блюду id="special".',
        },
        {
          type: "styleRule",
          selector: "h1",
          property: "color",
          value: "saddlebrown",
          error: "Создай групповое правило h1, p с цветом saddlebrown.",
        },
        {
          type: "styleRule",
          selector: "#special",
          property: "background-color",
          value: "#fff0d9",
          error: "Задай для #special фон #fff0d9.",
        },
      ],
    },
    {
      id: "lesson-css-02-homework-reading",
      title: "Собери страницу для чтения",
      description: "Оформи заметки о книге с помощью селекторов по тегу, классу и id.",
      requirements: [
        "Добавь полный документ с заголовком, подзаголовком, абзацем и выделенной заметкой.",
        "Задай цвет #2f4f4f для h1 и h2 общим правилом.",
        "Задай для .book-note курсивный стиль, а для #page-title нижнее подчёркивание.",
      ],
      placeholder: "<!-- Создай заметку о книге и примени три вида селекторов -->",
      solution: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <title>Книжная заметка</title>
    <style>
h1, h2 {
  color: #2f4f4f;
}

.book-note {
  font-style: italic;
}

#page-title {
  text-decoration: underline;
}
    </style>
  </head>
  <body>
    <h1 id="page-title">Книжная заметка</h1>
    <h2>Маленький принц</h2>
    <p>Это история о дружбе и заботе.</p>
    <p class="book-note">«Зорко одно лишь сердце».</p>
  </body>
</html>`,
      checks: [
        { type: "doctype", error: "Добавь <!doctype html>." },
        { type: "rootLang", lang: "ru", error: 'Укажи lang="ru".' },
        { type: "headBody", error: "Добавь разделы <head> и <body>." },
        { type: "element", selector: "style", error: "Добавь блок CSS <style>." },
        { type: "title", text: "Книжная заметка", error: "Добавь title «Книжная заметка»." },
        {
          type: "attribute",
          selector: "h1",
          name: "id",
          value: "page-title",
          error: 'Назначь заголовку id="page-title".',
        },
        { type: "element", selector: "h2", error: "Добавь подзаголовок <h2>." },
        { type: "paragraphs", count: 2, minLength: 8, error: "Добавь описание и заметку." },
        {
          type: "attribute",
          selector: "p.book-note",
          name: "class",
          value: "book-note",
          error: 'Назначь цитате class="book-note".',
        },
        {
          type: "styleRule",
          selector: "h1",
          property: "color",
          value: "#2f4f4f",
          error: "Создай групповое правило h1, h2 с цветом #2f4f4f.",
        },
        {
          type: "styleRule",
          selector: ".book-note",
          property: "font-style",
          value: "italic",
          error: "Задай для .book-note курсивное начертание.",
        },
        {
          type: "styleRule",
          selector: "#page-title",
          property: "text-decoration",
          value: "underline",
          error: "Подчеркни заголовок правилом #page-title.",
        },
      ],
    },
  ],
};

export function LessonCss02Theory() {
  return (
    <article className="lesson-theory">
      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon">
            <Target className="h-4 w-4" />
          </span>
          <div>
            <span className="lesson-theory-kicker">БЛОК 2 · HTML + CSS</span>
            <h2>Как CSS находит элементы</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            Селектор — это часть CSS-правила, которая указывает, к каким HTML-элементам применить
            оформление. Можно выбрать все элементы определённого типа, отдельную группу с классом
            или один уникальный элемент по идентификатору.
          </p>
          <div className="lesson-code">
            <div className="lesson-code-header">
              <span>Три способа выбрать элементы</span>
              <span>CSS</span>
            </div>
            <pre>
              <code>{`p {
  color: #333;
}

.important {
  color: crimson;
}

#page-title {
  color: navy;
}`}</code>
            </pre>
          </div>
          <p>
            В первом примере селектор <code>p</code> выбирает все абзацы. Точка перед{" "}
            <code>.important</code> обозначает класс, а решётка перед <code>#page-title</code> —
            идентификатор.
          </p>
          <div className="lesson-theory-note">
            <Lightbulb className="h-4 w-4" />
            <p>
              В HTML атрибуты пишутся без точки и решётки: <code>class="important"</code> и{" "}
              <code>id="page-title"</code>. Эти символы нужны перед именами только в CSS-селекторах.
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
            <span className="lesson-theory-kicker">КЛАСС И ИДЕНТИФИКАТОР</span>
            <h2>Класс для группы, id для одного элемента</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            Класс удобно назначать нескольким элементам с общим оформлением. Имя класса в
            HTML-атрибуте <code>class</code> может повторяться, а CSS-селектор класса начинается с
            точки.
          </p>
          <div className="lesson-code lesson-code-compact">
            <div className="lesson-code-header">
              <span>Один класс у нескольких элементов</span>
              <span>HTML + CSS</span>
            </div>
            <pre>
              <code>{`<p class="note">Первая заметка</p>
<p class="note">Вторая заметка</p>

<style>
  .note {
    background-color: #fff2cc;
  }
</style>`}</code>
            </pre>
          </div>
          <p>
            Идентификатор <code>id</code> предназначен для уникального элемента на странице. В HTML
            указывают, например, <code>id="main-title"</code>, а соответствующее CSS-правило
            записывают с решёткой: <code>#main-title</code>.
          </p>
          <div className="lesson-theory-takeaway">
            <strong>Как выбрать?</strong>
            <p>
              Если одинаковое оформление нужно нескольким элементам — используй класс. Для одного
              особого элемента подойдёт уникальный id. Имена классов и id чувствительны к регистру:
              написание в HTML и CSS должно совпадать.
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
            <span className="lesson-theory-kicker">КОМБИНАЦИИ СЕЛЕКТОРОВ</span>
            <h2>Общие правила для нескольких элементов</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            Если нескольким типам элементов нужны одинаковые свойства, перечисли селекторы через
            запятую. Одно правило применится ко всем перечисленным группам.
          </p>
          <div className="lesson-code lesson-code-compact">
            <div className="lesson-code-header">
              <span>Заголовки одного цвета</span>
              <span>CSS</span>
            </div>
            <pre>
              <code>{`h1, h2 {
  color: #2f4f4f;
}`}</code>
            </pre>
          </div>
          <p>
            Пробел между селекторами задаёт вложенный выбор. Например, <code>.card p</code> выбирает
            абзацы, расположенные внутри элемента с классом <code>card</code>. В отличие от списка
            через запятую, здесь выбираются не все абзацы, а только подходящие потомки.
          </p>
          <div className="lesson-theory-takeaway">
            <strong>Проверь перед запуском</strong>
            <p>
              Сверь имена классов и id в HTML и CSS, не забудь точку у класса и решётку у id. Для
              общего правила используй запятую между селекторами.
            </p>
          </div>
        </div>
      </section>
    </article>
  );
}
