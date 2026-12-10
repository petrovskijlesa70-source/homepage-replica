import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { validateHtmlAnswer } from "../features/practice/validation/html-validator";
import { Lesson04Theory, lesson04Exercises } from "./lesson-04";

describe("fourth HTML lesson", () => {
  it("explains the heading hierarchy and paragraphs used in practice", () => {
    render(<Lesson04Theory />);

    expect(screen.getByRole("heading", { name: "Уровни заголовков" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "Подзаголовки и абзацы" })).toBeVisible();
    expect(screen.getByText(/Сохраняй порядок:/)).toBeVisible();
  });

  it("provides three practice and homework exercises", () => {
    expect(lesson04Exercises.practice).toHaveLength(3);
    expect(lesson04Exercises.homework).toHaveLength(3);
    for (const exercise of lesson04Exercises.practice) {
      expect(exercise.checks).toBeDefined();
      expect(exercise.solution).toBeTruthy();
      expect(validateHtmlAnswer(exercise.solution, exercise.checks ?? [])).toEqual({ valid: true });
    }
  });
});
