import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { validateHtmlAnswer } from "../features/practice/validation/html-validator";
import { Lesson05Theory, lesson05Exercises } from "./lesson-05";

describe("fifth HTML lesson", () => {
  it("explains anchor links and href destinations", () => {
    render(<Lesson05Theory />);

    expect(screen.getByRole("heading", { name: "Элемент a и адрес href" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "Ссылки внутри абзаца" })).toBeVisible();
    expect(screen.getByText(/Тег.*создаёт ссылку/)).toBeVisible();
  });

  it("provides three practice and homework exercises", () => {
    expect(lesson05Exercises.practice).toHaveLength(3);
    expect(lesson05Exercises.homework).toHaveLength(3);

    for (const exercise of lesson05Exercises.practice) {
      expect(exercise.checks).toBeDefined();
      expect(validateHtmlAnswer(exercise.solution, exercise.checks ?? [])).toEqual({ valid: true });
    }
  });
});
