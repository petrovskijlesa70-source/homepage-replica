import { Check, Lightbulb, List, ListOrdered } from "lucide-react";
import type { LessonExercise } from "../features/practice/model/exercise";

type LessonExercisesByMode = Record<"practice" | "homework", LessonExercise[]>;

export const lesson07Exercises: LessonExercisesByMode = {
  practice: [
    {
      id: "lesson-07-practice-unordered-list",
      title: "Собери маркированный список",
      description:
        "Когда порядок пунктов не важен, используй список <ul>. Каждый его пункт записывается внутри <li>.",
      requirements: [
        "Создай список <ul>.",
        "Добавь внутрь списка три пункта <li>.",
        "Заполни каждый пункт текстом.",
      ],
      placeholder:
        "<ul>\n  <li>Первый пункт</li>\n  <li>Второй пункт</li>\n  <li>Третий пункт</li>\n</ul>",
      solution: "<ul>\n  <li>Книга</li>\n  <li>Тетрадь</li>\n  <li>Ручка</li>\n</ul>",
      hint: "Сначала открой <ul>, затем добавь в него отдельные элементы <li> и закрой список.",
      checks: [
        { type: "element", selector: "ul", error: "Добавь маркированный список <ul>." },
        { type: "element", selector: "ul > li", count: 3, error: "Добавь три пункта <li>." },
        {
          type: "elementText",
          selector: "ul > li",
          minLength: 1,
          error: "Заполни каждый пункт списка текстом.",
        },
      ],
    },
    {
      id: "lesson-07-practice-ordered-list",
      title: "Расставь шаги по порядку",
      description:
        "Для шагов, у которых важна последовательность, подойдёт нумерованный список <ol>.",
      requirements: [
        "Создай нумерованный список <ol>.",
        "Добавь три пункта <li> с шагами.",
        "Каждый пункт должен содержать текст.",
      ],
      placeholder:
        "<ol>\n  <li>Первый шаг</li>\n  <li>Второй шаг</li>\n  <li>Третий шаг</li>\n</ol>",
      solution:
        "<ol>\n  <li>Открой редактор</li>\n  <li>Напиши HTML</li>\n  <li>Проверь страницу</li>\n</ol>",
      hint: "Используй <ol> для всего списка, а каждый шаг помести в отдельный <li>.",
      checks: [
        { type: "element", selector: "ol", error: "Создай нумерованный список <ol>." },
        {
          type: "element",
          selector: "ol > li",
          count: 3,
          error: "Добавь три шага в элементах <li>.",
        },
        {
          type: "elementText",
          selector: "ol > li",
          minLength: 1,
          error: "Напиши текст для каждого шага.",
        },
      ],
    },
    {
      id: "lesson-07-practice-page-lists",
      title: "Добавь списки на страницу",
      description:
        "Используй заголовок, абзац и два вида списков: один для набора вещей, второй для последовательных действий.",
      requirements: [
        "Добавь заголовок <h1> и абзац <p>.",
        "Составь маркированный список <ul> с двумя пунктами.",
        "Составь нумерованный список <ol> с двумя пунктами.",
      ],
      placeholder:
        "<h1>Готовлюсь к уроку</h1>\n<p>Сначала соберу нужные вещи.</p>\n<ul>\n  <li>Тетрадь</li>\n  <li>Ручка</li>\n</ul>\n<ol>\n  <li>Открою урок</li>\n  <li>Выполню задания</li>\n</ol>",
      solution:
        "<h1>Готовлюсь к уроку</h1>\n<p>Сначала соберу нужные вещи.</p>\n<ul>\n  <li>Тетрадь</li>\n  <li>Ручка</li>\n</ul>\n<ol>\n  <li>Открою урок</li>\n  <li>Выполню задания</li>\n</ol>",
      hint: "У каждого вида списка свой контейнер: <ul> для пунктов без порядка, <ol> — для шагов.",
      checks: [
        { type: "heading", heading: "h1", error: "Добавь заголовок страницы <h1>." },
        { type: "paragraphs", count: 1, minLength: 8, error: "Добавь поясняющий абзац <p>." },
        { type: "element", selector: "ul > li", count: 2, error: "Добавь два пункта в <ul>." },
        { type: "element", selector: "ol > li", count: 2, error: "Добавь два пункта в <ol>." },
      ],
    },
  ],
  homework: [
    {
      id: "lesson-07-homework-shopping",
      title: "Список покупок",
      description: "Создай список нужных покупок и добавь к нему заголовок с пояснением.",
      requirements: [
        "Добавь заголовок <h1> и абзац <p>.",
        "Создай маркированный список <ul> минимум с тремя пунктами <li>.",
        "Заполни пункты названиями покупок.",
      ],
      placeholder:
        "<h1>Список покупок</h1>\n<p>Что нужно купить:</p>\n<ul>\n  <li>Хлеб</li>\n  <li>Молоко</li>\n  <li>Яблоки</li>\n</ul>",
      solution:
        "<h1>Список покупок</h1>\n<p>Что нужно купить:</p>\n<ul>\n  <li>Хлеб</li>\n  <li>Молоко</li>\n  <li>Яблоки</li>\n</ul>",
    },
    {
      id: "lesson-07-homework-recipe",
      title: "Рецепт по шагам",
      description: "Опиши простой рецепт, перечислив продукты и порядок приготовления.",
      requirements: [
        "Добавь заголовок <h1> и абзац <p> о блюде.",
        "В <ul> перечисли не менее двух ингредиентов.",
        "В <ol> опиши не менее двух шагов приготовления.",
      ],
      placeholder:
        "<h1>Фруктовый салат</h1>\n<p>Простой десерт из свежих фруктов.</p>\n<ul>\n  <li>Яблоко</li>\n  <li>Банан</li>\n</ul>\n<ol>\n  <li>Нарежь фрукты</li>\n  <li>Перемешай их в миске</li>\n</ol>",
      solution:
        "<h1>Фруктовый салат</h1>\n<p>Простой десерт из свежих фруктов.</p>\n<ul>\n  <li>Яблоко</li>\n  <li>Банан</li>\n</ul>\n<ol>\n  <li>Нарежь фрукты</li>\n  <li>Перемешай их в миске</li>\n</ol>",
    },
    {
      id: "lesson-07-homework-plans",
      title: "План на выходной",
      description: "Составь страницу с делами на выходной и подготовь всё необходимое.",
      requirements: [
        "Добавь заголовок <h1> и абзац <p>.",
        "Сделай нумерованный список <ol> из трёх дел по порядку.",
        "Добавь маркированный список <ul> из двух нужных вещей.",
      ],
      placeholder:
        "<h1>Мой выходной</h1>\n<p>План на субботу:</p>\n<ol>\n  <li>Позавтракать</li>\n  <li>Погулять в парке</li>\n  <li>Прочитать книгу</li>\n</ol>\n<ul>\n  <li>Книга</li>\n  <li>Зонт</li>\n</ul>",
      solution:
        "<h1>Мой выходной</h1>\n<p>План на субботу:</p>\n<ol>\n  <li>Позавтракать</li>\n  <li>Погулять в парке</li>\n  <li>Прочитать книгу</li>\n</ol>\n<ul>\n  <li>Книга</li>\n  <li>Зонт</li>\n</ul>",
    },
  ],
};

