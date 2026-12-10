import { AlignLeft, Check, Heading, Lightbulb } from "lucide-react";
import type { LessonExercise } from "../features/practice/model/exercise";

type LessonExercisesByMode = Record<"practice" | "homework", LessonExercise[]>;

export const lesson04Exercises: LessonExercisesByMode = {
  practice: [
    {
      id: "lesson-04-practice-heading-levels",
      title: "Выбери уровень заголовка",
      description:
        "Заголовок страницы обозначает её главную тему, а заголовок второго уровня — отдельную тему внутри страницы.",
      requirements: [
        "Добавь главный заголовок <h1> о своём увлечении.",
        "Добавь подзаголовок <h2> с названием одного раздела.",
        "Напиши под подзаголовком абзац <p> с описанием.",
      ],
      placeholder: "<!-- Добавь h1, затем h2 и абзац -->",
      solution: `<h1>Моё увлечение — музыка</h1>
<h2>Что я слушаю</h2>
<p>Мне нравится открывать новые группы и исполнителей.</p>`,
      hint: "Для главной темы используй <h1>, для раздела внутри неё — <h2>.",
      checks: [
        { type: "heading", heading: "h1", error: "Добавь главный заголовок <h1>." },
        { type: "element", selector: "h2", error: "Добавь заголовок раздела <h2>." },
        { type: "paragraphs", count: 1, minLength: 8, error: "Добавь абзац с описанием." },
      ],
    },
    {
      id: "lesson-04-practice-subsections",
      title: "Раздели тему на части",
      description:
        "Если внутри раздела есть несколько подтем, отметь их заголовками третьего уровня <h3>.",
      requirements: [
        "Добавь заголовок страницы <h1>.",
        "Добавь заголовок раздела <h2>.",
        "Добавь два заголовка <h3> и по абзацу под каждым.",
      ],
      placeholder: "<!-- Собери иерархию h1, h2, два h3 и два абзаца -->",
      solution: `<h1>Мой сад</h1>
<h2>Растения</h2>
<h3>Цветы</h3>
<p>Весной в саду расцветают тюльпаны.</p>
<h3>Деревья</h3>
<p>Летом в тени яблони приятно отдыхать.</p>`,
      hint: "Заголовки <h3> обозначают подтемы внутри раздела с <h2>.",
      checks: [
        { type: "heading", heading: "h1", error: "Добавь главный заголовок <h1>." },
        { type: "element", selector: "h2", error: "Добавь заголовок раздела <h2>." },
        { type: "element", selector: "h3", count: 2, error: "Добавь два подзаголовка <h3>." },
        { type: "paragraphs", count: 2, minLength: 8, error: "Добавь два абзаца описания." },
      ],
    },
    {
      id: "lesson-04-practice-article",
      title: "Собери небольшую статью",
      description:
        "Объедини уровни заголовков и абзацы в короткую страницу с главной темой и двумя разделами.",
      requirements: [
        "Добавь один главный заголовок <h1>.",
        "Добавь два заголовка разделов <h2>.",
        "Под каждым разделом напиши отдельный абзац <p>.",
      ],
      placeholder: "<!-- Напиши h1, два h2 и два абзаца -->",
      solution: `<h1>Прогулка по городу</h1>
<h2>Утренние улицы</h2>
<p>Утром город только начинает просыпаться.</p>
<h2>Вечерние огни</h2>
<p>Вечером витрины и фонари освещают улицы.</p>`,
      hint: "Заголовок <h1> — тема всей страницы, каждый <h2> начинает отдельный раздел.",
      checks: [
        { type: "heading", heading: "h1", error: "Добавь название статьи в <h1>." },
        { type: "element", selector: "h2", count: 2, error: "Добавь два заголовка разделов <h2>." },
        {
          type: "paragraphs",
          count: 2,
          minLength: 8,
          error: "Добавь по абзацу к каждому разделу.",
        },
      ],
    },
  ],
  homework: [
    {
      id: "lesson-04-homework-profile",
      title: "Страница о себе",
      description: "Разбей рассказ о себе на главную тему и несколько понятных разделов.",
      requirements: [
        "Добавь один заголовок <h1>.",
        "Добавь два заголовка <h2> для разделов.",
        "Под каждым заголовком раздела напиши абзац <p>.",
      ],
      placeholder: "<!-- Напиши страницу о себе с двумя разделами -->",
      solution: `<h1>Обо мне</h1>
<h2>Мои интересы</h2>
<p>Я люблю читать и гулять на природе.</p>
<h2>Чему я учусь</h2>
<p>Сейчас я изучаю основы HTML.</p>`,
    },
    {
      id: "lesson-04-homework-hobby",
      title: "Моя любимая тема",
      description: "Составь небольшую страницу о хобби с разделом и двумя подтемами.",
      requirements: [
        "Добавь один заголовок <h1> и один заголовок <h2>.",
        "Добавь два подзаголовка <h3>.",
        "Напиши отдельный абзац <p> для каждой подтемы.",
      ],
      placeholder: "<!-- Расскажи о хобби и его двух сторонах -->",
      solution: `<h1>Моё хобби — фотография</h1>
<h2>Что я снимаю</h2>
<h3>Природа</h3>
<p>Мне нравится фотографировать лес и море.</p>
<h3>Город</h3>
<p>В городе я ищу интересные детали и здания.</p>`,
    },
    {
      id: "lesson-04-homework-article",
      title: "Мини-статья с разделами",
      description: "Самостоятельно придумай тему статьи и оформи её заголовками и абзацами.",
      requirements: [
        "Добавь главный заголовок <h1>.",
        "Добавь два заголовка разделов <h2>.",
        "Под каждым разделом напиши абзац с пояснением.",
      ],
      placeholder: "<!-- Создай мини-статью с двумя разделами -->",
      solution: `<h1>Как я учусь новому</h1>
<h2>Сначала изучаю</h2>
<p>Я читаю объяснения и разбираю примеры.</p>
<h2>Затем практикуюсь</h2>
<p>Я выполняю задания и пробую свои идеи.</p>`,
    },
  ],
};

