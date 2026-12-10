import { describe, expect, it } from "vitest";
import { courses, getCourse, isCourseId } from "./data/courses";

describe("course system", () => {
  it("returns an existing course and rejects unknown IDs", () => {
    expect(getCourse("web")?.name).toBe("Веб-разработка");
    expect(getCourse("unknown")).toBeUndefined();
  });

  it("switches between courses without duplicated IDs", () => {
    expect(courses.map((course) => course.id)).toEqual(["web", "python", "csharp", "gamedev"]);
    expect(isCourseId("python")).toBe(true);
    expect(isCourseId("unknown")).toBe(false);
  });

  it("keeps course descriptions and outlines consistent", () => {
    for (const course of courses) {
      expect(course.description.length).toBeGreaterThan(20);
      expect(course.outline.overview.length).toBeGreaterThan(20);
      expect(course.outline.topics.length).toBeGreaterThan(0);
      expect(course.outline.outcome.length).toBeGreaterThan(20);
    }
  });
});
