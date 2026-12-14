const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || "https://raqxmodibyhbhsaneklr.supabase.co";
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJhcXhtb2RpYnloYmhzYW5la2xyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcyMjY1MjgsImV4cCI6MjExMjgwMjUyOH0.Fi05ZyRL6IgnpOdUfNMGMwaT1crgbpWy9-BuwCpJqRs";

export const getToken = () => localStorage.getItem("wcc_admin_token");
export const setToken = (token) => token
  ? localStorage.setItem("wcc_admin_token", token)
  : localStorage.removeItem("wcc_admin_token");

function storagePublicUrl(bucket, path) {
  return `${SUPABASE_URL}/storage/v1/object/public/${bucket}/${path}`;
}

export function apiUrl(path) {
  if (path.includes("/requirements")) {
    const id = path.split("/")[2];
    return `${SUPABASE_URL}/storage/v1/object/public/program-requirements/${id}`;
  }
  if (path.includes("/download")) {
    const id = path.split("/")[2];
    return `${SUPABASE_URL}/storage/v1/object/public/documents/${id}`;
  }
  return `${SUPABASE_URL}/rest/v1${path}`;
}

const TABLE_MAP = {
  "page-sections": "page_sections",
  contact: "contact_submissions",
  settings: "site_settings",
};