export function Lesson04Theory() {
  return (
    <article className="lesson-theory">
      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon">
            <Heading className="h-4 w-4" />
          </span>
          <div>
            <span className="lesson-theory-kicker">ЗАГОЛОВКИ СТРАНИЦЫ</span>
            <h2>Уровни заголовков</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            Заголовок помогает понять, о чём страница или её часть. Для главной темы используют{" "}
            <code>&lt;h1&gt;</code>, для раздела внутри страницы — <code>&lt;h2&gt;</code>.
          </p>
          <div className="lesson-code">
            <div className="lesson-code-header">
              <span>Страница и раздел</span>
              <span>HTML</span>
            </div>
            <pre>
              <code>{`<h1>Мой город</h1>
<h2>Любимые места</h2>
<p>Я часто гуляю в парке.</p>`}</code>
            </pre>
          </div>
          <p>
            Заголовок <code>&lt;h1&gt;</code> задаёт тему всей страницы, а <code>&lt;h2&gt;</code>{" "}
            начинает раздел внутри неё. Выбирай уровень по смыслу, а не для изменения размера
            текста.
          </p>
          <p>
            На странице может быть несколько разделов второго уровня, если у них одинаковая
            важность. Обычно у страницы есть один основной <code>h1</code>, который кратко
            обозначает её тему; заголовки разделов помогают читателю быстро найти нужную часть.
          </p>
        </div>
      </section>

      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon">
            <AlignLeft className="h-4 w-4" />
          </span>
          <div>
            <span className="lesson-theory-kicker">СТРУКТУРА РАЗДЕЛОВ</span>
            <h2>Подзаголовки и абзацы</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            Если у раздела есть отдельные подтемы, для них подойдут заголовки{" "}
            <code>&lt;h3&gt;</code>. После заголовка размещают абзац <code>&lt;p&gt;</code> с
            поясняющим текстом.
          </p>
          <div className="lesson-code lesson-code-compact">
            <div className="lesson-code-header">
              <span>Раздел с подтемами</span>
              <span>HTML</span>
            </div>
            <pre>
              <code>{`<h2>Мои питомцы</h2>
<h3>Кот</h3>
<p>Кот любит спать на подоконнике.</p>
<h3>Собака</h3>
<p>Собака обожает прогулки.</p>`}</code>
            </pre>
          </div>
          <div className="lesson-theory-note">
            <Lightbulb className="h-4 w-4" />
            <p>
              Сохраняй порядок: <code>h1</code> — тема страницы, <code>h2</code> — раздел,{" "}
              <code>h3</code> — подтема. В практике используем только заголовки <code>h1</code>,{" "}
              <code>h2</code>, <code>h3</code> и абзацы <code>p</code>.
            </p>
          </div>
          <p>
            Иерархию полезно представлять как план: сначала тема, затем крупные разделы, затем
            подпункты. Не переходи от <code>h2</code> сразу к <code>h4</code>, если между ними нет
            отдельного подраздела <code>h3</code>: важна логика структуры, а не размер букв.
          </p>
          <div className="lesson-concept-list">
            <div>
              <code>&lt;h1&gt;</code>
              <p>Главная тема всей страницы.</p>
            </div>
            <div>
              <code>&lt;h2&gt;</code>
              <p>Самостоятельный раздел внутри страницы.</p>
            </div>
            <div>
              <code>&lt;h3&gt;</code>
              <p>Подтема внутри раздела.</p>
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
            <span className="lesson-theory-kicker">ГЛАВНОЕ</span>
            <h2>Заголовок — это смысл</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <div className="lesson-theory-takeaway">
            <strong>Запомни</strong>
            <p>
              Уровень заголовка выбирают по смыслу и вложенности, а не по размеру текста. Начинай с
              <code> h1</code>, затем используй <code>h2</code> и <code>h3</code> по порядку.
            </p>
          </div>
        </div>
      </section>
    </article>
  );
}
