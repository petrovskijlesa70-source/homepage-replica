import { Check, Lightbulb, Table2 } from "lucide-react";
import type { LessonExercise } from "../features/practice/model/exercise";

type LessonExercisesByMode = Record<"practice" | "homework", LessonExercise[]>;

export const lesson08Exercises: LessonExercisesByMode = {
  practice: [
    {
      id: "lesson-08-practice-simple-table",
      title: "Создай простую таблицу",
      description:
        "Таблица состоит из строк <tr> и ячеек. Для ячеек-заголовков используй <th>, для обычных данных — <td>.",
      requirements: [
        "Создай таблицу внутри <table>.",
        "Добавь строку заголовков <tr> с двумя ячейками <th>.",
        "Добавь строку данных с двумя ячейками <td>.",
      ],
      placeholder:
        "<table>\n  <tr>\n    <th>Имя</th>\n    <th>Город</th>\n  </tr>\n  <tr>\n    <td>Анна</td>\n    <td>Казань</td>\n  </tr>\n</table>",
      solution:
        "<table>\n  <tr>\n    <th>Имя</th>\n    <th>Город</th>\n  </tr>\n  <tr>\n    <td>Анна</td>\n    <td>Казань</td>\n  </tr>\n</table>",
      hint: "Каждую строку оберни в <tr>, а значения в строке — в <th> или <td>.",
      checks: [
        { type: "element", selector: "table", error: "Добавь таблицу <table>." },
        {
          type: "element",
          selector: "table tr",
          count: 2,
          error: "Добавь строку заголовков и строку данных.",
        },
        {
          type: "element",
          selector: "table th",
          count: 2,
          error: "Добавь две ячейки заголовков <th>.",
        },
        {
          type: "element",
          selector: "table td",
          count: 2,
          error: "Добавь две ячейки данных <td>.",
        },
        {
          type: "elementText",
          selector: "table th, table td",
          minLength: 1,
          error: "Заполни каждую ячейку текстом.",
        },
      ],
    },
    {
      id: "lesson-08-practice-books-table",
      title: "Таблица любимых книг",
      description: "Сделай таблицу с заголовками и двумя строками информации о книгах.",
      requirements: [
        "Добавь таблицу <table> и строку заголовков с двумя ячейками <th>.",
        "Добавь две строки <tr> с данными в ячейках <td>.",
        "Заполни все ячейки текстом.",
      ],
      placeholder:
        "<table>\n  <tr>\n    <th>Книга</th>\n    <th>Автор</th>\n  </tr>\n  <tr>\n    <td>Маленький принц</td>\n    <td>Антуан де Сент-Экзюпери</td>\n  </tr>\n  <tr>\n    <td>Хоббит</td>\n    <td>Джон Толкин</td>\n  </tr>\n</table>",
      solution:
        "<table>\n  <tr>\n    <th>Книга</th>\n    <th>Автор</th>\n  </tr>\n  <tr>\n    <td>Маленький принц</td>\n    <td>Антуан де Сент-Экзюпери</td>\n  </tr>\n  <tr>\n    <td>Хоббит</td>\n    <td>Джон Толкин</td>\n  </tr>\n</table>",
      hint: "В первой строке размести названия столбцов в <th>, а данные — в следующих строках с <td>.",
      checks: [
        { type: "element", selector: "table", error: "Создай таблицу <table>." },
        {
          type: "element",
          selector: "table tr",
          count: 3,
          error: "Добавь строку заголовков и две строки книг.",
        },
        {
          type: "element",
          selector: "table th",
          count: 2,
          error: "Добавь два заголовка столбцов <th>.",
        },
        {
          type: "element",
          selector: "table td",
          count: 4,
          error: "Добавь четыре ячейки данных <td>.",
        },
        {
          type: "elementText",
          selector: "table th, table td",
          minLength: 1,
          error: "Заполни заголовки и ячейки таблицы.",
        },
      ],
    },
    {
      id: "lesson-08-practice-schedule",
      title: "Собери таблицу расписания",
      description:
        "Объедини заголовок страницы и таблицу расписания с тремя занятиями и двумя столбцами.",
      requirements: [
        "Добавь заголовок страницы <h1>.",
        "Создай таблицу с заголовками столбцов «Время» и «Занятие».",
        "Добавь три строки с данными, используя <tr> и <td>.",
      ],
      placeholder:
        "<h1>Моё расписание</h1>\n<table>\n  <tr>\n    <th>Время</th>\n    <th>Занятие</th>\n  </tr>\n  <tr>\n    <td>09:00</td>\n    <td>Чтение</td>\n  </tr>\n  <tr>\n    <td>11:00</td>\n    <td>Прогулка</td>\n  </tr>\n  <tr>\n    <td>14:00</td>\n    <td>Учёба</td>\n  </tr>\n</table>",
      solution:
        "<h1>Моё расписание</h1>\n<table>\n  <tr>\n    <th>Время</th>\n    <th>Занятие</th>\n  </tr>\n  <tr>\n    <td>09:00</td>\n    <td>Чтение</td>\n  </tr>\n  <tr>\n    <td>11:00</td>\n    <td>Прогулка</td>\n  </tr>\n  <tr>\n    <td>14:00</td>\n    <td>Учёба</td>\n  </tr>\n</table>",
      hint: "В таблице должно быть четыре строки: одна с заголовками и три с расписанием.",
      checks: [
        { type: "heading", heading: "h1", error: "Добавь заголовок <h1>." },
        { type: "element", selector: "table", error: "Добавь таблицу <table>." },
        {
          type: "element",
          selector: "table tr",
          count: 4,
          error: "Добавь одну строку заголовков и три строки расписания.",
        },
        {
          type: "element",
          selector: "table th",
          count: 2,
          error: "Добавь заголовки «Время» и «Занятие» в <th>.",
        },
        {
          type: "element",
          selector: "table td",
          count: 6,
          error: "Заполни три строки расписания двумя ячейками <td>.",
        },
      ],
    },
  ],
  homework: [
    {
      id: "lesson-08-homework-courses",
      title: "Мои учебные предметы",
      description: "Составь таблицу предметов и дней, когда ты их изучаешь.",
      requirements: [
        "Создай таблицу с заголовками «Предмет» и «День».",
        "Добавь минимум две строки с данными.",
        "Каждую строку и ячейку оберни в соответствующие теги.",
      ],
      placeholder:
        "<table>\n  <tr>\n    <th>Предмет</th>\n    <th>День</th>\n  </tr>\n  <tr>\n    <td>HTML</td>\n    <td>Понедельник</td>\n  </tr>\n  <tr>\n    <td>Математика</td>\n    <td>Среда</td>\n  </tr>\n</table>",
      solution:
        "<table>\n  <tr>\n    <th>Предмет</th>\n    <th>День</th>\n  </tr>\n  <tr>\n    <td>HTML</td>\n    <td>Понедельник</td>\n  </tr>\n  <tr>\n    <td>Математика</td>\n    <td>Среда</td>\n  </tr>\n</table>",
    },
    {
      id: "lesson-08-homework-weather",
      title: "Погода на неделю",
      description: "Представь прогноз погоды в виде таблицы с днями и температурой.",
      requirements: [
        "Добавь заголовок <h1> и таблицу <table>.",
        "Создай два столбца с заголовками в ячейках <th>.",
        "Добавь не менее трёх строк данных в ячейках <td>.",
      ],
      placeholder:
        "<h1>Погода на неделю</h1>\n<table>\n  <tr>\n    <th>День</th>\n    <th>Температура</th>\n  </tr>\n  <tr>\n    <td>Понедельник</td>\n    <td>+18 °C</td>\n  </tr>\n  <tr>\n    <td>Вторник</td>\n    <td>+20 °C</td>\n  </tr>\n  <tr>\n    <td>Среда</td>\n    <td>+17 °C</td>\n  </tr>\n</table>",
      solution:
        "<h1>Погода на неделю</h1>\n<table>\n  <tr>\n    <th>День</th>\n    <th>Температура</th>\n  </tr>\n  <tr>\n    <td>Понедельник</td>\n    <td>+18 °C</td>\n  </tr>\n  <tr>\n    <td>Вторник</td>\n    <td>+20 °C</td>\n  </tr>\n  <tr>\n    <td>Среда</td>\n    <td>+17 °C</td>\n  </tr>\n</table>",
    },
    {
      id: "lesson-08-homework-catalog",
      title: "Небольшой каталог",
      description: "Придумай каталог своих любимых вещей и представь его в виде HTML-таблицы.",
      requirements: [
        "Добавь заголовок <h1> над таблицей.",
        "Добавь два заголовка столбцов в элементах <th>.",
        "Добавь минимум три строки с данными в элементах <td>.",
      ],
      placeholder:
        "<h1>Любимые фильмы</h1>\n<table>\n  <tr>\n    <th>Название</th>\n    <th>Жанр</th>\n  </tr>\n  <tr>\n    <td>Планета Земля</td>\n    <td>Документальный</td>\n  </tr>\n  <tr>\n    <td>Путешествие</td>\n    <td>Приключения</td>\n  </tr>\n  <tr>\n    <td>Космос</td>\n    <td>Научный</td>\n  </tr>\n</table>",
      solution:
        "<h1>Любимые фильмы</h1>\n<table>\n  <tr>\n    <th>Название</th>\n    <th>Жанр</th>\n  </tr>\n  <tr>\n    <td>Планета Земля</td>\n    <td>Документальный</td>\n  </tr>\n  <tr>\n    <td>Путешествие</td>\n    <td>Приключения</td>\n  </tr>\n  <tr>\n    <td>Космос</td>\n    <td>Научный</td>\n  </tr>\n</table>",
    },
  ],
};