function headers(extra = {}) {
  const token = getToken();
  return {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${token || SUPABASE_ANON_KEY}`,
    ...extra,
  };
}

export async function api(path, options = {}) {
  const [pathPart, queryString] = path.split("?");
  const parts = pathPart.replace(/^\//, "").split("/");
  const resource = parts[0];
  const table = TABLE_MAP[resource] || resource;
  const rest = parts.slice(1);
  const method = (options.method || "GET").toUpperCase();
  const queryParams = new URLSearchParams(queryString || "");

  let url;
  let fetchOptions = {};

  if (resource === "settings" && method === "GET" && rest.length === 0) {
    url = `${SUPABASE_URL}/rest/v1/site_settings?select=key,value`;
    fetchOptions = { headers: headers() };
    const response = await fetch(url, fetchOptions);
    if (!response.ok) throw new Error("Failed to fetch");
    const rows = await response.json();
    return Object.fromEntries(rows.map(r => [r.key, r.value]));
  }

  if (resource === "documents" && rest[0] === "category" && rest[1]) {
    const category = rest[1];
    url = `${SUPABASE_URL}/rest/v1/documents?select=*&published=eq.true&category=eq.${encodeURIComponent(category)}&order=display_order.asc&limit=50`;
    fetchOptions = { headers: headers() };
    const response = await fetch(url, fetchOptions);
    if (!response.ok) throw new Error("Failed to fetch");
    const rows = await response.json();
    for (const row of rows) {
      if (row.file_path) row.download_url = storagePublicUrl("documents", row.file_path);
    }
    return rows;
  }

  if (resource === "programs" && rest[0] === "requirements" && rest[1] === "upload") {
    const token = getToken();
    const file = options.body?.get?.("file");
    if (!file) throw new Error("No file provided");
    const safeName = `${crypto.randomUUID().replace(/-/g, "")}.pdf`;
    const response = await fetch(`${SUPABASE_URL}/storage/v1/object/program-requirements/${safeName}`, {
      method: "POST",
      headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${token || SUPABASE_ANON_KEY}`, "Content-Type": "application/pdf" },
      body: file,
    });
    if (!response.ok) throw new Error("Requirements upload failed");
    return { path: safeName };
  }

  const orderField = ["documents", "slides", "testimonials", "banners", "page_sections"].includes(table) ? "display_order.asc" : "created_at.desc";

  if (rest[0] === "admin" && method === "GET") {
    url = `${SUPABASE_URL}/rest/v1/${table}?select=*&order=${orderField}&limit=250`;
    fetchOptions = { headers: headers() };
  } else if (method === "GET" && rest.length === 0) {
    const noPublished = ["contact_submissions", "applications", "site_settings"].includes(table);
    const filters = [`select=*`];
    if (!noPublished) filters.push(`published=eq.true`);
    filters.push(`order=${orderField}`);
    if (queryParams.has("page_slug")) filters.push(`page_slug=eq.${encodeURIComponent(queryParams.get("page_slug"))}`);
    const limit = queryParams.get("limit") || "100";
    filters.push(`limit=${limit}`);
    url = `${SUPABASE_URL}/rest/v1/${table}?${filters.join("&")}`;
    fetchOptions = { headers: headers() };
  } else if (method === "POST" && rest.length === 0) {
    let body = options.body;
    if (typeof body === "string") {
      try {
        const parsed = JSON.parse(body);
        delete parsed.website;
        if (resource === "applications" && !parsed.status) parsed.status = "pending";
        body = JSON.stringify(parsed);
      } catch {}
    }
    url = `${SUPABASE_URL}/rest/v1/${table}`;
    fetchOptions = {
      method: "POST",
      headers: headers({ "Content-Type": "application/json", Prefer: "return=representation" }),
      body,
    };
  } else if (method === "PUT" && rest.length === 1) {
    url = `${SUPABASE_URL}/rest/v1/${table}?id=eq.${rest[0]}`;
    fetchOptions = {
      method: "PATCH",
      headers: headers({ "Content-Type": "application/json", Prefer: "return=representation" }),
      body: options.body,
    };
  } else if (method === "PATCH" && rest.length === 2 && rest[1] === "status") {
    url = `${SUPABASE_URL}/rest/v1/${table}?id=eq.${rest[0]}`;
    fetchOptions = {
      method: "PATCH",
      headers: headers({ "Content-Type": "application/json", Prefer: "return=representation" }),
      body: options.body,
    };
  } else if (method === "DELETE" && rest.length === 1) {
    url = `${SUPABASE_URL}/rest/v1/${table}?id=eq.${rest[0]}`;
    fetchOptions = { method: "DELETE", headers: headers() };
  } else {
    throw new Error(`Unsupported API call: ${method} ${path}`);
  }

  const response = await fetch(url, fetchOptions);
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.message || body.details || body.hint || "Failed to fetch");
  }

  if (response.status === 204 || method === "DELETE") return null;
  const data = await response.json();

  if (method === "POST") {
    if (Array.isArray(data) && data.length) return data[0];
    if (resource === "contact") return { message: "Thank you. The WCC team will respond to your enquiry." };
    if (resource === "applications") return { message: "Your application has been submitted successfully. The WCC admissions team will review it and contact you." };
    return data;
  }
  if (method === "PATCH" || method === "PUT") return Array.isArray(data) ? data[0] : data;
  return data;
}

export async function uploadImage(file) {
  const token = getToken();
  const ext = file.name?.split(".").pop()?.toLowerCase() || "jpg";
  const safeName = `${crypto.randomUUID().replace(/-/g, "")}.${ext}`;
  const response = await fetch(`${SUPABASE_URL}/storage/v1/object/uploads/${safeName}`, {
    method: "POST",
    headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${token || SUPABASE_ANON_KEY}`, "Content-Type": file.type || "image/jpeg" },
    body: file,
  });
  if (!response.ok) throw new Error((await response.json().catch(() => ({}))).message || "Image upload failed");
  return { path: safeName, url: storagePublicUrl("uploads", safeName) };
}

export async function uploadDocument(file) {
  const token = getToken();
  const safeName = `${crypto.randomUUID().replace(/-/g, "")}.pdf`;
  const response = await fetch(`${SUPABASE_URL}/storage/v1/object/documents/${safeName}`, {
    method: "POST",
    headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${token || SUPABASE_ANON_KEY}`, "Content-Type": "application/pdf" },
    body: file,
  });
  if (!response.ok) throw new Error((await response.json().catch(() => ({}))).message || "Document upload failed");
  return { path: safeName, url: storagePublicUrl("documents", safeName) };
}
