import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Lesson01Theory, lesson01Exercises } from "./lesson-01";

describe("first HTML lesson", () => {
  it("introduces only the heading and paragraph used in practice", () => {
    render(<Lesson01Theory />);

    expect(screen.getByRole("heading", { name: "Заголовок и абзац" })).toBeInTheDocument();
    expect(screen.getAllByText(/<h1>/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/<p>/).length).toBeGreaterThan(0);
    expect(screen.queryByText(/JavaScript|CSS/)).not.toBeInTheDocument();
  });

  it("keeps practice limited to the concepts explained in the theory", () => {
    expect(lesson01Exercises.practice).toHaveLength(3);

    for (const exercise of lesson01Exercises.practice) {
      expect(exercise.checks?.map((check) => check.type)).toEqual(
        expect.arrayContaining(["heading", "paragraphs"]),
      );
      expect(
        exercise.checks?.every((check) => ["heading", "paragraphs"].includes(check.type)),
      ).toBe(true);
    }
  });
});
