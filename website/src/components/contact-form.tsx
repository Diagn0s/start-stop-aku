"use client";

import { useState } from "react";
import { Send, MessageSquare, CheckCircle2, AlertCircle } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5246";

export function ContactForm() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    try {
      const res = await fetch(`${API_URL}/api/contact-messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("success");
      setForm({ name: "", phone: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="bg-white p-8 lg:p-12 rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/40 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-navy/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />

      <div className="flex items-center gap-3 mb-8 relative z-10">
        <div className="w-12 h-12 bg-brand-navy rounded-xl flex items-center justify-center">
          <MessageSquare className="h-5 w-5 text-white" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-brand-navy">Mesaj Gönderin</h3>
          <p className="text-sm text-gray-500">Size en kısa sürede dönüş yapacağız.</p>
        </div>
      </div>

      {status === "success" ? (
        <div className="relative z-10 flex flex-col items-center gap-3 py-10 text-center">
          <CheckCircle2 className="h-12 w-12 text-emerald-500" />
          <p className="text-lg font-bold text-brand-navy">Mesajınız iletildi!</p>
          <p className="text-sm text-gray-500">En kısa sürede sizinle iletişime geçeceğiz.</p>
          <button
            onClick={() => setStatus("idle")}
            className="mt-4 text-sm font-semibold text-brand-orange hover:underline"
          >
            Yeni mesaj gönder
          </button>
        </div>
      ) : (
        <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-bold text-gray-700">Adınız Soyadınız</label>
              <input
                type="text"
                id="name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full h-14 px-5 rounded-xl bg-gray-50 border border-gray-200 text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:bg-white transition-all"
                placeholder="Örn: Ahmet Yılmaz"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="phone" className="text-sm font-bold text-gray-700">Telefon Numaranız</label>
              <input
                type="tel"
                id="phone"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full h-14 px-5 rounded-xl bg-gray-50 border border-gray-200 text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:bg-white transition-all"
                placeholder="Örn: 0532 000 00 00"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-bold text-gray-700">E-Posta Adresiniz</label>
            <input
              type="email"
              id="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full h-14 px-5 rounded-xl bg-gray-50 border border-gray-200 text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:bg-white transition-all"
              placeholder="Örn: ahmet@ornek.com"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="subject" className="text-sm font-bold text-gray-700">Konu Seçiniz</label>
            <select
              id="subject"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              className="w-full h-14 px-5 rounded-xl bg-gray-50 border border-gray-200 text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:bg-white transition-all appearance-none"
            >
              <option value="">Seçiniz...</option>
              <option value="Fiyat Teklifi Almak İstiyorum">Fiyat Teklifi Almak İstiyorum</option>
              <option value="Akü Arızası / Yolda Kaldım">Akü Arızası / Yolda Kaldım</option>
              <option value="Genel Soru">Genel Soru</option>
              <option value="Diğer">Diğer</option>
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="message" className="text-sm font-bold text-gray-700">Mesajınız</label>
            <textarea
              id="message"
              rows={4}
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full p-5 rounded-xl bg-gray-50 border border-gray-200 text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:bg-white transition-all resize-none"
              placeholder="Size nasıl yardımcı olabiliriz?"
            ></textarea>
          </div>

          {status === "error" && (
            <div className="flex items-center gap-2 text-sm text-red-600">
              <AlertCircle className="h-4 w-4" />
              Mesajınız gönderilemedi, lütfen tekrar deneyin.
            </div>
          )}

          <button
            type="submit"
            disabled={status === "submitting"}
            className="w-full h-14 flex items-center justify-center gap-2 bg-brand-navy text-white font-bold rounded-xl hover:bg-brand-orange transition-colors shadow-lg shadow-brand-navy/20 disabled:opacity-60"
          >
            <Send className="h-5 w-5" />
            {status === "submitting" ? "Gönderiliyor..." : "Mesajı Gönder"}
          </button>
        </form>
      )}
    </div>
  );
}
