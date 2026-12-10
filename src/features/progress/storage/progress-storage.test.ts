import { describe, expect, it } from "vitest";
import type { StorageLike } from "./progress-storage";
import {
  PROGRESS_STORAGE_KEY,
  clearExerciseProgress,
  loadProgress,
  markExerciseComplete,
  saveProgress,
} from "./progress-storage";

class MemoryStorage implements StorageLike {
  readonly data = new Map<string, string>();
  get length() {
    return this.data.size;
  }
  getItem(key: string) {
    return this.data.get(key) ?? null;
  }
  setItem(key: string, value: string) {
    this.data.set(key, value);
  }
  removeItem(key: string) {
    this.data.delete(key);
  }
  key(index: number) {
    return [...this.data.keys()][index] ?? null;
  }
}

describe("progress storage", () => {
  it("saves and loads completed exercises and drafts", () => {
    const storage = new MemoryStorage();
    const initial = loadProgress(storage);
    const progress = markExerciseComplete(
      { ...initial, drafts: { "lesson-1": "<h1>Test</h1>" } },
      "lesson-1",
      storage,
    );

    expect(saveProgress(progress, storage)).toBe(true);
    expect(loadProgress(storage).completedExercises["lesson-1"]?.completed).toBe(true);
    expect(loadProgress(storage).drafts["lesson-1"]).toBe("<h1>Test</h1>");
  });

  it("migrates legacy completed exercise keys", () => {
    const storage = new MemoryStorage();
    storage.setItem("codespace-exercise-complete-legacy-exercise", "true");
    expect(loadProgress(storage).completedExercises["legacy-exercise"]?.completed).toBe(true);
  });

  it("handles missing and corrupted data", () => {
    const storage = new MemoryStorage();
    expect(loadProgress(storage).completedExercises).toEqual({});
    storage.setItem(PROGRESS_STORAGE_KEY, "{broken");
    expect(loadProgress(storage).completedExercises).toEqual({});
  });

  it("clears exercise completion and its saved draft", () => {
    const storage = new MemoryStorage();
    const initial = loadProgress(storage);
    const completed = markExerciseComplete(
      { ...initial, drafts: { repeat: "<h1>Draft</h1>" } },
      "repeat",
      storage,
    );
    const completedAgain = markExerciseComplete(completed, "repeat", storage);
    expect(completedAgain.completedExercises["repeat"]?.completed).toBe(true);

    const cleared = clearExerciseProgress(completedAgain, "repeat", storage);
    expect(cleared.completedExercises["repeat"]).toBeUndefined();
    expect(cleared.drafts["repeat"]).toBeUndefined();
    expect(storage.getItem("codespace-exercise-complete-repeat")).toBeNull();
    expect(loadProgress(storage).drafts["repeat"]).toBeUndefined();
  });

  it("isolates progress by account", () => {
    const storage = new MemoryStorage();
    const first = markExerciseComplete(
      loadProgress(storage, "first"),
      "exercise",
      storage,
      "first",
    );
    saveProgress(first, storage, "first");

    expect(loadProgress(storage, "first").completedExercises["exercise"]?.completed).toBe(true);
    expect(loadProgress(storage, "second").completedExercises["exercise"]).toBeUndefined();
  });

  it("returns safe defaults when storage access throws", () => {
    const broken: StorageLike = {
      length: 0,
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("blocked");
      },
      removeItem: () => {
        throw new Error("blocked");
      },
      key: () => null,
    };
    expect(loadProgress(broken).selectedCourseId).toBe("web");
    expect(saveProgress(loadProgress(broken), broken)).toBe(false);
  });
});
