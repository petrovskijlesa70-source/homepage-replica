import { Check, Code2, Lightbulb, Tags } from "lucide-react";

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
  | { type: "element"; selector: string; count?: number; error: string }
  | { type: "attribute"; selector: string; name: string; value?: string; error: string };

type LessonExercisesByMode = Record<"practice" | "homework", LessonExercise[]>;

export const lesson03Exercises: LessonExercisesByMode = {
  practice: [
    {
      id: "lesson-03-practice-attribute",
      title: "Добавь атрибут к абзацу",
      description:
        "У элемента может быть атрибут — дополнительная настройка внутри открывающего тега. Добавь подсказку к абзацу с помощью атрибута title.",
      requirements: [
        "Напиши один абзац с помощью тега <p>.",
        "В открывающий тег <p> добавь атрибут title с короткой подсказкой.",
        "Оставь текст подсказки в кавычках.",
      ],
      placeholder: '<p title="Подсказка">Текст абзаца</p>',
      solution: '<p title="Я изучаю HTML">Сегодня я узнал, что такое атрибуты.</p>',
      hint: 'Атрибут записывается внутри открывающего тега: <p title="текст">.',
      checks: [
        { type: "paragraphs", count: 1, minLength: 8, error: "Добавь абзац <p> с текстом." },
        {
          type: "attribute",
          selector: "p",
          name: "title",
          error: "Добавь атрибут title внутрь открывающего тега <p>.",
        },
      ],
    },
    {
      id: "lesson-03-practice-emphasis",
      title: "Выдели важные слова",
      description:
        "Теги <strong> и <em> помогают отметить смысловые акценты прямо внутри текста абзаца.",
      requirements: [
        "Создай один абзац <p> с обычным текстом.",
        "Обозначь важное слово тегами <strong> и </strong>.",
        "Обозначь слово с интонационным акцентом тегами <em> и </em>.",
      ],
      placeholder: "<p>Мне <strong>важно</strong> учиться и <em>практиковаться</em>.</p>",
      solution: "<p>Мне <strong>интересно</strong> изучать HTML и <em>создавать</em> страницы.</p>",
      hint: "Вложи выделяемые слова внутрь парных тегов <strong>...</strong> и <em>...</em>.",
      checks: [
        { type: "paragraphs", count: 1, minLength: 8, error: "Добавь абзац <p> с предложением." },
        { type: "element", selector: "strong", error: "Выдели важное слово тегом <strong>." },
        { type: "element", selector: "em", error: "Добавь смысловой акцент с помощью <em>." },
      ],
    },
    {
      id: "lesson-03-practice-mini-page",
      title: "Собери страницу с акцентами",
      description:
        "Используй знакомые элементы и новые теги вместе, чтобы оформить короткий рассказ об обучении.",
      requirements: [
        "Добавь заголовок <h1> и один абзац <p>.",
        "Внутри абзаца выдели важное слово тегом <strong>.",
        "Добавь к абзацу атрибут title с короткой подсказкой.",
      ],
      placeholder:
        '<h1>Мой путь в HTML</h1>\n<p title="Продолжай учиться">Я делаю <strong>первые шаги</strong>.</p>',
      solution:
        '<h1>Мой путь в HTML</h1>\n<p title="Продолжай учиться">Я делаю <strong>первые шаги</strong> в создании сайтов.</p>',
      hint: "Атрибут title пишется в открывающем <p>, а <strong>...</strong> оборачивает важные слова.",
      checks: [
        { type: "heading", heading: "h1", error: "Добавь заголовок <h1>." },
        { type: "paragraphs", count: 1, minLength: 8, error: "Добавь абзац с рассказом." },
        { type: "attribute", selector: "p", name: "title", error: "Добавь атрибут title к <p>." },
        { type: "element", selector: "strong", error: "Выдели важные слова тегом <strong>." },
      ],
    },
  ],
  homework: [
    {
      id: "lesson-03-homework-profile",
      title: "Профиль с подсказкой",
      description: "Создай короткий фрагмент профиля, используя изученные теги и атрибут title.",
      requirements: [
        "Добавь заголовок <h1> о себе.",
        "Добавь абзац <p> с атрибутом title.",
        "Выдели своё увлечение тегом <strong>.",
      ],
      placeholder:
        '<h1>Обо мне</h1>\n<p title="Моё увлечение">Я люблю <strong>читать</strong>.</p>',
      solution: '<h1>Обо мне</h1>\n<p title="Моё увлечение">Я люблю <strong>читать</strong>.</p>',
    },
    {
      id: "lesson-03-homework-day",
      title: "Мой учебный день",
      description: "Расскажи о том, как проходит твоё обучение, и добавь смысловой акцент.",
      requirements: [
        "Добавь заголовок <h1> «Мой учебный день».",
        "Напиши абзац <p> с атрибутом title.",
        "Используй <strong> для важного слова и <em> для интонационного акцента.",
      ],
      placeholder:
        '<h1>Мой учебный день</h1>\n<p title="Мой план">Я <strong>учу</strong> HTML и <em>практикуюсь</em>.</p>',
      solution:
        '<h1>Мой учебный день</h1>\n<p title="Мой план">Я <strong>учу</strong> HTML и <em>практикуюсь</em> каждый день.</p>',
    },
    {
      id: "lesson-03-homework-page",
      title: "Мини-страница о цели",
      description: "Самостоятельно собери фрагмент страницы о своей цели в обучении.",
      requirements: [
        "Добавь заголовок <h1> о своей цели.",
        "Напиши два отдельных абзаца <p>, и хотя бы к одному добавь title.",
        "Используй <strong> или <em>, чтобы выделить часть текста.",
      ],
      placeholder:
        '<h1>Моя цель</h1>\n<p title="Почему это важно">Я хочу <strong>создавать сайты</strong>.</p>\n<p>Я буду <em>учиться постепенно</em>.</p>',
      solution:
        '<h1>Моя цель</h1>\n<p title="Почему это важно">Я хочу <strong>создавать сайты</strong>.</p>\n<p>Я буду <em>учиться постепенно</em>.</p>',
    },
  ],
};

