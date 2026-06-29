import { getTranslations, setRequestLocale } from "next-intl/server";
import { ShieldCheck, Leaf, Award } from "lucide-react";

const icons = [ShieldCheck, Leaf, Award];

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");
  const values = t.raw("values") as { title: string; desc: string }[];

  const milestones = [
    { year: "2013", vi: "Thành lập trang trại đầu tiên tại Sóc Trăng", en: "First farm established in Soc Trang" },
    { year: "2017", vi: "Đạt chứng nhận VietGAP cho toàn bộ vùng trồng", en: "VietGAP certification achieved for all growing regions" },
    { year: "2020", vi: "Mở rộng liên kết hơn 30 nông trại trên cả nước", en: "Expanded partnership network to 30+ farms nationwide" },
    { year: "2024", vi: "Xuất khẩu sang 8 thị trường quốc tế", en: "Exporting to 8 international markets" },
  ];
  const milestoneKey = locale === "en" ? "en" : "vi";

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <h1 className="text-4xl font-bold text-foreground">{t("title")}</h1>
      <p className="mt-4 text-lg text-muted-foreground">{t("intro")}</p>

      <div className="mt-10 rounded-card border border-border bg-surface p-8">
        <h2 className="text-2xl font-bold text-foreground">{t("missionTitle")}</h2>
        <p className="mt-3 text-muted-foreground">{t("mission")}</p>
      </div>

      <h2 className="mt-14 text-2xl font-bold text-foreground">{t("valuesTitle")}</h2>
      <div className="mt-6 grid gap-6 sm:grid-cols-3">
        {values.map((value, i) => {
          const Icon = icons[i];
          return (
            <div key={value.title} className="rounded-card border border-border p-6">
              <Icon size={26} className="text-primary" aria-hidden="true" />
              <h3 className="mt-3 font-semibold text-foreground">{value.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{value.desc}</p>
            </div>
          );
        })}
      </div>

      <h2 className="mt-14 text-2xl font-bold text-foreground">{t("timelineTitle")}</h2>
      <ol className="mt-6 space-y-6 border-l-2 border-border pl-6">
        {milestones.map((m) => (
          <li key={m.year} className="relative">
            <span className="absolute -left-[31px] top-1 h-3 w-3 rounded-full bg-primary" aria-hidden="true" />
            <div className="font-heading text-lg font-bold text-primary">{m.year}</div>
            <p className="text-muted-foreground">{m[milestoneKey]}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
