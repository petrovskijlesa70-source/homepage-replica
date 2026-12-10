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
import { getCurrentLocalSession } from "./local-auth";

describe("Supabase authentication demo session", () => {
  beforeEach(() => {
    localStorage.clear();
    getSession.mockReset();
    signOut.mockReset();
  });

  it("restores and signs out of judge mode locally without signing out of Supabase", async () => {
    getSession.mockResolvedValue({ data: { session: null }, error: null });
    const demoSession = supabaseAuthService.createDeveloperSession();

    expect(getCurrentLocalSession()).toEqual(demoSession);
    await expect(supabaseAuthService.getCurrentSession()).resolves.toEqual(demoSession);
    expect(getSession).not.toHaveBeenCalled();

    await supabaseAuthService.logout();
    expect(signOut).not.toHaveBeenCalled();
    expect(await supabaseAuthService.getCurrentSession()).toBeNull();
  });
});
