import { createFileRoute, Link } from "@tanstack/react-router";
import { UtensilsCrossed } from "lucide-react";
import AddressMap from "@/components/souro/AddressMap";
import BackToHome from "@/components/souro/BackToHome";
import LanguageSwitcher from "@/components/souro/LanguageSwitcher";
import SocialLinks from "@/components/souro/SocialLinks";
import TileBand from "@/components/souro/TileBand";
import { useLang } from "@/components/souro/i18n";
import { strings } from "@/components/souro/translations";
import { pageHead, breadcrumbSchema, jsonLd } from "@/components/souro/seo";
import "@/components/souro/souro.css";

export const Route = createFileRoute("/location")({
  head: () =>
    pageHead({
      title: "Βρείτε μας — ΣΟΥΡΟ…ΤΥΡΙ | Λεωφόρος Κνωσού 180, Ηράκλειο",
      description:
        "Πού θα μας βρείτε: Λεωφόρος Κνωσού 180, Ηράκλειο 71306, τηλ. 2814 010900. Χάρτης, ωράριο Δευτέρα έως Σάββατο 13:30 με 23:30 και οδηγίες πλοήγησης.",
      path: "/location",
      scripts: [
        jsonLd(breadcrumbSchema([
          { name: "Αρχική", path: "/" },
          { name: "Βρείτε μας", path: "/location" },
        ])),
      ],
    }),
  component: LocationPage,
});

function LocationPage() {
  const { lang } = useLang();
  const s = strings(lang);

  return (
    <div className="souro min-h-screen">
      <div className="overflow-hidden"><TileBand /></div>
      <header className="mx-auto max-w-3xl px-6 pb-8 pt-8 text-center">
        <BackToHome />
        <LanguageSwitcher className="mt-3" />
        <h1 className="souro-display mx-auto mt-3 max-w-[18ch] text-[30px] font-normal uppercase leading-tight tracking-wide text-[var(--yellow)] [text-wrap:balance] sm:max-w-none sm:text-4xl md:text-5xl">
          {s.locationTitle}
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[var(--cream)]/80">
          {s.locationIntro}
        </p>
      </header>
      <main className="px-6 pb-16">
        <AddressMap />
        <p className="mt-10 text-center">
          <Link to="/menu" className="souro-display inline-flex max-w-[92vw] items-center justify-center gap-2 text-center text-[12px] uppercase leading-relaxed tracking-[0.16em] text-[var(--cream)]/70 transition hover:text-[var(--yellow)] sm:text-sm sm:tracking-[0.25em]">
            {s.viewMenu}
            <UtensilsCrossed className="h-4 w-4 shrink-0" />
          </Link>
        </p>
      </main>
      <SocialLinks />
      <div className="overflow-hidden"><TileBand /></div>
    </div>
  );
}