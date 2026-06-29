"use client";

import { useTranslations } from "next-intl";

export default function NewsletterForm() {
  const t = useTranslations("footer");

  return (
    <form className="mt-3 flex gap-2" onSubmit={(e) => e.preventDefault()}>
      <label htmlFor="newsletter-email" className="sr-only">
        {t("emailPlaceholder")}
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        placeholder={t("emailPlaceholder")}
        className="min-w-0 flex-1 rounded-control border border-border bg-background px-3 py-2 text-sm focus-visible:outline-none"
      />
      <button
        type="submit"
        className="shrink-0 rounded-control bg-primary px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-primary/90"
      >
        {t("subscribe")}
      </button>
    </form>
  );
}
