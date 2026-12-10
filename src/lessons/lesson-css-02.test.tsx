import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { validateHtmlAnswer } from "../features/practice/validation/html-validator";
import { LessonCss02Theory, lessonCss02Exercises } from "./lesson-css-02";

describe("second HTML + CSS lesson", () => {
  it("explains element, class, id and combined selectors", () => {
    render(<LessonCss02Theory />);

    expect(screen.getByRole("heading", { name: "Как CSS находит элементы" })).toBeVisible();
    expect(
      screen.getByRole("heading", { name: "Класс для группы, id для одного элемента" }),
    ).toBeVisible();
    expect(
      screen.getByRole("heading", { name: "Общие правила для нескольких элементов" }),
    ).toBeVisible();
  });

  it("provides three practice and homework exercises with valid examples", () => {
    expect(lessonCss02Exercises.practice).toHaveLength(3);
    expect(lessonCss02Exercises.homework).toHaveLength(3);

    for (const exercise of [...lessonCss02Exercises.practice, ...lessonCss02Exercises.homework]) {
      expect(exercise.checks).toBeDefined();
      expect(validateHtmlAnswer(exercise.solution, exercise.checks ?? [])).toEqual({ valid: true });
    }
  });
});