export function Lesson07Theory() {
  return (
    <article className="lesson-theory">
      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon">
            <List className="h-4 w-4" />
          </span>
          <div>
            <span className="lesson-theory-kicker">ПЕРЕЧИСЛЕНИЕ</span>
            <h2>Маркированный список ul</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            Если порядок перечисления не важен, используй контейнер <code>&lt;ul&gt;</code>. Каждый
            пункт списка помещается в отдельный элемент <code>&lt;li&gt;</code>.
          </p>
          <div className="lesson-code">
            <div className="lesson-code-header">
              <span>Список вещей</span>
              <span>HTML</span>
            </div>
            <pre>
              <code>{`<ul>
  <li>Книга</li>
  <li>Тетрадь</li>
  <li>Ручка</li>
</ul>`}</code>
            </pre>
          </div>
          <p>
            Открывающий и закрывающий <code>&lt;ul&gt;</code> задают границы списка. Внутри них
            находятся элементы <code>&lt;li&gt;</code> с текстом каждого пункта.
          </p>
          <p>
            Маркированный список подходит для набора равнозначных элементов: например, списка
            покупок или необходимых материалов. Поменяв пункты местами, ты не изменишь их смысл,
            поэтому нумерация здесь не нужна.
          </p>
        </div>
      </section>

      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon">
            <ListOrdered className="h-4 w-4" />
          </span>
          <div>
            <span className="lesson-theory-kicker">ПОСЛЕДОВАТЕЛЬНОСТЬ</span>
            <h2>Нумерованный список ol</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            Для шагов или пунктов, порядок которых важен, используй контейнер{" "}
            <code>&lt;ol&gt;</code>. Пункты в нём оформляются тем же тегом <code>&lt;li&gt;</code>.
          </p>
          <div className="lesson-code lesson-code-compact">
            <div className="lesson-code-header">
              <span>Шаги по порядку</span>
              <span>HTML</span>
            </div>
            <pre>
              <code>{`<ol>
  <li>Открой редактор</li>
  <li>Напиши код</li>
  <li>Проверь страницу</li>
</ol>`}</code>
            </pre>
          </div>
          <div className="lesson-theory-note">
            <Lightbulb className="h-4 w-4" />
            <p>
              Запомни: <code>ul</code> — список без заданного порядка, <code>ol</code> — список с
              порядком, а <code>li</code> — отдельный пункт. В практике используем только эти теги,
              заголовки и абзацы.
            </p>
          </div>
          <p>
            Нумерованный список удобен для инструкции, рецепта или любого перечня шагов: порядок
            пунктов показывает последовательность действий. Браузер формирует номера сам, поэтому не
            нужно вручную вписывать цифры в текст каждого пункта.
          </p>
        </div>
      </section>

      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon">
            <Check className="h-4 w-4" />
          </span>
          <div>
            <span className="lesson-theory-kicker">СТРУКТУРА СПИСКА</span>
            <h2>Каждый пункт — отдельный li</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <div className="lesson-concept-list">
            <div>
              <code>&lt;ul&gt;</code>
              <p>Создаёт список, в котором порядок пунктов не важен.</p>
            </div>
            <div>
              <code>&lt;ol&gt;</code>
              <p>Создаёт список с важной последовательностью.</p>
            </div>
            <div>
              <code>&lt;li&gt;</code>
              <p>Оборачивает каждый отдельный пункт списка.</p>
            </div>
          </div>
          <div className="lesson-theory-takeaway">
            <strong>Запомни</strong>
            <p>
              Не размещай текст пункта прямо внутри <code>&lt;ul&gt;</code> или{" "}
              <code>&lt;ol&gt;</code>. Каждый пункт оборачивай в <code>&lt;li&gt;</code>.
            </p>
          </div>
        </div>
      </section>
    </article>
  );
}