export function Lesson03Theory() {
  return (
    <article className="lesson-theory">
      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon">
            <Tags className="h-4 w-4" />
          </span>
          <div>
            <span className="lesson-theory-kicker">УСТРОЙСТВО HTML-ЭЛЕМЕНТА</span>
            <h2>Открывающий и закрывающий теги</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            Во втором уроке мы собрали основу документа. Теперь рассмотрим, как устроены элементы
            внутри него. У многих элементов есть открывающий тег, содержимое и закрывающий тег.
          </p>
          <div className="lesson-code">
            <div className="lesson-code-header">
              <span>Части элемента</span>
              <span>HTML</span>
            </div>
            <pre>
              <code>{`<p>Текст абзаца</p>
 ↑                 ↑
открывающий     закрывающий`}</code>
            </pre>
          </div>
          <p>
            Закрывающий тег похож на открывающий, но перед именем стоит косая черта. Содержимое
            элемента находится между ними. Заголовок <code>&lt;h1&gt;</code> и абзац{" "}
            <code>&lt;p&gt;</code> из первого урока устроены так же.
          </p>
          <div className="lesson-theory-note">
            <Lightbulb className="h-4 w-4" />
            <p>
              Не у каждого элемента есть закрывающий тег. Такие специальные случаи рассмотрим
              отдельно, а пока потренируемся на парных тегах.
            </p>
          </div>
        </div>
      </section>

      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon">
            <Code2 className="h-4 w-4" />
          </span>
          <div>
            <span className="lesson-theory-kicker">ДОПОЛНИТЕЛЬНЫЕ НАСТРОЙКИ</span>
            <h2>Что такое атрибут</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            Атрибут добавляет элементу дополнительную информацию или настройку. Его записывают
            внутри открывающего тега: указывают имя, знак равенства и значение в кавычках.
          </p>
          <div className="lesson-code lesson-code-compact">
            <div className="lesson-code-header">
              <span>Абзац с подсказкой</span>
              <span>HTML</span>
            </div>
            <pre>
              <code>{`<p title="Короткая подсказка">Текст абзаца</p>`}</code>
            </pre>
          </div>
          <p>
            Здесь <code>title</code> — имя атрибута, а текст в кавычках — его значение. Атрибут не
            заменяет содержимое между тегами и не меняет структуру документа.
          </p>
          <p>
            У одного элемента может быть несколько атрибутов: каждый записывают в открывающем теге
            через пробел. Значения обычно заключают в кавычки, чтобы браузер точно определил, где
            они начинаются и заканчиваются. Порядок атрибутов не влияет на результат.
          </p>
          <div className="lesson-concept-list">
            <div>
              <code>title</code>
              <p>Имя атрибута, которое сообщает, какую настройку задаём.</p>
            </div>
            <div>
              <code>"Короткая подсказка"</code>
              <p>Значение атрибута, записанное в кавычках.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon">
            <Check className="h-4 w-4" />
          </span>
          <div>
            <span className="lesson-theory-kicker">ТЕКСТОВЫЙ АКЦЕНТ</span>
            <h2>Теги strong и em</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            Иногда внутри абзаца нужно выделить часть текста. Тег <code>&lt;strong&gt;</code>{" "}
            обозначает важное содержание, а <code>&lt;em&gt;</code> — смысловой или интонационный
            акцент.
          </p>
          <div className="lesson-code lesson-code-compact">
            <div className="lesson-code-header">
              <span>Акцент внутри абзаца</span>
              <span>HTML</span>
            </div>
            <pre>
              <code>{`<p>Это <strong>важное</strong> слово и <em>акцент</em>.</p>`}</code>
            </pre>
          </div>
          <p>
            Эти элементы располагаются внутри текста абзаца и тоже обрамляют содержимое открывающим
            и закрывающим тегами. В практике используем только то, что разобрали здесь: парные теги,
            атрибут <code>title</code>, <code>strong</code> и <code>em</code>.
          </p>
          <p>
            Элементы выделения можно вкладывать в абзац, потому что они относятся к его тексту.
            Закрывай вложенные теги в обратном порядке: сначала тот, который открыл последним. Так
            структура остаётся понятной браузеру и другим инструментам.
          </p>
          <div className="lesson-theory-takeaway">
            <strong>Запомни</strong>
            <p>
              <code>strong</code> отмечает важное содержание, а <code>em</code> — смысловой или
              интонационный акцент. Оба элемента содержат текст между парными тегами.
            </p>
          </div>
        </div>
      </section>
    </article>
  );
}
