import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ErrorComponentProps } from "@tanstack/react-router";
import { SITE, OPENING_HOURS_LD } from "@/lib/site";
import { claim } from "@/content/claims";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import interFont from "../assets/fonts/inter-latin-var.woff2?url";
import satoshiBlack from "../assets/fonts/satoshi-900.woff2?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader } from "@/components/marketing/SiteHeader";
import { SiteFooter } from "@/components/marketing/SiteFooter";
import { StickyMobileBar } from "@/components/marketing/StickyMobileBar";
import { NotFoundPage } from "@/components/marketing/NotFoundPage";
import { warnPendingClaims } from "@/content/registry";

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. Please try again or head home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-forest-foreground"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-input bg-background px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-muted"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

const localBusinessLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "MedicalBusiness", "Physician"],
  "@id": "https://www.semper-chiropractic.com/#clinic",
  name: "Semper Chiropractic",
  url: "https://www.semper-chiropractic.com/",
  description:
    `Veteran-owned chiropractic care in Roswell, GA. Hours: ${SITE.hoursRows.map((r) => `${r.days} ${r.value}`).join("; ")}.`,
  sameAs: [SITE.social.instagram, SITE.social.facebook, SITE.social.linkedin],
  hasMap: SITE.mapsLink,
  image: "https://www.semper-chiropractic.com/og-cover.jpg",
  telephone: SITE.phoneE164,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "859 Mimosa Blvd",
    addressLocality: "Roswell",
    addressRegion: "GA",
    postalCode: "30075",
    addressCountry: "US",
  },
  geo: { "@type": "GeoCoordinates", latitude: 34.0232, longitude: -84.3616 },
  areaServed: ["Roswell", "Alpharetta", "Milton", "Atlanta"],
  founder: {
    "@type": "Person",
    "@id": "https://www.semper-chiropractic.com/#dr-scrimo",
    name: "Dr. Thomas Scrimo",
    jobTitle: claim("cred-ld-job"),
    alumniOf: claim("cred-ld-school"),
    hasCredential: [
      { "@type": "EducationalOccupationalCredential", name: claim("cred-ld-dc"), credentialCategory: "degree" },
      { "@type": "EducationalOccupationalCredential", name: claim("cred-ld-ccsp"), credentialCategory: "certification" },
      { "@type": "EducationalOccupationalCredential", name: claim("cred-ld-webster"), credentialCategory: "certification" },
    ],
  },
  openingHoursSpecification: OPENING_HOURS_LD,
  medicalSpecialty: claim("ld-specialty"),
  // Claim "ld-accepting-new-patients" in src/content/claims.ts
  isAcceptingNewPatients: true,
  potentialAction: {
    "@type": "ReserveAction",
    name: "Book New Patient Exam",
    target: {
      "@type": "EntryPoint",
      urlTemplate: SITE.bookUrl,
      actionPlatform: [
        "https://schema.org/DesktopWebPlatform",
        "https://schema.org/MobileWebPlatform",
      ],
    },
    result: { "@type": "Reservation", name: "New patient exam" },
  },
  email: SITE.email,
};

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Semper Chiropractic | Veteran-Owned Chiropractor, Roswell GA" },
      {
        name: "description",
        content: claim("meta-default"),
      },
      { name: "theme-color", content: "#F8F5F0" },
      { property: "og:site_name", content: "Semper Chiropractic" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "Semper Chiropractic — Veteran-Owned Chiropractor in Roswell, GA" },
      { name: "twitter:title", content: "Semper Chiropractic — Veteran-Owned Chiropractor in Roswell, GA" },
      {
        property: "og:description",
        content: claim("meta-default-share"),
      },
      {
        name: "twitter:description",
        content: claim("meta-default-share"),
      },

    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "stylesheet", href: appCss },
      { rel: "preload", as: "font", type: "font/woff2", href: interFont, crossOrigin: "anonymous" },
      { rel: "preload", as: "font", type: "font/woff2", href: satoshiBlack, crossOrigin: "anonymous" },
    ],

    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(localBusinessLd),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundPage,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="light" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('theme')==='dark'){document.documentElement.classList.remove('light');}}catch(e){}",
          }}
        />
        <HeadContent />
        <noscript>
          <style>{".reveal{opacity:1!important;transform:none!important}"}</style>
        </noscript>
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  useEffect(() => {
    warnPendingClaims();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex-1">
          <Outlet />
        </main>
        <SiteFooter />
        <StickyMobileBar />
      </div>
    </QueryClientProvider>
  );
}
