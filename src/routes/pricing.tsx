import { createFileRoute, Link } from "@tanstack/react-router";
import { BANNERS } from "@/lib/banners";
import { Check } from "lucide-react";
import { SERVICES } from "@/lib/services-data";
import { PageHero, Section, Eyebrow } from "@/components/site/Section";
import { CTABanner } from "@/components/site/CTABanner";
import { SEOContent } from "@/components/site/SEOContent";
import { PRICING_SEO } from "@/lib/seo-copy";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — Transparent rates for Indian home healthcare | Mera Mate" },
      { name: "description", content: "Flat-rate, transparent pricing across all Mera Mate services. Ayushman Bharat, CGHS, ECHS, and corporate health plans eligible. No surge pricing." },
      { property: "og:title", content: "Mera Mate pricing" },
      { property: "og:description", content: "Flat-rate. Transparent. Ayushman Bharat, CGHS, ECHS and corporate insurance accepted." },
      { property: "og:url", content: "/pricing" },
    ],
    links: [{ rel: "canonical", href: "/pricing" }],
  }),
  component: PricingPage,
});

function PricingPage() {
  return (
    <>
      <PageHero image={BANNERS.pricing} eyebrow="Transparent pricing" title="No surge pricing. Ever." lead="Flat-rate per-service pricing across India. Public-holiday loading shown upfront. Ayushman Bharat, CGHS, ECHS, and corporate health plans claimable." />

      <Section className="mt-16">
        <div className="rounded-3xl bg-card border border-border/60 overflow-hidden shadow-soft overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm sm:text-base">
            <thead>
              <tr className="bg-gradient-soft border-b border-border">
                <th className="p-5 font-display font-semibold">Service</th>
                <th className="p-5 font-display font-semibold">Specialisation</th>
                <th className="p-5 font-display font-semibold">Duration</th>
                <th className="p-5 font-display font-semibold text-right">From (INR)</th>
              </tr>
            </thead>
            <tbody>
              {SERVICES.flatMap((s) =>
                s.subs.map((sub, i) => (
                  <tr key={s.slug + sub.slug} className="border-b border-border/60 hover:bg-secondary/40 transition-smooth">
                    {i === 0 && (
                      <td rowSpan={s.subs.length} className="p-5 align-top border-r border-border/60 bg-secondary/30">
                        <Link to="/services/$service" params={{ service: s.slug }} className="font-semibold hover:text-accent">{s.name}</Link>
                        <div className="text-xs text-muted-foreground mt-1">{s.tagline}</div>
                      </td>
                    )}
                    <td className="p-5">
                      <Link to="/services/$service/$sub" params={{ service: s.slug, sub: sub.slug }} className="font-medium hover:text-accent">{sub.title}</Link>
                      <div className="text-xs text-muted-foreground mt-1 line-clamp-1">{sub.tagline}</div>
                    </td>
                    <td className="p-5 text-muted-foreground">{sub.duration}</td>
                    <td className="p-5 text-right font-display text-xl font-bold text-primary">₹{sub.priceFrom}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-10 grid md:grid-cols-3 gap-5">
          {[
            { t: "Ayushman Bharat beneficiaries", d: "Direct invoicing to plan managers or self-managed participants at published rate card." },
            { t: "Corporate Wellness", d: "Up to 5 allied-health visits annually under partnered employer wellness programs." },
            { t: "Home Care Package", d: "Levels 1–4 accepted. We bill your approved provider directly." },
          ].map((c) => (
            <div key={c.t} className="rounded-2xl bg-gradient-card border border-border/60 p-6 shadow-soft">
              <Check className="h-5 w-5 text-accent" />
              <div className="mt-3 font-display text-lg font-semibold">{c.t}</div>
              <div className="mt-2 text-sm text-muted-foreground leading-relaxed">{c.d}</div>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl bg-secondary/60 p-6 text-sm text-muted-foreground">
          <strong className="text-foreground">Loadings:</strong> Weekend +15%, after-hours (8pm–6am) +25%, public holidays +50%. All loadings calculated and disclosed before you confirm the booking. GST inclusive where applicable.
        </div>
      </Section>

      <SEOContent {...PRICING_SEO} />

      <CTABanner />
      <div className="h-20" />
    </>
  );
}
