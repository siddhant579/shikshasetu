import { createClient } from "@supabase/supabase-js";

// ─────────────────────────────────────────────────────────────────────────────
// Replace these with your actual Supabase project credentials.
// You can find them at: https://app.supabase.com → Project Settings → API
// ─────────────────────────────────────────────────────────────────────────────
const SUPABASE_URL  = process.env.REACT_APP_SUPABASE_URL  || "https://your-project.supabase.co";
const SUPABASE_ANON = process.env.REACT_APP_SUPABASE_ANON || "your-anon-key";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON);

// ─── Auth Helpers ─────────────────────────────────────────────────────────────

/** Sign in with Google OAuth */
export async function signInWithGoogle() {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: window.location.origin },
  });
  return { data, error };
}

/** Send OTP to email */
export async function sendOtp(email) {
  const { data, error } = await supabase.auth.signInWithOtp({ email });
  return { data, error };
}

/** Verify OTP */
export async function verifyOtp(email, token) {
  const { data, error } = await supabase.auth.verifyOtp({ email, token, type: "email" });
  return { data, error };
}

/** Sign out */
export async function signOut() {
  return supabase.auth.signOut();
}

// ─── Profile Helpers ──────────────────────────────────────────────────────────

/**
 * Fetch or create user profile.
 * Table schema:
 *   profiles (id uuid PK, email text, name text, credits int default 3,
 *             is_pro bool default false, created_at timestamptz)
 */
export async function getOrCreateProfile(user) {
  const { data: existing, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (!error && existing) return existing;

  // Create new profile with 3 free credits
  const { data: created } = await supabase
    .from("profiles")
    .insert({ id: user.id, email: user.email, name: user.user_metadata?.full_name || "Teacher", credits: 3, is_pro: false })
    .select()
    .single();

  return created;
}

/** Decrement credits by 1 */
export async function decrementCredit(userId) {
  const { data, error } = await supabase.rpc("decrement_credit", { user_id: userId });
  return { data, error };
}

/** Activate Pro subscription */
export async function activatePro(userId, plan) {
  const days    = plan === "yearly" ? 365 : 30;
  const expiresAt = new Date(Date.now() + days * 86400000).toISOString();

  const { data, error } = await supabase
    .from("profiles")
    .update({ is_pro: true, pro_expires_at: expiresAt, plan })
    .eq("id", userId)
    .select()
    .single();

  return { data, error };
}

// ─── Papers Helpers ────────────────────────────────────────────────────────────

/** Save a paper */
export async function savePaper(paper) {
  const { data, error } = await supabase
    .from("papers")
    .upsert(paper)
    .select()
    .single();
  return { data, error };
}

/** Fetch all papers for a user */
export async function getUserPapers(userId) {
  const { data, error } = await supabase
    .from("papers")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  return { data, error };
}

/** Delete a paper */
export async function deletePaper(paperId) {
  return supabase.from("papers").delete().eq("id", paperId);
}
