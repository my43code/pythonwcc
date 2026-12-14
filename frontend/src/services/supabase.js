const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || "https://raqxmodibyhbhsaneklr.supabase.co";
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJhcXhtb2RpYnloYmhzYW5la2xyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcyMjY1MjgsImV4cCI6MjExMjgwMjUyOH0.Fi05ZyRL6IgnpOdUfNMGMwaT1crgbpWy9-BuwCpJqRs";
const SITE_URL = import.meta.env.VITE_SITE_URL || "https://wcc.ac.pg";

const headers = { apikey: SUPABASE_ANON_KEY, "Content-Type": "application/json" };

async function authFetch(endpoint, body, extraHeaders = {}) {
  const res = await fetch(`${SUPABASE_URL}/auth/v1${endpoint}`, {
    method: "POST",
    headers: { ...headers, ...extraHeaders },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.msg || data.error_description || data.message || "Request failed");
  return data;
}

export async function signIn(email, password) {
  const data = await authFetch("/token?grant_type=password", { email, password });
  return { access_token: data.access_token, refresh_token: data.refresh_token };
}

export async function resetPasswordForEmail(email) {
  await fetch(`${SUPABASE_URL}/auth/v1/recover`, {
    method: "POST",
    headers,
    body: JSON.stringify({ email, redirect_to: `${SITE_URL}/auth/callback`, gotrue_meta_security: { captcha_token: "" } }),
  });
}

export async function updatePassword(accessToken, newPassword) {
  const res = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
    method: "PUT",
    headers: { ...headers, Authorization: `Bearer ${accessToken}` },
    body: JSON.stringify({ password: newPassword }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.msg || "Password update failed");
  return data;
}

export async function getUser(accessToken) {
  const res = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
    method: "GET",
    headers: { ...headers, Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) throw new Error("Invalid session");
  return res.json();
}

export async function getProfile(userId) {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/profiles?id=eq.${userId}&select=id,full_name,role`,
    { headers: { ...headers, Authorization: `Bearer ${SUPABASE_ANON_KEY}` } },
  );
  const rows = await res.json();
  if (!rows.length) throw new Error("No admin profile found");
  return rows[0];
}
