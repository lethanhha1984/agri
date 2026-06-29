import { useTranslations } from "next-intl";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { MapPin, Phone, Mail } from "lucide-react";
import NewsletterForm from "@/components/NewsletterForm";

export default function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const tContact = useTranslations("contact");

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-1">
          <Image src="/images/logo.svg" alt="HA THANH AGRI" width={150} height={38} />
          <p className="mt-3 text-sm text-muted-foreground">{t("tagline")}</p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-foreground">
            {t("linksTitle")}
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link href="/about" className="hover:text-primary">{tNav("about")}</Link></li>
            <li><Link href="/products" className="hover:text-primary">{tNav("products")}</Link></li>
            <li><Link href="/quote" className="hover:text-primary">{tNav("quote")}</Link></li>
            <li><Link href="/contact" className="hover:text-primary">{tNav("contact")}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-foreground">
            {t("contactTitle")}
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
              <span>{tContact("addressValue")}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="shrink-0 text-primary" aria-hidden="true" />
              <a href="tel:+842812345678" className="hover:text-primary">+84 28 1234 5678</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="shrink-0 text-primary" aria-hidden="true" />
              <a href="mailto:info@hathanhagri.vn" className="hover:text-primary">info@hathanhagri.vn</a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-foreground">
            {t("newsletterTitle")}
          </h3>
          <p className="mt-3 text-sm text-muted-foreground">{t("newsletterDesc")}</p>
          <NewsletterForm />
        </div>
      </div>

      <div className="border-t border-border px-4 py-4 text-center text-xs text-muted-foreground sm:px-6">
        © {new Date().getFullYear()} HA THANH AGRI. {t("rights")}
      </div>
    </footer>
  );
}
