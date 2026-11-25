import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import preview from "@/assets/course-preview.jpg";
import { Search, Bell, ChevronDown, ChevronUp, BarChart3, HelpCircle, Code2, Moon, ArrowRight, Minus, Plus, BookOpen, Sparkles, Check, ArrowLeft, ChevronRight, ClipboardList, CircleCheck, RotateCcw } from "lucide-react";
import { Lesson01Theory, lesson01Exercises } from "../lessons/lesson-01";
import { Lesson02Theory, lesson02Exercises } from "../lessons/lesson-02";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Кодспэйс — Мой прогресс" },
    ],
  }),
  component: Index,
});

const courses = [
  { id: "web", name: "Веб-разработка", hasSubmenu: true },
  { id: "python", name: "Python: Старт" },
  { id: "csharp", name: "Основы C#" },
  { id: "gamedev", name: "Геймдев на чистом коде" },
] as const;

type CourseId = (typeof courses)[number]["id"];

const courseDescriptions: Record<CourseId, string> = {
  web: "Создавайте сайты и изучайте технологии, на которых работает современный интернет.",
  python: "Начните программировать на Python: от первых команд до собственных проектов.",
  csharp: "Познакомьтесь с C# и основами разработки приложений.",
  gamedev: "Создавайте игры без готовых движков: изучайте игровой цикл, графику, физику и архитектуру проектов.",
};

const courseOutlines: Record<CourseId, { overview: string; topics: string[]; outcome: string }> = {
  web: {
    overview: "На курсе вы пройдёте путь от основ HTML и CSS до интерактивных веб-страниц и современных подходов к разработке.",
    topics: ["HTML и CSS", "JavaScript", "DOM и адаптивность", "Frontend-фреймворки", "Backend-сервисы"],
    outcome: "Сможете собрать и оформить собственную веб-страницу, добавить интерактивность и понять, как устроен современный сайт.",
  },
  python: {
    overview: "Познакомьтесь с Python, научитесь работать с основными конструкциями языка и постепенно переходите к небольшим проектам.",
    topics: ["Основы Python", "Объектно-ориентированное программирование", "Работа с данными", "Библиотеки", "Проекты"],
    outcome: "Научитесь писать программы на Python и применять язык для решения учебных задач и создания проектов.",
  },
  csharp: {
    overview: "Изучите основы C#, принципы объектно-ориентированного программирования и инструменты платформы .NET.",
    topics: ["Основы C#", "ООП в C#", ".NET", "Desktop-приложения", "Разработка игр"],
    outcome: "Разберётесь в базовых конструкциях C# и сможете перейти к созданию приложений и игровых проектов.",
  },
  gamedev: {
    overview: "Разберитесь с основами создания игр на чистом коде: от рендеринга и игрового цикла до физики, ввода и организации проекта.",
    topics: ["Игровой цикл", "Рендеринг", "Ввод и управление", "Физика и столкновения", "Архитектура игры"],
    outcome: "Поймёте принципы работы игровых систем и сможете планировать и создавать собственные 2D-игры без готового игрового движка.",
  },
};

const webSubmodules = [
  { id: "html", name: "Блок 1 · HTML", hasLessons: true },
  { id: "html-css", name: "Блок 2 · HTML + CSS" },
] as const;

const htmlLessons = [
  { id: "intro", name: "Введение в HTML" },
  { id: "structure", name: "Структура документа" },
  { id: "tags", name: "Теги и атрибуты" },
  { id: "headings", name: "Заголовки и параграфы" },
  { id: "links", name: "Ссылки и навигация" },
  { id: "images", name: "Изображения" },
  { id: "lists", name: "Списки" },
  { id: "tables", name: "Таблицы" },
  { id: "forms", name: "Формы" },
  { id: "semantic", name: "Семантические теги" },
] as const;

type LessonSection = "theory" | "practice" | "homework";
type ExerciseMode = Extract<LessonSection, "practice" | "homework">;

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

