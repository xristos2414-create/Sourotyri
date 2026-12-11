import { HeadContent, Outlet, Scripts, createRootRoute } from "@tanstack/react-router";
import { DefaultCatchBoundary } from "@/components/DefaultCatchBoundary";
import { NotFound } from "@/components/NotFound";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/lib/AuthContext";
import { LanguageProvider } from "@/components/souro/i18n";
import CallBar from "@/components/souro/CallBar";
import GoogleAnalytics from "@/components/souro/GoogleAnalytics";
import IdlePause from "@/components/souro/IdlePause";
import { Base44Scripts } from "base44:document";
import appCss from "@/index.css?url";
import { LOGO } from "@/components/souro/assets";

export const Route = createRootRoute({
  // Per-page <title>/meta come from each route's head(); this is the shared base.
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "ΣΟΥΡΟ…ΤΥΡΙ — Μεζεδοπωλείο στο Ηράκλειο" },
      {
        name: "description",
        content: "Εναλλακτικό μεζεδοπωλείο στο Ηράκλειο: μεζέδες, κρασί και καλή παρέα.",
      },
      { name: "theme-color", content: "#0b0a08" },
      { property: "og:image", content: LOGO },
      { property: "og:image:alt", content: "ΣΟΥΡΟ…ΤΥΡΙ" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: LOGO },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      // Το σήμα του μαγαζιού ως εικονίδιο καρτέλας, αντί για το προεπιλεγμένο της πλατφόρμας.
      { rel: "icon", type: "image/webp", href: LOGO },
      { rel: "apple-touch-icon", href: LOGO },
    ],
  }),
  errorComponent: DefaultCatchBoundary,
  notFoundComponent: () => <NotFound />,
  shellComponent: RootDocument,
  component: RootComponent,
});

function RootComponent() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <Outlet />
        <CallBar />
      </LanguageProvider>
      <GoogleAnalytics />
      <IdlePause />
      <Toaster />
    </AuthProvider>
  );
}

// The document. There is no index.html: the server renders <html> from here.
function RootDocument({ children }) {
  return (
    <html lang="el">
      <head>
        <HeadContent />
      </head>
      {/* data-react-root: the builder's preview bridge looks for #root and falls back to this. */}
      <body data-react-root="true">
        {children}
        <Base44Scripts />
        <Scripts />
      </body>
    </html>
  );
}