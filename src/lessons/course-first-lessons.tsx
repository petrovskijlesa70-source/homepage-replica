import { Check, Code2, Lightbulb, Play } from "lucide-react";

export function PythonIntroTheory() {
  return (
    <article className="lesson-theory">
      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon">
            <Code2 className="h-4 w-4" />
          </span>
          <div>
            <span className="lesson-theory-kicker">ПЕРВЫЕ КОМАНДЫ</span>
            <h2>Программа и вывод текста</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            Python — язык программирования, в котором можно записать последовательность команд для
            компьютера. Начнём с <code>print()</code>: эта встроенная функция выводит значение в
            консоль, чтобы программа могла показать результат.
          </p>
          <div className="lesson-code">
            <div className="lesson-code-header">
              <span>Первая команда</span>
              <span>Python</span>
            </div>
            <pre>
              <code>{`print("Привет, мир!")`}</code>
            </pre>
          </div>
          <p>
            Текст заключён в кавычки, а круглые скобки показывают, какое значение передаётся
            функции. При запуске программы Python выполнит команду и выведет сообщение. Регистр
            важен: команда пишется именно как <code>print</code>.
          </p>
          <div className="lesson-theory-note">
            <Lightbulb className="h-4 w-4" />
            <p>
              Кавычки обозначают текстовое значение, а скобки группируют данные, которые получает
              команда.
            </p>
          </div>
        </div>
      </section>

      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon">
            <Play className="h-4 w-4" />
          </span>
          <div>
            <span className="lesson-theory-kicker">ЗНАЧЕНИЯ И ПЕРЕМЕННЫЕ</span>
            <h2>Сохраняй данные под именем</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            Переменная связывает понятное имя со значением. Знак <code>=</code> присваивает значение
            имени слева. Позже это имя можно использовать в других командах.
          </p>
          <div className="lesson-code lesson-code-compact">
            <div className="lesson-code-header">
              <span>Имя и возраст</span>
              <span>Python</span>
            </div>
            <pre>
              <code>{`name = "Аня"
age = 12
print(name)
print(age)`}</code>
            </pre>
          </div>
          <p>
            Здесь <code>name</code> хранит текст, а <code>age</code> — целое число. Текст записывают
            в кавычках, число — без них. Имена переменных помогают понять, для чего нужны данные.
          </p>
          <div className="lesson-concept-list">
            <div>
              <code>print(value)</code>
              <p>Выводит значение в консоль.</p>
            </div>
            <div>
              <code>name = value</code>
              <p>Сохраняет значение под выбранным именем.</p>
            </div>
            <div>
              <code>"текст" и 12</code>
              <p>Примеры текстового значения и целого числа.</p>
            </div>
          </div>
          <div className="lesson-theory-takeaway">
            <strong>Попробуй сам</strong>
            <p>
              Выведи своё приветствие командой <code>print()</code>, затем сохрани своё имя в
              переменную и выведи её значение.
            </p>
          </div>
        </div>
      </section>
    </article>
  );
}

