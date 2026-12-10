import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { validateHtmlAnswer } from "../features/practice/validation/html-validator";
import { Lesson06Theory, lesson06Exercises } from "./lesson-06";

describe("sixth HTML lesson", () => {
  it("explains img, src, and alt as used in practice", () => {
    render(<Lesson06Theory />);

    expect(screen.getByRole("heading", { name: "Тег img и адрес src" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "Зачем нужен alt" })).toBeVisible();
    expect(screen.getByText(/У каждого изображения указывай и/)).toBeVisible();
  });

  it("provides three practice and homework exercises with valid examples", () => {
    expect(lesson06Exercises.practice).toHaveLength(3);
    expect(lesson06Exercises.homework).toHaveLength(3);

    for (const exercise of [...lesson06Exercises.practice, ...lesson06Exercises.homework]) {
      const document = new DOMParser().parseFromString(exercise.solution, "text/html");
      const images = Array.from(document.querySelectorAll("img"));

      expect(images.length).toBeGreaterThan(0);
      expect(images.every((image) => image.src.startsWith("https://images.unsplash.com/"))).toBe(
        true,
      );
      expect(exercise.solution).not.toContain("placehold.co");
    }

    for (const exercise of lesson06Exercises.practice) {
      expect(exercise.checks).toBeDefined();
      expect(validateHtmlAnswer(exercise.solution, exercise.checks ?? [])).toEqual({ valid: true });
    }
  });
});
