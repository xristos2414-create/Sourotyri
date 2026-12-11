import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, MapPin, Phone } from "lucide-react";
import PageShell from "@/components/souro/PageShell";
import { useLang } from "@/components/souro/i18n";
import { pages } from "@/components/souro/pagesContent";
import { strings } from "@/components/souro/translations";
import { PHONE_E164, pageHead, breadcrumbSchema, jsonLd } from "@/components/souro/seo";
import "@/components/souro/souro.css";

const ADDRESS_LINE = "Λεωφόρος Κνωσού 180, Ηράκλειο 71306";
const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS_LINE)}`;

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead({
      title: "Επικοινωνία — ΣΟΥΡΟ…ΤΥΡΙ | Τηλέφωνο, διεύθυνση και ωράριο",
      description:
        "Επικοινωνήστε με το ΣΟΥΡΟ…ΤΥΡΙ: τηλέφωνο 2814 010900, Λεωφόρος Κνωσού 180, Ηράκλειο 71306, ωράριο Δευτέρα έως Σάββατο 13:30 με 23:30. Κρατήσεις τηλεφωνικά.",
      path: "/contact",
      scripts: [
        jsonLd(breadcrumbSchema([
          { name: "Αρχική", path: "/" },
          { name: "Επικοινωνία", path: "/contact" },
        ])),
      ],
    }),
  component: ContactPage,
});

function ContactPage() {
  const { lang } = useLang();
  const t = pages(lang).contact;
  const s = strings(lang);

  const rows = [
    {
      Icon: Phone,
      label: t.phoneLabel,
      value: "2814 010900",
      href: `tel:${PHONE_E164}`,
      cta: t.callCta,
    },
    {
      Icon: MapPin,
      label: t.addressLabel,
      value: s.addressLine,
      href: MAP_URL,
      cta: t.directionsCta,
    },
    { Icon: Clock, label: t.hoursLabel, value: s.hours },
  ];

  return (
    <PageShell title={t.title} lede={t.lede}>
      <ul className="divide-y divide-[var(--cream)]/12 border-y border-[var(--cream)]/12">
        {rows.map(({ Icon, label, value, href, cta }) => (
          <li key={label} className="flex flex-col gap-2 py-6 sm:flex-row sm:items-center sm:gap-5">
            <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-[var(--yellow)]" />
            <div className="min-w-0 flex-1">
              <p className="souro-display text-[11px] uppercase tracking-[0.28em] text-[var(--cream)]/55">
                {label}
              </p>
              {href ? (
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  className="mt-1 block text-[16px] text-[var(--cream)] transition hover:text-[var(--yellow)] sm:text-lg"
                >
                  {value}
                </a>
              ) : (
                <p className="mt-1 text-[16px] text-[var(--cream)] sm:text-lg">{value}</p>
              )}
            </div>
            {cta && (
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                className="souro-display inline-flex w-fit items-center justify-center text-[10px] uppercase tracking-[0.16em] text-[var(--cream)]/55 underline decoration-[var(--yellow)]/40 underline-offset-4 transition hover:text-[var(--yellow)]"
              >
                {cta}
              </a>
            )}
          </li>
        ))}
      </ul>
      <p className="mt-8 text-center text-sm leading-relaxed text-[var(--cream)]/70">{t.reserveNote}</p>
      <p className="mt-8 text-center">
        <Link
          to="/location"
          className="souro-display inline-flex items-center justify-center gap-2 text-[12px] uppercase tracking-[0.18em] text-[var(--cream)]/70 transition hover:text-[var(--yellow)] sm:text-sm"
        >
          {s.findOnMap}
          <MapPin className="h-4 w-4 shrink-0" />
        </Link>
      </p>
    </PageShell>
  );
}