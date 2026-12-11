import { createFileRoute, Link } from "@tanstack/react-router";
import PageShell from "@/components/souro/PageShell";
import { useLang } from "@/components/souro/i18n";
import { pages } from "@/components/souro/pagesContent";
import { strings } from "@/components/souro/translations";
import { pageHead, breadcrumbSchema, jsonLd } from "@/components/souro/seo";
import "@/components/souro/souro.css";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      title: "Σχετικά με εμάς — ΣΟΥΡΟ…ΤΥΡΙ | Μεζεδοπωλείο στο Ηράκλειο Κρήτης",
      description:
        "Ποιοι είμαστε: το ΣΟΥΡΟ…ΤΥΡΙ είναι εναλλακτικό μεζεδοπωλείο στη Λεωφόρο Κνωσού 180 στο Ηράκλειο. Σπιτικά φαγητά, γρήγορη και φιλική εξυπηρέτηση, προσιτές τιμές και εκδηλώσεις έως 90 άτομα.",
      path: "/about",
      scripts: [
        jsonLd(breadcrumbSchema([
          { name: "Αρχική", path: "/" },
          { name: "Σχετικά με εμάς", path: "/about" },
        ])),
      ],
    }),
  component: AboutPage,
});

function AboutPage() {
  const { lang } = useLang();
  const t = pages(lang).about;
  const s = strings(lang);

  return (
    <PageShell title={t.title} lede={t.lede}>
      <article className="space-y-5 text-[15px] leading-relaxed text-[var(--cream)]/85 sm:text-base">
        {t.paragraphs.map((text, i) => (
          <p key={i}>{text}</p>
        ))}
      </article>
      <p className="mt-10 text-center">
        <Link
          to="/menu"
          className="souro-display inline-flex max-w-[92vw] items-center justify-center rounded-full border border-[var(--yellow)] px-6 py-3 text-center text-[12px] uppercase tracking-[0.2em] text-[var(--yellow)] transition hover:bg-[var(--yellow)] hover:text-[var(--ink)] sm:text-sm"
        >
          {s.menuCta}
        </Link>
      </p>
    </PageShell>
  );
}