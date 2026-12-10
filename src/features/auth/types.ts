export type AuthUser = {
  id: string;
  email: string;
  displayName: string;
  role: "learner" | "developer";
};

export type AuthSession = {
  user: AuthUser;
};

export type RegisterCredentials = {
  displayName: string;
  email: string;
  password: string;
};

export type LoginCredentials = {
  email: string;
  password: string;
};

export interface AuthService {
  getCurrentSession(): Promise<AuthSession | null>;
  register(credentials: RegisterCredentials): Promise<AuthSession>;
  login(credentials: LoginCredentials): Promise<AuthSession>;
  createDeveloperSession(): AuthSession;
  logout(): void | Promise<void>;
}
