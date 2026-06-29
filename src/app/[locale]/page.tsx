import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Leaf, ScanLine, Award, ArrowRight } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

const icons = [Leaf, ScanLine, Award];

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("hero");
  const tBenefits = await getTranslations("homeBenefits");
  const tFeatured = await getTranslations("homeFeatured");
  const tStats = await getTranslations("homeStats");
  const tCta = await getTranslations("homeCta");

  const benefitItems = tBenefits.raw("items") as { title: string; desc: string }[];
  const featured = products.slice(0, 3);

  const stats = [
    { value: "30+", label: tStats("farmsTitle") },
    { value: "12", label: tStats("yearsTitle") },
    { value: "5.000+", label: tStats("customersTitle") },
    { value: "8", label: tStats("exportTitle") },
  ];

  return (
    <>
      <section className="overflow-hidden bg-surface">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
          <div>
            <span className="inline-flex items-center rounded-full bg-background px-3 py-1 text-xs font-semibold text-primary ring-1 ring-border">
              {t("badge")}
            </span>
            <h1 className="mt-4 text-4xl font-bold leading-tight text-foreground sm:text-5xl">
              {t("title")}
            </h1>
            <p className="mt-4 max-w-prose text-lg text-muted-foreground">
              {t("subtitle")}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-control bg-primary px-6 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-primary/90"
              >
                {t("ctaPrimary")}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 rounded-control border border-border bg-background px-6 py-3 text-base font-semibold text-foreground transition-colors duration-150 hover:bg-surface"
              >
                {t("ctaSecondary")}
              </Link>
            </div>
          </div>
          <div className="relative">
            <Image
              src="/images/hero-farm.svg"
              alt=""
              width={800}
              height={600}
              priority
              className="w-full rounded-card"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-center text-3xl font-bold text-foreground">
          {tBenefits("title")}
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {benefitItems.map((item, i) => {
            const Icon = icons[i];
            return (
              <div
                key={item.title}
                className="rounded-card border border-border bg-background p-6 text-center"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-surface text-primary">
                  <Icon size={28} aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-surface py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-bold text-foreground">{tFeatured("title")}</h2>
            <Link href="/products" className="hidden text-sm font-semibold text-primary hover:underline sm:block">
              {tFeatured("viewAll")} →
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Link href="/products" className="text-sm font-semibold text-primary hover:underline">
              {tFeatured("viewAll")} →
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 rounded-card bg-primary px-6 py-10 text-center sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl font-bold text-white">{stat.value}</div>
              <div className="mt-1 text-sm text-white/80">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="rounded-card border border-border bg-surface px-6 py-12 text-center">
          <h2 className="text-2xl font-bold text-foreground">{tCta("title")}</h2>
          <p className="mx-auto mt-3 max-w-prose text-muted-foreground">{tCta("subtitle")}</p>
          <Link
            href="/quote"
            className="mt-6 inline-flex items-center gap-2 rounded-control bg-accent px-6 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-accent/90"
          >
            {tCta("button")}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
