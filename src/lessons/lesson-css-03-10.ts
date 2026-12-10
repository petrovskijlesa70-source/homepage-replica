import type { LessonExercise } from "../features/practice/model/exercise";

type LessonExercisesByMode = Record<"practice" | "homework", LessonExercise[]>;
type CssRule = { selector: string; property: string; value: string };
type ExerciseSpec = {
  title: string;
  description: string;
  pageTitle: string;
  heading: string;
  paragraph: string;
  note: string;
  rules: CssRule[];
  mediaRule?: CssRule;
};
type TheorySection = { title: string; text: string; code: string; takeaway: string };
type CssLesson = {
  id: string;
  title: string;
  theory: TheorySection[];
  practice: ExerciseSpec[];
  homework: ExerciseSpec[];
};

const responsiveMediaQuery = "(max-width: 600px)";

const fullPageChecks = (pageTitle: string, rules: CssRule[]) => [
  { type: "doctype" as const, error: "Добавь <!doctype html>." },
  { type: "rootLang" as const, lang: "ru", error: 'Укажи lang="ru" у <html>.' },
  { type: "headBody" as const, error: "Добавь разделы <head> и <body>." },
  { type: "metaCharset" as const, error: "Добавь meta charset в <head>." },
  { type: "metaViewport" as const, error: "Добавь meta viewport для настройки области просмотра." },
  { type: "element" as const, selector: "style", error: "Добавь блок <style>." },
  { type: "title" as const, text: pageTitle, error: `Добавь title «${pageTitle}».` },
  { type: "heading" as const, heading: "h1" as const, error: "Добавь главный заголовок <h1>." },
  { type: "element" as const, selector: "h2", error: "Добавь подзаголовок <h2>." },
  { type: "paragraphs" as const, count: 2, minLength: 8, error: "Добавь два текстовых абзаца." },
  ...rules.map((rule) => ({
    type: "styleRule" as const,
    ...rule,
    error: `Добавь правило ${rule.selector} с ${rule.property}: ${rule.value}.`,
  })),
];

function createExercise(spec: ExerciseSpec, id: string): LessonExercise {
  const css = spec.rules
    .map((rule) => `${rule.selector} {\n  ${rule.property}: ${rule.value};\n}`)
    .join("\n\n");
  const mediaCss = spec.mediaRule
    ? `\n\n@media ${responsiveMediaQuery} {\n  ${spec.mediaRule.selector} {\n    ${spec.mediaRule.property}: ${spec.mediaRule.value};\n  }\n}`
    : "";
  const html = `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${spec.pageTitle}</title>
    <style>
${css}${mediaCss}
    </style>
  </head>
  <body>
    <main class="layout">
      <h1 id="page-title">${spec.pageTitle}</h1>
      <section class="card">
        <h2>${spec.heading}</h2>
        <p>${spec.paragraph}</p>
        <p class="note">${spec.note}</p>
        <div class="items">
          <article class="item">Первый элемент</article>
          <article class="item">Второй элемент</article>
        </div>
      </section>
    </main>
  </body>
</html>`;

  return {
    id,
    title: spec.title,
    description: spec.description,
    requirements: [
      `Создай полный HTML-документ для страницы «${spec.pageTitle}».`,
      "Добавь в <head> title, meta charset, meta viewport и элемент <style>.",
      `Добавь заголовки, описание и заметку: «${spec.note}».`,
      ...spec.rules.map(
        (rule) => `Создай CSS-правило ${rule.selector} и задай ${rule.property}: ${rule.value}.`,
      ),
      ...(spec.mediaRule
        ? [
            `Добавь внутри @media ${responsiveMediaQuery} правило ${spec.mediaRule.selector} и задай ${spec.mediaRule.property}: ${spec.mediaRule.value}.`,
          ]
        : []),
    ],
    placeholder: "<!-- Собери HTML-страницу и добавь CSS-оформление по заданию -->",
    solution: html,
    hint: "Сначала найди нужный элемент в HTML, затем выбери его селектором и добавь свойство со значением.",
    checks: [
      ...fullPageChecks(spec.pageTitle, spec.rules),
      ...(spec.mediaRule
        ? [
            {
              type: "styleRule" as const,
              ...spec.mediaRule,
              mediaQuery: responsiveMediaQuery,
              error: `Добавь внутри @media ${responsiveMediaQuery} правило ${spec.mediaRule.selector} с ${spec.mediaRule.property}: ${spec.mediaRule.value}.`,
            },
          ]
        : []),
    ],
  };
}

function createLessonExercises(lesson: CssLesson): LessonExercisesByMode {
  return {
    practice: lesson.practice.map((spec, index) =>
      createExercise(spec, `${lesson.id}-practice-${index + 1}`),
    ),
    homework: lesson.homework.map((spec, index) =>
      createExercise(spec, `${lesson.id}-homework-${index + 1}`),
    ),
  };
}

