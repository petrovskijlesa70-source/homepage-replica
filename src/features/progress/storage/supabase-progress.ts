import type { UserProgress } from "../types";
import { isSupabaseConfigured, supabase } from "../../auth/supabase-client";

function isProgress(value: unknown): value is UserProgress {
  return typeof value === "object" && value !== null && "version" in value;
}

const progressSaveQueues = new Map<string, Promise<void>>();

export async function loadRemoteProgress(userId: string): Promise<UserProgress | null> {
  if (!isSupabaseConfigured || !supabase) return null;

  const { data, error } = await supabase
    .from("learning_progress")
    .select("progress")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) throw new Error(error.message);
  if (!data || !isProgress(data.progress)) return null;
  return data.progress;
}

export async function saveRemoteProgress(userId: string, progress: UserProgress): Promise<boolean> {
  if (!isSupabaseConfigured || !supabase) return false;
  const client = supabase;

  const previousSave = progressSaveQueues.get(userId) ?? Promise.resolve();
  let saved = false;
  const currentSave = previousSave.then(async () => {
    try {
      const { error } = await client.from("learning_progress").upsert(
        {
          user_id: userId,
          progress,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id" },
      );

      if (error) {
        console.error("Не удалось сохранить прогресс в Supabase:", error);
        return;
      }
      saved = true;
    } catch (error) {
      console.error("Не удалось сохранить прогресс в Supabase:", error);
    }
  });
  progressSaveQueues.set(userId, currentSave);

  await currentSave;
  if (progressSaveQueues.get(userId) === currentSave) {
    progressSaveQueues.delete(userId);
  }
  return saved;
}
