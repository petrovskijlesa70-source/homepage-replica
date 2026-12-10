import { Check, Image, Lightbulb } from "lucide-react";
import type { LessonExercise } from "../features/practice/model/exercise";

type LessonExercisesByMode = Record<"practice" | "homework", LessonExercise[]>;

export const lesson06Exercises: LessonExercisesByMode = {
  practice: [
    {
      id: "lesson-06-practice-first-image",
      title: "Добавь изображение",
      description: "Изображение добавляют тегом <img>, а адрес файла записывают в атрибуте src.",
      requirements: [
        "Добавь изображение с помощью тега <img>.",
        "Укажи непустой адрес файла в атрибуте src.",
        "Добавь непустое описание изображения в атрибуте alt.",
      ],
      placeholder:
        '<img src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&amp;fit=crop&amp;w=480&amp;q=80" alt="Зелёные горы">',
      solution:
        '<img src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&amp;fit=crop&amp;w=480&amp;q=80" alt="Зелёные горы">',
      hint: "Укажи адрес в src, а короткое текстовое описание — в alt.",
      checks: [
        { type: "element", selector: "img", error: "Добавь изображение тегом <img>." },
        {
          type: "attribute",
          selector: "img",
          name: "src",
          nonEmpty: true,
          error: "Добавь адрес изображения в атрибут src.",
        },
        {
          type: "attribute",
          selector: "img",
          name: "alt",
          nonEmpty: true,
          error: "Добавь описание изображения в атрибут alt.",
        },
      ],
    },
    {
      id: "lesson-06-practice-image-in-article",
      title: "Вставь изображение в статью",
      description: "Размести изображение в статье и добавь к нему заголовок и поясняющий абзац.",
      requirements: [
        "Добавь заголовок <h1> и абзац <p>.",
        "Размести изображение <img> между заголовком и абзацем.",
        "Укажи для изображения непустые src и alt.",
      ],
      placeholder:
        '<h1>Прогулка в горах</h1>\n<img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&amp;fit=crop&amp;w=640&amp;q=80" alt="Горная тропа">\n<p>По тропе можно подняться к вершине.</p>',
      solution:
        '<h1>Прогулка в горах</h1>\n<img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&amp;fit=crop&amp;w=640&amp;q=80" alt="Горная тропа среди деревьев">\n<p>По тропе можно подняться к вершине и увидеть долину.</p>',
      hint: "Сначала заголовок, затем тег изображения, потом абзац с описанием.",
      checks: [
        { type: "heading", heading: "h1", error: "Добавь заголовок <h1>." },
        { type: "element", selector: "img", error: "Добавь изображение <img>." },
        {
          type: "attribute",
          selector: "img",
          name: "src",
          nonEmpty: true,
          error: "Укажи адрес изображения в src.",
        },
        {
          type: "attribute",
          selector: "img",
          name: "alt",
          nonEmpty: true,
          error: "Добавь описание изображения в alt.",
        },
        { type: "paragraphs", count: 1, minLength: 8, error: "Добавь поясняющий абзац." },
      ],
    },
    {
      id: "lesson-06-practice-gallery",
      title: "Собери мини-галерею",
      description:
        "Добавь на страницу два изображения. У каждого должны быть свой адрес и текстовое описание.",
      requirements: [
        "Добавь заголовок <h1> для галереи.",
        "Добавь два изображения <img>.",
        "Для каждого изображения укажи непустые src и alt.",
      ],
      placeholder:
        '<h1>Галерея природы</h1>\n<img src="https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&amp;fit=crop&amp;w=480&amp;q=80" alt="Лес">\n<img src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&amp;fit=crop&amp;w=480&amp;q=80" alt="Озеро">',
      solution:
        '<h1>Галерея природы</h1>\n<img src="https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&amp;fit=crop&amp;w=480&amp;q=80" alt="Солнечный лес">\n<img src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&amp;fit=crop&amp;w=480&amp;q=80" alt="Горное озеро">',
      hint: "Не забудь добавить alt отдельно каждому тегу <img>.",
      checks: [
        { type: "heading", heading: "h1", error: "Добавь заголовок галереи <h1>." },
        { type: "element", selector: "img", count: 2, error: "Добавь два изображения <img>." },
        {
          type: "attribute",
          selector: "img",
          name: "src",
          nonEmpty: true,
          error: "Укажи адрес первому изображению в src.",
        },
        {
          type: "attribute",
          selector: "img:nth-of-type(2)",
          name: "src",
          nonEmpty: true,
          error: "Укажи адрес второму изображению в src.",
        },
        {
          type: "attribute",
          selector: "img",
          name: "alt",
          nonEmpty: true,
          error: "Добавь описание первому изображению в alt.",
        },
        {
          type: "attribute",
          selector: "img:nth-of-type(2)",
          name: "alt",
          nonEmpty: true,
          error: "Добавь описание второму изображению в alt.",
        },
      ],
    },
  ],
  homework: [
    {
      id: "lesson-06-homework-hobby",
      title: "Изображение моего увлечения",
      description: "Создай небольшую страницу о хобби и дополни её подходящим изображением.",
      requirements: [
        "Добавь заголовок <h1> и абзац <p> о своём увлечении.",
        "Добавь изображение <img> с адресом в src.",
        "Опиши содержимое изображения в атрибуте alt.",
      ],
      placeholder:
        '<h1>Моё увлечение</h1>\n<img src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&amp;fit=crop&amp;w=480&amp;q=80" alt="Краски и кисти">\n<p>В свободное время я рисую.</p>',
      solution:
        '<h1>Моё увлечение — рисование</h1>\n<img src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&amp;fit=crop&amp;w=480&amp;q=80" alt="Краски и кисти на столе">\n<p>Мне нравится рисовать пейзажи и придумывать персонажей.</p>',
    },
    {
      id: "lesson-06-homework-pets",
      title: "Страница о животных",
      description: "Расскажи о любимом животном и добавь два изображения с описаниями.",
      requirements: [
        "Добавь заголовок <h1> и абзац с рассказом о животном.",
        "Добавь два тега <img> с адресами в src.",
        "У каждого изображения укажи подходящее описание alt.",
      ],
      placeholder:
        '<h1>Мои любимые животные</h1>\n<img src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&amp;fit=crop&amp;w=480&amp;q=80" alt="Кот">\n<img src="https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&amp;fit=crop&amp;w=480&amp;q=80" alt="Собака">\n<p>Я люблю домашних животных.</p>',
      solution:
        '<h1>Мои любимые животные</h1>\n<img src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&amp;fit=crop&amp;w=480&amp;q=80" alt="Рыжий кот отдыхает">\n<img src="https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&amp;fit=crop&amp;w=480&amp;q=80" alt="Собака гуляет в парке">\n<p>Мне нравятся добрые и любознательные животные.</p>',
    },
    {
      id: "lesson-06-homework-gallery",
      title: "Галерея мест",
      description: "Собери страницу-галерею с коротким вступлением и двумя изображениями.",
      requirements: [
        "Добавь заголовок <h1> и абзац <p> о выбранных местах.",
        "Добавь два изображения с непустыми атрибутами src и alt.",
        "Сделай описание alt понятным для каждого изображения.",
      ],
      placeholder:
        '<h1>Места для прогулок</h1>\n<p>Я люблю бывать на природе.</p>\n<img src="https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&amp;fit=crop&amp;w=480&amp;q=80" alt="Лесная тропа">\n<img src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&amp;fit=crop&amp;w=480&amp;q=80" alt="Берег озера">',
      solution:
        '<h1>Места для прогулок</h1>\n<p>Здесь собраны места, где я люблю отдыхать.</p>\n<img src="https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&amp;fit=crop&amp;w=480&amp;q=80" alt="Тропа проходит через сосновый лес">\n<img src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&amp;fit=crop&amp;w=480&amp;q=80" alt="Тихое озеро у гор">',
    },
  ],
};

