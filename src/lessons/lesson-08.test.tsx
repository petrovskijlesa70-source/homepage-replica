import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { validateHtmlAnswer } from "../features/practice/validation/html-validator";
import { Lesson08Theory, lesson08Exercises } from "./lesson-08";

describe("eighth HTML lesson", () => {
  it("explains table rows, data cells, and heading cells", () => {
    render(<Lesson08Theory />);

    expect(screen.getByRole("heading", { name: "Строки и ячейки таблицы" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "Заголовочные ячейки th" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "Не пропускай строки" })).toBeVisible();
  });

  it("provides three practice and homework exercises with valid examples", () => {
    expect(lesson08Exercises.practice).toHaveLength(3);
    expect(lesson08Exercises.homework).toHaveLength(3);

    for (const exercise of lesson08Exercises.practice) {
      expect(exercise.checks).toBeDefined();
      expect(validateHtmlAnswer(exercise.solution, exercise.checks ?? [])).toEqual({ valid: true });
    }
  });
});
