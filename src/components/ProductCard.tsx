"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { BadgeCheck } from "lucide-react";
import type { Product } from "@/data/products";
import { formatVnd } from "@/lib/format";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }: { product: Product }) {
  const locale = useLocale() as "vi" | "en";
  const t = useTranslations("products");
  const { addItem } = useCart();

  return (
    <div className="group flex flex-col overflow-hidden rounded-card border border-border bg-background transition-shadow duration-200 hover:shadow-lg">
      <Link href={`/products/${product.slug}`} className="block overflow-hidden">
        <Image
          src={product.image}
          alt={product.name[locale]}
          width={400}
          height={300}
          className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex flex-wrap gap-1.5">
          {product.certifications.map((cert) => (
            <span
              key={cert}
              className="inline-flex items-center gap-1 rounded-full bg-surface px-2 py-0.5 text-xs font-medium text-primary"
            >
              <BadgeCheck size={12} aria-hidden="true" />
              {cert}
            </span>
          ))}
        </div>
        <Link href={`/products/${product.slug}`}>
          <h3 className="text-base font-semibold text-foreground hover:text-primary">
            {product.name[locale]}
          </h3>
        </Link>
        <p className="line-clamp-2 text-sm text-muted-foreground">{product.short[locale]}</p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="font-heading text-lg font-bold text-primary">
            {formatVnd(product.price, locale)}đ
            <span className="text-xs font-normal text-muted-foreground">
              {t("perUnit", { unit: product.unit[locale] })}
            </span>
          </span>
        </div>
        <button
          type="button"
          onClick={() => addItem(product.slug, 1)}
          className="mt-2 w-full rounded-control bg-primary py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-primary/90"
        >
          {t("addToCart")}
        </button>
      </div>
    </div>
  );
}
