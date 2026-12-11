import { createFileRoute } from "@tanstack/react-router";
import Gallery from "@/components/souro/Gallery";
import PageShell from "@/components/souro/PageShell";
import { useLang } from "@/components/souro/i18n";
import { strings } from "@/components/souro/translations";
import { pageHead, breadcrumbSchema, jsonLd } from "@/components/souro/seo";
import { listGalleryPhotos, listInstagramPhotos } from "@/lib/server-fns";
import "@/components/souro/souro.css";

export const Route = createFileRoute("/gallery")({
  loader: async () => {
    const [instagram, uploaded] = await Promise.all([listInstagramPhotos(), listGalleryPhotos()]);
    return [...instagram, ...uploaded];
  },
  head: () =>
    pageHead({
      title: "Φωτογραφίες — ΣΟΥΡΟ…ΤΥΡΙ | Τα πιάτα και το μαγαζί",
      description:
        "Φωτογραφίες από τα πιάτα και τον χώρο του ΣΟΥΡΟ…ΤΥΡΙ, μεζεδοπωλείο στη Λεωφόρο Κνωσού 180, Ηράκλειο. Μεζέδες, κρασί και παρέα, σε φιλικό και παρεΐστικο περιβάλλον.",
      path: "/gallery",
      scripts: [
        jsonLd(
          breadcrumbSchema([
            { name: "Αρχική", path: "/" },
            { name: "Φωτογραφίες", path: "/gallery" },
          ])
        ),
      ],
    }),
  component: GalleryPage,
});

function GalleryPage() {
  const photos = Route.useLoaderData();
  const { lang } = useLang();
  const s = strings(lang);

  return (
    <PageShell title={s.galleryTitle} lede={s.galleryLede} wide>
      <Gallery photos={photos} showHeading={false} />
    </PageShell>
  );
}