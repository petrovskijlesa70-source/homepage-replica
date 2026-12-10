import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Lesson03Theory, lesson03Exercises } from "./lesson-03";

describe("third HTML lesson", () => {
  it("explains the tag and attribute concepts used in practice", () => {
    render(<Lesson03Theory />);

    expect(screen.getByRole("heading", { name: "Открывающий и закрывающий теги" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "Что такое атрибут" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "Теги strong и em" })).toBeVisible();
  });

  it("provides three practice exercises covering only explained rules", () => {
    expect(lesson03Exercises.practice).toHaveLength(3);
    for (const exercise of lesson03Exercises.practice) {
      expect(exercise.checks).toBeDefined();
      expect(exercise.solution).toBeTruthy();
    }

    expect(lesson03Exercises.practice[0]?.checks?.map((check) => check.type)).toContain(
      "attribute",
    );
    expect(lesson03Exercises.practice[1]?.checks?.map((check) => check.type)).toContain("element");
  });
});