export function Lesson08Theory() {
  return (
    <article className="lesson-theory">
      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon">
            <Table2 className="h-4 w-4" />
          </span>
          <div>
            <span className="lesson-theory-kicker">ДАННЫЕ В СТРОКАХ</span>
            <h2>Строки и ячейки таблицы</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            Таблица начинается с тега <code>&lt;table&gt;</code>. Каждую её строку создают тегом{" "}
            <code>&lt;tr&gt;</code>, а внутри строки размещают ячейки.
          </p>
          <div className="lesson-code">
            <div className="lesson-code-header">
              <span>Строка таблицы</span>
              <span>HTML</span>
            </div>
            <pre>
              <code>{`<table>
  <tr>
    <td>Анна</td>
    <td>Казань</td>
  </tr>
</table>`}</code>
            </pre>
          </div>
          <p>
            Тег <code>&lt;td&gt;</code> обозначает обычную ячейку с данными. Каждая ячейка должна
            находиться внутри строки <code>&lt;tr&gt;</code>, а строки — внутри таблицы.
          </p>
          <p>
            Таблица полезна, когда нужно сравнить связанные значения по строкам и столбцам:
            например, имя и город для каждого человека. Старайся располагать одинаковые виды данных
            в одном и том же столбце, чтобы таблицу было легко читать.
          </p>
        </div>
      </section>

      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon">
            <Lightbulb className="h-4 w-4" />
          </span>
          <div>
            <span className="lesson-theory-kicker">НАЗВАНИЯ СТОЛБЦОВ</span>
            <h2>Заголовочные ячейки th</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            Для ячеек, которые обозначают заголовки столбцов или строк, используют тег{" "}
            <code>&lt;th&gt;</code>. Он помогает понять, к какому заголовку относятся данные.
          </p>
          <div className="lesson-code lesson-code-compact">
            <div className="lesson-code-header">
              <span>Таблица с заголовками</span>
              <span>HTML</span>
            </div>
            <pre>
              <code>{`<table>
  <tr>
    <th>Имя</th>
    <th>Город</th>
  </tr>
  <tr>
    <td>Анна</td>
    <td>Казань</td>
  </tr>
</table>`}</code>
            </pre>
          </div>
          <div className="lesson-theory-note">
            <Check className="h-4 w-4" />
            <p>
              Запомни структуру: <code>table</code> содержит строки <code>tr</code>, строки —
              заголовки <code>th</code> или ячейки данных <code>td</code>. В практике собираем
              только такие таблицы с уже знакомыми заголовками.
            </p>
          </div>
          <p>
            Заголовочная ячейка <code>th</code> не просто выглядит как название: она помогает
            связать данные с их заголовками, в том числе при чтении таблицы вспомогательными
            технологиями. Используй таблицы для данных, а не для расположения блоков страницы.
          </p>
        </div>
      </section>

      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon">
            <Check className="h-4 w-4" />
          </span>
          <div>
            <span className="lesson-theory-kicker">АККУРАТНАЯ СТРУКТУРА</span>
            <h2>Не пропускай строки</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <div className="lesson-concept-list">
            <div>
              <code>&lt;table&gt;</code>
              <p>Оборачивает всю таблицу.</p>
            </div>
            <div>
              <code>&lt;tr&gt;</code>
              <p>Создаёт отдельную строку.</p>
            </div>
            <div>
              <code>&lt;th&gt; и &lt;td&gt;</code>
              <p>Обозначают заголовочную ячейку и ячейку с данными.</p>
            </div>
          </div>
          <div className="lesson-theory-takeaway">
            <strong>Запомни</strong>
            <p>
              Таблица содержит строки <code>tr</code>, а каждая строка — заголовочные ячейки{" "}
              <code>th</code> или ячейки данных <code>td</code>.
            </p>
          </div>
        </div>
      </section>
    </article>
  );
}
