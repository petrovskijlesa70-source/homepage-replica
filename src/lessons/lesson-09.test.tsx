import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { validateHtmlAnswer } from "../features/practice/validation/html-validator";
import { Lesson09Theory, lesson09Exercises } from "./lesson-09";

describe("ninth HTML lesson", () => {
  it("explains forms, input types, and label association", () => {
    render(<Lesson09Theory />);

    expect(screen.getByRole("heading", { name: "Форма и текстовое поле" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "Свяжи label и input" })).toBeVisible();
    expect(screen.getByText(/В практике используем/)).toBeVisible();
  });

  it("provides three practice and homework exercises with valid examples", () => {
    expect(lesson09Exercises.practice).toHaveLength(3);
    expect(lesson09Exercises.homework).toHaveLength(3);

    for (const exercise of lesson09Exercises.practice) {
      expect(exercise.checks).toBeDefined();
      expect(validateHtmlAnswer(exercise.solution, exercise.checks ?? [])).toEqual({ valid: true });
    }
  });
});
