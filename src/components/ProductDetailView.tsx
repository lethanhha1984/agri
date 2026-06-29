"use client";

import { useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ArrowLeft, BadgeCheck, Check, Minus, Plus } from "lucide-react";
import type { Product } from "@/data/products";
import { formatVnd } from "@/lib/format";
import { useCart } from "@/context/CartContext";

export default function ProductDetailView({ product }: { product: Product }) {
  const locale = useLocale() as "vi" | "en";
  const t = useTranslations("productDetail");
  const tProducts = useTranslations("products");
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <Link href="/products" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary">
        <ArrowLeft size={16} aria-hidden="true" />
        {t("back")}
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <Image
          src={product.image}
          alt={product.name[locale]}
          width={500}
          height={375}
          className="aspect-[4/3] w-full rounded-card object-cover"
          priority
        />

        <div>
          <div className="flex flex-wrap gap-1.5">
            {product.certifications.map((cert) => (
              <span key={cert} className="inline-flex items-center gap-1 rounded-full bg-surface px-2.5 py-1 text-xs font-medium text-primary">
                <BadgeCheck size={13} aria-hidden="true" />
                {cert}
              </span>
            ))}
          </div>

          <h1 className="mt-3 text-3xl font-bold text-foreground">{product.name[locale]}</h1>

          <div className="mt-3 text-2xl font-bold text-primary">
            {formatVnd(product.price, locale)}đ
            <span className="text-sm font-normal text-muted-foreground">
              {tProducts("perUnit", { unit: product.unit[locale] })}
            </span>
          </div>

          <dl className="mt-5 space-y-1 text-sm">
            <div className="flex gap-2">
              <dt className="font-medium text-foreground">{t("origin")}:</dt>
              <dd className="text-muted-foreground">{product.origin[locale]}</dd>
            </div>
          </dl>

          <p className="mt-5 text-muted-foreground">{product.description[locale]}</p>

          <div className="mt-6 flex items-center gap-4">
            <label className="text-sm font-medium text-foreground" htmlFor="qty">
              {t("quantity")}
            </label>
            <div className="flex items-center rounded-control border border-border">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="flex h-11 w-11 items-center justify-center text-foreground hover:bg-surface"
              >
                <Minus size={16} aria-hidden="true" />
              </button>
              <input
                id="qty"
                type="number"
                min={1}
                value={qty}
                onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
                className="w-14 border-x border-border bg-background py-2 text-center text-foreground focus-visible:outline-none"
              />
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQty((q) => q + 1)}
                className="flex h-11 w-11 items-center justify-center text-foreground hover:bg-surface"
              >
                <Plus size={16} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                addItem(product.slug, qty);
                setAdded(true);
                setTimeout(() => setAdded(false), 2000);
              }}
              className="rounded-control bg-primary px-6 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-primary/90"
            >
              {added ? <Check size={18} aria-hidden="true" /> : t("addToCart")}
            </button>
            <Link
              href="/quote"
              className="rounded-control border border-border bg-background px-6 py-3 text-base font-semibold text-foreground transition-colors duration-150 hover:bg-surface"
            >
              {t("requestQuote")}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
