"use client";

const ADMIN_TOKEN_KEY = "imam-cagdas-admin-token";
export const ADMIN_SESSION_HEADER = "x-ic-admin-session";

// Kept in memory as well, so the panel still works when storage is blocked (private preview iframes).
let memoryAdminToken = "";

export function getAdminToken() {
  if (memoryAdminToken) return memoryAdminToken;
  if (typeof window === "undefined") return "";
  try {
    return window.localStorage.getItem(ADMIN_TOKEN_KEY) || window.sessionStorage.getItem(ADMIN_TOKEN_KEY) || "";
  } catch {
    return "";
  }
}

export function setAdminToken(token: string) {
  memoryAdminToken = token;
  if (typeof window === "undefined") return;
  try {
    if (token) {
      window.localStorage.setItem(ADMIN_TOKEN_KEY, token);
      window.sessionStorage.setItem(ADMIN_TOKEN_KEY, token);
    } else {
      window.localStorage.removeItem(ADMIN_TOKEN_KEY);
      window.sessionStorage.removeItem(ADMIN_TOKEN_KEY);
    }
  } catch {
    /* storage blocked: memoryAdminToken still carries the session */
  }
}

export function adminFetch(input: string, init: RequestInit = {}) {
  const headers = new Headers(init.headers);
  const token = getAdminToken();
  let target: string | URL = input;
  if (token) {
    headers.set(ADMIN_SESSION_HEADER, token);
    // Also carry the token in the URL so the panel works when a proxy strips
    // custom headers or blocks cookies/storage (same trick as the cart session).
    const url = new URL(input, window.location.origin);
    url.searchParams.set("ic_admin_token", token);
    target = `${url.pathname}${url.search}${url.hash}`;
  }
  return fetch(target, { ...init, headers, credentials: "same-origin" });
}
