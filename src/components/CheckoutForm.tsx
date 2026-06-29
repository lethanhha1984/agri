"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { CheckCircle2, Landmark } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { getProductBySlug } from "@/data/products";
import { formatVnd } from "@/lib/format";

const BANK = {
  bankName: "Vietcombank — Chi nhánh TP.HCM",
  accountName: "CONG TY TNHH HA THANH AGRI",
  accountNumber: "0123456789",
};

export default function CheckoutForm() {
  const locale = useLocale() as "vi" | "en";
  const t = useTranslations("checkout");
  const { items, clear } = useCart();
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [orderId, setOrderId] = useState<string | null>(null);

  const lines = items
    .map((item) => {
      const product = getProductBySlug(item.slug);
      return product ? { item, product } : null;
    })
    .filter((l): l is { item: typeof items[number]; product: NonNullable<ReturnType<typeof getProductBySlug>> } => l !== null);
  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.item.quantity, 0);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (lines.length === 0) {
      setStatus("error");
      return;
    }
    const data = new FormData(e.currentTarget);
    const payload = {
      name: String(data.get("name") || ""),
      phone: String(data.get("phone") || ""),
      email: String(data.get("email") || ""),
      address: String(data.get("address") || ""),
      note: String(data.get("note") || ""),
      items: lines.map((l) => ({ slug: l.item.slug, quantity: l.item.quantity })),
    };
    if (!payload.name || !payload.phone || !payload.email || !payload.address) {
      setStatus("error");
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("failed");
      const result = await res.json();
      setOrderId(result.orderId);
      setStatus("success");
      clear();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success" && orderId) {
    return (
      <div className="mx-auto max-w-2xl rounded-card border border-border bg-surface p-8 text-center" role="status">
        <CheckCircle2 size={48} className="mx-auto text-primary" aria-hidden="true" />
        <h2 className="mt-4 text-2xl font-bold text-foreground">{t("successTitle")}</h2>
        <p className="mt-3 text-muted-foreground">
          {t("successDesc", { orderId: orderId.slice(0, 8) })}
        </p>
        <div className="mt-6 rounded-control border border-border bg-background p-5 text-left">
          <div className="flex items-center gap-2 font-semibold text-foreground">
            <Landmark size={18} className="text-primary" aria-hidden="true" />
            {t("paymentTitle")}
          </div>
          <dl className="mt-3 space-y-1.5 text-sm">
            <div className="flex justify-between"><dt className="text-muted-foreground">{t("bankName")}</dt><dd className="font-medium text-foreground">{BANK.bankName}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">{t("accountName")}</dt><dd className="font-medium text-foreground">{BANK.accountName}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">{t("accountNumber")}</dt><dd className="font-medium text-foreground">{BANK.accountNumber}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">{t("transferContent")}</dt><dd className="font-medium text-foreground">HATHANHAGRI {orderId.slice(0, 8)}</dd></div>
          </dl>
        </div>
        <Link href="/" className="mt-6 inline-block rounded-control bg-primary px-6 py-3 font-semibold text-white hover:bg-primary/90">
          {t("backHome")}
        </Link>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-2xl rounded-card border border-border bg-surface p-8 text-center">
        <p className="text-muted-foreground">{t("cartEmptyRedirect")}</p>
        <Link href="/products" className="mt-4 inline-block rounded-control bg-primary px-6 py-3 font-semibold text-white hover:bg-primary/90">
          {t("title")}
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-5">
      <form onSubmit={handleSubmit} className="space-y-5 lg:col-span-3" noValidate>
        <div className="rounded-card border border-border p-5">
          <h2 className="font-semibold text-foreground">{t("contactTitle")}</h2>
          <div className="mt-4 space-y-4">
            <div>
              <label htmlFor="co-name" className="text-sm font-medium text-foreground">{t("name")} <span className="text-destructive">*</span></label>
              <input id="co-name" name="name" required autoComplete="name" className="mt-1.5 w-full rounded-control border border-border bg-background px-3 py-2.5 focus-visible:outline-none" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="co-phone" className="text-sm font-medium text-foreground">{t("phone")} <span className="text-destructive">*</span></label>
                <input id="co-phone" name="phone" type="tel" required autoComplete="tel" className="mt-1.5 w-full rounded-control border border-border bg-background px-3 py-2.5 focus-visible:outline-none" />
              </div>
              <div>
                <label htmlFor="co-email" className="text-sm font-medium text-foreground">Email <span className="text-destructive">*</span></label>
                <input id="co-email" name="email" type="email" required autoComplete="email" className="mt-1.5 w-full rounded-control border border-border bg-background px-3 py-2.5 focus-visible:outline-none" />
              </div>
            </div>
            <div>
              <label htmlFor="co-address" className="text-sm font-medium text-foreground">{t("address")} <span className="text-destructive">*</span></label>
              <input id="co-address" name="address" required autoComplete="street-address" className="mt-1.5 w-full rounded-control border border-border bg-background px-3 py-2.5 focus-visible:outline-none" />
            </div>
            <div>
              <label htmlFor="co-note" className="text-sm font-medium text-foreground">{t("note")}</label>
              <textarea id="co-note" name="note" rows={3} className="mt-1.5 w-full rounded-control border border-border bg-background px-3 py-2.5 focus-visible:outline-none" />
            </div>
          </div>
        </div>

        <div className="rounded-card border border-border p-5">
          <h2 className="flex items-center gap-2 font-semibold text-foreground">
            <Landmark size={18} className="text-primary" aria-hidden="true" />
            {t("paymentTitle")}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">{t("paymentDesc")}</p>
          <dl className="mt-3 space-y-1.5 rounded-control bg-surface p-4 text-sm">
            <div className="flex justify-between"><dt className="text-muted-foreground">{t("bankName")}</dt><dd className="font-medium text-foreground">{BANK.bankName}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">{t("accountName")}</dt><dd className="font-medium text-foreground">{BANK.accountName}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">{t("accountNumber")}</dt><dd className="font-medium text-foreground">{BANK.accountNumber}</dd></div>
          </dl>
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

      <div className="lg:col-span-2">
        <div className="rounded-card border border-border bg-surface p-5">
          <h2 className="font-semibold text-foreground">{t("orderSummary")}</h2>
          <div className="mt-4 space-y-3">
            {lines.map(({ item, product }) => (
              <div key={item.slug} className="flex items-center gap-3">
                <Image src={product.image} alt={product.name[locale]} width={48} height={48} className="h-12 w-12 rounded-control object-cover" />
                <div className="min-w-0 flex-1 text-sm">
                  <div className="truncate font-medium text-foreground">{product.name[locale]}</div>
                  <div className="text-muted-foreground">x{item.quantity}</div>
                </div>
                <div className="text-sm font-semibold text-foreground">
                  {formatVnd(product.price * item.quantity, locale)}đ
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-between border-t border-border pt-4 font-semibold text-foreground">
            <span>{t("orderSummary")}</span>
            <span className="text-lg text-primary">{formatVnd(subtotal, locale)}đ</span>
          </div>
        </div>
      </div>
    </div>
  );
}
