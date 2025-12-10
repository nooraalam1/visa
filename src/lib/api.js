export const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export async function apiLogin({ email, password }) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message = data?.message || "Login failed";
    throw new Error(message);
  }
  // Backend responses are wrapped as { success, message, data: { token, user } }
  // Unwrap to return a flat object for the frontend: { token, user }
  return data?.data ?? data;
}

// --- Blog API Client Helpers ---
import { getAuth } from "./auth";

function getToken() {
  const auth = getAuth();
  return auth?.token || auth?.data?.token || null;
}

function authHeaders() {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function apiFetchPublicBlogs({ page = 1, per_page = 15, search } = {}) {
  const params = new URLSearchParams();
  params.set("page", String(page));
  params.set("per_page", String(per_page));
  if (search) params.set("search", String(search));

  const res = await fetch(`${API_BASE}/blogs?${params.toString()}`, {
    method: "GET",
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message = data?.message || "Failed to load blogs";
    throw new Error(message);
  }
  // Returns { data: Blog[], pagination }
  return data?.data ?? data;
}

export async function apiFetchAdminBlogs({ page = 1, per_page = 15 } = {}) {
  const params = new URLSearchParams();
  params.set("page", String(page));
  params.set("per_page", String(per_page));

  const res = await fetch(`${API_BASE}/admin/blogs?${params.toString()}`, {
    method: "GET",
    headers: { ...authHeaders() },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message = data?.message || "Failed to load admin blogs";
    throw new Error(message);
  }
  // Returns { data: Blog[], pagination }
  return data?.data ?? data;
}

export async function apiCreateBlog({ title, content, publish_date, is_published = false, category_ids, meta_description } = {}) {
  const payload = {
    title,
    content,
    publish_date,
    is_published,
    ...(Array.isArray(category_ids) ? { category_ids } : {}),
    ...(meta_description ? { meta_description } : {}),
  };

  const res = await fetch(`${API_BASE}/blogs`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message = data?.message || "Failed to create blog";
    throw new Error(message);
  }
  // Returns { blog }
  const wrapped = data?.data ?? data;
  return wrapped?.blog ?? wrapped;
}

export async function apiGetBlogBySlug(slug) {
  const res = await fetch(`${API_BASE}/blogs/${encodeURIComponent(slug)}`, {
    method: "GET",
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message = data?.message || "Failed to load blog";
    throw new Error(message);
  }
  const wrapped = data?.data ?? data;
  return wrapped?.blog ?? wrapped;
}