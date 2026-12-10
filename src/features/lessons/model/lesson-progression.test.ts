import { describe, expect, it } from "vitest";
import { lesson01Exercises } from "../../../lessons/lesson-01";
import { lesson02Exercises } from "../../../lessons/lesson-02";
import { lesson03Exercises } from "../../../lessons/lesson-03";
import { lesson04Exercises } from "../../../lessons/lesson-04";
import { lesson05Exercises } from "../../../lessons/lesson-05";
import { lesson06Exercises } from "../../../lessons/lesson-06";
import { lesson07Exercises } from "../../../lessons/lesson-07";
import { lesson08Exercises } from "../../../lessons/lesson-08";
import { lesson09Exercises } from "../../../lessons/lesson-09";
import { lesson10Exercises } from "../../../lessons/lesson-10";
import { lessonCss01Exercises } from "../../../lessons/lesson-css-01";
import { lessonCss02Exercises } from "../../../lessons/lesson-css-02";
import {
  lessonCss03Exercises,
  lessonCss04Exercises,
  lessonCss05Exercises,
  lessonCss06Exercises,
  lessonCss07Exercises,
  lessonCss08Exercises,
  lessonCss09Exercises,
  lessonCss10Exercises,
} from "../../../lessons/lesson-css-03-10";
import { courseFirstLessonExercises } from "../../../lessons/course-first-exercises";
import { validateHtmlAnswer } from "../../practice/validation/html-validator";
import {
  HOMEWORK_EXERCISE_IDS_BY_LESSON,
  INDEPENDENT_LESSON_IDS,
  PRACTICE_EXERCISE_IDS_BY_LESSON,
  getAvailableLessonIds,
  getNextLessonId,
  getUnlockedLessonIds,
  isLessonComplete,
  isLessonPracticeComplete,
} from "./lesson-progression";

const exercisesByLesson = {
  intro: lesson01Exercises,
  structure: lesson02Exercises,
  tags: lesson03Exercises,
  headings: lesson04Exercises,
  links: lesson05Exercises,
  images: lesson06Exercises,
  lists: lesson07Exercises,
  tables: lesson08Exercises,
  forms: lesson09Exercises,
  semantic: lesson10Exercises,
  "css-connection": lessonCss01Exercises,
  "css-selectors": lessonCss02Exercises,
  "css-cascade": lessonCss03Exercises,
  "css-colors": lessonCss04Exercises,
  "css-typography": lessonCss05Exercises,
  "css-box-model": lessonCss06Exercises,
  "css-flexbox": lessonCss07Exercises,
  "css-grid": lessonCss08Exercises,
  "css-responsive": lessonCss09Exercises,
  "css-project": lessonCss10Exercises,
  ...courseFirstLessonExercises,
};

describe("lesson progression", () => {
  it("initially unlocks only the first HTML lesson and standalone introductions", () => {
    expect(getUnlockedLessonIds(new Set())).toEqual(new Set(["intro"]));

    const available = getAvailableLessonIds(new Set());
    expect(available.has("python-intro")).toBe(true);
    expect(available.has("csharp-intro")).toBe(true);
    expect(available.has("gamedev-intro")).toBe(true);
    expect(available.has("css-connection")).toBe(false);
    expect(available.has("css-selectors")).toBe(false);
    expect(available.has("css-project")).toBe(false);
    expect(INDEPENDENT_LESSON_IDS).toEqual(["python-intro", "csharp-intro", "gamedev-intro"]);
  });

  it("requires all practice and homework before unlocking the next lesson", () => {
    const practiceIds = PRACTICE_EXERCISE_IDS_BY_LESSON["intro"] ?? [];
    const homeworkIds = HOMEWORK_EXERCISE_IDS_BY_LESSON["intro"] ?? [];
    const completed = new Set([...practiceIds, ...homeworkIds.slice(0, -1)]);

    expect(isLessonPracticeComplete("intro", completed)).toBe(true);
    expect(isLessonComplete("intro", completed)).toBe(false);
    expect(getUnlockedLessonIds(completed).has("structure")).toBe(false);

    completed.add(homeworkIds.at(-1) ?? "");
    expect(isLessonComplete("intro", completed)).toBe(true);
    expect(getUnlockedLessonIds(completed).has("structure")).toBe(true);
  });

  it("requires the CSS block to progress in order too", () => {
    const htmlLessons = [
      "intro",
      "structure",
      "tags",
      "headings",
      "links",
      "images",
      "lists",
      "tables",
      "forms",
      "semantic",
    ];
    const completedHtml = new Set(
      htmlLessons.flatMap((lessonId) => [
        ...(PRACTICE_EXERCISE_IDS_BY_LESSON[lessonId] ?? []),
        ...(HOMEWORK_EXERCISE_IDS_BY_LESSON[lessonId] ?? []),
      ]),
    );
    const cssPractice = PRACTICE_EXERCISE_IDS_BY_LESSON["css-connection"] ?? [];
    const cssHomework = HOMEWORK_EXERCISE_IDS_BY_LESSON["css-connection"] ?? [];
    const completed = new Set([...completedHtml, ...cssPractice, ...cssHomework]);

    expect(getAvailableLessonIds(completed).has("css-selectors")).toBe(true);
    expect(getAvailableLessonIds(new Set()).has("css-connection")).toBe(false);
    expect(getAvailableLessonIds(completedHtml).has("css-connection")).toBe(true);
  });

  it("maps every lesson to the actual practice and homework exercises", () => {
    for (const [lessonId, exercises] of Object.entries(exercisesByLesson)) {
      expect(PRACTICE_EXERCISE_IDS_BY_LESSON[lessonId]).toEqual(
        exercises.practice.map((exercise) => exercise.id),
      );
      expect(HOMEWORK_EXERCISE_IDS_BY_LESSON[lessonId]).toEqual(
        exercises.homework.map((exercise) => exercise.id),
      );
    }
  });

  it("validates the example solutions in the three standalone course exercises", () => {
    for (const exercises of Object.values(courseFirstLessonExercises)) {
      for (const exercise of [...exercises.practice, ...exercises.homework]) {
        expect(validateHtmlAnswer(exercise.solution, exercise.checks ?? [])).toEqual({
          valid: true,
        });
      }
    }
  });

  it("returns the next lesson in each block", () => {
    expect(getNextLessonId("intro")).toBe("structure");
    expect(getNextLessonId("semantic")).toBeUndefined();
    expect(getNextLessonId("css-connection")).toBe("css-selectors");
    expect(getNextLessonId("css-project")).toBeUndefined();
  });
});
