const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";
export const apiUrl = path => `${API_URL.replace(/[/]$/, "")}${path}`;

export const getToken = () => localStorage.getItem("wcc_admin_token");
export const setToken = (token) => token
  ? localStorage.setItem("wcc_admin_token", token)
  : localStorage.removeItem("wcc_admin_token");

export async function api(path, options = {}) {
  const token = getToken();
  const response = await fetch(apiUrl(path), {
    ...options,
    headers: {
      ...(options.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.detail || "The request could not be completed");
  }
  return response.status === 204 ? null : response.json();
}

export async function uploadImage(file) {
  const form = new FormData();
  form.append("file", file);
  return api("/uploads/image", { method: "POST", body: form });
}

export async function uploadDocument(file) {
  const form = new FormData();
  form.append("file", file);
  return api("/uploads/document", { method: "POST", body: form });
}
