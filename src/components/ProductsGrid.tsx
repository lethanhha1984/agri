"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import ProductCard from "@/components/ProductCard";
import { products, type Product } from "@/data/products";

const categories: { key: Product["category"] | "all"; labelKey: string }[] = [
  { key: "all", labelKey: "filterAll" },
  { key: "rice", labelKey: "filterRice" },
  { key: "fruit", labelKey: "filterFruit" },
  { key: "vegetable", labelKey: "filterVegetable" },
  { key: "dried", labelKey: "filterDried" },
];

export default function ProductsGrid() {
  const t = useTranslations("products");
  const [active, setActive] = useState<Product["category"] | "all">("all");

  const filtered = useMemo(
    () => (active === "all" ? products : products.filter((p) => p.category === active)),
    [active]
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Product category filters">
        {categories.map((cat) => (
          <button
            key={cat.key}
            type="button"
            role="tab"
            aria-selected={active === cat.key}
            onClick={() => setActive(cat.key)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors duration-150 ${
              active === cat.key
                ? "bg-primary text-white"
                : "border border-border bg-background text-foreground hover:bg-surface"
            }`}
          >
            {t(cat.labelKey)}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </div>
  );
}
