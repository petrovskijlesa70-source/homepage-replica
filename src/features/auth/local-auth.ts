import type {
  AuthService,
  AuthSession,
  AuthUser,
  LoginCredentials,
  RegisterCredentials,
} from "./types";
import { loadProgress, saveProgress } from "../progress/storage/progress-storage";

const USERS_KEY = "codespace-local-users-v1";
const SESSION_KEY = "codespace-local-session-v1";
const PASSWORD_ITERATIONS = 120_000;

type StoredUser = {
  id: string;
  email: string;
  displayName: string;
  salt: string;
  passwordHash: string;
};

function getStorage(): Storage {
  if (typeof window === "undefined") throw new Error("Авторизация доступна только в браузере.");
  try {
    return window.localStorage;
  } catch {
    throw new Error("Браузер заблокировал локальное хранилище.");
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readUsers(): StoredUser[] {
  const raw = getStorage().getItem(USERS_KEY);
  if (!raw) return [];

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) throw new Error("Некорректный формат списка аккаунтов.");
    return parsed.filter(
      (item): item is StoredUser =>
        typeof item === "object" &&
        item !== null &&
        "id" in item &&
        typeof item.id === "string" &&
        "email" in item &&
        typeof item.email === "string" &&
        "displayName" in item &&
        typeof item.displayName === "string" &&
        "salt" in item &&
        typeof item.salt === "string" &&
        "passwordHash" in item &&
        typeof item.passwordHash === "string",
    );
  } catch {
    throw new Error(
      "Не удалось прочитать локальные аккаунты. Очистите данные авторизации браузера.",
    );
  }
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function base64ToBytes(value: string): Uint8Array {
  return Uint8Array.from(atob(value), (character) => character.charCodeAt(0));
}

function createId(): string {
  return crypto.randomUUID();
}

async function hashPassword(password: string, salt: Uint8Array): Promise<string> {
  const passwordBytes = new TextEncoder().encode(password);
  const passwordBuffer = new ArrayBuffer(passwordBytes.byteLength);
  new Uint8Array(passwordBuffer).set(passwordBytes);
  const saltBuffer = new ArrayBuffer(salt.byteLength);
  new Uint8Array(saltBuffer).set(salt);
  const key = await crypto.subtle.importKey("raw", passwordBuffer, "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: saltBuffer, iterations: PASSWORD_ITERATIONS, hash: "SHA-256" },
    key,
    256,
  );
  return bytesToBase64(new Uint8Array(bits));
}

function toSession(user: StoredUser): AuthSession {
  return {
    user: {
      id: user.id,
      email: user.email,
      displayName: user.displayName,
      role: "learner",
    },
  };
}

function saveSession(session: AuthSession): AuthSession {
  getStorage().setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

export function getCurrentLocalSession(): AuthSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = getStorage().getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed) || !isRecord(parsed["user"])) {
      return null;
    }
    const user = parsed["user"];
    const { id, email, displayName, role } = user;
    if (
      typeof id !== "string" ||
      typeof email !== "string" ||
      typeof displayName !== "string" ||
      (role !== "learner" && role !== "developer") ||
      (role === "developer" && id !== "codespace-developer-demo")
    ) {
      return null;
    }
    return {
      user: {
        id,
        email,
        displayName,
        role,
      },
    };
  } catch {
    return null;
  }
}

export async function registerLocalAccount(credentials: RegisterCredentials): Promise<AuthSession> {
  const displayName = credentials.displayName.trim();
  const email = credentials.email.trim().toLowerCase();
  if (displayName.length < 2) throw new Error("Имя должно содержать не менее двух символов.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Укажите корректный email.");
  }
  if (credentials.password.length < 8)
    throw new Error("Пароль должен содержать не менее 8 символов.");

  const users = readUsers();
  if (users.some((user) => user.email === email)) {
    throw new Error("Аккаунт с таким email уже существует.");
  }

  const salt = crypto.getRandomValues(new Uint8Array(16));
  const user: StoredUser = {
    id: createId(),
    email,
    displayName,
    salt: bytesToBase64(salt),
    passwordHash: await hashPassword(credentials.password, salt),
  };
  users.push(user);
  getStorage().setItem(USERS_KEY, JSON.stringify(users));
  migrateLegacyProgress(user.id);
  return saveSession(toSession(user));
}

function migrateLegacyProgress(userId: string): void {
  const storage = getStorage();
  const marker = "codespace-legacy-progress-owner-v1";
  if (storage.getItem(marker)) return;
  if (!saveProgress(loadProgress(), undefined, userId)) {
    throw new Error("Не удалось перенести старый прогресс в новый аккаунт.");
  }
  storage.setItem(marker, userId);
}

export async function loginLocalAccount(credentials: LoginCredentials): Promise<AuthSession> {
  const email = credentials.email.trim().toLowerCase();
  const user = readUsers().find((item) => item.email === email);
  if (!user) throw new Error("Неверный email или пароль.");

  try {
    const expected = base64ToBytes(user.passwordHash);
    const actual = base64ToBytes(
      await hashPassword(credentials.password, base64ToBytes(user.salt)),
    );
    const matches =
      expected.length === actual.length && expected.every((byte, index) => byte === actual[index]);
    if (!matches) throw new Error("Неверный email или пароль.");
  } catch (error) {
    if (error instanceof Error && error.message === "Неверный email или пароль.") throw error;
    throw new Error("Не удалось проверить пароль в этом браузере.");
  }

  return saveSession(toSession(user));
}

export function createLocalDeveloperSession(): AuthSession {
  return saveSession({
    user: {
      id: "codespace-developer-demo",
      email: "developer@codespace.local",
      displayName: "Судейский аккаунт",
      role: "developer",
    },
  });
}

export function logoutLocalAccount(): void {
  getStorage().removeItem(SESSION_KEY);
}

export function getStoredLocalUsers(): readonly AuthUser[] {
  return readUsers().map(({ id, email, displayName }) => ({
    id,
    email,
    displayName,
    role: "learner",
  }));
}

export const localAuthService: AuthService = {
  getCurrentSession: async () => getCurrentLocalSession(),
  register: registerLocalAccount,
  login: loginLocalAccount,
  createDeveloperSession: createLocalDeveloperSession,
  logout: logoutLocalAccount,
};
