import { beforeEach, describe, expect, it, vi } from "vitest";

const { getSession, signOut } = vi.hoisted(() => ({
  getSession: vi.fn(),
  signOut: vi.fn(),
}));

vi.mock("./supabase-client", () => ({
  isSupabaseConfigured: true,
  supabase: {
    auth: {
      getSession,
      signOut,
    },
  },
}));

import { supabaseAuthService } from "./supabase-auth";
describe("Supabase authentication", () => {
  beforeEach(() => {
    localStorage.clear();
    getSession.mockReset();
    signOut.mockReset();
  });

  it("clears an existing judge session and restores the normal Supabase session", async () => {
    getSession.mockResolvedValue({ data: { session: null }, error: null });
    localStorage.setItem(
      "codespace-local-session-v1",
      JSON.stringify({
        user: {
          id: "codespace-developer-demo",
          email: "developer@codespace.local",
          displayName: "Судейский аккаунт",
          role: "developer",
        },
      }),
    );

    await expect(supabaseAuthService.getCurrentSession()).resolves.toBeNull();
    expect(localStorage.getItem("codespace-local-session-v1")).toBeNull();
    expect(getSession).toHaveBeenCalledOnce();
  });
});
