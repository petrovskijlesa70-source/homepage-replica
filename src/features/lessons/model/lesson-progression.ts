export const LESSON_BLOCKS = [
  {
    id: "html",
    lessonIds: [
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
    ],
  },
  {
    id: "html-css",
    lessonIds: [
      "css-connection",
      "css-selectors",
      "css-cascade",
      "css-colors",
      "css-typography",
      "css-box-model",
      "css-flexbox",
      "css-grid",
      "css-responsive",
      "css-project",
    ],
  },
] as const;

export const INDEPENDENT_LESSON_IDS = ["python-intro", "csharp-intro", "gamedev-intro"] as const;

export const PRACTICE_EXERCISE_IDS_BY_LESSON: Readonly<Record<string, readonly string[]>> = {
  "python-intro": [
    "python-intro-practice-print",
    "python-intro-practice-variable",
    "python-intro-practice-profile",
  ],
  "csharp-intro": [
    "csharp-intro-practice-print",
    "csharp-intro-practice-variable",
    "csharp-intro-practice-profile",
  ],
  "gamedev-intro": [
    "gamedev-intro-practice-loop",
    "gamedev-intro-practice-input",
    "gamedev-intro-practice-state",
  ],
  "css-connection": [
    "lesson-css-01-practice-first-rule",
    "lesson-css-01-practice-page-rules",
    "lesson-css-01-practice-full-page",
  ],
  "css-selectors": [
    "lesson-css-02-practice-element-selector",
    "lesson-css-02-practice-class-selector",
    "lesson-css-02-practice-id-and-group",
  ],
  "css-cascade": ["css-cascade-practice-1", "css-cascade-practice-2", "css-cascade-practice-3"],
  "css-colors": ["css-colors-practice-1", "css-colors-practice-2", "css-colors-practice-3"],
  "css-typography": [
    "css-typography-practice-1",
    "css-typography-practice-2",
    "css-typography-practice-3",
  ],
  "css-box-model": [
    "css-box-model-practice-1",
    "css-box-model-practice-2",
    "css-box-model-practice-3",
  ],
  "css-flexbox": ["css-flexbox-practice-1", "css-flexbox-practice-2", "css-flexbox-practice-3"],
  "css-grid": ["css-grid-practice-1", "css-grid-practice-2", "css-grid-practice-3"],
  "css-responsive": [
    "css-responsive-practice-1",
    "css-responsive-practice-2",
    "css-responsive-practice-3",
  ],
  "css-project": ["css-project-practice-1", "css-project-practice-2", "css-project-practice-3"],
  intro: ["lesson-01-practice-intro", "lesson-01-practice-content", "lesson-01-practice-html-role"],
  structure: [
    "lesson-02-practice-skeleton",
    "lesson-02-practice-head",
    "lesson-02-practice-full-page",
  ],
  tags: [
    "lesson-03-practice-attribute",
    "lesson-03-practice-emphasis",
    "lesson-03-practice-mini-page",
  ],
  headings: [
    "lesson-04-practice-heading-levels",
    "lesson-04-practice-subsections",
    "lesson-04-practice-article",
  ],
  links: [
    "lesson-05-practice-first-link",
    "lesson-05-practice-links-in-paragraph",
    "lesson-05-practice-navigation",
  ],
  images: [
    "lesson-06-practice-first-image",
    "lesson-06-practice-image-in-article",
    "lesson-06-practice-gallery",
  ],
  lists: [
    "lesson-07-practice-unordered-list",
    "lesson-07-practice-ordered-list",
    "lesson-07-practice-page-lists",
  ],
  tables: [
    "lesson-08-practice-simple-table",
    "lesson-08-practice-books-table",
    "lesson-08-practice-schedule",
  ],
  forms: [
    "lesson-09-practice-text-field",
    "lesson-09-practice-email",
    "lesson-09-practice-feedback-form",
  ],
  semantic: [
    "lesson-10-practice-page-regions",
    "lesson-10-practice-sections",
    "lesson-10-practice-semantic-page",
  ],
};

