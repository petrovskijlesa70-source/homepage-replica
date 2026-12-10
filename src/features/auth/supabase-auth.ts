import type { AuthService, AuthSession, AuthUser } from "./types";
import { isSupabaseConfigured, supabase } from "./supabase-client";
import { loadProgress, saveProgress } from "../progress/storage/progress-storage";
import { loadRemoteProgress, saveRemoteProgress } from "../progress/storage/supabase-progress";
import { localAuthService } from "./local-auth";

async function migrateLocalProgress(userId: string): Promise<void> {
  if (!isSupabaseConfigured) return;

  const remoteProgress = await loadRemoteProgress(userId);
  if (remoteProgress) {
    saveProgress(remoteProgress, undefined, userId);
    return;
  }

  const localProgress = loadProgress();
  await saveRemoteProgress(userId, localProgress);
  saveProgress(localProgress, undefined, userId);
}

function toAuthSession(sessionUser: {
  id: string;
  email?: string;
  user_metadata?: Record<string, unknown>;
}): AuthSession {
  const email = sessionUser.email ?? "";
  const metadataName = sessionUser.user_metadata?.["display_name"];
  const displayName =
    typeof metadataName === "string" && metadataName.trim().length >= 2
      ? metadataName.trim()
      : email.split("@")[0] || "Ученик";

  const user: AuthUser = {
    id: sessionUser.id,
    email,
    displayName,
    role: "learner",
  };
  return { user };
}

async function getCurrentSupabaseSession(): Promise<AuthSession | null> {
  if (!isSupabaseConfigured || !supabase) return localAuthService.getCurrentSession();
  const localSession = await localAuthService.getCurrentSession();
  if (localSession?.user.role === "developer") return localSession;
  const { data, error } = await supabase.auth.getSession();
  if (error) {
    throw new Error("Не удалось восстановить сессию. Проверьте подключение и попробуйте снова.");
  }
  if (!data.session) return null;
  return toAuthSession(data.session.user);
}

async function registerAccount(credentials: {
  displayName: string;
  email: string;
  password: string;
}): Promise<AuthSession> {
  if (!isSupabaseConfigured || !supabase) {
    return localAuthService.register(credentials);
  }

  const displayName = credentials.displayName.trim();
  const email = credentials.email.trim().toLowerCase();
  if (displayName.length < 2) throw new Error("Имя должно содержать не менее двух символов.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Укажите корректный email.");
  }
  if (credentials.password.length < 8) {
    throw new Error("Пароль должен содержать не менее 8 символов.");
  }

  const localSession = await localAuthService.getCurrentSession();
  if (localSession?.user.role === "developer") localAuthService.logout();
  const { data, error } = await supabase.auth.signUp({
    email,
    password: credentials.password,
    options: { data: { display_name: displayName } },
  });
  if (error) {
    if (error.message.toLowerCase().includes("already registered")) {
      throw new Error("Аккаунт с таким email уже существует.");
    }
    throw new Error(error.message);
  }
  if (!data.session || !data.user) {
    throw new Error("Аккаунт создан. Проверьте email и подтвердите регистрацию, затем войдите.");
  }

  await migrateLocalProgress(data.user.id);
  return toAuthSession(data.user);
}

async function loginAccount(credentials: {
  email: string;
  password: string;
}): Promise<AuthSession> {
  if (!isSupabaseConfigured || !supabase) {
    return localAuthService.login(credentials);
  }

  const localSession = await localAuthService.getCurrentSession();
  if (localSession?.user.role === "developer") localAuthService.logout();
  const email = credentials.email.trim().toLowerCase();
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password: credentials.password,
  });
  if (error || !data.session || !data.user) {
    throw new Error("Неверный email или пароль.");
  }

  await migrateLocalProgress(data.user.id);
  return toAuthSession(data.user);
}

async function logoutAccount(): Promise<void> {
  const localSession = await localAuthService.getCurrentSession();
  if (localSession?.user.role === "developer") {
    localAuthService.logout();
    return;
  }
  if (isSupabaseConfigured && supabase) {
    await supabase.auth.signOut();
  } else {
    localAuthService.logout();
  }
}

export const supabaseAuthService: AuthService = {
  getCurrentSession: getCurrentSupabaseSession,
  register: registerAccount,
  login: loginAccount,
  createDeveloperSession: () => {
    return localAuthService.createDeveloperSession();
  },
  logout: async () => {
    await logoutAccount();
  },
};
