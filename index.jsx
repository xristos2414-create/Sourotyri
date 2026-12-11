import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, MapPin } from "lucide-react";
import AmbientBackdrop from "@/components/souro/AmbientBackdrop";
import BrandEmblem from "@/components/souro/BrandEmblem";
import LanguageSwitcher from "@/components/souro/LanguageSwitcher";
import OpenStatus from "@/components/souro/OpenStatus";
import PageLinks from "@/components/souro/PageLinks";
import TileBand from "@/components/souro/TileBand";
import { useLang } from "@/components/souro/i18n";
import { strings } from "@/components/souro/translations";
import { pageHead, restaurantSchema, jsonLd } from "@/components/souro/seo";
import "@/components/souro/souro.css";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: "ΣΟΥΡΟ…ΤΥΡΙ — Μεζεδοπωλείο στο Ηράκλειο | Μεζέδες, Κρασί, Καλή Παρέα",
      description:
        "Εναλλακτικό μεζεδοπωλείο στη Λεωφόρο Κνωσού 180, Ηράκλειο. Χειροποίητοι μεζέδες, κρασί και καλή παρέα, Δευτέρα έως Σάββατο 13:30 με 23:30. Τηλέφωνο 2814 010900.",
      path: "/",
      scripts: [jsonLd(restaurantSchema())],
    }),
  component: HomeScreen,
});

function HomeScreen() {
  const { lang } = useLang();
  const s = strings(lang);

  return (
    <main className="souro w-full">
      <section className="relative h-[100svh] min-h-[540px] w-full overflow-hidden">
        <AmbientBackdrop />
        <div aria-hidden="true" className="souro-scrim absolute inset-0" />
        <div aria-hidden="true" className="souro-grain pointer-events-none absolute inset-0" />

        <div className="relative z-10 flex h-full flex-col items-center overflow-y-auto px-6 pb-[82px] pt-5 md:pb-[94px]">
          <LanguageSwitcher />

          <div className="flex w-full flex-1 flex-col items-center justify-center py-5 sm:py-6">
            <h1 className="sr-only">
              ΣΟΥΡΟ…ΤΥΡΙ — Εναλλακτικό μεζεδοπωλείο στο Ηράκλειο Κρήτης, Λεωφόρος Κνωσού 180
            </h1>
            <BrandEmblem />
            <Link
              to="/menu"
              className="souro-display mt-8 max-w-full rounded-full border border-[var(--yellow)] bg-[var(--yellow)] px-5 py-3 text-center text-base uppercase tracking-[0.14em] text-[var(--ink)] transition hover:bg-transparent hover:text-[var(--yellow)] sm:px-8 sm:text-lg sm:tracking-[0.2em]"
            >
              {s.menuCta}
            </Link>
          </div>

          <address className="flex max-w-[92vw] flex-col items-center gap-1.5 text-center text-[13px] not-italic leading-snug text-[var(--cream)]/90 sm:text-[15px]">
            <span className="flex max-w-full items-start justify-center gap-2">
              <MapPin className="mt-[3px] h-4 w-4 shrink-0 text-[var(--yellow)]" />
              <span className="[text-wrap:balance]">
                {s.addressLine} ·{" "}
                <a
                  href="tel:+302814010900"
                  className="underline decoration-[var(--yellow)]/50 underline-offset-2 transition hover:text-[var(--yellow)]"
                >
                  2814 010900
                </a>
              </span>
            </span>
            <span className="flex max-w-full items-start justify-center gap-2">
              <Clock className="mt-[3px] h-4 w-4 shrink-0 text-[var(--yellow)]" />
              <span className="[text-wrap:balance]">{s.hours}</span>
            </span>
            <OpenStatus className="mt-1" />
          </address>

          <Link
            to="/location"
            className="souro-display mt-3 max-w-[92vw] text-center text-[11px] uppercase leading-relaxed tracking-[0.16em] text-[var(--cream)]/70 underline decoration-[var(--yellow)]/50 underline-offset-4 transition hover:text-[var(--yellow)] sm:text-[12px] sm:tracking-[0.24em] md:text-[13px] md:tracking-[0.28em]"
          >
            {s.findOnMap}
          </Link>

          <PageLinks className="mt-4" />
        </div>

        <div className="absolute inset-x-0 bottom-0 z-10 overflow-hidden border-t border-black/20">
          <TileBand />
        </div>
      </section>
    </main>
  );
}