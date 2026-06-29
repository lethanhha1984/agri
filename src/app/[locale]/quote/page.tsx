import { getTranslations, setRequestLocale } from "next-intl/server";
import QuoteForm from "@/components/QuoteForm";

export default async function QuotePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("quote");

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-center text-4xl font-bold text-foreground">{t("title")}</h1>
      <p className="mx-auto mt-3 max-w-prose text-center text-lg text-muted-foreground">
        {t("subtitle")}
      </p>
      <div className="mt-10">
        <QuoteForm />
      </div>
    </div>
  );
}
