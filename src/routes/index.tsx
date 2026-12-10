import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import {
  Search,
  Bell,
  ChevronDown,
  ChevronUp,
  BarChart3,
  HelpCircle,
  Code2,
  Moon,
  Sun,
  ArrowRight,
  BookOpen,
  Sparkles,
  Check,
  ArrowLeft,
  ChevronRight,
  ClipboardList,
  CircleCheck,
  LockKeyhole,
  LogOut,
  RotateCcw,
} from "lucide-react";
import { Lesson01Theory, lesson01Exercises } from "../lessons/lesson-01";
import { Lesson02Theory, lesson02Exercises } from "../lessons/lesson-02";
import { Lesson03Theory, lesson03Exercises } from "../lessons/lesson-03";
import { Lesson04Theory, lesson04Exercises } from "../lessons/lesson-04";
import { Lesson05Theory, lesson05Exercises } from "../lessons/lesson-05";
import { Lesson06Theory, lesson06Exercises } from "../lessons/lesson-06";
import { Lesson07Theory, lesson07Exercises } from "../lessons/lesson-07";
import { Lesson08Theory, lesson08Exercises } from "../lessons/lesson-08";
import { Lesson09Theory, lesson09Exercises } from "../lessons/lesson-09";
import { Lesson10Theory, lesson10Exercises } from "../lessons/lesson-10";
import { LessonCss01Theory, lessonCss01Exercises } from "../lessons/lesson-css-01";
import { LessonCss02Theory, lessonCss02Exercises } from "../lessons/lesson-css-02";
import {
  lessonCss03Exercises,
  lessonCss04Exercises,
  lessonCss05Exercises,
  lessonCss06Exercises,
  lessonCss07Exercises,
  lessonCss08Exercises,
  lessonCss09Exercises,
  lessonCss10Exercises,
} from "../lessons/lesson-css-03-10";
import {
  LessonCss03Theory,
  LessonCss04Theory,
  LessonCss05Theory,
  LessonCss06Theory,
  LessonCss07Theory,
  LessonCss08Theory,
  LessonCss09Theory,
  LessonCss10Theory,
} from "../lessons/lesson-css-03-10-theory";
import {
  CSharpIntroTheory,
  GameDevIntroTheory,
  PythonIntroTheory,
} from "../lessons/course-first-lessons";
import { courseFirstLessonExercises } from "../lessons/course-first-exercises";
import { courses, defaultCourse, getCourse } from "../features/courses/data/courses";
import type { Course, CourseId } from "../features/courses/types";
import type { ExerciseCheck, LessonExercise } from "../features/practice/model/exercise";
import { createPracticePreviewDocument } from "../features/practice/preview-document";
import {
  createHtmlStructureChecks,
  validateHtmlAnswer,
} from "../features/practice/validation/html-validator";
import {
  clearExerciseProgress,
  loadProgress,
  markExerciseComplete,
  saveProgress,
} from "../features/progress/storage/progress-storage";
import {
  getAvailableLessonIds,
  getNextLessonId,
  isLessonPracticeComplete,
  isLessonComplete,
  PRACTICE_EXERCISE_IDS_BY_LESSON,
} from "../features/lessons/model/lesson-progression";
import type { AuthSession, AuthUser } from "../features/auth/types";
import { supabaseAuthService } from "../features/auth/supabase-auth";
import { isSupabaseConfigured } from "../features/auth/supabase-client";
import {
  loadRemoteProgress,
  saveRemoteProgress,
} from "../features/progress/storage/supabase-progress";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [{ title: "Кодспэйс — Мой прогресс" }],
  }),
  component: Index,
});

type Theme = "dark" | "light";

const THEME_STORAGE_KEY = "codespace-theme";

type WebSubmodule = {
  id: "html" | "html-css";
  name: string;
  hasLessons?: boolean;
};

