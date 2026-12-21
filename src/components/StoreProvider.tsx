"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { CartState } from "@/lib/cart-server";
import { clientApiFetch, clearSessionTokenFromUrl, hasLocalCart, readLocalCart, setSessionToken, writeLocalCart } from "@/lib/client-api";
import type { SiteSettings } from "@/lib/server";
import { addInputToCart, buildCartFromInputs, reconcileCartIds, removeCartItem, resolveCartInput, updateCartItemQuantity } from "@/lib/cart-utils";

export type StoreUser = { id: number; name: string; email: string; phone?: string | null; role?: string } | null;

type StoreContextValue = {
  user: StoreUser;
  cart: CartState;
  favorites: number[];
  settings: SiteSettings | null;
  loading: boolean;
  syncError: string | null;
  toast: string;
  notify: (msg: string) => void;
  applySession: (user: StoreUser, token?: string) => void;
  refresh: () => Promise<void>;
  addToCart: (productId: number, quantity?: number, variantId?: string) => Promise<boolean>;
  setQuantity: (itemId: number, quantity: number) => Promise<void>;
  removeItem: (itemId: number) => Promise<void>;
  clearCart: () => Promise<void>;
  toggleFavorite: (productId: number) => Promise<void>;
  logout: () => Promise<void>;
};

const emptyCart: CartState = { items: [], count: 0, subtotal: 0, cargo: 0, total: 0, freeCargoRemaining: 2200 };
const Ctx = createContext<StoreContextValue | null>(null);