export function Lesson06Theory() {
  return (
    <article className="lesson-theory">
      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon">
            <Image className="h-4 w-4" />
          </span>
          <div>
            <span className="lesson-theory-kicker">ИЗОБРАЖЕНИЯ В HTML</span>
            <h2>Тег img и адрес src</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            Изображение добавляют тегом <code>&lt;img&gt;</code>. Путь или адрес файла указывают в
            атрибуте <code>src</code>.
          </p>
          <div className="lesson-code">
            <div className="lesson-code-header">
              <span>Изображение на странице</span>
              <span>HTML</span>
            </div>
            <pre>
              <code>{`<img src="images/forest.jpg" alt="Лесная тропа">`}</code>
            </pre>
          </div>
          <p>
            В отличие от ссылок и большинства знакомых элементов, <code>&lt;img&gt;</code> не
            обрамляет текст и не имеет закрывающего тега. Информация об изображении передаётся его
            атрибутами.
          </p>
          <p>
            Значение <code>src</code> может быть адресом файла в проекте, например{" "}
            <code>images/forest.jpg</code>. Проверь, что путь и имя файла написаны точно: если
            браузер не найдёт изображение по этому адресу, оно не появится на странице.
          </p>
        </div>
      </section>

      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon">
            <Lightbulb className="h-4 w-4" />
          </span>
          <div>
            <span className="lesson-theory-kicker">ОПИСАНИЕ ИЗОБРАЖЕНИЯ</span>
            <h2>Зачем нужен alt</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            Атрибут <code>alt</code> содержит короткое описание того, что изображено. Он помогает
            понять содержание, если файл не загрузился, и используется программами чтения с экрана.
          </p>
          <p>
            Описывай изображение по его смыслу в контексте страницы: не нужно начинать текст с «на
            картинке изображено». Если фотография украшает страницу и не добавляет важной
            информации, для неё используют пустой <code>alt</code>, чтобы вспомогательные технологии
            могли пропустить её.
          </p>
          <div className="lesson-code lesson-code-compact">
            <div className="lesson-code-header">
              <span>Адрес и описание</span>
              <span>HTML</span>
            </div>
            <pre>
              <code>{`<img src="images/cat.jpg" alt="Рыжий кот спит на кресле">`}</code>
            </pre>
          </div>
          <div className="lesson-theory-note">
            <Check className="h-4 w-4" />
            <p>
              У каждого изображения указывай и <code>src</code>, и осмысленный <code>alt</code>. В
              практике используем только знакомые заголовки и абзацы, а также новый тег{" "}
              <code>img</code> и его атрибуты.
            </p>
          </div>
          <div className="lesson-concept-list">
            <div>
              <code>src</code>
              <p>Указывает путь или адрес файла изображения.</p>
            </div>
            <div>
              <code>alt</code>
              <p>Кратко описывает изображение для посетителя и программ чтения с экрана.</p>
            </div>
          </div>
          <div className="lesson-theory-takeaway">
            <strong>Запомни</strong>
            <p>
              Для изображения указывай источник <code>src</code> и осмысленное описание в{" "}
              <code>alt</code>.
            </p>
          </div>
        </div>
      </section>
    </article>
  );
}
