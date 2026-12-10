import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { validateHtmlAnswer } from "../features/practice/validation/html-validator";
import { Lesson07Theory, lesson07Exercises } from "./lesson-07";

describe("seventh HTML lesson", () => {
  it("explains unordered and ordered lists and their items", () => {
    render(<Lesson07Theory />);

    expect(screen.getByRole("heading", { name: "Маркированный список ul" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "Нумерованный список ol" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "Каждый пункт — отдельный li" })).toBeVisible();
  });

  it("provides three practice and homework exercises with valid examples", () => {
    expect(lesson07Exercises.practice).toHaveLength(3);
    expect(lesson07Exercises.homework).toHaveLength(3);

    for (const exercise of lesson07Exercises.practice) {
      expect(exercise.checks).toBeDefined();
      expect(validateHtmlAnswer(exercise.solution, exercise.checks ?? [])).toEqual({ valid: true });
    }
  });
});