export const HOMEWORK_EXERCISE_IDS_BY_LESSON: Readonly<Record<string, readonly string[]>> = {
  "python-intro": [
    "python-intro-homework-greeting",
    "python-intro-homework-age",
    "python-intro-homework-profile",
  ],
  "csharp-intro": [
    "csharp-intro-homework-greeting",
    "csharp-intro-homework-age",
    "csharp-intro-homework-profile",
  ],
  "gamedev-intro": [
    "gamedev-intro-homework-loop",
    "gamedev-intro-homework-movement",
    "gamedev-intro-homework-frame",
  ],
  "css-connection": [
    "lesson-css-01-homework-profile",
    "lesson-css-01-homework-recipe",
    "lesson-css-01-homework-hobby",
  ],
  "css-selectors": [
    "lesson-css-02-homework-profile",
    "lesson-css-02-homework-menu",
    "lesson-css-02-homework-reading",
  ],
  "css-cascade": ["css-cascade-homework-1", "css-cascade-homework-2", "css-cascade-homework-3"],
  "css-colors": ["css-colors-homework-1", "css-colors-homework-2", "css-colors-homework-3"],
  "css-typography": [
    "css-typography-homework-1",
    "css-typography-homework-2",
    "css-typography-homework-3",
  ],
  "css-box-model": [
    "css-box-model-homework-1",
    "css-box-model-homework-2",
    "css-box-model-homework-3",
  ],
  "css-flexbox": ["css-flexbox-homework-1", "css-flexbox-homework-2", "css-flexbox-homework-3"],
  "css-grid": ["css-grid-homework-1", "css-grid-homework-2", "css-grid-homework-3"],
  "css-responsive": [
    "css-responsive-homework-1",
    "css-responsive-homework-2",
    "css-responsive-homework-3",
  ],
  "css-project": ["css-project-homework-1", "css-project-homework-2", "css-project-homework-3"],
  intro: ["lesson-01-homework-profile", "lesson-01-homework-hobby", "lesson-01-homework-mini-page"],
  structure: [
    "lesson-02-homework-profile",
    "lesson-02-homework-recipe",
    "lesson-02-homework-repair",
  ],
  tags: ["lesson-03-homework-profile", "lesson-03-homework-day", "lesson-03-homework-page"],
  headings: [
    "lesson-04-homework-profile",
    "lesson-04-homework-hobby",
    "lesson-04-homework-article",
  ],
  links: ["lesson-05-homework-resources", "lesson-05-homework-travel", "lesson-05-homework-page"],
  images: ["lesson-06-homework-hobby", "lesson-06-homework-pets", "lesson-06-homework-gallery"],
  lists: ["lesson-07-homework-shopping", "lesson-07-homework-recipe", "lesson-07-homework-plans"],
  tables: [
    "lesson-08-homework-courses",
    "lesson-08-homework-weather",
    "lesson-08-homework-catalog",
  ],
  forms: [
    "lesson-09-homework-profile",
    "lesson-09-homework-contact",
    "lesson-09-homework-registration",
  ],
  semantic: ["lesson-10-homework-profile", "lesson-10-homework-travel", "lesson-10-homework-hobby"],
};

export function isLessonPracticeComplete(
  lessonId: string,
  completedExerciseIds: ReadonlySet<string>,
): boolean {
  const exerciseIds = PRACTICE_EXERCISE_IDS_BY_LESSON[lessonId];
  return Boolean(
    exerciseIds?.length && exerciseIds.every((exerciseId) => completedExerciseIds.has(exerciseId)),
  );
}

export function isLessonComplete(
  lessonId: string,
  completedExerciseIds: ReadonlySet<string>,
): boolean {
  const homeworkIds = HOMEWORK_EXERCISE_IDS_BY_LESSON[lessonId];
  return (
    isLessonPracticeComplete(lessonId, completedExerciseIds) &&
    Boolean(homeworkIds?.length && homeworkIds.every((id) => completedExerciseIds.has(id)))
  );
}

export function getUnlockedLessonIds(completedExerciseIds: ReadonlySet<string>): Set<string> {
  const unlocked = new Set<string>();

  for (let blockIndex = 0; blockIndex < LESSON_BLOCKS.length; blockIndex += 1) {
    const block = LESSON_BLOCKS[blockIndex];
    if (!block) continue;

    const previousBlock = LESSON_BLOCKS[blockIndex - 1];
    const previousBlockLastLessonId = previousBlock?.lessonIds.at(-1);
    if (
      previousBlockLastLessonId &&
      !isLessonComplete(previousBlockLastLessonId, completedExerciseIds)
    ) {
      continue;
    }

    const firstLessonId = block.lessonIds[0];
    if (!firstLessonId) continue;
    unlocked.add(firstLessonId);

    for (let index = 1; index < block.lessonIds.length; index += 1) {
      const previousLessonId = block.lessonIds[index - 1];
      const lessonId = block.lessonIds[index];
      if (
        !previousLessonId ||
        !lessonId ||
        !isLessonComplete(previousLessonId, completedExerciseIds)
      ) {
        break;
      }
      unlocked.add(lessonId);
    }
  }

  return unlocked;
}

export function getAvailableLessonIds(completedExerciseIds: ReadonlySet<string>): Set<string> {
  return new Set([...getUnlockedLessonIds(completedExerciseIds), ...INDEPENDENT_LESSON_IDS]);
}

export function getNextLessonId(lessonId: string): string | undefined {
  for (const block of LESSON_BLOCKS) {
    for (let index = 0; index < block.lessonIds.length; index += 1) {
      if (block.lessonIds[index] === lessonId) return block.lessonIds[index + 1];
    }
  }
  return undefined;
}
