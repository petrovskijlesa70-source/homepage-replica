import type { CourseId } from "../courses/types";

export type ExerciseProgress = {
  completed: boolean;
  updatedAt?: string;
};

export type UserProgress = {
  version: 1;
  completedExercises: Record<string, ExerciseProgress>;
  drafts: Record<string, string>;
  startedCourseIds: CourseId[];
  selectedCourseId: CourseId;
  selectedLessonId: string | null;
  selectedLessonSection: "theory" | "practice" | "homework";
};
