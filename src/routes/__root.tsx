import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ErrorComponentProps } from "@tanstack/react-router";
import { SITE, OPENING_HOURS_LD } from "@/lib/site";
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
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader } from "@/components/marketing/SiteHeader";
import { SiteFooter } from "@/components/marketing/SiteFooter";
import { StickyMobileBar } from "@/components/marketing/StickyMobileBar";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl font-bold text-forest">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-forest-foreground transition-colors hover:bg-forest/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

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
    "Veteran-owned chiropractic care in Roswell, GA. Mon–Thurs 8:00am–1:00pm & 3:00pm–6:00pm, Fri 8:00am–1:00pm, Saturday by appointment only, Sunday closed.",
  sameAs: [SITE.social.instagram, SITE.social.facebook, SITE.social.linkedin],
  hasMap: SITE.mapsLink,
  image: "https://www.semper-chiropractic.com/og-cover.jpg",
  telephone: "+1-678-226-1333",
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
    jobTitle: "Doctor of Chiropractic",
    alumniOf: "Life University",
    hasCredential: [
      { "@type": "EducationalOccupationalCredential", name: "Doctor of Chiropractic (DC)", credentialCategory: "degree" },
      { "@type": "EducationalOccupationalCredential", name: "Certified Chiropractic Sports Physician (CCSP)", credentialCategory: "certification" },
      { "@type": "EducationalOccupationalCredential", name: "Webster Technique Certified (ICPA)", credentialCategory: "certification" },
    ],
  },
  openingHoursSpecification: OPENING_HOURS_LD,
  email: SITE.email,
};

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Semper Chiropractic — Veteran-Owned Chiropractor in Roswell, GA" },
      {
        name: "description",
        content:
          "Precision chiropractic care for Roswell families, athletes, and active adults. Veteran-owned. Book your new patient exam today.",
      },
      { name: "theme-color", content: "#0A3D2A" },
      { property: "og:site_name", content: "Semper Chiropractic" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "Semper Chiropractic — Veteran-Owned Chiropractor in Roswell, GA" },
      { name: "twitter:title", content: "Semper Chiropractic — Veteran-Owned Chiropractor in Roswell, GA" },
      {
        property: "og:description",
        content:
          "Precision chiropractic care for Roswell families, athletes, and active adults. Veteran-owned.",
      },
      {
        name: "twitter:description",
        content:
          "Precision chiropractic care for Roswell families, athletes, and active adults. Veteran-owned.",
      },

    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "preconnect", href: "https://api.fontshare.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://api.fontshare.com/v2/css?f[]=satoshi@900,700,500,400&display=swap",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Inter:wght@400;500;600;700&display=swap",
      },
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
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('theme')==='light'){document.documentElement.classList.add('light');}}catch(e){}",
          }}
        />
        <HeadContent />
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

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-screen flex-col pb-[calc(5rem+env(safe-area-inset-bottom))] md:pb-0">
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
