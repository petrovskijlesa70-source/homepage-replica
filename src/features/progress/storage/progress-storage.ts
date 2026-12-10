import type { CourseId } from "../../courses/types";
import { isCourseId } from "../../courses/data/courses";
import type { UserProgress } from "../types";

export const PROGRESS_STORAGE_KEY = "codespace-progress-v1";

function getProgressKey(userId?: string): string {
  return userId ? `${PROGRESS_STORAGE_KEY}:${encodeURIComponent(userId)}` : PROGRESS_STORAGE_KEY;
}

export type StorageLike = {
  readonly length: number;
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
  key(index: number): string | null;
};

const defaultProgress = (): UserProgress => ({
  version: 1,
  completedExercises: {},
  drafts: {},
  startedCourseIds: [],
  selectedCourseId: "web",
  selectedLessonId: null,
  selectedLessonSection: "theory",
});

function getBrowserStorage(storage?: StorageLike): StorageLike | null {
  if (storage) return storage;
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseProgress(value: string): UserProgress | null {
  try {
    const parsed: unknown = JSON.parse(value);
    if (!isRecord(parsed) || parsed["version"] !== 1) return null;

    const progress = defaultProgress();
    if (isRecord(parsed["completedExercises"])) {
      for (const [exerciseId, entry] of Object.entries(parsed["completedExercises"])) {
        if (isRecord(entry) && entry["completed"] === true) {
          progress.completedExercises[exerciseId] = {
            completed: true,
            ...(typeof entry["updatedAt"] === "string" ? { updatedAt: entry["updatedAt"] } : {}),
          };
        }
      }
    }
    if (isRecord(parsed["drafts"])) {
      for (const [exerciseId, draft] of Object.entries(parsed["drafts"])) {
        if (typeof draft === "string") progress.drafts[exerciseId] = draft;
      }
    }
    if (Array.isArray(parsed["startedCourseIds"])) {
      progress.startedCourseIds = parsed["startedCourseIds"].filter(isCourseId);
    }
    if (isCourseId(parsed["selectedCourseId"])) {
      progress.selectedCourseId = parsed["selectedCourseId"];
    }
    if (typeof parsed["selectedLessonId"] === "string" || parsed["selectedLessonId"] === null) {
      progress.selectedLessonId = parsed["selectedLessonId"];
    }
    if (
      parsed["selectedLessonSection"] === "theory" ||
      parsed["selectedLessonSection"] === "practice" ||
      parsed["selectedLessonSection"] === "homework"
    ) {
      progress.selectedLessonSection = parsed["selectedLessonSection"];
    }
    return progress;
  } catch {
    return null;
  }
}

export function loadProgress(storage?: StorageLike, userId?: string): UserProgress {
  const progress = defaultProgress();
  const browserStorage = getBrowserStorage(storage);
  if (!browserStorage) return progress;

  try {
    const saved = browserStorage.getItem(getProgressKey(userId));
    if (saved) {
      const parsed = parseProgress(saved);
      if (parsed) Object.assign(progress, parsed);
    }

    if (userId) return progress;

    for (let index = 0; index < browserStorage.length; index += 1) {
      const key = browserStorage.key?.(index);
      if (!key?.startsWith("codespace-exercise-complete-")) continue;
      try {
        if (browserStorage.getItem(key) === "true") {
          const exerciseId = key.slice("codespace-exercise-complete-".length);
          progress.completedExercises[exerciseId] = { completed: true };
        }
      } catch {
        // Keep the remaining progress available if one legacy key cannot be read.
      }
    }
  } catch {
    return defaultProgress();
  }

  return progress;
}

export function saveProgress(
  progress: UserProgress,
  storage?: StorageLike,
  userId?: string,
): boolean {
  const browserStorage = getBrowserStorage(storage);
  if (!browserStorage) return false;

  try {
    browserStorage.setItem(getProgressKey(userId), JSON.stringify(progress));
    if (!userId) {
      for (const [exerciseId, entry] of Object.entries(progress.completedExercises)) {
        if (entry.completed) {
          browserStorage.setItem(`codespace-exercise-complete-${exerciseId}`, "true");
        }
      }
    }
    return true;
  } catch {
    return false;
  }
}

export function markExerciseComplete(
  progress: UserProgress,
  exerciseId: string,
  storage?: StorageLike,
  userId?: string,
): UserProgress {
  const next: UserProgress = {
    ...progress,
    completedExercises: {
      ...progress.completedExercises,
      [exerciseId]: { completed: true, updatedAt: new Date().toISOString() },
    },
  };
  saveProgress(next, storage, userId);
  return next;
}

export function clearExerciseProgress(
  progress: UserProgress,
  exerciseId: string,
  storage?: StorageLike,
  userId?: string,
): UserProgress {
  const completedExercises = { ...progress.completedExercises };
  delete completedExercises[exerciseId];
  const drafts = { ...progress.drafts };
  delete drafts[exerciseId];
  const next: UserProgress = { ...progress, completedExercises, drafts };
  saveProgress(next, storage, userId);

  const browserStorage = getBrowserStorage(storage);
  try {
    if (!userId) {
      browserStorage?.removeItem(`codespace-exercise-complete-${exerciseId}`);
    }
  } catch {
    // The centralized record remains updated even if the legacy key cannot be removed.
  }
  return next;
}

export function isStartedCourse(progress: UserProgress, courseId: CourseId): boolean {
  return progress.startedCourseIds.includes(courseId);
}
