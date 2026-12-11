import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import OpenStatus from "./OpenStatus";
import { useLang } from "./i18n";
import { strings } from "./translations";

const ADDRESS = "Λεωφόρος Κνωσού 180, Ηράκλειο 71306";
const DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS)}`;

/** Ο χάρτης με το μαγαζί, τα στοιχεία επικοινωνίας και τις οδηγίες πλοήγησης. */
export default function AddressMap() {
  const { lang } = useLang();
  const s = strings(lang);
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed&hl=${lang}`;

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="overflow-hidden rounded-2xl border border-[var(--yellow)]/30 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)]">
        <iframe
          title={s.mapTitle}
          src={mapSrc}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="h-[300px] w-full border-0 md:h-[420px]"
        />
      </div>

      <div className="mt-6 flex flex-col items-center gap-2 text-center text-[13px] leading-relaxed text-[var(--cream)]/90 md:text-sm">
        <span className="flex max-w-full items-start justify-center gap-2">
          <MapPin className="mt-[3px] h-4 w-4 shrink-0 text-[var(--yellow)]" />
          <span className="[text-wrap:balance]">{s.addressLine}</span>
        </span>
        <a href="tel:2814010900" className="flex max-w-full items-start justify-center gap-2 transition hover:text-[var(--yellow)]">
          <Phone className="mt-[3px] h-4 w-4 shrink-0 text-[var(--yellow)]" />
          <span>2814 010900</span>
        </a>
        <span className="flex max-w-full items-start justify-center gap-2">
          <Clock className="mt-[3px] h-4 w-4 shrink-0 text-[var(--yellow)]" />
          <span className="[text-wrap:balance]">{s.hours}</span>
        </span>
        <OpenStatus className="mt-1" />
      </div>

      <div className="mt-7 text-center">
        <a
          href={DIRECTIONS}
          target="_blank"
          rel="noreferrer"
          className="souro-display inline-flex max-w-full items-center justify-center gap-2 rounded-full border border-[var(--yellow)] bg-[var(--yellow)] px-5 py-3 text-center text-sm uppercase leading-relaxed tracking-[0.12em] text-[var(--ink)] transition hover:bg-transparent hover:text-[var(--yellow)] sm:px-7 sm:text-base sm:tracking-[0.16em]"
        >
          <Navigation className="h-4 w-4 shrink-0" />
          {s.directions}
        </a>
      </div>
    </div>
  );
}