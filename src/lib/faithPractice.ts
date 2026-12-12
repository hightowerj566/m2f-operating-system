import { supabase } from "@/integrations/supabase/client";
import { calendarDateString, notifyStandardsPrefsChanged } from "@/lib/standards";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const db = supabase as any;

/** Turns the global Read / Pray standard on or off for this member only. */
export async function setScriptureStandardEnabled(userId: string, enabled: boolean): Promise<void> {
  const { data, error } = await db
    .from("standard_definitions")
    .select("id")
    .eq("key", "scripture_read")
    .eq("is_global", true)
    .limit(1);
  if (error) throw error;
  const id = data?.[0]?.id as string | undefined;
  if (!id) return;
  const { error: upsertError } = await db.from("user_standard_prefs").upsert(
    {
      user_id: userId,
      standard_definition_id: id,
      enabled,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id,standard_definition_id" },
  );
  if (upsertError) throw upsertError;
  notifyStandardsPrefsChanged();
}

/** Saves profiles.faith_practicing and keeps Read / Pray in step with it. */
export async function syncFaithPractice(userId: string, practicing: boolean): Promise<void> {
  const { error } = await db.from("profiles").update({ faith_practicing: practicing }).eq("user_id", userId);
  if (error) throw error;
  await setScriptureStandardEnabled(userId, practicing);
}

/** Checks off today's Read / Pray standard without clearing the other standards. */
export async function markScriptureReadToday(userId: string, now: Date = new Date()): Promise<boolean> {
  const standardDate = calendarDateString(now);
  const { data: existing, error: readError } = await db
    .from("daily_standards")
    .select("id, completions")
    .eq("user_id", userId)
    .eq("standard_date", standardDate)
    .maybeSingle();
  if (readError) return false;
  const completions = { ...(existing?.completions ?? {}), scripture_read: true };
  const payload = {
    completions,
    scripture_read: true,
    updated_at: new Date().toISOString(),
  };
  if (existing?.id) {
    const { error } = await db.from("daily_standards").update(payload).eq("id", existing.id);
    return !error;
  }
  const { error } = await db.from("daily_standards").insert({
    user_id: userId,
    standard_date: standardDate,
    ...payload,
  });
  return !error;
}
