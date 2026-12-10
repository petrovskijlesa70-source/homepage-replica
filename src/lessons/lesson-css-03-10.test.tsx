import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { validateHtmlAnswer } from "../features/practice/validation/html-validator";
import {
  LessonCss03Theory,
  LessonCss04Theory,
  LessonCss05Theory,
  LessonCss06Theory,
  LessonCss07Theory,
  LessonCss08Theory,
  LessonCss09Theory,
  LessonCss10Theory,
} from "./lesson-css-03-10-theory";
import {
  lessonCss03Exercises,
  lessonCss04Exercises,
  lessonCss05Exercises,
  lessonCss06Exercises,
  lessonCss07Exercises,
  lessonCss08Exercises,
  lessonCss09Exercises,
  lessonCss10Exercises,
} from "./lesson-css-03-10";

const lessons = [
  {
    name: "Каскад и наследование",
    Theory: LessonCss03Theory,
    exercises: lessonCss03Exercises,
  },
  { name: "Цвета и фон", Theory: LessonCss04Theory, exercises: lessonCss04Exercises },
  { name: "Текст и шрифты", Theory: LessonCss05Theory, exercises: lessonCss05Exercises },
  { name: "Блочная модель", Theory: LessonCss06Theory, exercises: lessonCss06Exercises },
  {
    name: "Расположение элементов с Flexbox",
    Theory: LessonCss07Theory,
    exercises: lessonCss07Exercises,
  },
  { name: "Сетки с CSS Grid", Theory: LessonCss08Theory, exercises: lessonCss08Exercises },
  { name: "Адаптивная верстка", Theory: LessonCss09Theory, exercises: lessonCss09Exercises },
  {
    name: "Итоговая страница на HTML и CSS",
    Theory: LessonCss10Theory,
    exercises: lessonCss10Exercises,
  },
];

describe("HTML + CSS lessons 3–10", () => {
  it("renders theory for every lesson topic", () => {
    for (const lesson of lessons) {
      render(<lesson.Theory />);
      expect(screen.getAllByText(lesson.name).length).toBeGreaterThan(0);
    }
  });

  it("provides three checked practice and homework exercises for every lesson", () => {
    for (const lesson of lessons) {
      expect(lesson.exercises.practice).toHaveLength(3);
      expect(lesson.exercises.homework).toHaveLength(3);

      for (const exercise of [...lesson.exercises.practice, ...lesson.exercises.homework]) {
        expect(exercise.checks).toBeDefined();
        expect(exercise.requirements.join(" ")).toContain("meta viewport");
        expect(validateHtmlAnswer(exercise.solution, exercise.checks ?? [])).toEqual({
          valid: true,
        });
        for (const check of exercise.checks ?? []) {
          if (check.type !== "styleRule" || !check.mediaQuery) continue;

          const withoutMediaQuery = exercise.solution.replace(
            /@media\s*\([^)]*\)\s*\{([\s\S]*?)\}/g,
            "$1",
          );
          expect(validateHtmlAnswer(withoutMediaQuery, [check])).toEqual({
            valid: false,
            error: check.error,
          });
        }
      }
    }
  });
});
