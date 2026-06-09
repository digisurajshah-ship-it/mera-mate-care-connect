import { createFileRoute } from "@tanstack/react-router";
import { BANNERS } from "@/lib/banners";
import { PageHero, Section } from "@/components/site/Section";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Mera Mate" },
      { name: "description", content: "How Mera Mate collects, uses and protects your personal and health information in accordance with the Digital Personal Data Protection Act, 2023 and the IT Act, 2000." },
      { property: "og:title", content: "Privacy Policy — Mera Mate" },
      { property: "og:description", content: "Mera Mate privacy practices in line with the Indian Privacy Principles." },
      { property: "og:url", content: "/privacy" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: () => (
    <>
      <PageHero image={BANNERS.privacy} eyebrow="Last updated May 2026" title="Privacy Policy" lead="How we handle your personal and health information." />
      <Section className="mt-16 max-w-3xl mx-auto prose prose-lg text-foreground/85 leading-relaxed space-y-6">
        <p>Mera Mate Pvt Ltd (CIN U85100MH2024PTC000001 · GSTIN 27ABCDE1234F1Z5) is committed to protecting the privacy of every patient, family member and professional who uses our platform. This policy explains how we collect, use, disclose and store your personal information in accordance with the Indian Privacy Principles (APPs) under the Digital Personal Data Protection Act, 2023 and the My Health Records Act 2012.</p>
        <h2 className="font-display text-2xl font-bold mt-10">What we collect</h2>
        <p>Identity and contact details, health and care information necessary to deliver your booking, payment information processed through PCI-DSS compliant providers, and location data for the duration of a tracked visit.</p>
        <h2 className="font-display text-2xl font-bold mt-10">How we use it</h2>
        <p>To match you with appropriate professionals, to verify identities via OTP, to process payments and rebates, to comply with our legal obligations under the Clinical Establishments Act, the DPDP Act, 2023 and applicable health regulations, and to continuously improve service quality.</p>
        <h2 className="font-display text-2xl font-bold mt-10">Your rights</h2>
        <p>You may request access to, correction of, or deletion of your personal information at any time by emailing privacy@meramate.in. Complaints may be escalated to the Office of the Indian Information Commissioner (OAIC).</p>
      </Section>
      <div className="h-32" />
    </>
  ),
});
