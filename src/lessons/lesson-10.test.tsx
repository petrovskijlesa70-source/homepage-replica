import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { validateHtmlAnswer } from "../features/practice/validation/html-validator";
import { Lesson10Theory, lesson10Exercises } from "./lesson-10";

describe("tenth HTML lesson", () => {
  it("explains semantic page regions and sections", () => {
    render(<Lesson10Theory />);

    expect(screen.getByRole("heading", { name: "Шапка, основная часть и подвал" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "Разделы section" })).toBeVisible();
    expect(screen.getByText(/В практике повторим только/)).toBeVisible();
  });

  it("provides three practice and homework exercises with valid examples", () => {
    expect(lesson10Exercises.practice).toHaveLength(3);
    expect(lesson10Exercises.homework).toHaveLength(3);

    for (const exercise of lesson10Exercises.practice) {
      expect(exercise.checks).toBeDefined();
      expect(validateHtmlAnswer(exercise.solution, exercise.checks ?? [])).toEqual({ valid: true });
    }
  });
});
