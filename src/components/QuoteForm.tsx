"use client";

import { useState, type FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { CheckCircle2 } from "lucide-react";
import { products } from "@/data/products";

export default function QuoteForm() {
  const locale = useLocale() as "vi" | "en";
  const t = useTranslations("quote");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      company: String(data.get("company") || ""),
      name: String(data.get("name") || ""),
      phone: String(data.get("phone") || ""),
      email: String(data.get("email") || ""),
      product: String(data.get("product") || ""),
      quantity: String(data.get("quantity") || ""),
      message: String(data.get("message") || ""),
    };
    if (!payload.name || !payload.phone || !payload.email || !payload.message) {
      setStatus("error");
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="mx-auto max-w-2xl rounded-card border border-border bg-surface p-8 text-center" role="status">
        <CheckCircle2 size={48} className="mx-auto text-primary" aria-hidden="true" />
        <h2 className="mt-4 text-2xl font-bold text-foreground">{t("successTitle")}</h2>
        <p className="mt-3 text-muted-foreground">{t("successDesc")}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-2xl space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="q-company" className="text-sm font-medium text-foreground">{t("company")}</label>
          <input id="q-company" name="company" className="mt-1.5 w-full rounded-control border border-border bg-background px-3 py-2.5 focus-visible:outline-none" />
        </div>
        <div>
          <label htmlFor="q-name" className="text-sm font-medium text-foreground">{t("name")} <span className="text-destructive">*</span></label>
          <input id="q-name" name="name" required autoComplete="name" className="mt-1.5 w-full rounded-control border border-border bg-background px-3 py-2.5 focus-visible:outline-none" />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="q-phone" className="text-sm font-medium text-foreground">{t("phone")} <span className="text-destructive">*</span></label>
          <input id="q-phone" name="phone" type="tel" required autoComplete="tel" className="mt-1.5 w-full rounded-control border border-border bg-background px-3 py-2.5 focus-visible:outline-none" />
        </div>
        <div>
          <label htmlFor="q-email" className="text-sm font-medium text-foreground">Email <span className="text-destructive">*</span></label>
          <input id="q-email" name="email" type="email" required autoComplete="email" className="mt-1.5 w-full rounded-control border border-border bg-background px-3 py-2.5 focus-visible:outline-none" />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="q-product" className="text-sm font-medium text-foreground">{t("product")}</label>
          <select id="q-product" name="product" className="mt-1.5 w-full rounded-control border border-border bg-background px-3 py-2.5 focus-visible:outline-none">
            <option value=""></option>
            {products.map((p) => (
              <option key={p.slug} value={p.name[locale]}>{p.name[locale]}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="q-quantity" className="text-sm font-medium text-foreground">{t("quantity")}</label>
          <input id="q-quantity" name="quantity" placeholder="500 kg" className="mt-1.5 w-full rounded-control border border-border bg-background px-3 py-2.5 focus-visible:outline-none" />
        </div>
      </div>
      <div>
        <label htmlFor="q-message" className="text-sm font-medium text-foreground">{t("message")} <span className="text-destructive">*</span></label>
        <textarea id="q-message" name="message" required rows={5} className="mt-1.5 w-full rounded-control border border-border bg-background px-3 py-2.5 focus-visible:outline-none" />
      </div>

      {status === "error" && (
        <p role="alert" className="text-sm font-medium text-destructive">{t("errorRequired")}</p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-control bg-primary py-3.5 text-base font-semibold text-white transition-colors duration-150 hover:bg-primary/90 disabled:opacity-50"
      >
        {status === "submitting" ? t("submitting") : t("submit")}
      </button>
    </form>
  );
}