export function CSharpIntroTheory() {
  return (
    <article className="lesson-theory">
      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon">
            <Code2 className="h-4 w-4" />
          </span>
          <div>
            <span className="lesson-theory-kicker">ПЕРВАЯ ПРОГРАММА</span>
            <h2>Что такое C#</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            C# (произносится «си-шарп») — язык программирования, на котором создают приложения,
            сервисы и игры. Код на C# обычно запускается на платформе .NET. Начнём с команды,
            которая выводит сообщение в консоль.
          </p>
          <div className="lesson-code">
            <div className="lesson-code-header">
              <span>Сообщение в консоли</span>
              <span>C#</span>
            </div>
            <pre>
              <code>{`Console.WriteLine("Привет, мир!");`}</code>
            </pre>
          </div>
          <p>
            <code>Console.WriteLine</code> выводит текст и переносит курсор на следующую строку.
            Текст передаётся в круглых скобках и записывается в кавычках. Точка с запятой завершает
            эту инструкцию.
          </p>
          <div className="lesson-theory-note">
            <Lightbulb className="h-4 w-4" />
            <p>
              В C# различаются большие и маленькие буквы: <code>Console</code> и{" "}
              <code>console</code> — разные имена.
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
            <span className="lesson-theory-kicker">ДАННЫЕ И ТИПЫ</span>
            <h2>Переменные в C#</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            Переменная хранит значение, а её тип указывает, какие данные в ней находятся. В C# тип
            пишут перед именем переменной. Например, <code>string</code> используют для текста, а{" "}
            <code>int</code> — для целых чисел.
          </p>
          <div className="lesson-code lesson-code-compact">
            <div className="lesson-code-header">
              <span>Переменные и вывод</span>
              <span>C#</span>
            </div>
            <pre>
              <code>{`string name = "Аня";
int age = 12;
Console.WriteLine(name);
Console.WriteLine(age);`}</code>
            </pre>
          </div>
          <p>
            Знак <code>=</code> присваивает значение переменной. Объявление переменной включает тип,
            имя и начальное значение; как и команда вывода, оно завершается точкой с запятой.
          </p>
          <div className="lesson-concept-list">
            <div>
              <code>string</code>
              <p>Тип для текстовых значений.</p>
            </div>
            <div>
              <code>int</code>
              <p>Тип для целых чисел.</p>
            </div>
            <div>
              <code>;</code>
              <p>Знак завершения инструкции.</p>
            </div>
          </div>
          <div className="lesson-theory-takeaway">
            <strong>Попробуй сам</strong>
            <p>
              Измени текст сообщения, объяви переменную типа <code>string</code> со своим именем и
              выведи её с помощью <code>Console.WriteLine</code>.
            </p>
          </div>
        </div>
      </section>
    </article>
  );
}

export function GameDevIntroTheory() {
  return (
    <article className="lesson-theory">
      <section className="lesson-theory-section">
        <div className="lesson-theory-heading">
          <span className="lesson-theory-icon">
            <Play className="h-4 w-4" />
          </span>
          <div>
            <span className="lesson-theory-kicker">ОСНОВА ИГРЫ</span>
            <h2>Как игра работает во время запуска</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <p>
            Игра — это не только изображение на экране. Пока она запущена, программа постоянно
            получает действия игрока, обновляет состояние игрового мира и показывает новый кадр.
            Повторяющаяся последовательность этих шагов называется игровым циклом.
          </p>
          <div className="lesson-code">
            <div className="lesson-code-header">
              <span>Упрощённая схема игрового цикла</span>
              <span>Псевдокод</span>
            </div>
            <pre>
              <code>{`пока игра запущена:
    получить ввод игрока
    обновить состояние мира
    нарисовать кадр`}</code>
            </pre>
          </div>
          <p>
            Это псевдокод: он передаёт идею, а не является готовой программой для конкретного языка.
            Цикл повторяется, пока игра не завершена. Каждый проход отвечает за очередной шаг
            симуляции и отображения.
          </p>
          <div className="lesson-theory-note">
            <Lightbulb className="h-4 w-4" />
            <p>
              Если игра только рисует кадры, но не обрабатывает ввод и не обновляет мир, игровой
              объект не сможет реагировать на действия игрока.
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
            <span className="lesson-theory-kicker">ТРИ ШАГА КАДРА</span>
            <h2>Ввод, обновление и отрисовка</h2>
          </div>
        </div>
        <div className="lesson-theory-card">
          <div className="lesson-concept-list">
            <div>
              <code>Ввод</code>
              <p>Читает нажатия клавиш, кнопок или другие команды игрока.</p>
            </div>
            <div>
              <code>Обновление</code>
              <p>Меняет состояние игры: позицию персонажа, счёт или состояние объектов.</p>
            </div>
            <div>
              <code>Отрисовка</code>
              <p>Показывает текущее состояние мира на экране.</p>
            </div>
          </div>
          <p>
            Эти части полезно разделять: обработка ввода решает, чего хочет игрок, обновление
            применяет игровые правила, а отрисовка отображает результат. Такое устройство облегчает
            поиск ошибок и развитие игры.
          </p>
          <div className="lesson-theory-takeaway">
            <strong>Попробуй сам</strong>
            <p>
              Представь игру с движущимся персонажем. Определи, что должно произойти на каждом из
              трёх шагов, когда игрок нажимает клавишу вправо.
            </p>
          </div>
        </div>
      </section>
    </article>
  );
}
