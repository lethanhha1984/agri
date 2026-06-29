import { getTranslations, setRequestLocale } from "next-intl/server";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");

  const info = [
    { icon: MapPin, label: t("address"), value: t("addressValue") },
    { icon: Phone, label: t("phone"), value: "+84 28 1234 5678" },
    { icon: Mail, label: t("email"), value: "info@hathanhagri.vn" },
    { icon: Clock, label: t("hours"), value: t("hoursValue") },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <h1 className="text-4xl font-bold text-foreground">{t("title")}</h1>
      <p className="mt-3 text-lg text-muted-foreground">{t("subtitle")}</p>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <div className="space-y-5">
          {info.map((item) => (
            <div key={item.label} className="flex items-start gap-3 rounded-card border border-border p-4">
              <item.icon size={20} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <div className="text-sm font-medium text-muted-foreground">{item.label}</div>
                <div className="font-medium text-foreground">{item.value}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-card border border-border bg-surface p-6">
          <h2 className="text-lg font-semibold text-foreground">{t("formTitle")}</h2>
          <div className="mt-4">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
