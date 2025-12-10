const STORAGE_KEY = "mt_blogs";

export function getStoredBlogs() {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

export function saveBlog(post) {
  if (typeof window === "undefined") return;
  const existing = getStoredBlogs();
  const filtered = existing.filter((p) => p.slug !== post.slug);
  localStorage.setItem(STORAGE_KEY, JSON.stringify([post, ...filtered]));
}

export function getBlogBySlug(slug) {
  const list = getStoredBlogs();
  return list.find((p) => p.slug === slug) || null;
}