const webSubmodules: readonly WebSubmodule[] = [
  { id: "html", name: "Блок 1 · HTML", hasLessons: true },
  { id: "html-css", name: "Блок 2 · HTML + CSS", hasLessons: true },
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

const htmlCssLessons = [
  { id: "css-connection", name: "Подключение CSS к HTML" },
  { id: "css-selectors", name: "Селекторы и правила CSS" },
  { id: "css-cascade", name: "Каскад и наследование" },
  { id: "css-colors", name: "Цвета и фон" },
  { id: "css-typography", name: "Текст и шрифты" },
  { id: "css-box-model", name: "Блочная модель" },
  { id: "css-flexbox", name: "Расположение элементов с Flexbox" },
  { id: "css-grid", name: "Сетки с CSS Grid" },
  { id: "css-responsive", name: "Адаптивная верстка" },
  { id: "css-project", name: "Итоговая страница на HTML и CSS" },
] as const;

const standaloneCourseLessons = [
  {
    id: "python-intro",
    courseId: "python",
    name: "Первая программа на Python",
  },
  {
    id: "csharp-intro",
    courseId: "csharp",
    name: "Первая программа на C#",
  },
  {
    id: "gamedev-intro",
    courseId: "gamedev",
    name: "Как устроена игра",
  },
] as const;

const cssLessonContent = {
  "css-connection": { Theory: LessonCss01Theory, exercises: lessonCss01Exercises },
  "css-selectors": { Theory: LessonCss02Theory, exercises: lessonCss02Exercises },
  "css-cascade": { Theory: LessonCss03Theory, exercises: lessonCss03Exercises },
  "css-colors": { Theory: LessonCss04Theory, exercises: lessonCss04Exercises },
  "css-typography": { Theory: LessonCss05Theory, exercises: lessonCss05Exercises },
  "css-box-model": { Theory: LessonCss06Theory, exercises: lessonCss06Exercises },
  "css-flexbox": { Theory: LessonCss07Theory, exercises: lessonCss07Exercises },
  "css-grid": { Theory: LessonCss08Theory, exercises: lessonCss08Exercises },
  "css-responsive": { Theory: LessonCss09Theory, exercises: lessonCss09Exercises },
  "css-project": { Theory: LessonCss10Theory, exercises: lessonCss10Exercises },
} as const;

const allLessonExercises = [
  ...Object.values(lesson01Exercises).flat(),
  ...Object.values(lesson02Exercises).flat(),
  ...Object.values(lesson03Exercises).flat(),
  ...Object.values(lesson04Exercises).flat(),
  ...Object.values(lesson05Exercises).flat(),
  ...Object.values(lesson06Exercises).flat(),
  ...Object.values(lesson07Exercises).flat(),
  ...Object.values(lesson08Exercises).flat(),
  ...Object.values(lesson09Exercises).flat(),
  ...Object.values(lesson10Exercises).flat(),
  ...Object.values(cssLessonContent).flatMap(({ exercises }) => Object.values(exercises).flat()),
  ...Object.values(courseFirstLessonExercises).flatMap(({ practice, homework }) => [
    ...practice,
    ...homework,
  ]),
];

type LessonSection = "theory" | "practice" | "homework";
type ExerciseMode = Extract<LessonSection, "practice" | "homework">;

function LessonExercises({
  userId,
  lessonId,
  mode,
  exercises,
  onGoToHomework,
  canGoToNextLesson,
  onGoToNextLesson,
  onExerciseComplete,
  onExerciseReset,
  onRemoteSaveError,
  canSyncRemote,
}: {
  userId: string;
  lessonId: string;
  mode: ExerciseMode;
  exercises: LessonExercise[];
  onGoToHomework?: () => void;
  canGoToNextLesson?: boolean;
  onGoToNextLesson?: () => void;
  onExerciseComplete: (exerciseId: string) => void;
  onExerciseReset: (exerciseId: string) => void;
  onRemoteSaveError: () => void;
  canSyncRemote: boolean;
}) {
  const [selectedExerciseIndex, setSelectedExerciseIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checkedExercises, setCheckedExercises] = useState<Set<string>>(new Set());
  const [showSolution, setShowSolution] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [statuses, setStatuses] = useState<
    Record<string, { type: "success" | "error"; message: string }>
  >({});
  const [previewRefreshKey, setPreviewRefreshKey] = useState(0);
  const initializedDrafts = useRef(false);
  const exercise = exercises[selectedExerciseIndex];

  useEffect(() => {
    const progress = loadProgress(undefined, userId);
    const completedIds = exercises
      .map((item) => item.id)
      .filter((id) => progress.completedExercises[id]?.completed === true);
    setCheckedExercises(new Set(completedIds));
    setAnswers(progress.drafts);
  }, [exercises, userId]);

  useEffect(() => {
    if (!initializedDrafts.current) {
      initializedDrafts.current = true;
      return;
    }

    if (!canSyncRemote) return;

    const timeout = window.setTimeout(() => {
      const progress = loadProgress(undefined, userId);
      const latestProgress = { ...progress, drafts: { ...progress.drafts, ...answers } };
      saveProgress(latestProgress, undefined, userId);
      void saveRemoteProgress(userId, latestProgress).then((saved) => {
        if (!saved) onRemoteSaveError();
      });
    }, 500);

    return () => window.clearTimeout(timeout);
  }, [answers, canSyncRemote, onRemoteSaveError, userId]);

  if (!exercise) {
    return null;
  }

  const exerciseStatus = statuses[exercise.id];
  const language =
    lessonId === "python-intro"
      ? "Python"
      : lessonId === "csharp-intro"
        ? "C#"
        : lessonId === "gamedev-intro"
          ? "Псевдокод"
          : "HTML";
  const fileName =
    language === "Python"
      ? "main.py"
      : language === "C#"
        ? "Program.cs"
        : language === "Псевдокод"
          ? "game-loop.txt"
          : "index.html";

  const updateAnswer = (value: string) => {
    setAnswers((previous) => ({ ...previous, [exercise.id]: value }));
    const progress = loadProgress(undefined, userId);
    const nextProgress = { ...progress, drafts: { ...progress.drafts, [exercise.id]: value } };
    saveProgress(nextProgress, undefined, userId);
    setStatuses((previous) => {
      const next = { ...previous };
      delete next[exercise.id];
      return next;
    });
  };

  const checkAnswer = () => {
    const code = answers[exercise.id] ?? "";
    const checks = exercise.checks?.length
      ? exercise.checks
      : createHtmlStructureChecks(exercise.solution);
    const result = checks.length
      ? validateHtmlAnswer(code, checks)
      : { valid: false as const, error: "Для этого задания пока не настроена проверка." };
    if (!result.valid) {
      setStatuses((previous) => ({
        ...previous,
        [exercise.id]: { type: "error", message: result.error },
      }));
      return;
    }

    setStatuses((previous) => ({
      ...previous,
      [exercise.id]: { type: "success", message: "Задание выполнено!" },
    }));
    setCheckedExercises((previous) => new Set(previous).add(exercise.id));
    const nextProgress = markExerciseComplete(
      loadProgress(undefined, userId),
      exercise.id,
      undefined,
      userId,
    );
    if (canSyncRemote) {
      void saveRemoteProgress(userId, nextProgress).then((saved) => {
        if (!saved) onRemoteSaveError();
      });
    }
    onExerciseComplete(exercise.id);
  };

  const clearAnswer = () => {
    setAnswers((previous) => {
      const next = { ...previous };
      delete next[exercise.id];
      return next;
    });
    setStatuses((previous) => {
      const next = { ...previous };
      delete next[exercise.id];
      return next;
    });
    setCheckedExercises((previous) => {
      const next = new Set(previous);
      next.delete(exercise.id);
      return next;
    });
    const nextProgress = clearExerciseProgress(
      loadProgress(undefined, userId),
      exercise.id,
      undefined,
      userId,
    );
    if (canSyncRemote) {
      void saveRemoteProgress(userId, nextProgress).then((saved) => {
        if (!saved) onRemoteSaveError();
      });
    }
    onExerciseReset(exercise.id);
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
            <span className="exercise-list-number">
              {checkedExercises.has(item.id) ? <Check className="h-3 w-3" /> : index + 1}
            </span>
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
          <div className="exercise-heading-icon">
            <Code2 className="h-4 w-4" />
          </div>
          <div>
            <span>
              ЗАДАНИЕ {selectedExerciseIndex + 1} ИЗ {exercises.length}
            </span>
            <h2>{exercise.title}</h2>
          </div>
        </div>

        <div className="exercise-prompt">
          <strong>Что нужно сделать</strong>
          <p>{exercise.description}</p>
          <ul>
            {exercise.requirements.map((requirement) => (
              <li key={requirement}>{requirement}</li>
            ))}
          </ul>
        </div>

        <div className="exercise-sandbox">
          <div className="exercise-editor">
            <div className="exercise-editor-header">
              <span>
                <span className="exercise-editor-dot" /> {fileName}
              </span>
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
              onChange={(event) => updateAnswer(event.target.value)}
              onKeyDown={(event) => {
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
              placeholder="Напиши своё решение здесь..."
            />
            <div className="exercise-editor-footer">
              <span>{(answers[exercise.id] ?? "").split("\n").length} строк</span>
              <span>{language}</span>
            </div>
          </div>

          <div className="exercise-preview">
            <div className="exercise-preview-header">
              <span>{language === "HTML" ? "Предпросмотр" : "Просмотр кода"}</span>
              <div>
                <span className="exercise-live-badge">
                  <span /> Live
                </span>
                <button type="button" onClick={() => setPreviewRefreshKey((key) => key + 1)}>
                  <RotateCcw className="h-3 w-3" /> Обновить
                </button>
              </div>
            </div>
            <iframe
              key={previewRefreshKey}
              title={`Предпросмотр: ${exercise.title}`}
              sandbox="allow-popups allow-popups-to-escape-sandbox"
              srcDoc={createPracticePreviewDocument(answers[exercise.id] ?? "")}
            />
          </div>
        </div>

        <button
          type="button"
          className="exercise-solution-toggle"
          aria-expanded={showSolution}
          aria-controls={`exercise-solution-${exercise.id}`}
          onClick={() => setShowSolution((isVisible) => !isVisible)}
        >
          {showSolution ? (
            <ChevronUp className="h-3.5 w-3.5" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" />
          )}
          {showSolution ? "Скрыть эталонное решение" : "Показать эталонное решение"}
        </button>
        <div
          className="exercise-solution"
          id={`exercise-solution-${exercise.id}`}
          hidden={!showSolution}
        >
          <div className="exercise-solution-header">
            <strong>Эталонное решение</strong>
            <span>{language}</span>
          </div>
          <pre>
            <code>{exercise.solution}</code>
          </pre>
        </div>

        <div className="exercise-actions">
          <button
            type="button"
            className="exercise-hint-button"
            aria-expanded={showHint}
            onClick={() => setShowHint((isVisible) => !isVisible)}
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
            <span>{exercise.hint ?? `Используй конструкции ${language} из условия задания.`}</span>
          </div>
        )}

        {exerciseStatus?.type === "error" && (
          <div className="exercise-error" role="alert">
            <span className="exercise-status-icon">!</span>
            <span>{exerciseStatus.message}</span>
          </div>
        )}

        {exerciseStatus?.type === "success" && (
          <div className="exercise-success" role="status">
            <CircleCheck className="h-4 w-4" />
            <span>
              <strong>Задание выполнено!</strong>
            </span>
            {mode === "practice" &&
            selectedExerciseIndex === exercises.length - 1 &&
            isLessonPracticeComplete(lessonId, checkedExercises) ? (
              canGoToNextLesson && onGoToNextLesson ? (
                <button type="button" onClick={onGoToNextLesson}>
                  Перейти к следующему уроку <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ) : onGoToHomework ? (
                <button type="button" onClick={onGoToHomework}>
                  Перейти к домашке <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ) : null
            ) : mode === "homework" &&
              selectedExerciseIndex === exercises.length - 1 &&
              canGoToNextLesson &&
              onGoToNextLesson ? (
              <button type="button" onClick={onGoToNextLesson}>
                Перейти к следующему уроку <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setSelectedExerciseIndex((index) => Math.min(exercises.length - 1, index + 1));
                  setShowSolution(false);
                  setShowHint(false);
                }}
              >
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
              setSelectedExerciseIndex((index) => Math.max(0, index - 1));
              setShowSolution(false);
              setShowHint(false);
            }}
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Предыдущее
          </button>
          <span>
            {selectedExerciseIndex + 1} / {exercises.length}
          </span>
          <button
            type="button"
            disabled={selectedExerciseIndex === exercises.length - 1}
            onClick={() => {
              setSelectedExerciseIndex((index) => Math.min(exercises.length - 1, index + 1));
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

function CourseCatalog({
  selectedCourse,
  onContinue,
  onSelect,
}: {
  selectedCourse: Course;
  onContinue: (courseId: CourseId) => void;
  onSelect: (courseId: CourseId) => void;
}) {
  return (
    <div className="course-catalog custom-scrollbar">
      <div className="catalog-intro">
        <div className="catalog-kicker">
          <Sparkles className="h-3.5 w-3.5" /> ТВОЙ ПУТЬ В КОДЕ
        </div>
        <h1>Выберите курс</h1>
        <p>Учитесь в своём темпе и шаг за шагом осваивайте новые навыки.</p>
      </div>

      <section className="featured-course" aria-label="Начать обучение">
        <div className="featured-course-copy">
          <div className="featured-course-kicker">
            <BookOpen className="h-3.5 w-3.5" /> НАЧНИТЕ ОБУЧЕНИЕ
          </div>
          <h2>{selectedCourse.name}</h2>
          <p>{selectedCourse.description}</p>
          <button
            type="button"
            className="featured-course-button"
            onClick={() => onContinue(selectedCourse.id)}
          >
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
                <span className="catalog-course-icon">
                  <Code2 className="h-4 w-4" />
                </span>
              </span>
              <span className="catalog-course-name">{course.name}</span>
              <span className="catalog-course-description">{course.description}</span>
              <span className="catalog-course-bottom">
                <span className="catalog-course-action">
                  Подробнее <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

function StartedCourses({
  startedCourses,
  onOpen,
  onBrowse,
}: {
  startedCourses: Course[];
  onOpen: (courseId: CourseId) => void;
  onBrowse: () => void;
}) {
  return (
    <div className="started-courses custom-scrollbar">
      <div className="started-courses-header">
        <div className="catalog-kicker">
          <BarChart3 className="h-3.5 w-3.5" /> ТВОЁ ОБУЧЕНИЕ
        </div>
        <h1>Мой прогресс</h1>
        <p>Здесь собраны курсы, которые ты уже начал. Выбери курс, чтобы продолжить обучение.</p>
      </div>

      {startedCourses.length > 0 ? (
        <section className="started-course-section" aria-labelledby="started-courses-heading">
          <div className="catalog-section-heading">
            <div>
              <h2 id="started-courses-heading">Начатые курсы</h2>
              <p>
                {startedCourses.length} {startedCourses.length === 1 ? "курс" : "курса"}
              </p>
            </div>
          </div>
          <div className="started-course-grid">
            {startedCourses.map((course) => (
              <button
                key={course.id}
                type="button"
                className="started-course-card"
                onClick={() => onOpen(course.id)}
              >
                <span className="started-course-icon">
                  <Code2 className="h-4 w-4" />
                </span>
                <span className="started-course-copy">
                  <strong>{course.name}</strong>
                  <span>{course.description}</span>
                </span>
                <span className="started-course-action">
                  Продолжить курс <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>
            ))}
          </div>
        </section>
      ) : (
        <section className="started-courses-empty">
          <span className="started-empty-icon">
            <BookOpen className="h-5 w-5" />
          </span>
          <h2>Пока нет начатых курсов</h2>
          <p>
            Выбери направление в каталоге и нажми «Начать курс» — после этого оно появится здесь.
          </p>
          <button type="button" className="featured-course-button" onClick={onBrowse}>
            Перейти к курсам <ArrowRight className="h-4 w-4" />
          </button>
        </section>
      )}
    </div>
  );
}

function CoursePlaceholder({ course, onBack }: { course: Course; onBack: () => void }) {
  return (
    <div className="started-courses custom-scrollbar">
      <section className="started-courses-empty" aria-label={`Курс ${course.name} пока недоступен`}>
        <span className="started-empty-icon">
          <BookOpen className="h-5 w-5" />
        </span>
        <h2>Уроки скоро появятся</h2>
        <p>Материалы курса «{course.name}» пока готовятся.</p>
        <button type="button" className="featured-course-button" onClick={onBack}>
          Мой прогресс <ArrowRight className="h-4 w-4" />
        </button>
      </section>
    </div>
  );
}

function CourseDetails({
  course,
  onBack,
  onStart,
}: {
  course: Course;
  onBack: () => void;
  onStart: (courseId: CourseId) => void;
}) {
  const outline = course.outline;

  return (
    <div className="course-details custom-scrollbar">
      <button type="button" className="course-details-back" onClick={onBack}>
        <ArrowLeft className="h-3.5 w-3.5" /> Все курсы
      </button>
      <div className="course-details-layout">
        <aside className="course-start-panel">
          <div className="course-start-icon">
            <Code2 className="h-5 w-5" />
          </div>
          <span className="course-start-label">ГОТОВЫ НАЧАТЬ?</span>
          <button type="button" className="course-start-button" onClick={() => onStart(course.id)}>
            Начать курс <ArrowRight className="h-4 w-4" />
          </button>
        </aside>

        <article className="course-details-content">
          <div className="catalog-kicker">
            <BookOpen className="h-3.5 w-3.5" /> О КУРСЕ
          </div>
          <h1>{course.name}</h1>
          <p className="course-details-lead">{course.description}</p>
          <section className="course-details-section">
            <h2>О чём этот курс</h2>
            <p>{outline.overview}</p>
          </section>
          <section className="course-details-section">
            <h2>Что вы изучите</h2>
            <ul className="course-topic-list">
              {outline.topics.map((topic) => (
                <li key={topic}>
                  <Check className="h-3.5 w-3.5" />
                  {topic}
                </li>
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
  const [authReady, setAuthReady] = useState(false);
  const [session, setSession] = useState<AuthSession | null>(null);
  const [authError, setAuthError] = useState("");
  const [theme, setTheme] = useState<Theme>("dark");
  const themeStorageInitialized = useRef(false);

  useEffect(() => {
    let active = true;
    void supabaseAuthService
      .getCurrentSession()
      .then((currentSession) => {
        if (!active) return;
        setSession(currentSession);
      })
      .catch((reason: unknown) => {
        if (!active) return;
        setAuthError(reason instanceof Error ? reason.message : "Не удалось восстановить сессию.");
      })
      .finally(() => {
        if (active) setAuthReady(true);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      setTheme(window.localStorage.getItem(THEME_STORAGE_KEY) === "light" ? "light" : "dark");
    } catch {
      setTheme("dark");
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset["theme"] = theme;
    if (!themeStorageInitialized.current) {
      themeStorageInitialized.current = true;
      return;
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // The selected theme remains active until the page is closed.
    }
  }, [theme]);

  const toggleTheme = () => setTheme((current) => (current === "dark" ? "light" : "dark"));
  const handleAuthenticated = (nextSession: AuthSession) => setSession(nextSession);
  const handleLogout = async () => {
    try {
      await supabaseAuthService.logout();
      setSession(null);
      setAuthError("");
    } catch (reason) {
      setAuthError(reason instanceof Error ? reason.message : "Не удалось выйти из аккаунта.");
    }
  };

  if (!authReady) {
    return (
      <main className="grid min-h-dvh place-items-center bg-background text-foreground">
        Загрузка...
      </main>
    );
  }
  if (!session) {
    return (
      <AuthScreen
        theme={theme}
        onToggleTheme={toggleTheme}
        onAuthenticated={handleAuthenticated}
        initialError={authError}
      />
    );
  }

  return (
    <Dashboard
      key={session.user.id}
      account={session.user}
      theme={theme}
      onToggleTheme={toggleTheme}
      onLogout={handleLogout}
    />
  );
}

function AuthScreen({
  theme,
  onToggleTheme,
  onAuthenticated,
  initialError,
}: {
  theme: Theme;
  onToggleTheme: () => void;
  onAuthenticated: (session: AuthSession) => void;
  initialError: string;
}) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(initialError);
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const nextSession =
        mode === "register"
          ? await supabaseAuthService.register({ displayName, email, password })
          : await supabaseAuthService.login({ email, password });
      onAuthenticated(nextSession);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Не удалось выполнить вход.");
    } finally {
      setBusy(false);
    }
  };

  const handleDeveloperLogin = () => {
    try {
      const developerSession = supabaseAuthService.createDeveloperSession();
      const progress = loadProgress(undefined, developerSession.user.id);
      const completedExercises = { ...progress.completedExercises };
      for (const exercise of allLessonExercises) {
        completedExercises[exercise.id] = { completed: true };
      }
      const saved = saveProgress(
        {
          ...progress,
          completedExercises,
          startedCourseIds: courses.map((course) => course.id),
          selectedCourseId: "web",
          selectedLessonId: "intro",
          selectedLessonSection: "practice",
        },
        undefined,
        developerSession.user.id,
      );
      if (!saved) {
        void supabaseAuthService.logout();
        throw new Error("Не удалось сохранить прогресс демо-аккаунта в браузере.");
      }
      onAuthenticated(developerSession);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Не удалось открыть демо-аккаунт.");
    }
  };

  return (
    <main className="theme-auth-screen grid min-h-dvh place-items-center bg-background px-4 py-8 text-foreground">
      <button
        type="button"
        className="theme-toggle theme-toggle-auth"
        onClick={onToggleTheme}
        aria-label={`Переключить на ${theme === "dark" ? "светлую" : "тёмную"} тему`}
        title={`Переключить на ${theme === "dark" ? "светлую" : "тёмную"} тему`}
      >
        {theme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
      </button>
      <section className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-xl">
        <div className="mb-6">
          <div className="mb-2 text-sm font-semibold text-primary">CodeSpace</div>
          <h1 className="text-2xl font-semibold">
            {mode === "login" ? "С возвращением" : "Создать аккаунт"}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {mode === "login"
              ? "Войди, чтобы продолжить обучение."
              : "Создай аккаунт для сохранения прогресса на всех устройствах."}
          </p>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {mode === "register" && (
            <label className="block space-y-1.5 text-sm">
              <span>Имя</span>
              <input
                className="w-full rounded-lg border border-border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-primary"
                autoComplete="name"
                required
                minLength={2}
                value={displayName}
                onChange={(event) => setDisplayName(event.target.value)}
              />
            </label>
          )}
          <label className="block space-y-1.5 text-sm">
            <span>Email</span>
            <input
              className="w-full rounded-lg border border-border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-primary"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>
          <label className="block space-y-1.5 text-sm">
            <span>Пароль</span>
            <input
              className="w-full rounded-lg border border-border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-primary"
              type="password"
              autoComplete={mode === "login" ? "current-password" : "new-password"}
              required
              minLength={mode === "register" ? 8 : undefined}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>
          {error && (
            <p
              className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive"
              role="alert"
            >
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {busy ? "Подождите..." : mode === "login" ? "Войти" : "Зарегистрироваться"}
          </button>
        </form>

        <button
          type="button"
          className="mt-4 w-full text-sm text-primary hover:underline"
          onClick={() => {
            setError("");
            setMode((current) => (current === "login" ? "register" : "login"));
          }}
        >
          {mode === "login" ? "Создать новый аккаунт" : "У меня уже есть аккаунт"}
        </button>

        <div className="mt-6 border-t border-border pt-5">
          <button
            type="button"
            onClick={handleDeveloperLogin}
            className="w-full rounded-lg border border-primary/40 px-4 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-primary/10"
          >
            Открыть судейский аккаунт — все уроки доступны
          </button>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            Публичная демонстрационная сессия для проверки платформы. Её прогресс хранится только в
            этом браузере и не связан с реальными аккаунтами.
          </p>
        </div>

        <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
          {isSupabaseConfigured
            ? "Аккаунт и прогресс синхронизируются через Supabase. Пароль не хранится в локальном хранилище приложения."
            : "Облачная авторизация не настроена: аккаунты и прогресс будут храниться только в этом браузере."}
        </p>
      </section>
    </main>
  );
}

function HelpCenter() {
  return (
    <div className="custom-scrollbar flex-1 overflow-y-auto px-5 py-8 md:px-10">
      <article className="mx-auto max-w-4xl space-y-8">
        <header className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-medium text-primary">
            <HelpCircle className="h-4 w-4" />
            СПРАВОЧНЫЙ ЦЕНТР
          </div>
          <h1 className="text-3xl font-semibold tracking-tight">Добро пожаловать в CodeSpace</h1>
          <p className="max-w-3xl text-sm leading-6 text-muted-foreground">
            Здесь можно изучать программирование небольшими шагами: читать теорию, выполнять задания
            и возвращаться к сохранённому прогрессу.
          </p>
        </header>

        <section className="rounded-2xl border border-border bg-card p-5">
          <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold">
            <BookOpen className="h-4 w-4 text-primary" />
            Как начать обучение
          </h2>
          <ol className="list-inside list-decimal space-y-2 text-sm leading-6 text-muted-foreground">
            <li>Открой каталог и выбери курс, который хочешь изучать.</li>
            <li>В уроке сначала прочитай теорию, затем перейди к практике.</li>
            <li>Введи ответ в редактор и нажми «Проверить решение».</li>
            <li>Для завершения урока выполни все задания практики и домашней работы.</li>
          </ol>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-5">
            <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold">
              <Code2 className="h-4 w-4 text-primary" />
              Курсы и уроки
            </h2>
            <ul className="space-y-2 text-sm leading-6 text-muted-foreground">
              <li>
                <strong className="text-foreground">Веб-разработка:</strong> сначала HTML, затем
                HTML и CSS. Уроки открываются по порядку после выполнения практики и домашки.
              </li>
              <li>
                <strong className="text-foreground">Python и C#:</strong> вводные уроки о командах,
                переменных и выводе данных.
              </li>
              <li>
                <strong className="text-foreground">Геймдев:</strong> знакомство с игровым циклом,
                вводом и состоянием игры.
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5">
            <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold">
              <CircleCheck className="h-4 w-4 text-primary" />
              Редактор и проверка
            </h2>
            <ul className="space-y-2 text-sm leading-6 text-muted-foreground">
              <li>В HTML-уроках можно посмотреть предварительный вид страницы.</li>
              <li>Кнопка «Подсказка» помогает вспомнить нужный элемент или конструкцию.</li>
              <li>«Показать эталонное решение» позволяет сравнить свой ответ с примером.</li>
              <li>
                В стартовых уроках Python, C# и геймдева редактор проверяет требуемые фрагменты
                текста, но не запускает код.
              </li>
            </ul>
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-card p-5">
          <h2 className="mb-3 text-lg font-semibold">Прогресс и сохранение</h2>
          <p className="text-sm leading-6 text-muted-foreground">
            {isSupabaseConfigured
              ? "Черновики и выполненные задания сохраняются в аккаунте и синхронизируются через Supabase. Если связь с облаком временно недоступна, приложение покажет уведомление; черновик также остаётся сохранённым в этом браузере. Для синхронизации между устройствами войди в тот же аккаунт."
              : "Облачная авторизация не настроена: аккаунт и прогресс хранятся только в этом браузере. Для сохранения между устройствами администратору нужно добавить переменные Supabase в настройки сайта."}
          </p>
        </section>

        <section className="rounded-2xl border border-primary/30 bg-primary/5 p-5">
          <h2 className="mb-2 flex items-center gap-2 text-lg font-semibold">
            <Sparkles className="h-4 w-4 text-primary" />
            Судейский аккаунт для проверки CodeSpace
          </h2>
          <p className="text-sm leading-6 text-muted-foreground">
            На экране входа нажми «Открыть судейский аккаунт — все уроки доступны», чтобы открыть
            любой курс и урок без прохождения заданий по порядку. Это публичная демо-сессия без
            доступа к реальным аккаунтам и облачному прогрессу; её состояние хранится отдельно в
            браузере.
          </p>
        </section>

        <p className="text-xs leading-5 text-muted-foreground">
          Совет: проходи задания самостоятельно, а эталонное решение используй для проверки после
          попытки.
        </p>
      </article>
    </div>
  );
}

function Dashboard({
  account,
  theme,
  onToggleTheme,
  onLogout,
}: {
  account: AuthUser;
  theme: Theme;
  onToggleTheme: () => void;
  onLogout: () => void;
}) {
  const [initialProgress] = useState(() => loadProgress(undefined, account.id));
  const initialCompletedExerciseIds = new Set(
    Object.entries(initialProgress.completedExercises)
      .filter(([, result]) => result.completed)
      .map(([exerciseId]) => exerciseId),
  );
  if (account.role === "developer") {
    for (const exercise of allLessonExercises) {
      initialCompletedExerciseIds.add(exercise.id);
    }
  }
  const restoredLessonId =
    initialProgress.selectedLessonId &&
    getAvailableLessonIds(initialCompletedExerciseIds).has(initialProgress.selectedLessonId)
      ? initialProgress.selectedLessonId
      : null;
  const [completedExerciseIds, setCompletedExerciseIds] = useState(
    () => initialCompletedExerciseIds,
  );
  const [selectedCourseId, setSelectedCourseId] = useState<CourseId>(
    () => initialProgress.selectedCourseId,
  );
  const [showCatalog, setShowCatalog] = useState(() => restoredLessonId === null);
  const [showStartedCourses, setShowStartedCourses] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [startedCourseIds, setStartedCourseIds] = useState<CourseId[]>(
    () => initialProgress.startedCourseIds,
  );
  const [detailCourseId, setDetailCourseId] = useState<CourseId | null>(null);
  const [coursePlaceholderId, setCoursePlaceholderId] = useState<CourseId | null>(null);
  const [expandedCourses, setExpandedCourses] = useState<Set<string>>(new Set(["web"]));
  const [expandedSubmodules, setExpandedSubmodules] = useState<Set<string>>(new Set());
  const [selectedSubmoduleId, setSelectedSubmoduleId] = useState<string | null>(null);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(() => restoredLessonId);
  const [selectedLessonSection, setSelectedLessonSection] = useState<LessonSection>(
    () => initialProgress.selectedLessonSection,
  );
  const [progressSynced, setProgressSynced] = useState(false);
  const [progressSyncError, setProgressSyncError] = useState("");

  useEffect(() => {
    let active = true;

    if (account.role === "developer") {
      setProgressSynced(true);
      return () => {
        active = false;
      };
    }

    void loadRemoteProgress(account.id)
      .then((remoteProgress) => {
        if (!active) return;
        const nextProgress = remoteProgress ?? loadProgress(undefined, account.id);

        if (remoteProgress) {
          saveProgress(remoteProgress, undefined, account.id);
        } else {
          void saveRemoteProgress(account.id, nextProgress).then((saved) => {
            if (!saved && active) {
              setProgressSyncError(
                "Не удалось сохранить прогресс в облако. Попробуем ещё раз позже.",
              );
            }
          });
        }

        const completedIds = new Set(
          Object.entries(nextProgress.completedExercises)
            .filter(([, result]) => result.completed)
            .map(([exerciseId]) => exerciseId),
        );
        const lessonId =
          nextProgress.selectedLessonId &&
          getAvailableLessonIds(completedIds).has(nextProgress.selectedLessonId)
            ? nextProgress.selectedLessonId
            : null;

        setCompletedExerciseIds(completedIds);
        setStartedCourseIds(nextProgress.startedCourseIds);
        setSelectedCourseId(nextProgress.selectedCourseId);
        setSelectedLessonId(lessonId);
        setSelectedLessonSection(nextProgress.selectedLessonSection);
        setShowCatalog(lessonId === null);
        setProgressSyncError("");
        setProgressSynced(true);
      })
      .catch((error: unknown) => {
        if (active) {
          setProgressSyncError(
            error instanceof Error
              ? `Не удалось загрузить прогресс из облака: ${error.message}`
              : "Не удалось загрузить прогресс из облака. Повторите попытку позже.",
          );
        }
      });

    return () => {
      active = false;
    };
  }, [account.id, account.role]);

  useEffect(() => {
    const progress = loadProgress(undefined, account.id);
    const completedExerciseEntries = Array.from(completedExerciseIds).map((exerciseId) => {
      const updatedAt = progress.completedExercises[exerciseId]?.updatedAt;
      return [exerciseId, { completed: true, ...(updatedAt ? { updatedAt } : {}) }] as const;
    });

    const nextProgress = {
      ...progress,
      completedExercises:
        account.role === "developer"
          ? {
              ...progress.completedExercises,
              ...Object.fromEntries(
                allLessonExercises.map((exercise) => [exercise.id, { completed: true as const }]),
              ),
            }
          : Object.fromEntries(completedExerciseEntries),
      startedCourseIds,
      selectedCourseId,
      selectedLessonId,
      selectedLessonSection,
    };

    saveProgress(nextProgress, undefined, account.id);
    if (account.role !== "developer" && progressSynced) {
      void saveRemoteProgress(account.id, nextProgress).then((saved) => {
        if (saved) {
          setProgressSyncError("");
        } else {
          setProgressSyncError(
            "Не удалось сохранить прогресс в облако. Он пока сохранён в этом браузере.",
          );
        }
      });
    }
  }, [
    account.id,
    account.role,
    completedExerciseIds,
    progressSynced,
    selectedCourseId,
    selectedLessonId,
    selectedLessonSection,
    startedCourseIds,
  ]);

  const selectedLesson = selectedLessonId
    ? (htmlLessons.find((lesson) => lesson.id === selectedLessonId) ??
      htmlCssLessons.find((lesson) => lesson.id === selectedLessonId) ??
      standaloneCourseLessons.find((lesson) => lesson.id === selectedLessonId))
    : null;
  const isHtmlLesson = Boolean(
    selectedLesson && htmlLessons.some((lesson) => lesson.id === selectedLesson.id),
  );
  const isHtmlCssLesson = Boolean(
    selectedLesson && htmlCssLessons.some((lesson) => lesson.id === selectedLesson.id),
  );
  const selectedLessonCourseId =
    selectedLesson && "courseId" in selectedLesson ? selectedLesson.courseId : "web";
  const isStandaloneLesson = Boolean(
    selectedLesson && standaloneCourseLessons.some((lesson) => lesson.id === selectedLesson.id),
  );
  const selectedStandaloneExercises = selectedLesson
    ? courseFirstLessonExercises[selectedLesson.id]
    : undefined;
  const selectedLessonNumber = selectedLesson
    ? isHtmlLesson
      ? htmlLessons.findIndex((lesson) => lesson.id === selectedLesson.id) + 1
      : isHtmlCssLesson
        ? htmlCssLessons.findIndex((lesson) => lesson.id === selectedLesson.id) + 1
        : 1
    : 0;
  const selectedLessonCourseName = getCourse(selectedLessonCourseId)?.name ?? defaultCourse.name;
  const selectedCssLessonContent = selectedLesson
    ? cssLessonContent[selectedLesson.id as keyof typeof cssLessonContent]
    : undefined;
  const SelectedCssTheory = selectedCssLessonContent?.Theory;
  const selectedLessonTotalCount = isHtmlCssLesson ? htmlCssLessons.length : htmlLessons.length;
  const selectedLessonBlockName = isHtmlCssLesson ? "HTML + CSS" : "HTML";
  const unlockedLessonIds = getAvailableLessonIds(completedExerciseIds);
  const nextLessonId = selectedLesson ? getNextLessonId(selectedLesson.id) : undefined;
  const nextLesson = nextLessonId
    ? [...htmlLessons, ...htmlCssLessons].find((lesson) => lesson.id === nextLessonId)
    : undefined;
  const handleCourseClick = (courseId: string) => {
    const course = courses.find((c) => c.id === courseId);
    if (!course) return;

    if (course?.hasSubmenu) {
      setExpandedCourses((prev) => {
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

    setExpandedCourses((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(courseId)) {
        newSet.delete(courseId);
      } else {
        newSet.add(courseId);
      }
      return newSet;
    });
  };

  const handleSubmoduleClick = (submoduleId: string) => {
    const submodule = webSubmodules.find((s) => s.id === submoduleId);
    if (submodule?.hasLessons) {
      setExpandedSubmodules((prev) => {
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
    if (!unlockedLessonIds.has(lessonId)) return;
    setShowHelp(false);
    const standaloneLesson = standaloneCourseLessons.find((lesson) => lesson.id === lessonId);
    const courseId = standaloneLesson?.courseId ?? "web";
    const submoduleId = htmlCssLessons.some((lesson) => lesson.id === lessonId)
      ? "html-css"
      : courseId === "web"
        ? "html"
        : null;
    setDetailCourseId(null);
    setCoursePlaceholderId(null);
    setShowStartedCourses(false);
    setShowCatalog(false);
    setSelectedCourseId(courseId);
    setStartedCourseIds((previous) =>
      previous.includes(courseId) ? previous : [...previous, courseId],
    );
    setSelectedSubmoduleId(submoduleId);
    setSelectedLessonId(lessonId);
    setSelectedLessonSection("theory");
  };

  const handleCatalogCourseSelect = (courseId: CourseId) => {
    setShowHelp(false);
    setDetailCourseId(courseId);
    setCoursePlaceholderId(null);
    setShowStartedCourses(false);
    setSelectedCourseId(courseId);
    setSelectedSubmoduleId(null);
    setShowCatalog(false);
  };

  const handleCourseStart = (courseId: CourseId) => {
    setShowHelp(false);
    setStartedCourseIds((previous) =>
      previous.includes(courseId) ? previous : [...previous, courseId],
    );
    setSelectedCourseId(courseId);
    setDetailCourseId(null);
    setShowCatalog(false);
    setExpandedCourses((prev) => new Set(prev).add(courseId));

    if (courseId === "web") {
      const selectedWebLesson = [...htmlLessons, ...htmlCssLessons].find(
        (lesson) => lesson.id === selectedLessonId && unlockedLessonIds.has(lesson.id),
      );
      const lessonToResume =
        selectedWebLesson?.id ?? htmlLessons.find((lesson) => unlockedLessonIds.has(lesson.id))?.id;
      setCoursePlaceholderId(null);
      setSelectedSubmoduleId(
        lessonToResume && htmlCssLessons.some((lesson) => lesson.id === lessonToResume)
          ? "html-css"
          : "html",
      );
      setSelectedLessonId(lessonToResume ?? null);
      if (!selectedLessonId) setSelectedLessonSection("theory");
      setShowStartedCourses(false);
      return;
    }

    const firstLesson = standaloneCourseLessons.find((lesson) => lesson.courseId === courseId);
    setCoursePlaceholderId(firstLesson ? null : courseId);
    setSelectedSubmoduleId(null);
    setSelectedLessonId(firstLesson?.id ?? null);
    setSelectedLessonSection("theory");
    setShowStartedCourses(false);
  };

  const handleCatalogOpen = () => {
    setShowHelp(false);
    setShowStartedCourses(false);
    setDetailCourseId(null);
    setCoursePlaceholderId(null);
    setSelectedSubmoduleId(null);
    setShowCatalog(true);
  };

  const handleProgressOpen = () => {
    setShowHelp(false);
    setShowStartedCourses(true);
    setDetailCourseId(null);
    setCoursePlaceholderId(null);
    setShowCatalog(false);
    setSelectedSubmoduleId(null);
  };

  const catalogCourse = courses.find((course) => course.id === selectedCourseId) ?? defaultCourse;
  const startedCourses = courses.filter((course) => startedCourseIds.includes(course.id));
  return (
    <div className="h-dvh w-screen overflow-hidden bg-background">
      <div className="dashboard-canvas flex shrink-0 overflow-hidden bg-background text-foreground">
        <aside className="dashboard-sidebar flex w-[172px] text-[11px] shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground h-full">
          <div className="flex items-center gap-2 px-4 py-4">
            <button
              type="button"
              onClick={handleCatalogOpen}
              aria-label="Открыть каталог курсов"
              className="flex min-w-0 flex-1 items-center gap-2 rounded-md text-left transition-opacity hover:opacity-80"
            >
              <span className="relative h-8 w-8 shrink-0">
                <svg viewBox="0 0 32 32" className="h-8 w-8">
                  <polygon
                    points="16,2 28,8 28,24 16,30 4,24 4,8"
                    fill="var(--color-line-active)"
                  />
                  <text
                    x="16"
                    y="21"
                    textAnchor="middle"
                    fill="white"
                    fontSize="14"
                    fontWeight="bold"
                  >
                    S
                  </text>
                </svg>
              </span>
              <span className="dashboard-brand-copy min-w-0 flex-1">
                <span className="block text-sm font-bold text-foreground">CodeSpace</span>
                <span className="block whitespace-nowrap text-[6px] text-muted-foreground">
                  Код · Проекты · Развитие
                </span>
              </span>
            </button>
            <button
              type="button"
              className="theme-toggle"
              onClick={onToggleTheme}
              aria-label={`Переключить на ${theme === "dark" ? "светлую" : "тёмную"} тему`}
              title={`Переключить на ${theme === "dark" ? "светлую" : "тёмную"} тему`}
            >
              {theme === "dark" ? (
                <Sun aria-hidden="true" className="h-4 w-4" />
              ) : (
                <Moon aria-hidden="true" className="h-4 w-4" />
              )}
            </button>
          </div>
          <div className="dashboard-sidebar-menu-label px-4 pt-3 text-[9px] text-muted-foreground">
            МЕНЮ
          </div>
          <nav className="dashboard-sidebar-nav space-y-1 px-3 pt-2 text-[11px]">
            <button
              type="button"
              aria-label="Мой прогресс"
              onClick={handleProgressOpen}
              className={`flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left transition-colors ${showStartedCourses || (!showCatalog && !detailCourseId && !selectedLesson) ? "bg-sidebar-accent text-foreground shadow-sm shadow-line-active/10" : "hover:bg-sidebar-accent/50 hover:text-foreground"}`}
            >
              <BarChart3 className="h-3.5 w-3.5 text-muted-foreground" />
              Мой прогресс
            </button>
            <button
              type="button"
              aria-current={showHelp ? "page" : undefined}
              onClick={() => {
                setShowHelp(true);
                setShowCatalog(false);
                setShowStartedCourses(false);
                setDetailCourseId(null);
                setCoursePlaceholderId(null);
              }}
              className={`flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left transition-colors ${showHelp ? "bg-sidebar-accent text-foreground shadow-sm shadow-line-active/10" : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-foreground"}`}
            >
              <HelpCircle className="h-3.5 w-3.5 text-muted-foreground" />
              Помощь
            </button>
          </nav>
          <div className="dashboard-sidebar-courses-label px-4 pt-5 text-[9px] text-muted-foreground">
            КУРСЫ ({courses.length})
          </div>
          <button
            type="button"
            aria-label="Открыть каталог курсов"
            onClick={handleCatalogOpen}
            className="mx-3 mt-2 flex items-center gap-2 rounded-lg border border-transparent bg-muted/50 px-2 py-1.5 text-left text-[9px] text-muted-foreground transition-all hover:border-line-active/30 hover:bg-background hover:text-foreground"
          >
            <Search className="h-3 w-3" />
            Каталог курсов
          </button>
          <div className="dashboard-sidebar-course-list flex-1 overflow-y-auto overflow-x-hidden px-3 pt-2 custom-scrollbar">
            <ul className="space-y-0.5 text-[10px]">
              {courses.map((course) => (
                <li key={course.id}>
                  <div
                    onClick={() => handleCourseClick(course.id)}
                    className={`flex items-center gap-2 rounded-lg px-2 py-[9px] transition-colors cursor-pointer ${course.id === selectedCourseId && !selectedSubmoduleId ? "bg-sidebar-accent text-foreground shadow-sm shadow-line-active/10" : "hover:bg-sidebar-accent/50 hover:text-foreground"}`}
                  >
                    <Code2 className="h-3 w-3 shrink-0 text-muted-foreground" />
                    <span className="flex-1 whitespace-nowrap text-[9px]">{course.name}</span>
                    {course.hasSubmenu && (
                      <ChevronDown
                        className={`h-3 w-3 text-muted-foreground transition-transform duration-200 ${expandedCourses.has(course.id) ? "rotate-180" : ""}`}
                      />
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
                              <ChevronDown
                                className={`h-2.5 w-2.5 text-muted-foreground transition-transform duration-200 ${expandedSubmodules.has(sub.id) ? "rotate-180" : ""}`}
                              />
                            )}
                          </div>
                          {sub.hasLessons && expandedSubmodules.has(sub.id) && (
                            <div className="ml-4 mt-1 space-y-0.5 overflow-hidden transition-all duration-300 ease-in-out">
                              {(sub.id === "html-css" ? htmlCssLessons : htmlLessons).map(
                                (lesson, index) => {
                                  const unlocked = unlockedLessonIds.has(lesson.id);
                                  const completed = isLessonComplete(
                                    lesson.id,
                                    completedExerciseIds,
                                  );
                                  const hasPractice =
                                    PRACTICE_EXERCISE_IDS_BY_LESSON[lesson.id] !== undefined;
                                  return (
                                    <button
                                      key={lesson.id}
                                      type="button"
                                      disabled={!unlocked}
                                      title={
                                        unlocked
                                          ? lesson.name
                                          : hasPractice
                                            ? "Сначала пройди все задания практики предыдущего урока"
                                            : "Материалы этого урока скоро появятся"
                                      }
                                      onClick={() => handleLessonClick(lesson.id)}
                                      className={`flex w-full items-center gap-2 rounded border-0 bg-transparent px-2 py-[6px] text-left transition-colors ${selectedLessonId === lesson.id ? "bg-sidebar-accent text-foreground" : unlocked ? "hover:bg-sidebar-accent/50 hover:text-foreground" : "cursor-not-allowed opacity-50"}`}
                                    >
                                      <span className="grid w-4 shrink-0 place-items-center text-[7px] tabular-nums text-muted-foreground">
                                        {completed ? (
                                          <Check className="h-2.5 w-2.5" />
                                        ) : unlocked ? (
                                          String(index + 1).padStart(2, "0")
                                        ) : (
                                          <LockKeyhole className="h-2.5 w-2.5" />
                                        )}
                                      </span>
                                      <span className="flex-1 whitespace-nowrap text-[8px]">
                                        {lesson.name}
                                      </span>
                                    </button>
                                  );
                                },
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                  {!course.hasSubmenu && expandedCourses.has(course.id) && (
                    <div className="ml-4 mt-1 space-y-0.5 overflow-hidden">
                      {standaloneCourseLessons
                        .filter((lesson) => lesson.courseId === course.id)
                        .map((lesson, index) => (
                          <button
                            key={lesson.id}
                            type="button"
                            onClick={() => handleLessonClick(lesson.id)}
                            className={`flex w-full items-center gap-2 rounded border-0 bg-transparent px-2 py-[6px] text-left transition-colors ${selectedLessonId === lesson.id ? "bg-sidebar-accent text-foreground" : "hover:bg-sidebar-accent/50 hover:text-foreground"}`}
                          >
                            <span className="grid w-4 shrink-0 place-items-center text-[7px] tabular-nums text-muted-foreground">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <span className="flex-1 whitespace-nowrap text-[8px]">
                              {lesson.name}
                            </span>
                          </button>
                        ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div className="dashboard-sidebar-account mt-auto flex items-center gap-2 border-t border-sidebar-border px-4 py-4">
            <div className="grid h-7 w-7 place-items-center rounded-full bg-line-active text-xs text-primary-foreground transition-transform hover:scale-110">
              {account.displayName.slice(0, 1).toLocaleUpperCase()}
            </div>
            <div className="dashboard-sidebar-account-copy min-w-0 flex-1">
              <div className="truncate text-[11px] text-foreground">{account.displayName}</div>
              <div className="truncate text-[9px] text-muted-foreground">
                {account.role === "developer" ? "Доступ ко всем урокам" : account.email}
              </div>
            </div>
            <button
              type="button"
              onClick={onLogout}
              aria-label="Выйти из аккаунта"
              title="Выйти"
              className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground"
            >
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </div>
        </aside>

        <main className="relative flex flex-1 flex-col overflow-hidden">
          {selectedLesson && !showHelp ? (
            <header className="lesson-topbar">
              <button
                type="button"
                onClick={handleCatalogOpen}
                className="lesson-back-button"
                aria-label="Вернуться к курсам"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <div className="lesson-topbar-title">
                <span>
                  {selectedLessonCourseName.toLocaleUpperCase()} ·{" "}
                  {isHtmlCssLesson ? "БЛОК 2" : "БЛОК 1"} · УРОК{" "}
                  {String(selectedLessonNumber).padStart(2, "0")} /{" "}
                  {isHtmlCssLesson ? htmlCssLessons.length : isHtmlLesson ? htmlLessons.length : 1}
                </span>
                <strong>{selectedLesson.name}</strong>
              </div>
              {(isHtmlLesson || selectedCssLessonContent || isStandaloneLesson) && (
                <nav className="lesson-sections" aria-label="Разделы урока">
                  {(
                    [
                      { id: "theory", label: "Теория", icon: BookOpen },
                      { id: "practice", label: "Практика", icon: Code2 },
                      { id: "homework", label: "Домашка", icon: ClipboardList },
                    ] as const
                  ).map((section) => {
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
              )}
            </header>
          ) : (
            <header className="flex items-center gap-4 border-b border-border px-5 py-2">
              <button
                type="button"
                onClick={handleCatalogOpen}
                className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs text-foreground/90 transition-colors hover:bg-sidebar-accent/60"
              >
                <BookOpen className="h-3.5 w-3.5 text-primary" /> Все курсы
              </button>
              <div className="flex-1" />
              <div className="relative">
                <Bell className="h-4 w-4 text-muted-foreground transition-colors hover:text-foreground cursor-pointer" />
              </div>
              <div className="grid h-6 w-6 place-items-center rounded-full bg-sidebar-accent text-[10px] text-sidebar-accent-foreground">
                {account.displayName.slice(0, 1).toLocaleUpperCase()}
              </div>
              <span className="text-xs">{account.displayName}</span>
              {account.role === "developer" && (
                <span className="rounded bg-primary/10 px-1.5 py-0.5 text-[9px] text-primary">
                  СУДЬЯ
                </span>
              )}
              <button
                type="button"
                onClick={onLogout}
                aria-label="Выйти из аккаунта"
                className="rounded-md p-1.5 text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </header>
          )}

          {progressSyncError && (
            <p
              className="mx-5 mt-3 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive"
              role="alert"
            >
              {progressSyncError}
            </p>
          )}

          {showHelp ? (
            <HelpCenter />
          ) : showCatalog ? (
            <CourseCatalog
              selectedCourse={catalogCourse}
              onContinue={handleCourseStart}
              onSelect={handleCatalogCourseSelect}
            />
          ) : showStartedCourses || (!detailCourseId && !selectedLesson) ? (
            <StartedCourses
              startedCourses={startedCourses}
              onOpen={handleCourseStart}
              onBrowse={handleCatalogOpen}
            />
          ) : coursePlaceholderId ? (
            <CoursePlaceholder
              course={courses.find((course) => course.id === coursePlaceholderId) ?? defaultCourse}
              onBack={handleProgressOpen}
            />
          ) : detailCourseId ? (
            <CourseDetails
              course={courses.find((course) => course.id === detailCourseId) ?? defaultCourse}
              onBack={handleCatalogOpen}
              onStart={handleCourseStart}
            />
          ) : selectedLesson ? (
            <div className="lesson-workspace custom-scrollbar">
              <div className="lesson-content">
                <nav className="lesson-breadcrumb" aria-label="Путь к уроку">
                  <button type="button" onClick={handleCatalogOpen}>
                    Курсы
                  </button>
                  <ChevronRight className="h-3 w-3" />
                  <span>{selectedLessonCourseName}</span>
                  <ChevronRight className="h-3 w-3" />
                  <span>
                    {isHtmlCssLesson
                      ? "Блок 2 · HTML + CSS"
                      : isHtmlLesson
                        ? "Блок 1 · HTML"
                        : "Блок 1 · Введение"}
                  </span>
                  <ChevronRight className="h-3 w-3" />
                  <strong>{selectedLesson.name}</strong>
                </nav>
                <div className="lesson-heading">
                  <span>
                    {selectedLessonCourseName.toLocaleUpperCase()} ·{" "}
                    {isHtmlCssLesson ? "БЛОК 2 · " : "БЛОК 1 · "}
                    {isHtmlCssLesson ? "HTML + CSS" : isHtmlLesson ? "HTML" : "ВВЕДЕНИЕ"}
                  </span>
                  <h1>{selectedLesson.name}</h1>
                </div>
                <section className="lesson-content-sheet" aria-label="Содержимое урока">
                  {selectedLesson.id === "intro" && selectedLessonSection === "theory" && (
                    <Lesson01Theory />
                  )}
                  {selectedLesson.id === "structure" && selectedLessonSection === "theory" && (
                    <Lesson02Theory />
                  )}
                  {selectedLesson.id === "tags" && selectedLessonSection === "theory" && (
                    <Lesson03Theory />
                  )}
                  {selectedLesson.id === "headings" && selectedLessonSection === "theory" && (
                    <Lesson04Theory />
                  )}
                  {selectedLesson.id === "links" && selectedLessonSection === "theory" && (
                    <Lesson05Theory />
                  )}
                  {selectedLesson.id === "images" && selectedLessonSection === "theory" && (
                    <Lesson06Theory />
                  )}
                  {selectedLesson.id === "lists" && selectedLessonSection === "theory" && (
                    <Lesson07Theory />
                  )}
                  {selectedLesson.id === "tables" && selectedLessonSection === "theory" && (
                    <Lesson08Theory />
                  )}
                  {selectedLesson.id === "forms" && selectedLessonSection === "theory" && (
                    <Lesson09Theory />
                  )}
                  {selectedLesson.id === "semantic" && selectedLessonSection === "theory" && (
                    <Lesson10Theory />
                  )}
                  {selectedLessonSection === "theory" && SelectedCssTheory && <SelectedCssTheory />}
                  {selectedLesson.id === "python-intro" && selectedLessonSection === "theory" && (
                    <PythonIntroTheory />
                  )}
                  {selectedLesson.id === "csharp-intro" && selectedLessonSection === "theory" && (
                    <CSharpIntroTheory />
                  )}
                  {selectedLesson.id === "gamedev-intro" && selectedLessonSection === "theory" && (
                    <GameDevIntroTheory />
                  )}
                  {isHtmlCssLesson && !selectedCssLessonContent && (
                    <article className="lesson-theory">
                      <section className="lesson-theory-section">
                        <div className="lesson-theory-heading">
                          <span className="lesson-theory-icon">
                            <BookOpen className="h-4 w-4" />
                          </span>
                          <div>
                            <span className="lesson-theory-kicker">ПЛАН УРОКА</span>
                            <h2>{selectedLesson.name}</h2>
                          </div>
                        </div>
                        <div className="lesson-theory-card">
                          <div className="lesson-theory-takeaway">
                            <strong>Материалы появятся позже</strong>
                            <p>
                              Здесь позже появятся теория, практика и домашнее задание по теме{" "}
                              {selectedLesson.name.toLocaleLowerCase()}.
                            </p>
                          </div>
                        </div>
                      </section>
                    </article>
                  )}
                  {([
                    "intro",
                    "structure",
                    "tags",
                    "headings",
                    "links",
                    "images",
                    "lists",
                    "tables",
                    "forms",
                    "semantic",
                  ].includes(selectedLesson.id) ||
                    selectedCssLessonContent ||
                    selectedStandaloneExercises) &&
                    selectedLessonSection !== "theory" && (
                      <LessonExercises
                        key={`${selectedLesson.id}-${selectedLessonSection}`}
                        userId={account.id}
                        lessonId={selectedLesson.id}
                        mode={selectedLessonSection}
                        exercises={
                          selectedStandaloneExercises
                            ? selectedStandaloneExercises[selectedLessonSection]
                            : selectedCssLessonContent
                              ? selectedCssLessonContent.exercises[
                                  selectedLessonSection as ExerciseMode
                                ]
                              : selectedLesson.id === "intro"
                                ? lesson01Exercises[selectedLessonSection]
                                : selectedLesson.id === "structure"
                                  ? lesson02Exercises[selectedLessonSection]
                                  : selectedLesson.id === "tags"
                                    ? lesson03Exercises[selectedLessonSection]
                                    : selectedLesson.id === "headings"
                                      ? lesson04Exercises[selectedLessonSection]
                                      : selectedLesson.id === "links"
                                        ? lesson05Exercises[selectedLessonSection]
                                        : selectedLesson.id === "images"
                                          ? lesson06Exercises[selectedLessonSection]
                                          : selectedLesson.id === "lists"
                                            ? lesson07Exercises[selectedLessonSection]
                                            : selectedLesson.id === "tables"
                                              ? lesson08Exercises[selectedLessonSection]
                                              : selectedLesson.id === "forms"
                                                ? lesson09Exercises[selectedLessonSection]
                                                : lesson10Exercises[selectedLessonSection]
                        }
                        onGoToHomework={() => setSelectedLessonSection("homework")}
                        canGoToNextLesson={Boolean(
                          nextLesson && unlockedLessonIds.has(nextLesson.id),
                        )}
                        onGoToNextLesson={() => {
                          if (nextLesson) handleLessonClick(nextLesson.id);
                        }}
                        onExerciseComplete={(exerciseId) =>
                          setCompletedExerciseIds((previous) => new Set(previous).add(exerciseId))
                        }
                        onExerciseReset={(exerciseId) =>
                          setCompletedExerciseIds((previous) => {
                            const next = new Set(previous);
                            next.delete(exerciseId);
                            return next;
                          })
                        }
                        onRemoteSaveError={() =>
                          setProgressSyncError(
                            "Не удалось сохранить прогресс в облако. Он пока сохранён в этом браузере.",
                          )
                        }
                        canSyncRemote={account.role !== "developer" && progressSynced}
                      />
                    )}
                </section>
              </div>
            </div>
          ) : null}
        </main>
      </div>
    </div>
  );
}
