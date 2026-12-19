"use client";

const ADMIN_TOKEN_KEY = "imam-cagdas-admin-token";
export const ADMIN_SESSION_HEADER = "x-ic-admin-session";

// The token is kept in memory, storage, and (as a fallback) the admin URL.
// The URL fallback is important for preview iframes that block third-party cookies/storage.
let memoryAdminToken = "";

function tokenFromUrl() {
  if (typeof window === "undefined") return "";
  try {
    const params = new URL(window.location.href).searchParams;
    return params.get("t") || params.get("ic_admin_token") || "";
  } catch {
    return "";
  }
}

export function getAdminToken() {
  const urlToken = tokenFromUrl();
  if (urlToken) {
    memoryAdminToken = urlToken;
    return urlToken;
  }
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
    // memoryAdminToken still carries the session when storage is blocked.
  }
}

export function withAdminToken(href: string) {
  const token = getAdminToken();
  if (!token) return href;
  try {
    const url = new URL(href, window.location.origin);
    url.searchParams.set("t", token);
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return href;
  }
}

export function adminFetch(input: string, init: RequestInit = {}) {
  const headers = new Headers(init.headers);
  const token = getAdminToken();
  let target = input;
  if (token) {
    headers.set(ADMIN_SESSION_HEADER, token);
    // Also send the token as a query parameter for proxies that strip custom headers.
    try {
      const url = new URL(input, window.location.origin);
      url.searchParams.set("ic_admin_token", token);
      target = `${url.pathname}${url.search}${url.hash}`;
    } catch { /* keep the original URL */ }
  }
  return fetch(target, { ...init, headers, credentials: "same-origin" });
}
