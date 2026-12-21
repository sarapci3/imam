"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/admin-api";
import AdminShell from "@/components/admin/AdminShell";

type Message = { id: number; name: string; email: string; phone: string | null; subject: string | null; message: string; isRead: boolean; createdAt: string };

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);

  const load = async () => {
    const res = await adminFetch("/api/admin/messages", { cache: "no-store" });
    const data = await res.json().catch(() => ({}));
    setMessages(data.messages ?? []);
  };
  useEffect(() => { void load(); }, []);

  const markRead = async (message: Message) => {
    await adminFetch("/api/admin/messages", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: message.id }) });
    setMessages((prev) => prev.map((m) => m.id === message.id ? { ...m, isRead: true } : m));
  };

  return (
    <AdminShell>
      <h1 className="mb-6 text-2xl font-bold">İletişim Mesajları</h1>
      {messages.length === 0 ? <div className="rounded-custom border border-gray-200 bg-white p-8 text-center text-sm text-gray-500">Henüz mesaj yok.</div> : (
        <div className="flex flex-col gap-4">
          {messages.map((m) => (
            <div key={m.id} className={`rounded-custom border bg-white p-5 ${m.isRead ? "border-gray-200" : "border-[#ff6100]/50"}`}>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-sm">
                <b>{m.name}</b>
                <span className="text-xs text-gray-500">{new Date(m.createdAt).toLocaleString("tr-TR")}</span>
              </div>
              <div className="mb-2 text-sm"><a className="text-[#ff6100]" href={`mailto:${m.email}`}>{m.email}</a>{m.phone ? <> · <a className="text-[#ff6100]" href={`tel:${m.phone.replace(/\s/g, "")}`}>{m.phone}</a></> : null}</div>
              {m.subject && <div className="mb-1 text-sm font-semibold">{m.subject}</div>}
              <p className="whitespace-pre-wrap text-sm text-gray-700">{m.message}</p>
              {!m.isRead && <button className="mt-3 text-sm text-[#ff6100] hover:underline" onClick={() => void markRead(m)}>Okundu olarak işaretle</button>}
            </div>
          ))}
        </div>
      )}
    </AdminShell>
  );
}
