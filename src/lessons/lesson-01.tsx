import { Check, Lightbulb } from "lucide-react";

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

export const lesson01Exercises: LessonExercisesByMode = {
  practice: [
    {
      id: "lesson-01-practice-intro",
      title: "Содержимое страницы-знакомства",
      description:
        "Собери небольшой HTML-фрагмент для страницы, на которой ты представляешься посетителю.",
      requirements: [
        "Добавь заголовок «Привет, я …» и замени многоточие своим именем.",
        "Ниже напиши короткое приветствие одним абзацем.",
        "Пока создай только содержимое страницы — без оформления и полного каркаса документа.",
      ],
      placeholder: "<!-- Добавь заголовок и текст для своей страницы-знакомства -->",
      solution: `<h1>Привет, я Анна</h1>
<p>Рада видеть тебя на моей странице!</p>`,
      hint: "Используй тег заголовка, например <h1>, а для текста — тег абзаца <p>. Замени многоточие в заголовке своим именем.",
      checks: [
        {
          type: "heading",
          heading: "h1",
          notContains: ["...", "привет, я …"],
          error: "Замени многоточие в заголовке своим именем.",
        },
        {
          type: "paragraphs",
          count: 1,
          minLength: 5,
          error: "Не найден тег абзаца <p> с приветственным текстом.",
        },
      ],
    },
    {
      id: "lesson-01-practice-content",
      title: "Добавь рассказ о себе",
      description:
        "Продолжи страницу-знакомство: оставь один заголовок и добавь к нему два коротких абзаца.",
      requirements: [
        "Добавь один заголовок <h1> о себе.",
        "Добавь первый абзац <p> с коротким рассказом о себе.",
        "Добавь второй абзац <p> о том, чему хочешь научиться.",
      ],
      placeholder: "<!-- Добавь заголовок и два абзаца с рассказом о себе -->",
      solution: `<h1>Обо мне</h1>
<p>Меня зовут Анна. Я начинаю изучать создание сайтов.</p>
<p>Я хочу научиться делать собственные веб-страницы.</p>`,
      hint: "Используй <h1> для заголовка и два отдельных тега <p> для текста.",
      checks: [
        { type: "heading", heading: "h1", error: "Добавь заголовок <h1> о себе." },
        {
          type: "paragraphs",
          count: 2,
          minLength: 8,
          error: "Добавь два отдельных абзаца <p> с рассказом о себе.",
        },
      ],
    },
    {
      id: "lesson-01-practice-html-role",
      title: "Собери свою мини-страницу",
      description:
        "Самостоятельно составь короткую страницу о своём увлечении из заголовка и обычного текста.",
      requirements: [
        "Придумай заголовок <h1> о своём увлечении.",
        "Добавь один абзац <p>, который рассказывает об этом увлечении.",
        "Используй только два изученных элемента: <h1> и <p>.",
      ],
      placeholder: "<!-- Напиши заголовок и абзац о своём увлечении -->",
      solution: `<h1>Мне нравится рисовать</h1>
<p>В свободное время я рисую персонажей и придумываю для них истории.</p>`,
      hint: "Сначала напиши название в <h1>, затем добавь обычный текст в <p>.",
      checks: [
        { type: "heading", heading: "h1", error: "Добавь заголовок <h1> о своём увлечении." },
        {
          type: "paragraphs",
          count: 1,
          minLength: 8,
          error: "Добавь абзац <p> о своём увлечении.",
        },
      ],
    },
  ],
  homework: [
    {
      id: "lesson-01-homework-profile",
      title: "Моя страница-знакомство",
      description:
        "Сделай фрагмент главной страницы, который поможет новому посетителю узнать о тебе.",
      requirements: [
        "Добавь главный заголовок <h1> «Обо мне».",
        "Напиши два отдельных абзаца <p>: о себе и своём увлечении.",
        "Используй только изученные элементы <h1> и <p>, без полного каркаса документа.",
      ],
      placeholder: "<!-- Напиши HTML-содержимое своей страницы-знакомства -->",
      solution: `<h1>Обо мне</h1>
<p>Меня зовут Анна, я учусь создавать веб-страницы.</p>
<p>В свободное время я люблю читать и гулять.</p>`,
    },
    {
      id: "lesson-01-homework-hobby",
      title: "Страница о любимом занятии",
      description: "Подготовь содержимое страницы о занятии, которым тебе нравится заниматься.",
      requirements: [
        "Придумай главный заголовок <h1> о любимом занятии.",
        "Напиши два абзаца <p>: расскажи о занятии и почему оно тебе нравится.",
        "Используй только изученные элементы <h1> и <p>.",
      ],
      placeholder: "<!-- Расскажи в HTML о любимом занятии -->",
      solution: `<h1>Моё любимое занятие — музыка</h1>
<p>Я часто слушаю музыку и иногда играю на гитаре.</p>
<p>Музыка помогает мне отдохнуть и поднимает настроение.</p>`,
    },
    {
      id: "lesson-01-homework-mini-page",
      title: "Мини-страница о цели",
      description:
        "Самостоятельно составь HTML-содержимое страницы о том, чему ты хочешь научиться.",
      requirements: [
        "Добавь главный заголовок <h1>, который отражает твою цель.",
        "Напиши два абзаца <p>: почему выбрал эту цель и что планируешь сделать.",
        "Используй только изученные элементы <h1> и <p>.",
      ],
      placeholder: "<!-- Создай HTML-содержимое страницы о своей цели -->",
      solution: `<h1>Моя цель — научиться программировать</h1>
<p>Я выбрал эту цель, потому что хочу создавать полезные сайты.</p>
<p>Сначала я изучу HTML, а затем перейду к CSS и JavaScript.</p>`,
    },
  ],
};
export function Lesson01Theory() {
  return (
    <article className="lesson-theory">
      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon">
            <Lightbulb className="h-4 w-4" />
          </span>
          <div>
            <span className="lesson-theory-kicker">ПЕРВОЕ ЗНАКОМСТВО</span>
            <h2>Что такое HTML?</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            <strong>HTML</strong> — язык разметки, с помощью которого описывают содержимое веб-
            страницы. Можно представить его как план: в нём указано, где находится название и где
            обычный текст.
          </p>
          <p>
            Браузер читает HTML-код и показывает его человеку как веб-страницу. В этом уроке мы
            познакомимся только с заголовком и абзацем — остальные элементы разберём позже.
          </p>
          <p>
            HTML отвечает за структуру и смысл содержимого: он помогает различать заголовки, абзацы
            и другие части документа. Браузер читает эту разметку и на её основе понимает, какую
            роль выполняет каждый фрагмент страницы.
          </p>
          <div className="lesson-theory-note">
            <Lightbulb className="h-4 w-4" />
            <p>
              Пока достаточно понять главное: HTML сообщает браузеру, какое содержимое должно быть
              на странице.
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
            <span className="lesson-theory-kicker">ПЕРВЫЕ ЭЛЕМЕНТЫ</span>
            <h2>Заголовок и абзац</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            Элементы HTML записываются с помощью тегов. Сейчас достаточно познакомиться с двумя
            тегами: <code>&lt;h1&gt;</code> обозначает главный заголовок страницы, а{" "}
            <code>&lt;p&gt;</code> — абзац обычного текста.
          </p>
          <div className="lesson-code">
            <div className="lesson-code-header">
              <span>Заголовок и текст</span>
              <span>HTML</span>
            </div>
            <pre>
              <code>{`<h1>Моя первая страница</h1>
<p>Я начинаю изучать веб-разработку.</p>`}</code>
            </pre>
          </div>
          <p>
            Браузер покажет название как заголовок, а следующую строку — как текстовый абзац.
            Закрывающий тег записывается со слешем, например <code>&lt;/p&gt;</code>. Подробно
            разбирать устройство тегов и другие элементы будем в следующих уроках.
          </p>
          <p>
            Теги дают браузеру больше информации, чем просто внешний вид текста: <code>h1</code>{" "}
            сообщает, что это главная тема страницы, а <code>p</code> отмечает самостоятельный
            абзац. Поэтому выбирай тег по назначению содержимого, а не только по тому, как он
            выглядит.
          </p>
          <div className="lesson-concept-list">
            <div>
              <code>&lt;h1&gt;</code>
              <p>Обозначает главный заголовок страницы.</p>
            </div>
            <div>
              <code>&lt;p&gt;</code>
              <p>Содержит обычный текстовый абзац.</p>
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
            <span className="lesson-theory-kicker">ПРАКТИКА</span>
            <h2>Попробуй сам</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            Сначала потренируйся написать главный заголовок <code>&lt;h1&gt;</code> и абзац{" "}
            <code>&lt;p&gt;</code>. Затем добавь ещё один абзац и составь свою короткую страницу из
            этих же двух элементов. Новые теги и оформление появятся в следующих уроках.
          </p>
          <div className="lesson-theory-takeaway">
            <strong>Что ты изучил</strong>
            <p>
              HTML описывает содержимое страницы; <code>&lt;h1&gt;</code> задаёт главный заголовок,
              а <code>&lt;p&gt;</code> — текстовый абзац.
            </p>
          </div>
        </div>
      </section>
    </article>
  );
}
