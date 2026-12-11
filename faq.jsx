import { createFileRoute, Link } from "@tanstack/react-router";
import PageShell from "@/components/souro/PageShell";
import { useLang } from "@/components/souro/i18n";
import { faq } from "@/components/souro/faqContent";
import { strings } from "@/components/souro/translations";
import { pageHead, breadcrumbSchema, faqSchema, jsonLd } from "@/components/souro/seo";
import "@/components/souro/souro.css";

export const Route = createFileRoute("/faq")({
  head: () =>
    pageHead({
      title: "Συχνές ερωτήσεις — ΣΟΥΡΟ…ΤΥΡΙ | Κρατήσεις, take away και εκδηλώσεις",
      description:
        "Κρατήσεις, take away χωρίς delivery, ωράριο Δευτέρα έως Σάββατο 13:30–23:30 και εκδηλώσεις έως 90 άτομα στο μεζεδοπωλείο ΣΟΥΡΟ…ΤΥΡΙ, Λεωφόρος Κνωσού 180, Ηράκλειο.",
      path: "/faq",
      scripts: [
        jsonLd(
          faqSchema(
            faq("el").items.map((item) => ({ question: item.q, answer: item.a }))
          )
        ),
        jsonLd(breadcrumbSchema([
          { name: "Αρχική", path: "/" },
          { name: "Συχνές ερωτήσεις", path: "/faq" },
        ])),
      ],
    }),
  component: FaqPage,
});

function FaqPage() {
  const { lang } = useLang();
  const t = faq(lang);
  const s = strings(lang);

  return (
    <PageShell title={t.title} lede={t.lede}>
      <article className="space-y-7">
        {t.items.map((item) => (
          <section key={item.q}>
            <h2 className="souro-display text-[15px] uppercase leading-snug tracking-[0.1em] text-[var(--yellow)] sm:text-base">
              {item.q}
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-[var(--cream)]/85 sm:text-base">{item.a}</p>
          </section>
        ))}
      </article>
      <p className="mt-10 text-center">
        <Link
          to="/contact"
          className="souro-display inline-flex max-w-[92vw] items-center justify-center rounded-full border border-[var(--yellow)] px-6 py-3 text-center text-[12px] uppercase tracking-[0.2em] text-[var(--yellow)] transition hover:bg-[var(--yellow)] hover:text-[var(--ink)] sm:text-sm"
        >
          {s.contactNav}
        </Link>
      </p>
    </PageShell>
  );
}