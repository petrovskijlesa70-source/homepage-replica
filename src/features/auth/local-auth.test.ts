import { beforeEach, describe, expect, it } from "vitest";
import { loadProgress, markExerciseComplete } from "../progress/storage/progress-storage";
import {
  getCurrentLocalSession,
  createLocalDeveloperSession,
  loginLocalAccount,
  logoutLocalAccount,
  registerLocalAccount,
} from "./local-auth";

describe("local authentication prototype", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("registers and logs in with a locally stored password hash", async () => {
    const credentials = {
      displayName: "Test User",
      email: "  user@example.com ",
      password: "example-password",
    };

    const registered = await registerLocalAccount(credentials);
    expect(registered.user.email).toBe("user@example.com");
    expect(getCurrentLocalSession()?.user.id).toBe(registered.user.id);
    expect(localStorage.getItem("codespace-local-users-v1")).not.toContain(credentials.password);

    logoutLocalAccount();
    expect(getCurrentLocalSession()).toBeNull();
    const loggedIn = await loginLocalAccount({
      email: credentials.email,
      password: credentials.password,
    });
    expect(loggedIn.user.id).toBe(registered.user.id);
  });

  it("rejects duplicate email and invalid credentials", async () => {
    await registerLocalAccount({
      displayName: "Test User",
      email: "user@example.com",
      password: "example-password",
    });

    await expect(
      registerLocalAccount({
        displayName: "Another User",
        email: "USER@example.com",
        password: "another-password",
      }),
    ).rejects.toThrow("уже существует");
    await expect(
      loginLocalAccount({ email: "user@example.com", password: "wrong-password" }),
    ).rejects.toThrow("Неверный email или пароль");
  });

  it("moves existing guest progress into only the first registered account", async () => {
    markExerciseComplete(loadProgress(), "existing-exercise");
    const first = await registerLocalAccount({
      displayName: "First User",
      email: "first@example.com",
      password: "first-password",
    });
    const second = await registerLocalAccount({
      displayName: "Second User",
      email: "second@example.com",
      password: "second-password",
    });

    expect(loadProgress(undefined, first.user.id).completedExercises["existing-exercise"]).toEqual(
      expect.objectContaining({ completed: true }),
    );
    expect(
      loadProgress(undefined, second.user.id).completedExercises["existing-exercise"],
    ).toBeUndefined();
  });

  it("persists the public judge demo locally without sharing learner progress", () => {
    markExerciseComplete(loadProgress(), "learner-exercise");
    const judgeSession = createLocalDeveloperSession();

    expect(judgeSession.user.role).toBe("developer");
    expect(getCurrentLocalSession()).toEqual(judgeSession);
    expect(
      loadProgress(undefined, judgeSession.user.id).completedExercises["learner-exercise"],
    ).toBeUndefined();

    logoutLocalAccount();
    expect(getCurrentLocalSession()).toBeNull();
  });
});