function LessonExercises({ mode, exercises, onGoToHomework }: { mode: ExerciseMode; exercises: LessonExercise[]; onGoToHomework?: () => void }) {
  const [selectedExerciseIndex, setSelectedExerciseIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checkedExercises, setCheckedExercises] = useState<Set<string>>(new Set());
  const [showSolution, setShowSolution] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [statuses, setStatuses] = useState<Record<string, { type: "success" | "error"; message: string }>>({});
  const [previewRefreshKey, setPreviewRefreshKey] = useState(0);
  const exercise = exercises[selectedExerciseIndex];

  useEffect(() => {
    const completedIds = exercises
      .map(item => item.id)
      .filter(id => localStorage.getItem(`codespace-exercise-complete-${id}`) === "true");
    setCheckedExercises(new Set(completedIds));
  }, [exercises]);

  const updateAnswer = (value: string) => {
    setAnswers(previous => ({ ...previous, [exercise.id]: value }));
    setStatuses(previous => {
      const next = { ...previous };
      delete next[exercise.id];
      return next;
    });
  };

  const checkAnswer = () => {
    const code = answers[exercise.id] ?? "";
    const document = new DOMParser().parseFromString(code, "text/html");

    for (const check of exercise.checks ?? []) {
      let valid = true;

      if (check.type === "heading") {
        const headings = Array.from(document.querySelectorAll(check.heading ? check.heading : "h1,h2,h3"));
        const heading = headings.find(item => item.textContent?.trim());
        const text = heading?.textContent?.trim() ?? "";
        valid = Boolean(text) && text.length >= 3;
        if (valid && check.notContains) {
          valid = check.notContains.every(fragment => !text.toLowerCase().includes(fragment.toLowerCase()));
        }
      } else if (check.type === "paragraphs") {
        const paragraphs = Array.from(document.querySelectorAll("p"));
        valid = paragraphs.length >= check.count &&
          paragraphs.slice(0, check.count).every(item => (item.textContent?.trim().length ?? 0) >= (check.minLength ?? 1));
      } else if (check.type === "doctype") {
        valid = code.trim().toLowerCase().startsWith("<!doctype html>");
      } else if (check.type === "rootLang") {
        valid = document.documentElement.getAttribute("lang")?.toLowerCase() === check.lang.toLowerCase();
      } else if (check.type === "headBody") {
        valid = Boolean(document.head) && Boolean(document.body) &&
          Boolean(document.documentElement.querySelector("html > head")) &&
          Boolean(document.documentElement.querySelector("html > body"));
      } else if (check.type === "metaCharset") {
        valid = Boolean(document.querySelector('meta[charset]'));
      } else if (check.type === "metaViewport") {
        valid = Boolean(document.querySelector('meta[name="viewport"]'));
      } else if (check.type === "title") {
        valid = (document.querySelector("title")?.textContent?.trim().toLowerCase() ?? "") === check.text.toLowerCase();
      } else if (check.type === "noCssJs") {
        valid = !document.querySelector("style,script");
      }

      if (!valid) {
        setStatuses(previous => ({ ...previous, [exercise.id]: { type: "error", message: check.error } }));
        return;
      }
    }

    setStatuses(previous => ({ ...previous, [exercise.id]: { type: "success", message: "Задание выполнено!" } }));
    setCheckedExercises(previous => new Set(previous).add(exercise.id));
    localStorage.setItem(`codespace-exercise-complete-${exercise.id}`, "true");
  };

  const clearAnswer = () => {
    setAnswers(previous => ({ ...previous, [exercise.id]: exercise.placeholder }));
    setStatuses(previous => {
      const next = { ...previous };
      delete next[exercise.id];
      return next;
    });
    setCheckedExercises(previous => {
      const next = new Set(previous);
      next.delete(exercise.id);
      localStorage.removeItem(`codespace-exercise-complete-${exercise.id}`);
      return next;
    });
  };

  return (
    <div className="lesson-exercises">
      <aside className="exercise-list">
        <div className="exercise-list-heading">
          <span>{mode === "practice" ? "ТРЕНИРОВКА" : "САМОСТОЯТЕЛЬНАЯ РАБОТА"}</span>
          <strong>{exercises.length} задания</strong>
        </div>
        {exercises.map((item, index) => (
          <button
            key={item.id}
            type="button"
            className={`exercise-list-item ${index === selectedExerciseIndex ? "exercise-list-item-active" : ""}`}
            onClick={() => {
              setSelectedExerciseIndex(index);
              setShowSolution(false);
              setShowHint(false);
            }}
          >
            <span className="exercise-list-number">{checkedExercises.has(item.id) ? <Check className="h-3 w-3" /> : index + 1}</span>
            <span className="exercise-list-title">{item.title}</span>
          </button>
        ))}
        <div className="exercise-list-note">
          <Code2 className="h-3.5 w-3.5" />
          <span>Пиши код прямо в редакторе</span>
        </div>
      </aside>

      <section className="exercise-work">
        <div className="exercise-heading">
          <div className="exercise-heading-icon"><Code2 className="h-4 w-4" /></div>
          <div>
            <span>ЗАДАНИЕ {selectedExerciseIndex + 1} ИЗ {exercises.length}</span>
            <h2>{exercise.title}</h2>
          </div>
        </div>

        <div className="exercise-prompt">
          <strong>Что нужно сделать</strong>
          <p>{exercise.description}</p>
          <ul>
            {exercise.requirements.map(requirement => <li key={requirement}>{requirement}</li>)}
          </ul>
        </div>

        <div className="exercise-sandbox">
          <div className="exercise-editor">
            <div className="exercise-editor-header">
              <span><span className="exercise-editor-dot" /> index.html</span>
              <button type="button" className="exercise-reset-button" onClick={clearAnswer}>
                <RotateCcw className="h-3 w-3" /> Сбросить код
              </button>
            </div>
            <textarea
              aria-label={`Поле для решения: ${exercise.title}`}
              autoCapitalize="off"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              value={answers[exercise.id] ?? ""}
              onChange={event => updateAnswer(event.target.value)}
              onKeyDown={event => {
                if (event.key !== "Tab") return;
                event.preventDefault();
                const textarea = event.currentTarget;
                const start = textarea.selectionStart;
                const end = textarea.selectionEnd;
                const value = textarea.value;
                const nextValue = `${value.slice(0, start)}  ${value.slice(end)}`;
                updateAnswer(nextValue);
                requestAnimationFrame(() => {
                  textarea.selectionStart = start + 2;
                  textarea.selectionEnd = start + 2;
                });
              }}
              placeholder={exercise.placeholder}
            />
            <div className="exercise-editor-footer">
              <span>{(answers[exercise.id] ?? "").split("\n").length} строк</span>
              <span>HTML</span>
            </div>
          </div>

          <div className="exercise-preview">
            <div className="exercise-preview-header">
              <span>Предпросмотр</span>
              <div>
                <span className="exercise-live-badge"><span /> Live</span>
                <button type="button" onClick={() => setPreviewRefreshKey(key => key + 1)}>
                  <RotateCcw className="h-3 w-3" /> Обновить
                </button>
              </div>
            </div>
            <iframe
              key={previewRefreshKey}
              title={`Предпросмотр: ${exercise.title}`}
              sandbox=""
              srcDoc={answers[exercise.id] ?? ""}
            />
          </div>
        </div>

        <button
          type="button"
          className="exercise-solution-toggle"
          aria-expanded={showSolution}
          aria-controls={`exercise-solution-${exercise.id}`}
          onClick={() => setShowSolution(isVisible => !isVisible)}
        >
          {showSolution ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          {showSolution ? "Скрыть эталонное решение" : "Показать эталонное решение"}
        </button>
        <div
          className="exercise-solution"
          id={`exercise-solution-${exercise.id}`}
          hidden={!showSolution}
        >
          <div className="exercise-solution-header">
            <strong>Эталонное решение</strong>
            <span>HTML</span>
          </div>
          <pre><code>{exercise.solution}</code></pre>
        </div>

        <div className="exercise-actions">
          <button
            type="button"
            className="exercise-hint-button"
            aria-expanded={showHint}
            onClick={() => setShowHint(isVisible => !isVisible)}
          >
            <Sparkles className="h-3.5 w-3.5" /> {showHint ? "Скрыть подсказку" : "Подсказка"}
          </button>
          <button type="button" className="exercise-check-button" onClick={checkAnswer}>
            <Check className="h-3.5 w-3.5" /> Проверить решение
          </button>
        </div>

        {showHint && (
          <div className="exercise-hint" role="note">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{exercise.hint ?? "Используй подходящие HTML-теги из условия задания."}</span>
          </div>
        )}

        {statuses[exercise.id]?.type === "error" && (
          <div className="exercise-error" role="alert">
            <span className="exercise-status-icon">!</span>
            <span>{statuses[exercise.id].message}</span>
          </div>
        )}

        {statuses[exercise.id]?.type === "success" && (
          <div className="exercise-success" role="status">
            <CircleCheck className="h-4 w-4" />
            <span><strong>Задание выполнено!</strong></span>
            {mode === "practice" && selectedExerciseIndex === exercises.length - 1 ? (
              <button type="button" onClick={onGoToHomework}>
                Перейти к домашке <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button type="button" onClick={() => {
                setSelectedExerciseIndex(index => Math.min(exercises.length - 1, index + 1));
                setShowSolution(false);
                setShowHint(false);
              }}>
                Следующее задание <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        )}

        <div className="exercise-pagination">
          <button
            type="button"
            disabled={selectedExerciseIndex === 0}
            onClick={() => {
              setSelectedExerciseIndex(index => Math.max(0, index - 1));
              setShowSolution(false);
              setShowHint(false);
            }}
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Предыдущее
          </button>
          <span>{selectedExerciseIndex + 1} / {exercises.length}</span>
          <button
            type="button"
            disabled={selectedExerciseIndex === exercises.length - 1}
            onClick={() => {
              setSelectedExerciseIndex(index => Math.min(exercises.length - 1, index + 1));
              setShowSolution(false);
              setShowHint(false);
            }}
          >
            Следующее <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>
    </div>
  );
}

const courseData = {
  web: {
    nodes: [
      { id: "start", label: "Старт", x: 46, y: 100 },
      { id: "html", label: "HTML/CSS", x: 64, y: 185, w: 166 },
      { id: "js", label: "JavaScript", x: 330, y: 155, w: 128 },
      { id: "dom", label: "DOM/Адаптивность", x: 508, y: 95, w: 208 },
      { id: "webdev", label: "Веб-разработка", x: 300, y: 270, w: 155, active: true },
      { id: "frameworks", label: "Frontend frameworks", x: 412, y: 455, w: 170 },
      { id: "backend", label: "Backend services", x: 635, y: 455, w: 158 },
    ],
    connections: [
      { from: "start", to: "html" },
      { from: "html", to: "webdev" },
      { from: "js", to: "webdev" },
      { from: "webdev", to: "frameworks" },
      { from: "webdev", to: "backend" },
    ],
    goal: { label: "Junior Developer", x: 700, y: 62 }
  },
  python: {
    nodes: [
      { id: "start", label: "Старт", x: 46, y: 100 },
      { id: "basics", label: "Основы Python", x: 64, y: 185, w: 166 },
      { id: "oop", label: "ООП", x: 330, y: 155, w: 128 },
      { id: "data", label: "Работа с данными", x: 508, y: 95, w: 208 },
      { id: "pythondev", label: "Python: Старт", x: 300, y: 270, w: 155, active: true },
      { id: "libraries", label: "Библиотеки", x: 412, y: 455, w: 170 },
      { id: "projects", label: "Проекты", x: 635, y: 455, w: 158 },
    ],
    connections: [
      { from: "start", to: "basics" },
      { from: "basics", to: "pythondev" },
      { from: "oop", to: "pythondev" },
      { from: "pythondev", to: "libraries" },
      { from: "pythondev", to: "projects" },
    ],
    goal: { label: "Python Developer", x: 700, y: 62 }
  },
  csharp: {
    nodes: [
      { id: "start", label: "Старт", x: 46, y: 100 },
      { id: "basics", label: "Основы C#", x: 64, y: 185, w: 166 },
      { id: "oop", label: "ООП в C#", x: 330, y: 155, w: 128 },
      { id: "net", label: ".NET Framework", x: 508, y: 95, w: 208 },
      { id: "csharpdev", label: "Основы C#", x: 300, y: 270, w: 155, active: true },
      { id: "desktop", label: "Desktop apps", x: 412, y: 455, w: 170 },
      { id: "games", label: "Unity/C# Games", x: 635, y: 455, w: 158 },
    ],
    connections: [
      { from: "start", to: "basics" },
      { from: "basics", to: "csharpdev" },
      { from: "oop", to: "csharpdev" },
      { from: "csharpdev", to: "desktop" },
      { from: "csharpdev", to: "games" },
    ],
    goal: { label: "C# Developer", x: 700, y: 62 }
  },
  gamedev: {
    nodes: [
      { id: "start", label: "Старт", x: 46, y: 100 },
      { id: "loop", label: "Игровой цикл", x: 64, y: 185, w: 166 },
      { id: "rendering", label: "Рендеринг", x: 330, y: 155, w: 128 },
      { id: "input", label: "Ввод и управление", x: 508, y: 95, w: 208 },
      { id: "gamedev", label: "Геймдев", x: 300, y: 270, w: 155, active: true },
      { id: "physics", label: "Физика", x: 412, y: 455, w: 170 },
      { id: "architecture", label: "Архитектура проекта", x: 635, y: 455, w: 158 },
    ],
    connections: [
      { from: "start", to: "loop" },
      { from: "loop", to: "gamedev" },
      { from: "rendering", to: "gamedev" },
      { from: "gamedev", to: "physics" },
      { from: "gamedev", to: "architecture" },
    ],
    goal: { label: "Independent Game Developer", x: 700, y: 62 }
  },
} as const;

function Node({ x, y, w, children, active, onClick }: { x: number; y: number; w: number; children: ReactNode; active?: boolean; onClick?: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      style={{ left: x, top: y, width: w }}
      onClick={onClick}
      className={`map-node absolute rounded-lg border px-3 py-2.5 text-left text-[13px] leading-snug transition-all duration-200 ${active ? "map-node-active" : ""}`}>
      {children}
    </button>
  );
}

function CourseCard({ title }: { title: string }) {
  return (
    <section className="course-card absolute left-[495px] top-[235px] flex w-[318px] gap-3.5 rounded-2xl border p-3.5">
      <img
        src={preview}
        alt=""
        className="course-card-image h-[104px] w-[82px] shrink-0 rounded-xl object-cover object-top"
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="course-card-eyebrow">ВАШ КУРС</div>
        <h2 className="mt-1 truncate text-sm font-semibold tracking-[-0.01em]">{title}</h2>
        <div className="mt-auto pt-3">
          <span className="text-[10px] text-muted-foreground">Выбранный курс</span>
        </div>
      </div>
    </section>
  );
}

function CourseCatalog({ selectedCourse, onContinue, onSelect }: { selectedCourse: (typeof courses)[number]; onContinue: (courseId: CourseId) => void; onSelect: (courseId: CourseId) => void }) {
  return (
    <div className="course-catalog custom-scrollbar">
      <div className="catalog-intro">
        <div className="catalog-kicker"><Sparkles className="h-3.5 w-3.5" /> ТВОЙ ПУТЬ В КОДЕ</div>
        <h1>Выберите курс</h1>
        <p>Учитесь в своём темпе и шаг за шагом осваивайте новые навыки.</p>
      </div>

      <section className="featured-course" aria-label="Начать обучение">
        <div className="featured-course-copy">
          <div className="featured-course-kicker"><BookOpen className="h-3.5 w-3.5" /> НАЧНИТЕ ОБУЧЕНИЕ</div>
          <h2>{selectedCourse.name}</h2>
          <p>{courseDescriptions[selectedCourse.id]}</p>
          <button type="button" className="featured-course-button" onClick={() => onContinue(selectedCourse.id)}>
            Начать курс <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      <section className="catalog-section" aria-labelledby="catalog-courses-heading">
        <div className="catalog-section-heading">
          <div>
            <h2 id="catalog-courses-heading">Все курсы</h2>
            <p>Найдите направление, которое вам интересно</p>
          </div>
          <span className="catalog-count">{courses.length} направлений</span>
        </div>
        <div className="catalog-course-grid">
          {courses.map((course) => (
            <button
              key={course.id}
              type="button"
              data-course={course.id}
              className="catalog-course-card"
              onClick={() => onSelect(course.id)}
            >
              <span className="catalog-course-top">
                <span className="catalog-course-icon"><Code2 className="h-4 w-4" /></span>
              </span>
              <span className="catalog-course-name">{course.name}</span>
              <span className="catalog-course-description">{courseDescriptions[course.id]}</span>
              <span className="catalog-course-bottom">
                <span className="catalog-course-action">Открыть карту <ArrowRight className="h-3.5 w-3.5" /></span>
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

function StartedCourses({ startedCourses, onOpen, onBrowse }: { startedCourses: (typeof courses)[number][]; onOpen: (courseId: CourseId) => void; onBrowse: () => void }) {
  return (
    <div className="started-courses custom-scrollbar">
      <div className="started-courses-header">
        <div className="catalog-kicker"><BarChart3 className="h-3.5 w-3.5" /> ТВОЁ ОБУЧЕНИЕ</div>
        <h1>Мой прогресс</h1>
        <p>Здесь собраны курсы, которые ты уже начал. Выбери курс, чтобы продолжить обучение.</p>
      </div>

      {startedCourses.length > 0 ? (
        <section className="started-course-section" aria-labelledby="started-courses-heading">
          <div className="catalog-section-heading">
            <div>
              <h2 id="started-courses-heading">Начатые курсы</h2>
              <p>{startedCourses.length} {startedCourses.length === 1 ? "курс" : "курса"}</p>
            </div>
          </div>
          <div className="started-course-grid">
            {startedCourses.map(course => (
              <button
                key={course.id}
                type="button"
                className="started-course-card"
                onClick={() => onOpen(course.id)}
              >
                <span className="started-course-icon"><Code2 className="h-4 w-4" /></span>
                <span className="started-course-copy">
                  <strong>{course.name}</strong>
                  <span>{courseDescriptions[course.id]}</span>
                </span>
                <span className="started-course-action">Открыть карту <ArrowRight className="h-3.5 w-3.5" /></span>
              </button>
            ))}
          </div>
        </section>
      ) : (
        <section className="started-courses-empty">
          <span className="started-empty-icon"><BookOpen className="h-5 w-5" /></span>
          <h2>Пока нет начатых курсов</h2>
          <p>Выбери направление в каталоге и нажми «Начать курс» — после этого оно появится здесь.</p>
          <button type="button" className="featured-course-button" onClick={onBrowse}>
            Перейти к курсам <ArrowRight className="h-4 w-4" />
          </button>
        </section>
      )}
    </div>
  );
}

function CourseDetails({ course, onBack, onStart }: { course: (typeof courses)[number]; onBack: () => void; onStart: (courseId: CourseId) => void }) {
  const outline = courseOutlines[course.id];

  return (
    <div className="course-details custom-scrollbar">
      <button type="button" className="course-details-back" onClick={onBack}>
        <ArrowLeft className="h-3.5 w-3.5" /> Все курсы
      </button>
      <div className="course-details-layout">
        <aside className="course-start-panel">
          <div className="course-start-icon"><Code2 className="h-5 w-5" /></div>
          <span className="course-start-label">ГОТОВЫ НАЧАТЬ?</span>
          <button type="button" className="course-start-button" onClick={() => onStart(course.id)}>
            Начать курс <ArrowRight className="h-4 w-4" />
          </button>
        </aside>

        <article className="course-details-content">
          <div className="catalog-kicker"><BookOpen className="h-3.5 w-3.5" /> О КУРСЕ</div>
          <h1>{course.name}</h1>
          <p className="course-details-lead">{courseDescriptions[course.id]}</p>
          <section className="course-details-section">
            <h2>О чём этот курс</h2>
            <p>{outline.overview}</p>
          </section>
          <section className="course-details-section">
            <h2>Что вы изучите</h2>
            <ul className="course-topic-list">
              {outline.topics.map(topic => (
                <li key={topic}><Check className="h-3.5 w-3.5" />{topic}</li>
              ))}
            </ul>
          </section>
          <section className="course-details-section course-outcome">
            <h2>Результат обучения</h2>
            <p>{outline.outcome}</p>
          </section>
        </article>
      </div>
    </div>
  );
}

function Index() {
  const [zoom, setZoom] = useState(100);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [selectedCourseId, setSelectedCourseId] = useState("web");
  const [showCatalog, setShowCatalog] = useState(true);
  const [showStartedCourses, setShowStartedCourses] = useState(false);
  const [startedCourseIds, setStartedCourseIds] = useState<CourseId[]>([]);
  const [detailCourseId, setDetailCourseId] = useState<CourseId | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [expandedCourses, setExpandedCourses] = useState<Set<string>>(new Set(["web"]));
  const [expandedSubmodules, setExpandedSubmodules] = useState<Set<string>>(new Set());
  const [selectedSubmoduleId, setSelectedSubmoduleId] = useState<string | null>(null);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
  const [selectedLessonSection, setSelectedLessonSection] = useState<LessonSection>("theory");
  const drag = useRef<{ x: number; y: number } | null>(null);

  const currentCourseData = courseData[selectedCourseId as keyof typeof courseData];
  const selectedNode = selectedNodeId ? currentCourseData?.nodes.find(n => n.id === selectedNodeId) : currentCourseData?.nodes.find((n): n is typeof n & { active: true } => 'active' in n && n.active);
  const selectedSubmodule = selectedSubmoduleId ? webSubmodules.find(s => s.id === selectedSubmoduleId) : null;
  const selectedLesson = selectedLessonId ? htmlLessons.find(l => l.id === selectedLessonId) : null;
  const selectedLessonNumber = selectedLesson ? htmlLessons.findIndex(lesson => lesson.id === selectedLesson.id) + 1 : 0;

  const handleCourseClick = (courseId: string) => {
    const course = courses.find(c => c.id === courseId);
    if (course?.hasSubmenu) {
      setExpandedCourses(prev => {
        const newSet = new Set(prev);
        if (newSet.has(courseId)) {
          newSet.delete(courseId);
        } else {
          newSet.add(courseId);
        }
        return newSet;
      });
      return;
    }

    setSelectedCourseId(courseId);
    setDetailCourseId(course.id);
    setSelectedLessonId(null);
    setSelectedSubmoduleId(null);
    setShowStartedCourses(false);
    setShowCatalog(false);
  };

  const handleSubmoduleClick = (submoduleId: string) => {
    const submodule = webSubmodules.find(s => s.id === submoduleId);
    if (submodule?.hasLessons) {
      setExpandedSubmodules(prev => {
        const newSet = new Set(prev);
        if (newSet.has(submoduleId)) {
          newSet.delete(submoduleId);
        } else {
          newSet.add(submoduleId);
        }
        return newSet;
      });
    }
  };

  const handleLessonClick = (lessonId: string) => {
    setDetailCourseId(null);
    setShowStartedCourses(false);
    setShowCatalog(false);
    setSelectedNodeId(null);
    setSelectedCourseId("web");
    setStartedCourseIds(previous => previous.includes("web") ? previous : [...previous, "web"]);
    setSelectedNodeId(null);
    setSelectedSubmoduleId("html");
    setSelectedLessonId(lessonId);
    setSelectedLessonSection("theory");
    setPan({ x: 0, y: 0 });
  };

  const handleNodeClick = (nodeId: string) => {
    setSelectedNodeId(nodeId);
  };

  const handleCatalogCourseSelect = (courseId: CourseId) => {
    setDetailCourseId(courseId);
    setShowStartedCourses(false);
    setSelectedCourseId(courseId);
    setSelectedNodeId(null);
    setSelectedSubmoduleId(null);
    setSelectedLessonId(null);
    setShowCatalog(false);
    setPan({ x: 0, y: 0 });
  };

  const handleCourseStart = (courseId: CourseId) => {
    setStartedCourseIds(previous => previous.includes(courseId) ? previous : [...previous, courseId]);
    setSelectedCourseId(courseId);
    setSelectedNodeId(null);
    setSelectedSubmoduleId(null);
    setSelectedLessonId(null);
    setDetailCourseId(null);
    setShowStartedCourses(false);
    setShowCatalog(false);
    setPan({ x: 0, y: 0 });
    setExpandedCourses(prev => new Set(prev).add(courseId));
  };

  const handleCatalogOpen = () => {
    setShowStartedCourses(false);
    setDetailCourseId(null);
    setSelectedNodeId(null);
    setSelectedSubmoduleId(null);
    setSelectedLessonId(null);
    setShowCatalog(true);
  };

  const handleProgressOpen = () => {
    setShowStartedCourses(true);
    setDetailCourseId(null);
    setSelectedNodeId(null);
    setShowCatalog(false);
    setSelectedLessonId(null);
    setSelectedSubmoduleId(null);
  };

  const catalogCourse = courses.find(course => course.id === selectedCourseId) ?? courses[0];
  const startedCourses = courses.filter(course => startedCourseIds.includes(course.id));
  return (
    <div className="h-dvh w-screen overflow-hidden bg-background">
    <div className="dashboard-canvas flex shrink-0 overflow-hidden bg-background text-foreground">
      <aside className="flex w-[172px] text-[11px] shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground h-full">
        <div className="flex items-center gap-2 px-4 py-4">
          <button type="button" onClick={handleCatalogOpen} aria-label="Открыть каталог курсов" className="flex min-w-0 flex-1 items-center gap-2 rounded-md text-left transition-opacity hover:opacity-80">
            <span className="relative h-8 w-8 shrink-0">
              <svg viewBox="0 0 32 32" className="h-8 w-8">
                <polygon points="16,2 28,8 28,24 16,30 4,24 4,8" fill="var(--color-line-active)" />
                <text x="16" y="21" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">S</text>
              </svg>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-bold text-foreground">CodeSpace</span>
              <span className="block whitespace-nowrap text-[6px] text-muted-foreground">Код · Проекты · Развитие</span>
            </span>
          </button>
          <Moon className="h-3.5 w-3.5 text-muted-foreground transition-colors hover:text-foreground cursor-pointer" />
        </div>
        <div className="px-4 pt-3 text-[9px] text-muted-foreground">МЕНЮ</div>
        <nav className="space-y-1 px-3 pt-2 text-[11px]">
          <button type="button" onClick={handleProgressOpen} className={`flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left transition-colors ${showStartedCourses || (!showCatalog && !detailCourseId && !selectedLesson) ? "bg-sidebar-accent text-foreground shadow-sm shadow-line-active/10" : "hover:bg-sidebar-accent/50 hover:text-foreground"}`}><BarChart3 className="h-3.5 w-3.5 text-muted-foreground" />Мой прогресс</button>
          <a className="flex items-center gap-2 rounded-lg px-2 py-2 transition-colors hover:bg-sidebar-accent/50 hover:text-foreground"><HelpCircle className="h-3.5 w-3.5 text-muted-foreground" />Помощь</a>
        </nav>
        <div className="px-4 pt-5 text-[9px] text-muted-foreground">КУРСЫ ({courses.length})</div>
        <button type="button" onClick={handleCatalogOpen} className="mx-3 mt-2 flex items-center gap-2 rounded-lg border border-transparent bg-muted/50 px-2 py-1.5 text-left text-[9px] text-muted-foreground transition-all hover:border-line-active/30 hover:bg-background hover:text-foreground"><Search className="h-3 w-3" />Поиск курса или урока</button>
        <div className="flex-1 overflow-y-auto overflow-x-hidden px-3 pt-2 custom-scrollbar">
          <ul className="space-y-0.5 text-[10px]">
            {courses.map((course) => (
              <li key={course.id}>
                <div onClick={() => handleCourseClick(course.id)} className={`flex items-center gap-2 rounded-lg px-2 py-[9px] transition-colors cursor-pointer ${course.id === selectedCourseId && !selectedSubmoduleId ? "bg-sidebar-accent text-foreground shadow-sm shadow-line-active/10" : "hover:bg-sidebar-accent/50 hover:text-foreground"}`}>
                  <Code2 className="h-3 w-3 shrink-0 text-muted-foreground" />
                  <span className="flex-1 whitespace-nowrap text-[9px]">{course.name}</span>
                  {course.hasSubmenu && (
                    <ChevronDown className={`h-3 w-3 text-muted-foreground transition-transform duration-200 ${expandedCourses.has(course.id) ? "rotate-180" : ""}`} />
                  )}
                </div>
                {course.hasSubmenu && expandedCourses.has(course.id) && (
                  <div className="ml-4 mt-1 space-y-0.5 overflow-hidden transition-all duration-300 ease-in-out">
                    {webSubmodules.map((sub) => (
                      <div key={sub.id}>
                        <div
                          onClick={() => handleSubmoduleClick(sub.id)}
                          className={`flex items-center gap-2 rounded px-2 py-[7px] transition-colors cursor-pointer ${selectedSubmoduleId === sub.id ? "bg-sidebar-accent text-foreground" : "hover:bg-sidebar-accent/50 hover:text-foreground"}`}
                        >
                          <span className="w-1 h-1 rounded-full bg-muted-foreground" />
                          <span className="flex-1 whitespace-nowrap text-[9px]">{sub.name}</span>
                          {sub.hasLessons && (
                            <ChevronDown className={`h-2.5 w-2.5 text-muted-foreground transition-transform duration-200 ${expandedSubmodules.has(sub.id) ? "rotate-180" : ""}`} />
                          )}
                        </div>
                        {sub.hasLessons && expandedSubmodules.has(sub.id) && (
                          <div className="ml-4 mt-1 space-y-0.5 overflow-hidden transition-all duration-300 ease-in-out">
                            {htmlLessons.map((lesson, index) => (
                              <div
                                key={lesson.id}
                                onClick={() => handleLessonClick(lesson.id)}
                                className={`flex items-center gap-2 rounded px-2 py-[6px] transition-colors cursor-pointer ${selectedLessonId === lesson.id ? "bg-sidebar-accent text-foreground" : "hover:bg-sidebar-accent/50 hover:text-foreground"}`}
                              >
                                <span className="w-4 shrink-0 text-[7px] tabular-nums text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
                                <span className="flex-1 whitespace-nowrap text-[8px]">{lesson.name}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-auto flex items-center gap-2 border-t border-sidebar-border px-4 py-4 cursor-pointer hover:bg-sidebar-accent/50 transition-colors rounded-lg mx-2">
          <div className="grid h-7 w-7 place-items-center rounded-full bg-line-active text-xs text-primary-foreground transition-transform hover:scale-110">Л</div>
          <div><div className="text-[11px] text-foreground">Алексей</div><div className="text-[9px] text-muted-foreground">Мой профиль</div></div>
        </div>
      </aside>

      <main className="relative flex flex-1 flex-col overflow-hidden">
        {selectedLesson ? (
          <header className="lesson-topbar">
            <button type="button" onClick={handleCatalogOpen} className="lesson-back-button" aria-label="Вернуться к курсам">
              <ArrowLeft className="h-4 w-4" />
            </button>
            <div className="lesson-topbar-title">
              <span>БЛОК 1 · УРОК {String(selectedLessonNumber).padStart(2, "0")} / {htmlLessons.length}</span>
              <strong>{selectedLesson.name}</strong>
            </div>
            <nav className="lesson-sections" aria-label="Разделы урока">
              {([
                { id: "theory", label: "Теория", icon: BookOpen },
                { id: "practice", label: "Практика", icon: Code2 },
                { id: "homework", label: "Домашка", icon: ClipboardList },
              ] as const).map(section => {
                const SectionIcon = section.icon;
                return (
                  <button
                    key={section.id}
                    type="button"
                    aria-pressed={selectedLessonSection === section.id}
                    className={`lesson-section-button ${selectedLessonSection === section.id ? "lesson-section-button-active" : ""}`}
                    onClick={() => setSelectedLessonSection(section.id)}
                  >
                    <SectionIcon className="h-3.5 w-3.5" />
                    {section.label}
                  </button>
                );
              })}
            </nav>
          </header>
        ) : (
          <header className="flex items-center gap-4 border-b border-border px-5 py-2">
            <button type="button" onClick={handleCatalogOpen} className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs text-foreground/90 transition-colors hover:bg-sidebar-accent/60">
              <BookOpen className="h-3.5 w-3.5 text-primary" /> Все курсы
            </button>
            <div className="flex-1" />
            <div className="relative">
              <Bell className="h-4 w-4 text-muted-foreground transition-colors hover:text-foreground cursor-pointer" />
            </div>
            <div className="grid h-6 w-6 place-items-center rounded-full bg-sidebar-accent text-[10px] text-sidebar-accent-foreground">А</div>
            <span className="text-xs">Алексей Л.</span><ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
          </header>
        )}

        {showCatalog ? (
          <CourseCatalog selectedCourse={catalogCourse} onContinue={handleCourseStart} onSelect={handleCatalogCourseSelect} />
        ) : showStartedCourses ? (
          <StartedCourses
            startedCourses={startedCourses}
            onOpen={handleCourseStart}
            onBrowse={handleCatalogOpen}
          />
        ) : detailCourseId ? (
          <CourseDetails
            course={courses.find(course => course.id === detailCourseId) ?? courses[0]}
            onBack={handleCatalogOpen}
            onStart={handleCourseStart}
          />
        ) : selectedLesson ? (
          <div className="lesson-workspace custom-scrollbar">
            <div className="lesson-content">
              <nav className="lesson-breadcrumb" aria-label="Путь к уроку">
                <button type="button" onClick={handleCatalogOpen}>Курсы</button>
                <ChevronRight className="h-3 w-3" />
                <span>Веб-разработка</span>
                <ChevronRight className="h-3 w-3" />
                <span>Блок 1 · HTML</span>
                <ChevronRight className="h-3 w-3" />
                <strong>{selectedLesson.name}</strong>
              </nav>
              <div className="lesson-heading">
                <span>ВЕБ-РАЗРАБОТКА · БЛОК 1 · HTML</span>
                <h1>{selectedLesson.name}</h1>
              </div>
              <section className="lesson-content-sheet" aria-label="Содержимое урока">
                {selectedLesson.id === "intro" && selectedLessonSection === "theory" && <Lesson01Theory />}
                {selectedLesson.id === "structure" && selectedLessonSection === "theory" && <Lesson02Theory />}
                {(selectedLesson.id === "intro" || selectedLesson.id === "structure") && selectedLessonSection !== "theory" && (
                  <LessonExercises
                    key={`${selectedLesson.id}-${selectedLessonSection}`}
                    mode={selectedLessonSection}
                    exercises={selectedLesson.id === "intro" ? lesson01Exercises[selectedLessonSection] : lesson02Exercises[selectedLessonSection]}
                    onGoToHomework={() => setSelectedLessonSection("homework")}
                  />
                )}
              </section>
            </div>
          </div>
        ) : (
        <div className="relative flex-1 cursor-grab touch-none overflow-hidden bg-background active:cursor-grabbing"
          onPointerDown={(e) => { const fit = window.innerWidth / 1016; drag.current = { x: e.clientX - pan.x * fit, y: e.clientY - pan.y * fit }; e.currentTarget.setPointerCapture(e.pointerId); }}
          onPointerMove={(e) => { if (drag.current) { const fit = window.innerWidth / 1016; setPan({ x: (e.clientX - drag.current.x) / fit, y: (e.clientY - drag.current.y) / fit }); } }}
          onPointerUp={() => { drag.current = null; }}>
          <div className="map-backdrop pointer-events-none absolute inset-0" />
          <div className="map-grid pointer-events-none absolute inset-0" />
          <div className="map-aura pointer-events-none absolute left-[48%] top-[40%] h-48 w-48 -translate-x-1/2 rounded-full" />
          <div className="absolute left-6 top-4 z-10"><h1 className="text-lg font-semibold tracking-[-0.02em]">Мой прогресс</h1><p className="text-[10px] text-muted-foreground">Карта обучения</p></div>
          <div className="absolute inset-0 origin-top-left" style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom / 100})` }}>
            <svg key={selectedCourseId} className="map-connections pointer-events-none absolute inset-0 h-[600px] w-[850px]" fill="none" strokeWidth="1.5" aria-hidden="true">
              <defs>
                <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              <g strokeLinecap="round">
                {currentCourseData?.connections.map(conn => {
                  const fromNode = currentCourseData.nodes.find(n => n.id === conn.from);
                  const toNode = currentCourseData.nodes.find(n => n.id === conn.to);
                  if (!fromNode || !toNode) return null;
                  const fromX = 'w' in fromNode ? fromNode.x + fromNode.w / 2 : fromNode.x;
                  const fromY = 'w' in fromNode ? fromNode.y + 25 : fromNode.y;
                  const toX = 'w' in toNode ? toNode.x + toNode.w / 2 : toNode.x;
                  const toY = 'w' in toNode ? toNode.y + 25 : toNode.y;
                  const isSelectedConnection = conn.from === selectedNode?.id || conn.to === selectedNode?.id;
                  return (
                    <path
                      key={`${conn.from}-${conn.to}`}
                      className={`map-link ${isSelectedConnection ? "map-link-active" : ""}`}
                      d={`M${fromX} ${fromY} C${fromX} ${fromY + 50}, ${toX} ${toY - 50}, ${toX} ${toY}`}
                      filter={isSelectedConnection ? "url(#glow)" : undefined}
                    />
                  );
                })}
              </g>
              {currentCourseData?.nodes.filter(n => !n.w).map(node => (
                <circle key={node.id} cx={node.x} cy={node.y} r={node.id === selectedNode?.id ? "4" : "2.5"} className={`map-point ${node.id === selectedNode?.id ? "map-point-active" : ""}`} filter={node.id === selectedNode?.id ? "url(#glow)" : undefined} />
              ))}
            </svg>
            {currentCourseData?.nodes.filter(n => !n.w).map(node => (
              <span key={node.id} className={`map-start-label absolute text-sm ${node.id === selectedNode?.id ? "map-start-label-active" : ""}`} style={{ left: node.x + 16, top: node.y - 8 }}>{node.label}</span>
            ))}
            {currentCourseData?.goal && (
              <span className="map-goal-label absolute text-xs" style={{ left: currentCourseData.goal.x, top: currentCourseData.goal.y }}>{currentCourseData.goal.label}</span>
            )}
            {currentCourseData?.nodes.filter(n => n.w).map(node => (
              <Node
                key={node.id}
                x={node.x}
                y={node.y}
                w={node.w}
                active={node.id === selectedNode?.id}
                onClick={() => handleNodeClick(node.id)}
              >
                {node.label}
              </Node>
            ))}
            {(selectedNode || selectedSubmodule || selectedLesson) && (
              <CourseCard
                title={selectedLesson?.name ?? selectedSubmodule?.name ?? selectedNode?.label ?? ""}
              />
            )}
          </div>
          <p className="absolute bottom-5 left-6 text-[10px] text-muted-foreground">Перемещайте карту, чтобы изучать связи</p>
          <div className="absolute bottom-4 right-6 flex w-[134px] items-center justify-between rounded-lg border border-border/50 bg-card/80 backdrop-blur-sm px-3 py-2 text-xs shadow-lg">
            <button onPointerDown={(e) => e.stopPropagation()} onClick={() => setZoom((z) => Math.max(50, z - 10))} className="p-1 rounded hover:bg-sidebar-accent transition-colors"><Minus className="h-3.5 w-3.5" /></button>
            <span className="font-medium">{zoom}%</span>
            <button onPointerDown={(e) => e.stopPropagation()} onClick={() => setZoom((z) => Math.min(150, z + 10))} className="p-1 rounded hover:bg-sidebar-accent transition-colors"><Plus className="h-3.5 w-3.5" /></button>
          </div>
        </div>
        )}
      </main>
    </div>
    </div>
  );
}
