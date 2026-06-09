import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet, Link, createRootRouteWithContext, useRouter, HeadContent, Scripts,
} from "@tanstack/react-router";
import appCss from "../styles.css?url";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Toaster } from "@/components/ui/sonner";
import { ChatWidget } from "@/components/site/ChatWidget";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <div className="font-display text-8xl font-bold text-primary">404</div>
        <h1 className="mt-4 font-display text-2xl font-bold">Page not found</h1>
        <p className="mt-2 text-muted-foreground">This page wandered off — let's get you home.</p>
        <Link to="/" className="mt-6 inline-flex rounded-full bg-gradient-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground shadow-soft hover:shadow-glow transition-smooth">Go home</Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-2xl font-bold">Something went wrong</h1>
        <p className="mt-2 text-sm text-muted-foreground">Please try again or head home.</p>
        <div className="mt-6 flex justify-center gap-2">
          <button onClick={() => { router.invalidate(); reset(); }} className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground">Try again</button>
          <a href="/" className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold">Go home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Mera Mate — On-demand healthcare across India" },
      { name: "description", content: "Book council-registered physiotherapists, dietitians, nutritionists, caregivers, patient attendants and elder-care specialists. GPS-tracked, OTP-verified, Insurance-ready." },
      { name: "author", content: "Mera Mate" },
      { name: "theme-color", content: "#1f3b2c" },
      { property: "og:site_name", content: "Mera Mate" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_AU" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@MeraMateAU" },
      { property: "og:title", content: "Mera Mate — On-demand healthcare across India" },
      { name: "twitter:title", content: "Mera Mate — On-demand healthcare across India" },
      { property: "og:description", content: "Book council-registered physiotherapists, dietitians, nutritionists, caregivers, patient attendants and elder-care specialists. GPS-tracked, OTP-verified, Insurance-ready." },
      { name: "twitter:description", content: "Book council-registered physiotherapists, dietitians, nutritionists, caregivers, patient attendants and elder-care specialists. GPS-tracked, OTP-verified, Insurance-ready." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/eca792b5-0483-42cf-a5f4-f922687150da/id-preview-2ce57da5--64b3ba5b-2254-4d84-bdc0-c3904e542d0e.lovable.app-1779095054031.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/eca792b5-0483-42cf-a5f4-f922687150da/id-preview-2ce57da5--64b3ba5b-2254-4d84-bdc0-c3904e542d0e.lovable.app-1779095054031.png" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700;9..144,800&family=Inter:wght@300;400;500;600;700;800&display=swap" },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Mera Mate",
          url: "https://meramate.in",
          areaServed: "IN",
          description: "On-demand healthcare marketplace connecting Indians with verified physiotherapists, dietitians, nutritionists, caregivers, patient attendants and elder-care specialists.",
          address: { "@type": "PostalAddress", streetAddress: "Level 8, Statesman House, Barakhamba Road, Connaught Place", addressLocality: "New Delhi", addressRegion: "DL", postalCode: "110001", addressCountry: "IN" },
          contactPoint: { "@type": "ContactPoint", telephone: "+91-70000-62726", contactType: "customer service", areaServed: "IN", availableLanguage: ["English"] },
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
      <Toaster />
      <ChatWidget />
    </QueryClientProvider>
  );
}
