export const AUTH_STORAGE_KEY = "mt_auth";

export function saveAuth(auth) {
  if (typeof window === "undefined") return;
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(auth));
}

export function getAuth() {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(AUTH_STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function clearAuth() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(AUTH_STORAGE_KEY);
}

export function isAdmin() {
  const auth = getAuth();
  const role = auth?.user?.role || auth?.data?.user?.role;
  return typeof role === "string" && role.toLowerCase() === "admin";
}