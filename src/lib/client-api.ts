"use client";

import type { CartState } from "@/lib/cart-server";
import { buildCartFromInputs, cartToInputs, type CartInput } from "@/lib/cart-utils";

const SID_STORAGE_KEY = "imam-cagdas-cart-sid";
const CART_STORAGE_KEY = "imam-cagdas-cart-v2";
const SESSION_STORAGE_KEY = "imam-cagdas-session-token";
export const CART_SID_HEADER = "x-ic-sid";
export const SESSION_HEADER = "x-ic-session";
let memorySid = "";
let memoryCart: CartInput[] = [];
let memoryCartInitialized = false;
let memorySessionToken = "";

function sessionTokenFromUrl() {
  if (typeof window === "undefined") return "";
  try {
    const params = new URL(window.location.href).searchParams;
    return params.get("ic_token") || params.get("session") || "";
  } catch {
    return "";
  }
}

export function hasLocalCart() {
  if (typeof window === "undefined") return memoryCartInitialized;
  try {
    return window.localStorage.getItem(CART_STORAGE_KEY) !== null || memoryCartInitialized;
  } catch {
    return memoryCartInitialized;
  }
}

export function getClientCartSid() {
  if (typeof window === "undefined") return "";
  try {
    const existing = window.localStorage.getItem(SID_STORAGE_KEY);
    if (existing && /^[a-zA-Z0-9-]{16,80}$/.test(existing)) return existing;
    const sid = typeof window.crypto?.randomUUID === "function"
      ? window.crypto.randomUUID()
      : `ic-${Date.now()}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;
    window.localStorage.setItem(SID_STORAGE_KEY, sid);
    return sid;
  } catch {
    return memorySid || (memorySid = `ic-${Date.now()}-${Math.random().toString(36).slice(2)}-fallback`);
  }
}

export function readLocalCart(): CartState {
  if (typeof window === "undefined") return buildCartFromInputs([]);
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return buildCartFromInputs(memoryCart);
    const parsed = JSON.parse(raw) as CartInput[] | { items?: CartInput[] };
    const inputs = Array.isArray(parsed) ? parsed : parsed.items;
    return buildCartFromInputs(Array.isArray(inputs) ? inputs : memoryCart);
  } catch {
    return buildCartFromInputs(memoryCart);
  }
}

export function writeLocalCart(cart: CartState) {
  const inputs = cartToInputs(cart);
  memoryCart = inputs;
  memoryCartInitialized = true;
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(inputs));
  } catch {
    // memoryCart keeps the current SPA session functional when storage is blocked.
  }
}

export function getSessionToken() {
  if (memorySessionToken) return memorySessionToken;
  const urlToken = sessionTokenFromUrl();
  if (urlToken) {
    memorySessionToken = urlToken;
    return urlToken;
  }
  if (typeof window === "undefined") return "";
  try {
    return window.localStorage.getItem(SESSION_STORAGE_KEY) || window.sessionStorage.getItem(SESSION_STORAGE_KEY) || "";
  } catch {
    return "";
  }
}

export function setSessionToken(token: string) {
  memorySessionToken = token;
  if (typeof window === "undefined") return;
  try {
    if (token) {
      window.localStorage.setItem(SESSION_STORAGE_KEY, token);
      window.sessionStorage.setItem(SESSION_STORAGE_KEY, token);
    } else {
      window.localStorage.removeItem(SESSION_STORAGE_KEY);
      window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
    }
  } catch { /* memorySessionToken keeps the session when storage is blocked */ }
}

export function withSessionToken(href: string, token?: string) {
  if (!token) return href;
  try {
    const url = new URL(href, window.location.origin);
    url.searchParams.set("ic_token", token);
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return href;
  }
}

export function clearSessionTokenFromUrl() {
  if (typeof window === "undefined") return;
  try {
    const url = new URL(window.location.href);
    url.searchParams.delete("ic_token");
    url.searchParams.delete("session");
    window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
  } catch { /* ignore */ }
}

export function clientApiFetch(input: string | URL, init: RequestInit = {}) {
  const headers = new Headers(init.headers);
  const sid = getClientCartSid();
  const token = getSessionToken();
  let target: string | URL = input;
  if (sid) {
    headers.set(CART_SID_HEADER, sid);
    const url = new URL(input.toString(), window.location.origin);
    url.searchParams.set("ic_sid", sid);
    target = input instanceof URL ? url : `${url.pathname}${url.search}${url.hash}`;
  }
  if (token) {
    if (!headers.has(SESSION_HEADER)) headers.set(SESSION_HEADER, token);
    try {
      const url = new URL(target.toString(), window.location.origin);
      url.searchParams.set("ic_token", token);
      target = input instanceof URL ? url : `${url.pathname}${url.search}${url.hash}`;
    } catch { /* keep the original target */ }
  }
  return fetch(target, { ...init, headers, credentials: "same-origin" });
}
