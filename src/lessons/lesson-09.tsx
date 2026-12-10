import { Check, FileInput, Lightbulb } from "lucide-react";
import type { LessonExercise } from "../features/practice/model/exercise";

type LessonExercisesByMode = Record<"practice" | "homework", LessonExercise[]>;

export const lesson09Exercises: LessonExercisesByMode = {
  practice: [
    {
      id: "lesson-09-practice-text-field",
      title: "Создай поле для имени",
      description:
        "Форма <form> объединяет элементы ввода. Поле <input> с типом text принимает короткий текст.",
      requirements: [
        "Добавь контейнер формы <form>.",
        "Добавь подпись <label> с текстом «Имя».",
        'Добавь текстовое поле <input type="text">.',
      ],
      placeholder:
        '<form>\n  <label for="name">Имя</label>\n  <input id="name" type="text">\n</form>',
      solution: '<form>\n  <label for="name">Имя</label>\n  <input id="name" type="text">\n</form>',
      hint: 'Помести label и input внутрь form, укажи полю атрибут type="text".',
      checks: [
        { type: "element", selector: "form", error: "Добавь форму <form>." },
        {
          type: "elementText",
          selector: "form label",
          minLength: 2,
          error: "Добавь подпись поля <label>.",
        },
        {
          type: "attribute",
          selector: "form input",
          name: "type",
          value: "text",
          error: 'Добавь текстовое поле <input type="text">.',
        },
      ],
    },
    {
      id: "lesson-09-practice-email",
      title: "Добавь поле электронной почты",
      description:
        'Для ввода электронной почты укажи type="email". Свяжи подпись с полем через одинаковые for и id.',
      requirements: [
        "Добавь форму <form>.",
        "Добавь подпись «Электронная почта» с атрибутом for.",
        'Добавь поле <input type="email"> и свяжи его id с for подписи.',
      ],
      placeholder:
        '<form>\n  <label for="email">Электронная почта</label>\n  <input id="email" type="email">\n</form>',
      solution:
        '<form>\n  <label for="email">Электронная почта</label>\n  <input id="email" type="email">\n</form>',
      hint: "Значение for у label и значение id у input должны совпадать.",
      checks: [
        { type: "element", selector: "form", error: "Добавь форму <form>." },
        {
          type: "elementText",
          selector: "form label",
          minLength: 5,
          error: "Добавь понятную подпись поля.",
        },
        {
          type: "attribute",
          selector: "form label",
          name: "for",
          nonEmpty: true,
          error: "Укажи атрибут for у подписи.",
        },
        {
          type: "attribute",
          selector: "form input",
          name: "type",
          value: "email",
          error: "Укажи полю тип email.",
        },
        {
          type: "attribute",
          selector: 'form input[type="email"]',
          name: "id",
          nonEmpty: true,
          error: "Добавь полю id, совпадающий с for подписи.",
        },
      ],
    },
    {
      id: "lesson-09-practice-feedback-form",
      title: "Собери форму обратной связи",
      description: "Собери форму из двух подписанных полей: для имени и электронной почты.",
      requirements: [
        "Добавь форму <form> и заголовок <h1>.",
        "Добавь два элемента <label> с подписями полей.",
        "Добавь поле text и поле email, связав каждое с подписью через for и id.",
      ],
      placeholder:
        '<h1>Связаться со мной</h1>\n<form>\n  <label for="name">Имя</label>\n  <input id="name" type="text">\n  <label for="email">Электронная почта</label>\n  <input id="email" type="email">\n</form>',
      solution:
        '<h1>Связаться со мной</h1>\n<form>\n  <label for="name">Имя</label>\n  <input id="name" type="text">\n  <label for="email">Электронная почта</label>\n  <input id="email" type="email">\n</form>',
      hint: "Для двух полей используй разные id и соответствующие значения for.",
      checks: [
        { type: "heading", heading: "h1", error: "Добавь заголовок формы <h1>." },
        { type: "element", selector: "form", error: "Добавь форму <form>." },
        {
          type: "elementText",
          selector: "form label",
          minLength: 2,
          error: "Добавь подписи для полей.",
        },
        {
          type: "element",
          selector: 'form input[type="text"]',
          error: "Добавь текстовое поле для имени.",
        },
        {
          type: "element",
          selector: 'form input[type="email"]',
          error: "Добавь поле для электронной почты.",
        },
        {
          type: "attribute",
          selector: 'form input[type="text"]',
          name: "id",
          nonEmpty: true,
          error: "Свяжи текстовое поле с подписью через id и for.",
        },
        {
          type: "attribute",
          selector: 'form input[type="email"]',
          name: "id",
          nonEmpty: true,
          error: "Свяжи поле электронной почты с подписью через id и for.",
        },
      ],
    },
  ],
  homework: [
    {
      id: "lesson-09-homework-profile",
      title: "Форма профиля",
      description: "Создай форму, в которой посетитель сможет указать имя и электронную почту.",
      requirements: [
        "Добавь заголовок <h1> и форму <form>.",
        "Добавь подписанные поля text и email.",
        "Свяжи подписи с полями с помощью for и id.",
      ],
      placeholder:
        '<h1>Мой профиль</h1>\n<form>\n  <label for="name">Имя</label>\n  <input id="name" type="text">\n  <label for="email">Электронная почта</label>\n  <input id="email" type="email">\n</form>',
      solution:
        '<h1>Мой профиль</h1>\n<form>\n  <label for="name">Имя</label>\n  <input id="name" type="text">\n  <label for="email">Электронная почта</label>\n  <input id="email" type="email">\n</form>',
    },
    {
      id: "lesson-09-homework-contact",
      title: "Контактная форма",
      description: "Собери простую контактную форму с полями для имени и адреса электронной почты.",
      requirements: [
        "Добавь форму <form> и заголовок <h1>.",
        'Добавь два поля с type="text" и type="email".',
        "Добавь к каждому полю понятную подпись <label>.",
      ],
      placeholder:
        '<h1>Контакты</h1>\n<form>\n  <label for="visitor-name">Ваше имя</label>\n  <input id="visitor-name" type="text">\n  <label for="visitor-email">Ваша почта</label>\n  <input id="visitor-email" type="email">\n</form>',
      solution:
        '<h1>Контакты</h1>\n<form>\n  <label for="visitor-name">Ваше имя</label>\n  <input id="visitor-name" type="text">\n  <label for="visitor-email">Ваша почта</label>\n  <input id="visitor-email" type="email">\n</form>',
    },
    {
      id: "lesson-09-homework-registration",
      title: "Форма участника клуба",
      description: "Сделай форму для нового участника клуба: имя и электронная почта.",
      requirements: [
        "Добавь заголовок и форму.",
        "Добавь подписанные поля для имени и электронной почты.",
        'Используй type="text" и type="email", связав label с полями.',
      ],
      placeholder:
        '<h1>Клуб читателей</h1>\n<form>\n  <label for="member">Имя участника</label>\n  <input id="member" type="text">\n  <label for="member-email">Электронная почта</label>\n  <input id="member-email" type="email">\n</form>',
      solution:
        '<h1>Клуб читателей</h1>\n<form>\n  <label for="member">Имя участника</label>\n  <input id="member" type="text">\n  <label for="member-email">Электронная почта</label>\n  <input id="member-email" type="email">\n</form>',
    },
  ],
};

