import { createFileRoute, Link } from "@tanstack/react-router";
import { Map as MapIcon } from "lucide-react";
import BackToHome from "@/components/souro/BackToHome";
import LanguageSwitcher from "@/components/souro/LanguageSwitcher";
import MenuNav from "@/components/souro/MenuNav";
import MenuSection from "@/components/souro/MenuSection";
import SocialLinks from "@/components/souro/SocialLinks";
import TileBand from "@/components/souro/TileBand";
import { FOOD, DRINKS } from "@/components/souro/menuData";
import { useLang } from "@/components/souro/i18n";
import { strings } from "@/components/souro/translations";
import { pageHead, breadcrumbSchema, jsonLd } from "@/components/souro/seo";
import menuSchema from "@/components/souro/menuSchema";
import "@/components/souro/souro.css";

export const Route = createFileRoute("/menu")({
  head: () =>
    pageHead({
      title: "Μενού & Τιμές — ΣΟΥΡΟ…ΤΥΡΙ | Μεζεδοπωλείο στο Ηράκλειο",
      description:
        "Το πλήρες μενού του ΣΟΥΡΟ…ΤΥΡΙ με τιμές: σαλάτες, ορεκτικά, μαγειρευτά, κρεατικά, κρασιά, μπίρες και ποτά. Λεωφόρος Κνωσού 180, Ηράκλειο, τηλ. 2814 010900.",
      path: "/menu",
      scripts: [
        jsonLd(menuSchema()),
        jsonLd(breadcrumbSchema([
          { name: "Αρχική", path: "/" },
          { name: "Μενού", path: "/menu" },
        ])),
      ],
    }),
  component: MenuPage,
});

function MenuPage() {
  const { lang } = useLang();
  const s = strings(lang);

  return (
    <div className="souro min-h-screen">
      <div className="overflow-hidden"><TileBand /></div>
      <header className="mx-auto max-w-5xl px-6 pb-8 pt-8 text-center">
        <BackToHome />
        <LanguageSwitcher className="mt-3" />
        <h1 className="souro-display mx-auto mt-3 max-w-[16ch] text-[26px] font-normal uppercase leading-tight tracking-wide text-[var(--yellow)] [text-wrap:balance] sm:max-w-none sm:text-[32px] md:text-5xl">
          {s.menuTitle}
        </h1>
        <Link to="/location" className="souro-display mt-4 inline-flex max-w-[92vw] items-center justify-center gap-2 text-center text-[12px] uppercase leading-relaxed tracking-[0.16em] text-[var(--cream)]/70 transition hover:text-[var(--yellow)] sm:text-sm sm:tracking-[0.25em]">
          {s.findOnMap}
          <MapIcon className="h-4 w-4 shrink-0" />
        </Link>
        <MenuNav />
      </header>
      <main className="mx-auto grid max-w-5xl gap-x-14 px-6 pb-16 md:grid-cols-2">
        <div>{FOOD.map((s) => <MenuSection key={s.title} section={s} />)}</div>
        <div>
          <h2 className="souro-display mb-8 text-[30px] font-normal uppercase leading-tight text-[var(--yellow)] md:text-4xl">{s.drinksHeading}</h2>
          {DRINKS.map((s) => <MenuSection key={s.title} section={s} />)}
        </div>
      </main>
      <SocialLinks />
      <div className="overflow-hidden"><TileBand /></div>
    </div>
  );
}