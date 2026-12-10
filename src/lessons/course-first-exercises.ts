import type { LessonExercise } from "../features/practice/model/exercise";

type CodeExerciseSpec = Omit<LessonExercise, "checks"> & {
  requiredCode: string[];
};

function createExercises(specs: CodeExerciseSpec[]): LessonExercise[] {
  return specs.map(({ requiredCode, ...exercise }) => ({
    ...exercise,
    checks: requiredCode.map((value) => ({
      type: "containsText" as const,
      value,
      error: `Добавь в решение ${value}.`,
    })),
  }));
}

export const courseFirstLessonExercises: Record<
  string,
  Record<"practice" | "homework", LessonExercise[]>
> = {
  "python-intro": {
    practice: createExercises([
      {
        id: "python-intro-practice-print",
        title: "Выведи приветствие",
        description: "Напиши команду Python, которая выводит короткое приветствие.",
        requirements: ["Используй print().", "Передай функции текст в кавычках."],
        placeholder: "# Напиши команду print()",
        solution: 'print("Привет, мир!")',
        requiredCode: ["print(", '"'],
      },
      {
        id: "python-intro-practice-variable",
        title: "Сохрани имя в переменную",
        description: "Создай переменную с именем и выведи её значение.",
        requirements: [
          "Создай переменную name и присвой ей текст.",
          "Выведи переменную командой print(name).",
        ],
        placeholder: "# Создай переменную name и выведи её",
        solution: 'name = "Аня"\nprint(name)',
        requiredCode: ["name =", "print(name)"],
      },
      {
        id: "python-intro-practice-profile",
        title: "Покажи имя и возраст",
        description: "Сохрани имя и возраст в переменные и выведи оба значения.",
        requirements: [
          "Создай переменные name и age.",
          "Выведи каждую переменную отдельной командой print().",
        ],
        placeholder: "# Создай переменные name и age, затем выведи их",
        solution: 'name = "Аня"\nage = 12\nprint(name)\nprint(age)',
        requiredCode: ["name =", "age =", "print(name)", "print(age)"],
      },
    ]),
    homework: createExercises([
      {
        id: "python-intro-homework-greeting",
        title: "Персональное приветствие",
        description: "Собери короткую программу, которая хранит имя и приветствует пользователя.",
        requirements: ["Сохрани имя в переменную name.", "Выведи приветствие с помощью print()."],
        placeholder: "# Напиши программу-приветствие",
        solution: 'name = "Аня"\nprint("Привет,", name)',
        requiredCode: ["name =", "print(", "Привет"],
      },
      {
        id: "python-intro-homework-age",
        title: "Имя и возраст",
        description: "Сохрани своё имя и возраст, затем выведи их.",
        requirements: ["Используй переменные name и age.", "Выведи обе переменные через print()."],
        placeholder: "# Создай и выведи переменные name и age",
        solution: 'name = "Аня"\nage = 12\nprint(name)\nprint(age)',
        requiredCode: ["name =", "age =", "print(name)", "print(age)"],
      },
      {
        id: "python-intro-homework-profile",
        title: "Карточка ученика",
        description: "Составь программу с двумя данными ученика и выведи их отдельными строками.",
        requirements: ["Сохрани имя в name и возраст в age.", "Выведи оба значения."],
        placeholder: "# Напиши программу-карточку",
        solution: 'name = "Аня"\nage = 12\nprint(name)\nprint(age)',
        requiredCode: ["name =", "age =", "print(name)", "print(age)"],
      },
    ]),
  },
  "csharp-intro": {
    practice: createExercises([
      {
        id: "csharp-intro-practice-print",
        title: "Выведи сообщение",
        description: "Напиши C#-инструкцию для вывода приветствия в консоль.",
        requirements: [
          "Используй Console.WriteLine().",
          "Передай текст в двойных кавычках.",
          "Заверши инструкцию точкой с запятой.",
        ],
        placeholder: "// Напиши команду вывода",
        solution: 'Console.WriteLine("Привет, мир!");',
        requiredCode: ["Console.WriteLine(", '"', ";"],
      },
      {
        id: "csharp-intro-practice-variable",
        title: "Сохрани имя",
        description: "Объяви строковую переменную name и выведи её.",
        requirements: ["Объяви переменную типа string.", "Выведи name через Console.WriteLine()."],
        placeholder: "// Объяви и выведи переменную name",
        solution: 'string name = "Аня";\nConsole.WriteLine(name);',
        requiredCode: ["string name =", "Console.WriteLine(name)"],
      },
      {
        id: "csharp-intro-practice-profile",
        title: "Имя и возраст",
        description: "Создай переменные для имени и возраста и выведи обе.",
        requirements: ["Используй string для имени и int для возраста.", "Выведи обе переменные."],
        placeholder: "// Объяви name и age, затем выведи значения",
        solution:
          'string name = "Аня";\nint age = 12;\nConsole.WriteLine(name);\nConsole.WriteLine(age);',
        requiredCode: [
          "string name =",
          "int age =",
          "Console.WriteLine(name)",
          "Console.WriteLine(age)",
        ],
      },
    ]),
    homework: createExercises([
      {
        id: "csharp-intro-homework-greeting",
        title: "Приветствие в консоли",
        description: "Сохрани имя в переменную и выведи персональное приветствие.",
        requirements: [
          "Создай переменную string name.",
          "Выведи приветствие через Console.WriteLine().",
        ],
        placeholder: "// Напиши программу-приветствие",
        solution: 'string name = "Аня";\nConsole.WriteLine("Привет, " + name);',
        requiredCode: ["string name =", "Console.WriteLine(", "Привет"],
      },
      {
        id: "csharp-intro-homework-age",
        title: "Карточка с возрастом",
        description: "Создай переменные имени и возраста и выведи их отдельными командами.",
        requirements: ["Используй string name и int age.", "Выведи name и age."],
        placeholder: "// Создай карточку и выведи значения",
        solution:
          'string name = "Аня";\nint age = 12;\nConsole.WriteLine(name);\nConsole.WriteLine(age);',
        requiredCode: [
          "string name =",
          "int age =",
          "Console.WriteLine(name)",
          "Console.WriteLine(age)",
        ],
      },
      {
        id: "csharp-intro-homework-profile",
        title: "Краткий профиль",
        description: "Собери фрагмент программы, который выводит имя и возраст ученика.",
        requirements: [
          "Объяви строковую переменную и целочисленную переменную.",
          "Выведи обе с помощью Console.WriteLine().",
        ],
        placeholder: "// Напиши код профиля ученика",
        solution:
          'string studentName = "Аня";\nint studentAge = 12;\nConsole.WriteLine(studentName);\nConsole.WriteLine(studentAge);',
        requiredCode: [
          "string studentName =",
          "int studentAge =",
          "Console.WriteLine(studentName)",
          "Console.WriteLine(studentAge)",
        ],
      },
    ]),
  },
  "gamedev-intro": {
    practice: createExercises([
      {
        id: "gamedev-intro-practice-loop",
        title: "Опиши игровой цикл",
        description: "Запиши псевдокод повторяющихся шагов игры.",
        requirements: [
          "Укажи условие, что игра запущена.",
          "Добавь получение ввода, обновление мира и отрисовку кадра.",
        ],
        placeholder: "# Опиши шаги игрового цикла",
        solution: "пока игра запущена:\n  получить ввод\n  обновить мир\n  нарисовать кадр",
        requiredCode: ["пока игра запущена", "получить ввод", "обновить мир", "нарисовать кадр"],
      },
      {
        id: "gamedev-intro-practice-input",
        title: "Добавь обработку ввода",
        description: "Опиши, что делает игра, если игрок нажал клавишу вправо.",
        requirements: ["Укажи проверку нажатия вправо.", "Обнови положение персонажа."],
        placeholder: "# Запиши обработку клавиши вправо",
        solution: "если нажата клавиша вправо:\n  увеличить позицию персонажа по x",
        requiredCode: ["если нажата клавиша вправо", "позицию персонажа"],
      },
      {
        id: "gamedev-intro-practice-state",
        title: "Обнови состояние игры",
        description: "Запиши примеры данных игрового мира, которые меняются при обновлении.",
        requirements: ["Укажи позицию персонажа.", "Добавь изменение счёта или состояния объекта."],
        placeholder: "# Опиши обновление состояния мира",
        solution: "позиция персонажа = новая позиция\nсчёт = счёт + 1",
        requiredCode: ["позиция персонажа", "счёт ="],
      },
    ]),
    homework: createExercises([
      {
        id: "gamedev-intro-homework-loop",
        title: "Схема игрового цикла",
        description: "Составь полный план одного прохода игрового цикла.",
        requirements: [
          "Пока игра запущена, получай ввод игрока.",
          "Обновляй мир, затем отрисовывай кадр.",
        ],
        placeholder: "# Составь схему игрового цикла",
        solution:
          "пока игра запущена:\n  получить ввод игрока\n  обновить состояние мира\n  отрисовать кадр",
        requiredCode: [
          "пока игра запущена",
          "получить ввод",
          "обновить состояние мира",
          "отрисовать кадр",
        ],
      },
      {
        id: "gamedev-intro-homework-movement",
        title: "Движение персонажа",
        description: "Опиши, как игра обработает нажатие клавиши и переместит персонажа.",
        requirements: ["Проверь нажатие клавиши вправо.", "Измени координату x персонажа."],
        placeholder: "# Опиши движение персонажа",
        solution: "если нажата клавиша вправо:\n  x персонажа = x персонажа + скорость",
        requiredCode: ["если нажата клавиша вправо", "x персонажа", "скорость"],
      },
      {
        id: "gamedev-intro-homework-frame",
        title: "Три этапа кадра",
        description: "Расположи обработку ввода, обновление состояния и отрисовку в игровом цикле.",
        requirements: [
          "Включи ввод игрока и обновление состояния.",
          "Последним шагом укажи отрисовку кадра.",
        ],
        placeholder: "# Запиши три этапа игрового кадра",
        solution: "получить ввод игрока\nобновить состояние игры\nотрисовать кадр",
        requiredCode: ["получить ввод", "обновить состояние", "отрисовать кадр"],
      },
    ]),
  },
};