export function Lesson09Theory() {
  return (
    <article className="lesson-theory">
      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon">
            <FileInput className="h-4 w-4" />
          </span>
          <div>
            <span className="lesson-theory-kicker">ВВОД ДАННЫХ</span>
            <h2>Форма и текстовое поле</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            Форма объединяет элементы для ввода данных. Для неё используют контейнер{" "}
            <code>&lt;form&gt;</code>, а для короткого текста — элемент <code>&lt;input&gt;</code>.
          </p>
          <div className="lesson-code">
            <div className="lesson-code-header">
              <span>Поле для имени</span>
              <span>HTML</span>
            </div>
            <pre>
              <code>{`<form>
  <label for="name">Имя</label>
  <input id="name" type="text">
</form>`}</code>
            </pre>
          </div>
          <p>
            Атрибут <code>type</code> задаёт вид поля. Значение <code>text</code> подходит для
            обычного текста. Поле ввода — одиночный тег, ему не нужны закрывающие теги.
          </p>
          <p>
            Форма объединяет связанные поля в одну область, чтобы посетителю было понятно, какие
            данные относятся к одной задаче. Для адреса электронной почты подходит{" "}
            <code>type="email"</code>: браузер распознаёт назначение поля и может предложить
            подходящую клавиатуру на мобильном устройстве.
          </p>
        </div>
      </section>

      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon">
            <Lightbulb className="h-4 w-4" />
          </span>
          <div>
            <span className="lesson-theory-kicker">ПОДПИСИ ПОЛЕЙ</span>
            <h2>Свяжи label и input</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            Элемент <code>&lt;label&gt;</code> объясняет, что вводить в поле. Чтобы связать подпись
            с полем, укажи в <code>for</code> подписи то же значение, что и в <code>id</code> поля.
          </p>
          <div className="lesson-code lesson-code-compact">
            <div className="lesson-code-header">
              <span>Подписанное поле электронной почты</span>
              <span>HTML</span>
            </div>
            <pre>
              <code>{`<label for="email">Электронная почта</label>
<input id="email" type="email">`}</code>
            </pre>
          </div>
          <p>
            Значение <code>email</code> подсказывает браузеру, что в поле вводят адрес электронной
            почты. Связанная подпись делает форму понятнее и удобнее.
          </p>
          <p>
            Значение <code>id</code> должно быть уникальным на странице, а значение <code>for</code>{" "}
            — точно ему соответствовать. Благодаря этой связи нажатие на подпись переводит фокус к
            нужному полю, что особенно удобно на небольших экранах.
          </p>
          <div className="lesson-concept-list">
            <div>
              <code>label</code>
              <p>Объясняет, что нужно ввести в поле.</p>
            </div>
            <div>
              <code>for и id</code>
              <p>Связывают подпись с конкретным полем ввода.</p>
            </div>
            <div>
              <code>type</code>
              <p>Задаёт вид поля, например обычный текст или электронную почту.</p>
            </div>
          </div>
          <div className="lesson-theory-note">
            <Check className="h-4 w-4" />
            <p>
              В практике используем <code>form</code>, <code>label</code>, <code>input</code> и
              атрибуты <code>type</code>, <code>id</code>, <code>for</code> — только то, что
              разобрали в теории.
            </p>
          </div>
          <div className="lesson-theory-takeaway">
            <strong>Запомни</strong>
            <p>
              Свяжи <code>label</code> и <code>input</code> одинаковым значением в <code>for</code>{" "}
              и <code>id</code>, а нужный тип поля задай через <code>type</code>.
            </p>
          </div>
        </div>
      </section>
    </article>
  );
}
