import { createFileRoute } from "@tanstack/react-router";
import { CaregiverLandingPage } from "@/components/site/CaregiverLandingPage";
import { findCaregiverLanding, type CaregiverLanding } from "@/lib/caregiver-landing-data";

const BASE_URL = "https://meramate.lovable.app";

export function buildCaregiverHead(slug: string) {
  const data = findCaregiverLanding(slug);
  if (!data) return { meta: [{ title: "Service — Mera Mate" }] };
  const url = `${BASE_URL}/${data.slug}`;
  return {
    meta: [
      { title: data.metaTitle },
      { name: "description", content: data.metaDescription },
      { name: "keywords", content: data.keywords },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { name: "geo.region", content: "IN" },
      { property: "og:title", content: data.metaTitle },
      { property: "og:description", content: data.metaDescription },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Mera Mate" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:image", content: data.heroImage },
      { property: "og:image:alt", content: `${data.serviceName} at home with Mera Mate` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: data.metaTitle },
      { name: "twitter:description", content: data.metaDescription },
      { name: "twitter:image", content: data.heroImage },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: data.serviceName,
          description: data.metaDescription,
          provider: {
            "@type": "Organization",
            name: "Mera Mate",
            telephone: "+91-70000-62726",
            areaServed: "IN",
          },
          areaServed: ["Delhi", "Noida", "Gurgaon", "Greater Noida", "Faridabad", "Ghaziabad"].map((c) => ({
            "@type": "City",
            name: c,
          })),
          serviceType: data.serviceName,
          image: data.heroImage,
          offers: {
            "@type": "Offer",
            priceCurrency: "INR",
            price: data.startingPrice,
            availability: "https://schema.org/InStock",
          },
          aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "1284" },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: data.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${BASE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Services", item: `${BASE_URL}/services` },
            { "@type": "ListItem", position: 3, name: data.serviceName, item: url },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Mera Mate",
          image: data.heroImage,
          telephone: "+91-70000-62726",
          address: {
            "@type": "PostalAddress",
            addressRegion: "Delhi NCR",
            addressCountry: "IN",
          },
          priceRange: "₹₹",
          aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "1284" },
        }),
      },
    ],
  };
}

export function renderCaregiverLanding(slug: string) {
  const data = findCaregiverLanding(slug);
  if (!data) return <div className="p-12 text-center">Service not found.</div>;
  return <CaregiverLandingPage data={data as CaregiverLanding} />;
}

// Re-export for convenience
export { createFileRoute };