export const cssLessons: Record<string, CssLesson> = {
  "css-cascade": {
    id: "css-cascade",
    title: "Каскад и наследование",
    theory: [
      {
        title: "Как браузер выбирает стиль",
        text: "Каскад — порядок, по которому браузер определяет итоговое значение свойства, если подходят несколько правил. На результат влияют источник и важность объявления, специфичность селектора и порядок правил в таблице стилей.",
        code: `p { color: teal; }
.notice { color: darkorange; }
#featured { color: crimson; }`,
        takeaway:
          "При одинаковой важности более специфичный селектор обычно выигрывает. Если специфичность равна, применяется правило, которое записано позже.",
      },
      {
        title: "Специфичность селектора",
        text: "Селектор по тегу имеет небольшую специфичность, класс — более высокую, а id — ещё более высокую. Поэтому одно и то же свойство может быть задано несколькими правилами, а итоговый цвет определяется их приоритетом.",
        code: `p { color: teal; }
.notice { color: darkorange; }
#featured { color: crimson; }`,
        takeaway:
          "Не повышай приоритет без необходимости: классы обычно проще переиспользовать, чем id.",
      },
      {
        title: "Наследование свойств",
        text: "Некоторые свойства, например color и font-family, могут наследоваться от родителя к потомкам. Свойства вроде margin и border обычно не наследуются: их задают непосредственно нужному элементу.",
        code: `body {
  color: #333;
  font-family: Arial, sans-serif;
}

.notice {
  color: darkorange;
}`,
        takeaway:
          "Начинай с общих свойств на родительском элементе и добавляй отдельное правило только там, где нужен другой вид.",
      },
    ],
    practice: [
      {
        title: "Проследи наследование цвета",
        description: "Задай цвет всему документу и отдельный цвет заметке.",
        pageTitle: "Цвет текста",
        heading: "Наследование",
        paragraph: "Этот абзац получает цвет от элемента body.",
        note: "У этой заметки свой цвет.",
        rules: [
          { selector: "body", property: "color", value: "#34495e" },
          { selector: ".note", property: "color", value: "crimson" },
        ],
      },
      {
        title: "Сравни селекторы",
        description: "Добавь правила для тега и класса, чтобы класс задавал особое оформление.",
        pageTitle: "Специфичность",
        heading: "Обычный текст",
        paragraph: "Обычный абзац страницы.",
        note: "Выделенная заметка получает отдельный цвет.",
        rules: [
          { selector: "p", property: "color", value: "teal" },
          { selector: ".note", property: "color", value: "darkorange" },
        ],
      },
      {
        title: "Переопредели стиль по id",
        description: "Задай общие цвета, затем отдельный цвет заголовку страницы через id.",
        pageTitle: "Итог каскада",
        heading: "Общие стили",
        paragraph: "Абзац наследует цвет от body.",
        note: "Эта заметка оформляется своим классом.",
        rules: [
          { selector: "body", property: "color", value: "#444" },
          { selector: ".note", property: "color", value: "seagreen" },
          { selector: "#page-title", property: "color", value: "navy" },
        ],
      },
    ],
    homework: [
      {
        title: "Оформи страницу заметок",
        description: "Используй наследуемое семейство шрифта и свой цвет для заметки.",
        pageTitle: "Заметки",
        heading: "Моя тема",
        paragraph: "Основной текст наследует выбранный шрифт.",
        note: "Важная мысль выделена отдельно.",
        rules: [
          { selector: "body", property: "font-family", value: "Arial" },
          { selector: ".note", property: "color", value: "purple" },
        ],
      },
      {
        title: "Настрой приоритет заголовка",
        description: "Задай цвет тексту страницы и отдельный цвет главному заголовку.",
        pageTitle: "Книжный клуб",
        heading: "Новая встреча",
        paragraph: "Объявление о следующей встрече клуба.",
        note: "Прочитай выбранную главу заранее.",
        rules: [
          { selector: "body", property: "color", value: "#555" },
          { selector: "#page-title", property: "color", value: "darkgreen" },
        ],
      },
      {
        title: "Собери каскад правил",
        description: "Сочетай общий стиль, класс и уникальный id в одной странице.",
        pageTitle: "Мой план",
        heading: "На этой неделе",
        paragraph: "План состоит из нескольких полезных дел.",
        note: "Не забудь оставить время для отдыха.",
        rules: [
          { selector: "p", property: "color", value: "slategray" },
          { selector: ".note", property: "background-color", value: "#fff2cc" },
          { selector: "#page-title", property: "color", value: "royalblue" },
        ],
      },
    ],
  },
  "css-colors": {
    id: "css-colors",
    title: "Цвета и фон",
    theory: [
      {
        title: "Цвет текста",
        text: "Свойство color задаёт цвет текста. Цвет можно записать именем, шестнадцатеричным кодом или функцией rgb(). HEX-код начинается с решётки и обычно содержит по две цифры для красного, зелёного и синего каналов.",
        code: `h1 { color: royalblue; }
.note { color: #2f4f4f; }
p { color: rgb(70, 80, 90); }`,
        takeaway:
          "Выбирай запись, которую легко читать и поддерживать; HEX удобен для точных цветов палитры.",
      },
      {
        title: "Фон элемента",
        text: "Свойство background-color задаёт сплошной фон элемента. Фон может быть у всей страницы, карточки или небольшой заметки. Для текста и фона важно подбирать контраст, чтобы содержание оставалось читаемым.",
        code: `body {
  background-color: #f4f7fb;
}

.card {
  background-color: white;
}`,
        takeaway: "Проверяй, что текст хорошо различим на выбранном фоне.",
      },
      {
        title: "Цвет и прозрачность",
        text: "Функция rgb(red, green, blue) принимает значения каналов от 0 до 255. Запись rgba() дополнительно задаёт прозрачность от 0 до 1. Полупрозрачные фоны позволяют видеть содержимое под ними.",
        code: `.overlay {
  background-color: rgba(20, 40, 80, 0.5);
}`,
        takeaway:
          "Для начала используй понятные именованные цвета или HEX, а rgba() применяй, когда нужна прозрачность.",
      },
    ],
    practice: [
      {
        title: "Выбери цвет заголовка",
        description: "Задай главный заголовок именованным CSS-цветом.",
        pageTitle: "Цветовая палитра",
        heading: "Морские оттенки",
        paragraph: "Для заголовка используется имя цвета.",
        note: "Выбери цвет с хорошим контрастом.",
        rules: [{ selector: "h1", property: "color", value: "royalblue" }],
      },
      {
        title: "Добавь цветной фон",
        description: "Оформи фон карточки с помощью HEX-кода.",
        pageTitle: "Цвет карточки",
        heading: "Тёплый фон",
        paragraph: "Карточка выделена светлым фоном.",
        note: "HEX-код начинается с символа #.",
        rules: [{ selector: ".card", property: "background-color", value: "#fff2cc" }],
      },
      {
        title: "Сочетай текст и фон",
        description: "Задай цвет основному тексту и отдельный фон заметке.",
        pageTitle: "Контраст",
        heading: "Читаемый текст",
        paragraph: "Тёмный текст хорошо заметен на светлом фоне.",
        note: "Цвета должны помогать читать страницу.",
        rules: [
          { selector: "body", property: "color", value: "#243447" },
          { selector: ".note", property: "background-color", value: "lightyellow" },
        ],
      },
    ],
    homework: [
      {
        title: "Оформи страницу о природе",
        description: "Подбери именованный цвет для заголовка и цвет фона страницы.",
        pageTitle: "Природа рядом",
        heading: "Лесная прогулка",
        paragraph: "На прогулке можно заметить много интересного.",
        note: "Береги природу и не оставляй мусор.",
        rules: [
          { selector: "h1", property: "color", value: "forestgreen" },
          { selector: "body", property: "background-color", value: "#f0f8f0" },
        ],
      },
      {
        title: "Создай контрастную заметку",
        description: "Используй HEX для текста и rgb для фона заметки.",
        pageTitle: "Важная заметка",
        heading: "Не забудь",
        paragraph: "Цвета можно задавать разными способами.",
        note: "Подготовь материалы к занятию.",
        rules: [
          { selector: ".note", property: "color", value: "#4b2e83" },
          { selector: ".card", property: "background-color", value: "rgb(240, 248, 255)" },
        ],
      },
      {
        title: "Собери цветовую тему",
        description: "Задай цвет текста страницы, фон карточки и акцентный цвет заголовка.",
        pageTitle: "Цветовая тема",
        heading: "Новая коллекция",
        paragraph: "Три согласованных оттенка создают цельный вид.",
        note: "Сохрани достаточную контрастность.",
        rules: [
          { selector: "body", property: "color", value: "#333333" },
          { selector: ".card", property: "background-color", value: "#f5f0ff" },
          { selector: "#page-title", property: "color", value: "indigo" },
        ],
      },
    ],
  },
  "css-typography": {
    id: "css-typography",
    title: "Текст и шрифты",
    theory: [
      {
        title: "Семейство и размер шрифта",
        text: "Свойство font-family выбирает гарнитуру. Обычно указывают запасное семейство: если первый шрифт недоступен, браузер использует следующий. Размер текста задаёт font-size, например в пикселях или относительных единицах.",
        code: `body {
  font-family: Arial, sans-serif;
}

h1 {
  font-size: 32px;
}`,
        takeaway:
          "Добавляй запасное семейство шрифта, чтобы оформление оставалось предсказуемым на разных устройствах.",
      },
      {
        title: "Интервалы и выравнивание",
        text: "Свойство line-height задаёт высоту строки и влияет на удобство чтения длинного текста. Свойство text-align выравнивает текст по левому или правому краю, по центру либо по ширине.",
        code: `p {
  line-height: 1.6;
  text-align: left;
}`,
        takeaway: "Для основного текста часто удобно использовать line-height около 1.5–1.7.",
      },
      {
        title: "Начертание и оформление",
        text: "Свойство font-weight управляет насыщенностью шрифта, а font-style позволяет выбрать обычное или курсивное начертание. Для декоративных изменений текста есть text-decoration, например подчёркивание.",
        code: `.note {
  font-weight: bold;
  font-style: italic;
}`,
        takeaway:
          "Не полагайся только на цвет: размер, насыщенность и интервалы помогают выстроить иерархию текста.",
      },
    ],
    practice: [
      {
        title: "Выбери семейство шрифта",
        description: "Укажи для всей страницы шрифт с запасным sans-serif.",
        pageTitle: "Шрифты страницы",
        heading: "Чёткий текст",
        paragraph: "Семейство шрифта задаётся свойством font-family.",
        note: "Arial — распространённый системный шрифт.",
        rules: [{ selector: "body", property: "font-family", value: "Arial, sans-serif" }],
      },
      {
        title: "Настрой размер и высоту строки",
        description: "Сделай текст заметки крупнее и удобнее для чтения.",
        pageTitle: "Размер текста",
        heading: "Удобное чтение",
        paragraph: "Размер и высота строки помогают читать длинный текст.",
        note: "Не делай строки слишком плотными.",
        rules: [
          { selector: ".note", property: "font-size", value: "18px" },
          { selector: ".note", property: "line-height", value: "1.6" },
        ],
      },
      {
        title: "Выровняй заголовок",
        description: "Выбери выравнивание заголовка и насыщенность текста.",
        pageTitle: "Текстовая композиция",
        heading: "Акцент",
        paragraph: "Выравнивание помогает организовать страницу.",
        note: "Сочетай свойства типографики осмысленно.",
        rules: [
          { selector: "h1", property: "text-align", value: "center" },
          { selector: "h2", property: "font-weight", value: "700" },
        ],
      },
    ],
    homework: [
      {
        title: "Оформи статью",
        description: "Настрой для статьи комфортный шрифт и высоту строки.",
        pageTitle: "Короткая статья",
        heading: "Почему важны паузы",
        paragraph: "Отдых помогает сохранять внимание и силы.",
        note: "Запланируй короткий перерыв.",
        rules: [
          { selector: "body", property: "font-family", value: "Georgia, serif" },
          { selector: "p", property: "line-height", value: "1.7" },
        ],
      },
      {
        title: "Создай афишу",
        description: "Сделай заголовок крупным и выровняй его по центру.",
        pageTitle: "Афиша встречи",
        heading: "Встречаемся в субботу",
        paragraph: "Начало мероприятия в полдень.",
        note: "Вход свободный.",
        rules: [
          { selector: "h1", property: "font-size", value: "36px" },
          { selector: "h1", property: "text-align", value: "center" },
        ],
      },
      {
        title: "Собери систему текста",
        description: "Задай общий шрифт, размер заголовка и стиль заметки.",
        pageTitle: "Путеводитель",
        heading: "Полезные советы",
        paragraph: "Выразительная типографика делает страницу понятнее.",
        note: "Сохрани единый стиль текста.",
        rules: [
          { selector: "body", property: "font-family", value: "Arial, sans-serif" },
          { selector: "h2", property: "font-size", value: "24px" },
          { selector: ".note", property: "font-style", value: "italic" },
        ],
      },
    ],
  },
  "css-box-model": {
    id: "css-box-model",
    title: "Блочная модель",
    theory: [
      {
        title: "Из чего состоит CSS-блок",
        text: "У блочного элемента есть содержимое, внутренний отступ padding, рамка border и внешний отступ margin. Эти части влияют на размер элемента и расстояние до соседей.",
        code: `.card {
  padding: 20px;
  border: 2px solid #ccc;
  margin: 16px;
}`,
        takeaway: "Padding находится внутри рамки, а margin — снаружи.",
      },
      {
        title: "Ширина и высота",
        text: "Свойства width и height задают размеры области содержимого. При стандартном content-box внутренние отступы и рамка добавляются к указанной ширине. Часто используют box-sizing: border-box, чтобы включить их в заданный размер.",
        code: `* {
  box-sizing: border-box;
}

.card {
  width: 320px;
}`,
        takeaway: "box-sizing: border-box упрощает расчёт фактических размеров карточки.",
      },
      {
        title: "Рамка и отступы",
        text: "Рамку можно описать одним свойством border или настроить её ширину, стиль и цвет отдельно. У padding и margin можно задать одно значение для всех сторон или разные значения для вертикали и горизонтали.",
        code: `.card {
  padding: 16px 24px;
  border: 1px solid #ddd;
  margin: 0 auto;
}`,
        takeaway:
          "Начинай с понятных небольших отступов и проверяй, хватает ли пространства содержимому.",
      },
    ],
    practice: [
      {
        title: "Добавь внутренний отступ",
        description: "Отодвинь содержимое карточки от её краёв с помощью padding.",
        pageTitle: "Карточка книги",
        heading: "Название книги",
        paragraph: "Краткое описание книги располагается внутри карточки.",
        note: "Внутренний отступ создаёт пространство вокруг текста.",
        rules: [{ selector: ".card", property: "padding", value: "20px" }],
      },
      {
        title: "Раздели карточки",
        description: "Добавь рамку и внешний отступ для карточки.",
        pageTitle: "Каталог карточек",
        heading: "Новая карточка",
        paragraph: "Рамка отделяет блок от соседних элементов.",
        note: "Внешний отступ задаёт расстояние снаружи.",
        rules: [
          { selector: ".card", property: "border", value: "1px solid #cccccc" },
          { selector: ".card", property: "margin", value: "16px" },
        ],
      },
      {
        title: "Настрой размеры блока",
        description: "Задай ширину содержимого и используй border-box для расчёта размеров.",
        pageTitle: "Размеры блока",
        heading: "Компактная карточка",
        paragraph: "Размеры блока можно задавать в пикселях.",
        note: "Проверь, что карточка не стала слишком узкой.",
        rules: [
          { selector: ".card", property: "width", value: "320px" },
          { selector: ".card", property: "box-sizing", value: "border-box" },
        ],
      },
    ],
    homework: [
      {
        title: "Оформи карточку события",
        description: "Задай карточке внутреннее пространство и заметную рамку.",
        pageTitle: "Событие недели",
        heading: "Мастер-класс",
        paragraph: "Встречаемся в городском центре в субботу.",
        note: "Запись открыта до пятницы.",
        rules: [
          { selector: ".card", property: "padding", value: "24px" },
          { selector: ".card", property: "border", value: "2px solid teal" },
        ],
      },
      {
        title: "Собери блок фиксированной ширины",
        description: "Ограничь ширину карточки и отцентруй её внешними отступами.",
        pageTitle: "Карточка рецепта",
        heading: "Яблочный пирог",
        paragraph: "Для рецепта понадобятся яблоки, мука и корица.",
        note: "Подготовь ингредиенты заранее.",
        rules: [
          { selector: ".card", property: "width", value: "360px" },
          { selector: ".card", property: "margin", value: "0 auto" },
        ],
      },
      {
        title: "Заверши оформление блока",
        description: "Примени border-box, внутренний и внешний отступы для карточки.",
        pageTitle: "Профиль автора",
        heading: "Обо мне",
        paragraph: "Я изучаю HTML и CSS.",
        note: "Каждый день узнаю что-то новое.",
        rules: [
          { selector: ".card", property: "box-sizing", value: "border-box" },
          { selector: ".card", property: "padding", value: "18px" },
          { selector: ".card", property: "margin", value: "12px" },
        ],
      },
    ],
  },
  "css-flexbox": {
    id: "css-flexbox",
    title: "Расположение элементов с Flexbox",
    theory: [
      {
        title: "Включи flex-контейнер",
        text: "Чтобы расположить дочерние элементы в линию, родителю задают display: flex. Этот родитель становится flex-контейнером, а его непосредственные дети — flex-элементами.",
        code: `.items {
  display: flex;
}`,
        takeaway:
          "Свойство display: flex задавай родительскому элементу, а не каждому элементу списка.",
      },
      {
        title: "Главная и поперечная оси",
        text: "Свойство flex-direction определяет направление главной оси. По умолчанию элементы идут в строку. Свойство justify-content распределяет их вдоль главной оси, а align-items выравнивает по поперечной.",
        code: `.items {
  display: flex;
  justify-content: space-between;
  align-items: center;
}`,
        takeaway: "Сначала определи направление flex-контейнера, затем выбирай ось выравнивания.",
      },
      {
        title: "Промежутки и перенос",
        text: "Свойство gap задаёт расстояние между элементами без дополнительных отступов у их краёв. Если элементам нужно переноситься на следующую строку, включи flex-wrap: wrap.",
        code: `.items {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}`,
        takeaway: "Gap помогает поддерживать одинаковые интервалы между элементами.",
      },
    ],
    practice: [
      {
        title: "Размести элементы в ряд",
        description: "Преврати список карточек в flex-контейнер.",
        pageTitle: "Горизонтальный список",
        heading: "Мои занятия",
        paragraph: "Карточки внутри списка располагаются рядом.",
        note: "Flexbox управляет дочерними элементами контейнера.",
        rules: [{ selector: ".items", property: "display", value: "flex" }],
      },
      {
        title: "Распредели элементы",
        description: "Раздвинь карточки по главной оси и выровняй их по центру поперечной оси.",
        pageTitle: "Панель действий",
        heading: "Быстрые ссылки",
        paragraph: "Элементы управления удобно распределить в ряд.",
        note: "Выравнивание задаётся свойствами контейнера.",
        rules: [
          { selector: ".items", property: "display", value: "flex" },
          { selector: ".items", property: "justify-content", value: "space-between" },
          { selector: ".items", property: "align-items", value: "center" },
        ],
      },
      {
        title: "Добавь промежуток",
        description: "Создай flex-контейнер с переносом элементов и промежутком между ними.",
        pageTitle: "Список карточек",
        heading: "Мои проекты",
        paragraph: "На узком пространстве элементы могут переноситься.",
        note: "Промежуток должен быть одинаковым.",
        rules: [
          { selector: ".items", property: "display", value: "flex" },
          { selector: ".items", property: "flex-wrap", value: "wrap" },
          { selector: ".items", property: "gap", value: "16px" },
        ],
      },
    ],
    homework: [
      {
        title: "Собери панель навигации",
        description: "Расположи элементы интерфейса в строку с промежутком.",
        pageTitle: "Навигация",
        heading: "Разделы сайта",
        paragraph: "Горизонтальная навигация помогает переходить между разделами.",
        note: "Элементы должны оставаться в одном ряду.",
        rules: [
          { selector: ".items", property: "display", value: "flex" },
          { selector: ".items", property: "gap", value: "20px" },
        ],
      },
      {
        title: "Отцентруй карточки",
        description: "Выровняй карточки по центру контейнера и по поперечной оси.",
        pageTitle: "Коллекция",
        heading: "Карточки коллекции",
        paragraph: "Карточки собраны в аккуратный ряд.",
        note: "Попробуй свойства justify-content и align-items.",
        rules: [
          { selector: ".items", property: "display", value: "flex" },
          { selector: ".items", property: "justify-content", value: "center" },
          { selector: ".items", property: "align-items", value: "center" },
        ],
      },
      {
        title: "Создай гибкий ряд",
        description: "Настрой направление, перенос и расстояние между элементами.",
        pageTitle: "План занятий",
        heading: "Мои направления",
        paragraph: "Список должен адаптироваться к ширине контейнера.",
        note: "Используй перенос, чтобы карточки не сжимались слишком сильно.",
        rules: [
          { selector: ".items", property: "display", value: "flex" },
          { selector: ".items", property: "flex-wrap", value: "wrap" },
          { selector: ".items", property: "gap", value: "12px" },
        ],
      },
    ],
  },
  "css-grid": {
    id: "css-grid",
    title: "Сетки с CSS Grid",
    theory: [
      {
        title: "Создай сеточный контейнер",
        text: "CSS Grid помогает размещать дочерние элементы в строках и столбцах. Родитель становится grid-контейнером после объявления display: grid.",
        code: `.items {
  display: grid;
}`,
        takeaway: "Сетку и её колонки настраивают у общего родительского контейнера.",
      },
      {
        title: "Задай колонки",
        text: "Свойство grid-template-columns задаёт число и ширину колонок. Единица fr делит доступное пространство на доли. Например, повторяющиеся равные колонки удобно записать через repeat().",
        code: `.items {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
}`,
        takeaway: "Для двух равных колонок используй repeat(2, 1fr).",
      },
      {
        title: "Интервалы и строки",
        text: "Свойство gap создаёт одинаковые промежутки между строками и колонками. При необходимости можно отдельно задать column-gap или row-gap, а строки управляются свойством grid-template-rows.",
        code: `.items {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}`,
        takeaway: "Сначала создай колонки, затем настрой расстояния и размещение элементов.",
      },
    ],
    practice: [
      {
        title: "Включи CSS Grid",
        description: "Сделай список элементов сеточным контейнером.",
        pageTitle: "Сетка карточек",
        heading: "Каталог",
        paragraph: "CSS Grid размещает элементы в строках и колонках.",
        note: "Сначала включи режим сетки у родителя.",
        rules: [{ selector: ".items", property: "display", value: "grid" }],
      },
      {
        title: "Создай две колонки",
        description: "Размести карточки в двух равных колонках.",
        pageTitle: "Две колонки",
        heading: "Разделы каталога",
        paragraph: "Одинаковые колонки делят доступное пространство поровну.",
        note: "Единица fr задаёт долю свободного пространства.",
        rules: [
          { selector: ".items", property: "display", value: "grid" },
          { selector: ".items", property: "grid-template-columns", value: "repeat(2, 1fr)" },
        ],
      },
      {
        title: "Настрой промежутки сетки",
        description: "Задай три колонки и расстояние между элементами.",
        pageTitle: "Галерея",
        heading: "Избранные работы",
        paragraph: "Ровные интервалы помогают разделить карточки.",
        note: "Промежуток создаётся свойством gap.",
        rules: [
          { selector: ".items", property: "display", value: "grid" },
          { selector: ".items", property: "grid-template-columns", value: "repeat(3, 1fr)" },
          { selector: ".items", property: "gap", value: "16px" },
        ],
      },
    ],
    homework: [
      {
        title: "Собери сетку каталога",
        description: "Размести элементы в две колонки с удобным промежутком.",
        pageTitle: "Каталог книг",
        heading: "Популярные книги",
        paragraph: "Карточки каталога расположены в сетке.",
        note: "Оставь одинаковое расстояние между карточками.",
        rules: [
          { selector: ".items", property: "display", value: "grid" },
          { selector: ".items", property: "grid-template-columns", value: "repeat(2, 1fr)" },
          { selector: ".items", property: "gap", value: "20px" },
        ],
      },
      {
        title: "Настрой ширину колонок",
        description: "Создай сетку с колонками разной ширины.",
        pageTitle: "Сетка разделов",
        heading: "Материалы курса",
        paragraph: "Колонки могут занимать разные доли пространства.",
        note: "Задай первой колонке одну долю, второй — две.",
        rules: [
          { selector: ".items", property: "display", value: "grid" },
          { selector: ".items", property: "grid-template-columns", value: "1fr 2fr" },
        ],
      },
      {
        title: "Собери галерею",
        description: "Задай три колонки, промежуток и выравнивание элементов сетки.",
        pageTitle: "Галерея проектов",
        heading: "Работы учеников",
        paragraph: "Галерея использует повторяющуюся сетку.",
        note: "Сетка должна выглядеть аккуратно и равномерно.",
        rules: [
          { selector: ".items", property: "display", value: "grid" },
          { selector: ".items", property: "grid-template-columns", value: "repeat(3, 1fr)" },
          { selector: ".items", property: "gap", value: "12px" },
        ],
      },
    ],
  },
  "css-responsive": {
    id: "css-responsive",
    title: "Адаптивная верстка",
    theory: [
      {
        title: "Что такое адаптивная страница",
        text: "Адаптивная верстка подстраивает интерфейс под ширину экрана и условия просмотра. Для неё используют гибкие размеры, сетки и медиазапросы, чтобы содержимое не выходило за границы устройства.",
        code: `<meta name="viewport" content="width=device-width, initial-scale=1.0">`,
        takeaway: "Meta viewport сообщает мобильному браузеру использовать ширину устройства.",
      },
      {
        title: "Гибкие размеры",
        text: "Относительные размеры и ограничение max-width позволяют блоку сжиматься на узком экране, сохраняя комфортную ширину на широком. Изображения часто ограничивают шириной родителя, чтобы они не переполняли страницу.",
        code: `.layout {
  width: 100%;
  max-width: 960px;
  margin: 0 auto;
}`,
        takeaway:
          "Сочетай width: 100% и max-width, чтобы контент был гибким, но не растягивался бесконечно.",
      },
      {
        title: "Медиазапросы",
        text: "Правило @media позволяет применять CSS только при определённых условиях, например когда ширина окна меньше выбранного значения. На телефоне можно перестроить колонки в одну и уменьшить отступы.",
        code: `@media (max-width: 600px) {
  .layout {
    width: 100%;
  }
}`,
        takeaway:
          "Добавляй медиазапрос там, где макет действительно нуждается в изменении на узком экране.",
      },
    ],
    practice: [
      {
        title: "Добавь viewport",
        description: "Укажи настройку viewport и гибкую ширину основного контейнера.",
        pageTitle: "Гибкая страница",
        heading: "Удобно на любом экране",
        paragraph: "Контейнер занимает доступную ширину устройства.",
        note: "Meta viewport нужен для корректного отображения на телефоне.",
        rules: [
          { selector: ".layout", property: "width", value: "100%" },
          { selector: ".layout", property: "max-width", value: "960px" },
        ],
      },
      {
        title: "Ограничь ширину контента",
        description: "Сделай карточку гибкой и задай максимальную ширину.",
        pageTitle: "Адаптивная карточка",
        heading: "Контент без переполнения",
        paragraph: "Блок должен сжиматься на узком экране.",
        note: "Максимальная ширина ограничивает растяжение на широком экране.",
        rules: [
          { selector: ".card", property: "width", value: "100%" },
          { selector: ".card", property: "max-width", value: "720px" },
        ],
      },
      {
        title: "Добавь правило для телефона",
        description: "Ограничь ширину контейнера на большом экране и освободи её на узком.",
        pageTitle: "Мобильный макет",
        heading: "Подстройка под экран",
        paragraph: "Медиазапрос изменяет правило при ширине окна до 600 пикселей.",
        note: "Проверь медиазапрос на небольшом экране.",
        rules: [{ selector: ".layout", property: "max-width", value: "960px" }],
        mediaRule: { selector: ".layout", property: "max-width", value: "100%" },
      },
    ],
    homework: [
      {
        title: "Сделай гибкую страницу статьи",
        description: "Ограничь ширину статьи и центрируй её на широком экране.",
        pageTitle: "Статья о природе",
        heading: "Лес после дождя",
        paragraph: "Влажный воздух и свежие листья создают особую атмосферу.",
        note: "Страница должна оставаться удобной на телефоне.",
        rules: [
          { selector: ".layout", property: "width", value: "100%" },
          { selector: ".layout", property: "max-width", value: "800px" },
          { selector: ".layout", property: "margin", value: "0 auto" },
        ],
      },
      {
        title: "Адаптируй карточку",
        description: "Задай ширину карточки и уменьшай внутренний отступ на узком экране.",
        pageTitle: "Карточка события",
        heading: "Фестиваль выходного дня",
        paragraph: "Программа включает музыку, мастер-классы и ярмарку.",
        note: "Отступ на телефоне должен быть компактнее.",
        rules: [{ selector: ".card", property: "padding", value: "24px" }],
        mediaRule: { selector: ".card", property: "padding", value: "12px" },
      },
      {
        title: "Собери адаптивный макет",
        description: "Настрой гибкий контейнер и правило для узкого окна браузера.",
        pageTitle: "Адаптивный каталог",
        heading: "Мои материалы",
        paragraph: "Содержимое страницы подстраивается под доступную ширину.",
        note: "На узком экране контейнер использует всю ширину.",
        rules: [
          { selector: ".layout", property: "width", value: "100%" },
          { selector: ".layout", property: "max-width", value: "1000px" },
        ],
        mediaRule: { selector: ".layout", property: "max-width", value: "100%" },
      },
    ],
  },
  "css-project": {
    id: "css-project",
    title: "Итоговая страница на HTML и CSS",
    theory: [
      {
        title: "Спланируй структуру",
        text: "Итоговая страница начинается с понятной структуры HTML: заголовок, основное содержание и отдельные блоки. Семантические элементы помогают организовать документ до того, как ты приступишь к оформлению.",
        code: `<header>
  <h1>Мой проект</h1>
</header>
<main>
  <section>
    <h2>О проекте</h2>
    <p>Описание проекта.</p>
  </section>
</main>`,
        takeaway: "Сначала создай содержимое и структуру, затем добавляй стили.",
      },
      {
        title: "Собери стили в систему",
        text: "Используй общие правила для типографики и цвета, классы для повторяющихся карточек и Flexbox или Grid для размещения блоков. Последовательные отступы и цвета помогают странице выглядеть цельно.",
        code: `.layout { max-width: 960px; }
.items { display: grid; gap: 16px; }
.card { padding: 20px; }`,
        takeaway:
          "Повторяющиеся решения оформляй общими классами, а не отдельными случайными правилами.",
      },
      {
        title: "Проверь результат",
        text: "Проверь страницу на узком и широком экране, убедись, что текст читается, а элементы не выходят за границы. Исправь несоответствия между классами в HTML и CSS и проверь, что все разделы заполнены.",
        code: `@media (max-width: 600px) {
  .layout { width: 100%; }
}`,
        takeaway:
          "Перед завершением проверь структуру, повторное использование стилей и адаптивность.",
      },
    ],
    practice: [
      {
        title: "Собери основу проекта",
        description: "Подготовь структуру страницы и оформи главный заголовок.",
        pageTitle: "Мой веб-проект",
        heading: "О проекте",
        paragraph: "Здесь находится краткое описание идеи.",
        note: "Это первая версия итоговой страницы.",
        rules: [
          { selector: "#page-title", property: "color", value: "darkslateblue" },
          { selector: ".layout", property: "max-width", value: "960px" },
        ],
      },
      {
        title: "Оформи карточки проекта",
        description: "Добавь внутренние отступы, фон и сеточное расположение карточек.",
        pageTitle: "Каталог проектов",
        heading: "Мои работы",
        paragraph: "Карточки показывают основные проекты.",
        note: "Сетка помогает организовать несколько блоков.",
        rules: [
          { selector: ".items", property: "display", value: "grid" },
          { selector: ".items", property: "gap", value: "16px" },
          { selector: ".card", property: "padding", value: "20px" },
        ],
      },
      {
        title: "Добавь адаптивное оформление",
        description: "Сделай страницу гибкой и добавь стиль для небольшого экрана.",
        pageTitle: "Портфолио",
        heading: "Избранные работы",
        paragraph: "Портфолио должно удобно открываться на разных устройствах.",
        note: "На узком экране контейнер использует всю ширину.",
        rules: [
          { selector: ".layout", property: "width", value: "100%" },
          { selector: ".layout", property: "max-width", value: "960px" },
        ],
        mediaRule: { selector: ".layout", property: "max-width", value: "100%" },
      },
    ],
    homework: [
      {
        title: "Создай страницу о хобби",
        description: "Сочетай типографику, цвет и блочную модель в небольшой странице.",
        pageTitle: "Моё хобби",
        heading: "Фотография",
        paragraph: "Я снимаю городские улицы и природу.",
        note: "Любимый кадр всегда напоминает о прогулке.",
        rules: [
          { selector: "body", property: "font-family", value: "Arial, sans-serif" },
          { selector: "#page-title", property: "color", value: "teal" },
          { selector: ".card", property: "padding", value: "20px" },
        ],
      },
      {
        title: "Собери страницу события",
        description: "Используй Flexbox, промежутки и цветовой акцент для блока события.",
        pageTitle: "Афиша события",
        heading: "День открытых дверей",
        paragraph: "Приходи познакомиться с мастерскими и преподавателями.",
        note: "Участие бесплатное.",
        rules: [
          { selector: ".items", property: "display", value: "flex" },
          { selector: ".items", property: "gap", value: "16px" },
          { selector: ".note", property: "background-color", value: "#e6f7f5" },
        ],
      },
      {
        title: "Заверши итоговый проект",
        description: "Объедини сетку, ограничение ширины и мобильное правило в своей странице.",
        pageTitle: "Моё портфолио",
        heading: "Выбранные проекты",
        paragraph: "На странице собраны учебные работы и заметки.",
        note: "Проверь, что макет удобен на узком экране.",
        rules: [
          { selector: ".layout", property: "max-width", value: "1000px" },
          { selector: ".items", property: "display", value: "grid" },
          { selector: ".items", property: "gap", value: "20px" },
        ],
        mediaRule: { selector: ".layout", property: "max-width", value: "100%" },
      },
    ],
  },
};

export const lessonCss03Exercises = createLessonExercises(cssLessons["css-cascade"]!);
export const lessonCss04Exercises = createLessonExercises(cssLessons["css-colors"]!);
export const lessonCss05Exercises = createLessonExercises(cssLessons["css-typography"]!);
export const lessonCss06Exercises = createLessonExercises(cssLessons["css-box-model"]!);
export const lessonCss07Exercises = createLessonExercises(cssLessons["css-flexbox"]!);
export const lessonCss08Exercises = createLessonExercises(cssLessons["css-grid"]!);
export const lessonCss09Exercises = createLessonExercises(cssLessons["css-responsive"]!);
export const lessonCss10Exercises = createLessonExercises(cssLessons["css-project"]!);
