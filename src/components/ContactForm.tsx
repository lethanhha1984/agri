"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const t = useTranslations("contact");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      phone: String(data.get("phone") || ""),
      message: String(data.get("message") || ""),
    };
    if (!payload.name || !payload.email || !payload.message) {
      setStatus("error");
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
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
      <div className="rounded-card border border-border bg-surface p-8 text-center" role="status">
        <CheckCircle2 size={40} className="mx-auto text-primary" aria-hidden="true" />
        <h3 className="mt-3 text-lg font-semibold text-foreground">{t("successTitle")}</h3>
        <p className="mt-2 text-muted-foreground">{t("successDesc")}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div>
        <label htmlFor="contact-name" className="text-sm font-medium text-foreground">
          {t("name")} <span className="text-destructive">*</span>
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          className="mt-1.5 w-full rounded-control border border-border bg-background px-3 py-2.5 text-foreground focus-visible:outline-none"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-email" className="text-sm font-medium text-foreground">
            Email <span className="text-destructive">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="mt-1.5 w-full rounded-control border border-border bg-background px-3 py-2.5 text-foreground focus-visible:outline-none"
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className="text-sm font-medium text-foreground">
            {t("phone")}
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className="mt-1.5 w-full rounded-control border border-border bg-background px-3 py-2.5 text-foreground focus-visible:outline-none"
          />
        </div>
      </div>
      <div>
        <label htmlFor="contact-message" className="text-sm font-medium text-foreground">
          {t("messageLabel")} <span className="text-destructive">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          className="mt-1.5 w-full rounded-control border border-border bg-background px-3 py-2.5 text-foreground focus-visible:outline-none"
        />
      </div>

      {status === "error" && (
        <p role="alert" className="text-sm font-medium text-destructive">
          {t("errorRequired")}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-control bg-primary py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-primary/90 disabled:opacity-50"
      >
        {status === "submitting" ? t("submitting") : t("submit")}
      </button>
    </form>
  );
}
