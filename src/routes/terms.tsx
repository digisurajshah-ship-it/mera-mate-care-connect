import { createFileRoute } from "@tanstack/react-router";
import { BANNERS } from "@/lib/banners";
import { PageHero, Section } from "@/components/site/Section";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service — Mera Mate" },
      { name: "description", content: "The terms governing your use of the Mera Mate platform and services in India." },
      { property: "og:title", content: "Terms of Service — Mera Mate" },
      { property: "og:description", content: "Terms governing the use of the Mera Mate platform in India." },
      { property: "og:url", content: "/terms" },
    ],
    links: [{ rel: "canonical", href: "/terms" }],
  }),
  component: () => (
    <>
      <PageHero image={BANNERS.terms} eyebrow="Last updated May 2026" title="Terms of Service" lead="The agreement between you and Mera Mate." />
      <Section className="mt-16 max-w-3xl mx-auto text-foreground/85 leading-relaxed space-y-6">
        <p>These Terms govern your access to and use of the Mera Mate platform operated by Mera Mate Pvt Ltd. By creating an account or booking a service you agree to be bound by these terms.</p>
        <h2 className="font-display text-2xl font-bold mt-10">The Mera Mate marketplace</h2>
        <p>Mera Mate operates a technology platform that connects patients with independent, verified Indian healthcare professionals. Mera Mate is not the provider of the clinical service itself — the contracted professional is responsible for the care delivered.</p>
        <h2 className="font-display text-2xl font-bold mt-10">Bookings, cancellations and refunds</h2>
        <p>Bookings can be cancelled at no charge up to 4 hours before the scheduled start time. Cancellations within 4 hours attract a 50% fee. No-shows are charged in full. Where Mera Mate or the professional cancels, full refund and our replacement guarantee apply.</p>
        <h2 className="font-display text-2xl font-bold mt-10">Limitation of liability</h2>
        <p>To the extent permitted by Consumer Protection Act, 2019, Mera Mate's liability is limited to the price paid for the relevant booking. Nothing in these Terms excludes any guarantee under the Consumer Protection Act, 2019.</p>
        <h2 className="font-display text-2xl font-bold mt-10">Governing law</h2>
        <p>These Terms are governed by the laws of Delhi, India.</p>
      </Section>
      <div className="h-32" />
    </>
  ),
});
