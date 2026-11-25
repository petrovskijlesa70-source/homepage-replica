import { Check, Eye, Layers3, Lightbulb } from "lucide-react";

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
      description: "Собери небольшой HTML-фрагмент для страницы, на которой ты представляешься посетителю.",
      requirements: ["Добавь заголовок «Привет, я …» и замени многоточие своим именем.", "Ниже напиши короткое приветствие одним абзацем.", "Пока создай только содержимое страницы — без оформления и полного каркаса документа."],
      placeholder: "<!-- Добавь заголовок и текст для своей страницы-знакомства -->",
      solution: `<h1>Привет, я Анна</h1>
<p>Рада видеть тебя на моей странице!</p>`,
      hint: "Используй тег заголовка, например <h1>, а для текста — тег абзаца <p>. Замени многоточие в заголовке своим именем.",
      checks: [
        { type: "heading", heading: "h1", notContains: ["...", "привет, я …"], error: "Замени многоточие в заголовке своим именем." },
        { type: "paragraphs", count: 1, minLength: 5, error: "Не найден тег абзаца <p> с приветственным текстом." },
      ],
    },
    {
      id: "lesson-01-practice-content",
      title: "Расскажи о своей странице",
      description: "Продолжи фрагмент страницы: добавь заголовок и несколько предложений о её теме.",
      requirements: ["Выбери тему страницы, например книги, спорт или музыка.", "Обозначь тему заголовком.", "Добавь два отдельных абзаца с подходящим содержимым."],
      placeholder: "<!-- Напиши HTML-содержимое страницы на выбранную тему -->",
      solution: `<h1>Мои любимые книги</h1>
<p>Я люблю читать истории о приключениях.</p>
<p>Каждая новая книга открывает для меня целый мир.</p>`,
      hint: "Начни с одного заголовка <h1>, затем добавь два отдельных блока <p>.",
      checks: [
        { type: "heading", heading: "h1", error: "Добавь заголовок <h1> с темой своей страницы." },
        { type: "paragraphs", count: 2, minLength: 8, error: "Нужно добавить два абзаца <p> с содержимым страницы." },
      ],
    },
    {
      id: "lesson-01-practice-html-role",
      title: "Только содержимое, без оформления",
      description: "Подготовь фрагмент страницы о любимом занятии. На этом уроке мы тренируем именно разметку содержимого.",
      requirements: ["Добавь один заголовок и два абзаца по теме.", "Не добавляй CSS, цвета или настройки внешнего вида.", "Не добавляй JavaScript: достаточно описать содержимое страницы."],
      placeholder: "<!-- Создай HTML-фрагмент о своём любимом занятии -->",
      solution: `<h1>Моё любимое занятие — рисование</h1>
<p>Я рисую в свободное время и придумываю новых персонажей.</p>
<p>Мне нравится пробовать разные цвета и техники.</p>`,
      hint: "Для чистого HTML-содержимого достаточно одного <h1> и двух <p>. Стили <style> и код <script> пока не нужны.",
      checks: [
        { type: "heading", heading: "h1", error: "Добавь один заголовок <h1> о своём любимом занятии." },
        { type: "paragraphs", count: 2, minLength: 8, error: "Добавь два отдельных абзаца <p> по теме занятия." },
        { type: "noCssJs", error: "В задании нужно оставить только HTML-содержимое: убери CSS и JavaScript." },
      ],
    },
  ],
  homework: [
    {
      id: "lesson-01-homework-profile",
      title: "Моя страница-знакомство",
      description: "Сделай фрагмент главной страницы, который поможет новому посетителю узнать о тебе.",
      requirements: ["Добавь заголовок «Обо мне».", "Напиши один абзац о себе и один о своём увлечении.", "Используй HTML для содержания; полный каркас документа будет темой следующего урока."],
      placeholder: "<!-- Напиши HTML-содержимое своей страницы-знакомства -->",
      solution: `<h1>Обо мне</h1>
<p>Меня зовут Анна, я учусь создавать веб-страницы.</p>
<p>В свободное время я люблю читать и гулять.</p>`,
    },
    {
      id: "lesson-01-homework-hobby",
      title: "Страница о любимом занятии",
      description: "Подготовь содержимое страницы о занятии, которым тебе нравится заниматься.",
      requirements: ["Придумай и добавь подходящий заголовок.", "Напиши два абзаца: что это за занятие и почему оно тебе нравится.", "Не добавляй стили или сценарии — здесь нужен только HTML-фрагмент."],
      placeholder: "<!-- Расскажи в HTML о любимом занятии -->",
      solution: `<h1>Моё любимое занятие — музыка</h1>
<p>Я часто слушаю музыку и иногда играю на гитаре.</p>
<p>Музыка помогает мне отдохнуть и поднимает настроение.</p>`,
    },
    {
      id: "lesson-01-homework-mini-page",
      title: "Мини-страница о цели",
      description: "Самостоятельно составь HTML-содержимое страницы о том, чему ты хочешь научиться.",
      requirements: ["Добавь заголовок, который отражает твою цель.", "Напиши два абзаца: почему выбрал эту цель и что планируешь сделать.", "Проверь, что в редакторе осталось содержимое на HTML, без CSS и JavaScript."],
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
          <span className="lesson-theory-icon"><Lightbulb className="h-4 w-4" /></span>
          <div>
            <span className="lesson-theory-kicker">ПЕРВОЕ ЗНАКОМСТВО</span>
            <h2>Что такое HTML и зачем он нужен?</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            <strong>HTML</strong> — язык разметки, с помощью которого создают содержимое веб-страниц и задают
            смысл его частей. Например, страница может состоять из заголовка, нескольких абзацев, изображения
            и ссылок. HTML помогает браузеру понять, как эти части связаны и какую роль выполняют.
          </p>
          <p>
            HTML не является языком для вычислений и сам по себе не отвечает за оформление. Его задача — описать
            содержимое и его структуру. Браузер читает HTML и на его основе показывает человеку страницу.
          </p>
          <div className="lesson-theory-note">
            <Lightbulb className="h-4 w-4" />
            <p>
              Представь сайт как книгу: HTML помогает обозначить название, главы, текст и иллюстрации, чтобы и
              браузеру, и человеку было понятно, как устроена страница.
            </p>
          </div>
        </div>
      </section>

      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon"><Eye className="h-4 w-4" /></span>
          <div>
            <span className="lesson-theory-kicker">ОТ РАЗМЕТКИ К СТРАНИЦЕ</span>
            <h2>Как браузер использует HTML</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            HTML-код — это инструкция о том, какое содержимое должно быть на странице и как оно организовано.
            Браузер читает эту инструкцию и отображает результат. Код можно представить как план, а открытую
            страницу — как готовое здание, построенное по этому плану.
          </p>
          <div className="lesson-code lesson-code-compact">
            <div className="lesson-code-header"><span>Небольшой фрагмент страницы</span><span>HTML</span></div>
            <pre><code>{`<h1>Моя первая страница</h1>
<p>Я начинаю изучать веб-разработку.</p>`}</code></pre>
          </div>
          <p>
            В этом примере уже есть содержимое для будущей страницы: название и короткий текст. Пока не нужно
            разбирать каждую часть записи отдельно — к устройству элементов и правилам их оформления мы будем
            переходить постепенно в следующих уроках.
          </p>
        </div>
      </section>

      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon"><Layers3 className="h-4 w-4" /></span>
          <div>
            <span className="lesson-theory-kicker">ТРИ ЧАСТИ ВЕБ-СТРАНИЦЫ</span>
            <h2>HTML, CSS и JavaScript</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            Современный сайт часто создают с помощью нескольких технологий. У каждой своя задача, и вместе они
            помогают превратить содержимое в удобную интерактивную страницу.
          </p>
          <div className="lesson-concept-list">
            <div><code>HTML</code><p>Определяет содержимое страницы и его смысловую структуру.</p></div>
            <div><code>CSS</code><p>Отвечает за внешний вид: цвета, размеры, расположение и адаптацию к экрану.</p></div>
            <div><code>JavaScript</code><p>Добавляет поведение и реакцию на действия пользователя.</p></div>
          </div>
          <div className="lesson-theory-note lesson-theory-note-muted">
            <Lightbulb className="h-4 w-4" />
            <p>
              Можно сравнить сайт с театром: HTML задаёт сцену и роли, CSS отвечает за декорации, а JavaScript
              помогает действию меняться в ответ на события.
            </p>
          </div>
        </div>
      </section>

      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon"><Check className="h-4 w-4" /></span>
          <div>
            <span className="lesson-theory-kicker">ЧТО ВАЖНО ЗАПОМНИТЬ</span>
            <h2>Твоя первая цель</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            На этом этапе не нужно запоминать все обозначения и правила HTML. Достаточно понять главную идею:
            HTML описывает содержимое страницы, браузер показывает его человеку, а CSS и JavaScript дополняют
            структуру оформлением и поведением.
          </p>
          <p>
            В заданиях ниже ты попробуешь добавить на страницу заголовок и текст, а затем собрать из них простой
            фрагмент. Начинай с условия, меняй пример под себя и смотри, как постепенно получается содержимое
            собственной веб-страницы.
          </p>
          <div className="lesson-theory-takeaway">
            <strong>После урока ты должен понимать</strong>
            <p>
              Что такое HTML, какую роль он выполняет на сайте и чем его задача отличается от CSS и JavaScript.
              Подробный шаблон целого HTML-документа разберём в следующем уроке.
            </p>
          </div>
        </div>
      </section>
    </article>
  );
}
