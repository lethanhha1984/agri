"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { useRouter } from "@/i18n/navigation";
import { Menu, X, ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/", label: t("home") },
    { href: "/about", label: t("about") },
    { href: "/products", label: t("products") },
    { href: "/quote", label: t("quote") },
    { href: "/contact", label: t("contact") },
  ] as const;

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2" aria-label="HA THANH AGRI - Trang chủ">
          <Image src="/images/logo.svg" alt="HA THANH AGRI" width={150} height={38} priority />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-150 hover:text-primary ${
                  active ? "text-primary" : "text-foreground/80"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <select
            aria-label="Language"
            value={locale}
            onChange={(e) => router.replace(pathname, { locale: e.target.value })}
            className="hidden rounded-control border border-border bg-surface px-2 py-1.5 text-sm font-medium text-foreground sm:block"
          >
            <option value="vi">VI</option>
            <option value="en">EN</option>
          </select>

          <Link
            href="/cart"
            aria-label={`${t("cart")}${count > 0 ? `, ${count}` : ""}`}
            className="relative flex h-11 w-11 items-center justify-center rounded-full text-foreground transition-colors duration-150 hover:bg-surface"
          >
            <ShoppingCart size={22} aria-hidden="true" />
            {count > 0 && (
              <span className="absolute right-1 top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[11px] font-semibold text-white">
                {count}
              </span>
            )}
          </Link>

          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full text-foreground lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border bg-background px-4 py-3 lg:hidden" aria-label="Mobile navigation">
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-control px-3 py-2.5 text-base font-medium text-foreground hover:bg-surface"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="mt-2 flex gap-2 px-3">
              <button
                onClick={() => {
                  router.replace(pathname, { locale: "vi" });
                  setOpen(false);
                }}
                className={`rounded-control border border-border px-3 py-1.5 text-sm font-medium ${locale === "vi" ? "bg-primary text-white" : ""}`}
              >
                VI
              </button>
              <button
                onClick={() => {
                  router.replace(pathname, { locale: "en" });
                  setOpen(false);
                }}
                className={`rounded-control border border-border px-3 py-1.5 text-sm font-medium ${locale === "en" ? "bg-primary text-white" : ""}`}
              >
                EN
              </button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
