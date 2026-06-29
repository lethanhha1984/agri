"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { getProductBySlug } from "@/data/products";
import { formatVnd } from "@/lib/format";

export default function CartPage() {
  const locale = useLocale() as "vi" | "en";
  const t = useTranslations("cart");
  const { items, updateQuantity, removeItem } = useCart();

  const lines = items
    .map((item) => {
      const product = getProductBySlug(item.slug);
      return product ? { item, product } : null;
    })
    .filter((l): l is { item: typeof items[number]; product: NonNullable<ReturnType<typeof getProductBySlug>> } => l !== null);

  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.item.quantity, 0);

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <ShoppingBag size={48} className="mx-auto text-muted-foreground" aria-hidden="true" />
        <h1 className="mt-4 text-2xl font-bold text-foreground">{t("title")}</h1>
        <p className="mt-2 text-muted-foreground">{t("empty")}</p>
        <Link
          href="/products"
          className="mt-6 inline-block rounded-control bg-primary px-6 py-3 font-semibold text-white hover:bg-primary/90"
        >
          {t("browse")}
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold text-foreground">{t("title")}</h1>

      <div className="mt-8 divide-y divide-border rounded-card border border-border">
        {lines.map(({ item, product }) => (
          <div key={item.slug} className="flex items-center gap-4 p-4">
            <Image
              src={product.image}
              alt={product.name[locale]}
              width={80}
              height={80}
              className="h-20 w-20 shrink-0 rounded-control object-cover"
            />
            <div className="min-w-0 flex-1">
              <Link href={`/products/${product.slug}`} className="font-medium text-foreground hover:text-primary">
                {product.name[locale]}
              </Link>
              <div className="mt-1 text-sm text-muted-foreground">
                {formatVnd(product.price, locale)}đ / {product.unit[locale]}
              </div>
            </div>
            <div className="flex items-center rounded-control border border-border">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => updateQuantity(item.slug, Math.max(1, item.quantity - 1))}
                className="flex h-10 w-10 items-center justify-center text-foreground hover:bg-surface"
              >
                <Minus size={14} aria-hidden="true" />
              </button>
              <span className="w-10 text-center text-sm font-medium" aria-label={t("quantity")}>
                {item.quantity}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => updateQuantity(item.slug, item.quantity + 1)}
                className="flex h-10 w-10 items-center justify-center text-foreground hover:bg-surface"
              >
                <Plus size={14} aria-hidden="true" />
              </button>
            </div>
            <div className="w-28 shrink-0 text-right font-semibold text-foreground">
              {formatVnd(product.price * item.quantity, locale)}đ
            </div>
            <button
              type="button"
              aria-label={`${t("remove")} ${product.name[locale]}`}
              onClick={() => removeItem(item.slug)}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control text-muted-foreground hover:bg-surface hover:text-destructive"
            >
              <Trash2 size={18} aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between rounded-card border border-border bg-surface p-5">
        <span className="text-lg font-semibold text-foreground">{t("subtotal")}</span>
        <span className="text-2xl font-bold text-primary">{formatVnd(subtotal, locale)}đ</span>
      </div>

      <div className="mt-6 text-right">
        <Link
          href="/checkout"
          className="inline-block rounded-control bg-primary px-8 py-3.5 text-base font-semibold text-white transition-colors duration-150 hover:bg-primary/90"
        >
          {t("checkout")}
        </Link>
      </div>
    </div>
  );
}
