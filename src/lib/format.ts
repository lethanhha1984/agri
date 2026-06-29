export function formatVnd(amount: number, locale: string) {
  return new Intl.NumberFormat(locale === "en" ? "en-US" : "vi-VN").format(
    amount
  );
}