function normalizeCart(data: Partial<CartState>): CartState {
  return {
    items: data.items ?? [], count: data.count ?? 0, subtotal: data.subtotal ?? 0,
    cargo: data.cargo ?? 0, total: data.total ?? 0, freeCargoRemaining: data.freeCargoRemaining ?? 2200,
  };
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<StoreUser>(null);
  const [cart, setCart] = useState<CartState>(emptyCart);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [toast, setToast] = useState("");
  const cartRef = useRef<CartState>(emptyCart);
  const cartTouchedRef = useRef(false);
  const initialRefreshRef = useRef<Promise<void> | null>(null);
  const refreshSequenceRef = useRef(0);
  const mutationQueueRef = useRef<Promise<unknown>>(Promise.resolve(null));
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const applyCart = useCallback((next: CartState) => {
    cartRef.current = next;
    setCart(next);
    writeLocalCart(next);
  }, []);

  const applySession = useCallback((nextUser: StoreUser, token?: string) => {
    if (token) setSessionToken(token);
    setUser(nextUser);
    setLoading(false);
    setSyncError(null);
  }, []);

  const notify = useCallback((msg: string) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast(msg);
    toastTimerRef.current = setTimeout(() => setToast(""), 3200);
  }, []);

  useEffect(() => () => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
  }, []);

  const refresh = useCallback(async () => {
    const refreshId = ++refreshSequenceRef.current;
    setLoading(true);
    setSyncError(null);
    try {
      const meRes = await clientApiFetch("/api/auth/me", { cache: "no-store" });
      const me = await meRes.json().catch(() => ({}));
      if (!meRes.ok) throw new Error(me.error || "Üyelik bilgisi alınamadı.");

      const [cartRes, favRes, settingsRes] = await Promise.all([
        clientApiFetch("/api/cart", { cache: "no-store" }),
        clientApiFetch("/api/favorites", { cache: "no-store" }),
        clientApiFetch("/api/settings", { cache: "no-store" }),
      ]);
      const [cartData, favData, settingsData] = await Promise.all([
        cartRes.json().catch(() => ({})),
        favRes.json().catch(() => ({})),
        settingsRes.json().catch(() => ({})),
      ]);
      if (settingsRes.ok && settingsData.settings) setSettings(settingsData.settings as SiteSettings);
      if (refreshId !== refreshSequenceRef.current) return;

      if (!cartRes.ok && !cartTouchedRef.current) {
        throw new Error(cartData.error || "Sepet sunucudan alınamadı.");
      }
      if (cartRes.ok && !cartTouchedRef.current) {
        const serverCart = normalizeCart(cartData);
        if (serverCart.items.length) cartTouchedRef.current = true;
        applyCart(serverCart);
      } else {
        // Local cart is authoritative once touched; an empty/stale GET can never erase it.
        applyCart(cartRef.current);
      }
      setUser(me.user ?? cartData.user ?? null);
      setFavorites(favRes.ok && Array.isArray(favData.ids) ? favData.ids : []);
      setSyncError(null);
    } catch (error) {
      if (refreshId === refreshSequenceRef.current) {
        setSyncError(error instanceof Error ? error.message : "Sepet bilgileri alınamadı. Lütfen tekrar deneyin.");
      }
    } finally {
      if (refreshId === refreshSequenceRef.current) setLoading(false);
    }
  }, [applyCart]);

  useEffect(() => {
    if (hasLocalCart()) {
      cartTouchedRef.current = true;
      applyCart(readLocalCart());
    }
    if (!initialRefreshRef.current) initialRefreshRef.current = refresh();
    void initialRefreshRef.current;
  }, [applyCart, refresh]);

  const waitForInitialSync = async () => {
    if (initialRefreshRef.current) await initialRefreshRef.current;
  };

  // Server is a backup. Local state has already been updated optimistically by the caller.
  const mutate = (url: string, init: RequestInit): Promise<Record<string, unknown> | null> => {
    const operation = mutationQueueRef.current.then(async () => {
      try {
        const res = await clientApiFetch(url, init);
        const data = await res.json().catch(() => ({}));
        if (res.ok && Array.isArray(data.items)) {
          applyCart(reconcileCartIds(cartRef.current, normalizeCart(data as Partial<CartState>)));
        }
        return res.ok ? data as Record<string, unknown> : null;
      } catch {
        return null;
      }
    });
    mutationQueueRef.current = operation;
    return operation;
  };

  const addToCart = async (productId: number, quantity = 1, variantId?: string) => {
    await waitForInitialSync();
    const input = { productId, quantity, variantId };
    if (!resolveCartInput(input)) {
      notify("Lütfen geçerli bir kilo/tepsi seçeneği seçiniz.");
      return false;
    }
    cartTouchedRef.current = true;
    applyCart(addInputToCart(cartRef.current, input));
    const data = await mutate("/api/cart", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(input),
    });
    notify(`${typeof data?.added === "string" ? data.added : "Ürün"} sepete eklendi`);
    return true;
  };

  const setQuantity = async (itemId: number, quantity: number) => {
    await waitForInitialSync();
    cartTouchedRef.current = true;
    applyCart(updateCartItemQuantity(cartRef.current, itemId, quantity));
    await mutate("/api/cart", {
      method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ itemId, quantity }),
    });
  };

  const removeItem = async (itemId: number) => {
    await waitForInitialSync();
    cartTouchedRef.current = true;
    applyCart(removeCartItem(cartRef.current, itemId));
    await mutate(`/api/cart?itemId=${itemId}`, { method: "DELETE" });
  };

  const clearCart = async () => {
    await waitForInitialSync();
    cartTouchedRef.current = true;
    applyCart(buildCartFromInputs([]));
    await mutate("/api/cart", { method: "DELETE" });
  };

  const toggleFavorite = async (productId: number) => {
    await waitForInitialSync();
    try {
      const res = await clientApiFetch("/api/favorites", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ productId }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { notify(data.error || "Favoriler güncellenemedi."); return; }
      if (Array.isArray(data.ids)) setFavorites(data.ids);
      notify(data.active ? "Favorilerime eklendi" : "Favorilerimden çıkarıldı");
    } catch {
      notify("Bağlantı kurulamadı. Lütfen tekrar deneyin.");
    }
  };

  const logout = async () => {
    await clientApiFetch("/api/auth/logout", { method: "POST" }).catch(() => null);
    setSessionToken("");
    clearSessionTokenFromUrl();
    setUser(null);
    await refresh();
    notify("Çıkış yapıldı");
  };

  return (
    <Ctx.Provider value={{ user, cart, favorites, settings, loading, syncError, toast, notify, applySession, refresh, addToCart, setQuantity, removeItem, clearCart, toggleFavorite, logout }}>
      {children}
      {toast && <div className="toast" role="status"><span style={{ color: "#ff6100", fontSize: 18 }}>●</span>{toast}</div>}
    </Ctx.Provider>
  );
}

export function useStore() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
