import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { validateHtmlAnswer } from "../features/practice/validation/html-validator";
import { LessonCss01Theory, lessonCss01Exercises } from "./lesson-css-01";

describe("first HTML + CSS lesson", () => {
  it("explains CSS rules and how to connect an external stylesheet", () => {
    render(<LessonCss01Theory />);

    expect(screen.getByRole("heading", { name: "Зачем странице CSS" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "Селектор, свойство и значение" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "Внешняя таблица стилей" })).toBeVisible();
  });

  it("provides three practice and homework exercises with valid examples", () => {
    expect(lessonCss01Exercises.practice).toHaveLength(3);
    expect(lessonCss01Exercises.homework).toHaveLength(3);

    for (const exercise of [...lessonCss01Exercises.practice, ...lessonCss01Exercises.homework]) {
      expect(exercise.checks).toBeDefined();
      expect(validateHtmlAnswer(exercise.solution, exercise.checks ?? [])).toEqual({ valid: true });
    }
  });
});
