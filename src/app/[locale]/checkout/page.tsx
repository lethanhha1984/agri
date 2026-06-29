import { getTranslations, setRequestLocale } from "next-intl/server";
import CheckoutForm from "@/components/CheckoutForm";

export default async function CheckoutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("checkout");

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold text-foreground">{t("title")}</h1>
      <div className="mt-8">
        <CheckoutForm />
      </div>
    </div>
  );
}
