import { createFileRoute } from "@tanstack/react-router";
import { BANNERS } from "@/lib/banners";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { PageHero, Section } from "@/components/site/Section";
import { SEOContent } from "@/components/site/SEOContent";
import { FAQ_SEO } from "@/lib/seo-copy";

const FAQS = [
  { q: "What areas of India does Mera Mate cover?", a: "Mera Mate currently operates across Delhi, Noida, Greater Noida and Gurgaon metropolitan areas. Regional cities will be added through 2026." },
  { q: "Are your professionals council-registered?", a: "Yes. Every clinical practitioner (physio, dietitian, nutritionist) is verified against the Indian Medical & Paramedical Councils register. Caregivers and attendants hold relevant qualifications, police checks and working-with-vulnerable-people checks." },
  { q: "Can I claim my insurance or corporate health cover?", a: "Absolutely. Yes. We can directly file claims with most empanelled corporate TPAs, CGHS, ECHS and Ayushman Bharat empanelled providers, or issue GST-compliant invoices for self-payers and reimbursement." },
  { q: "What is OTP cross-verification?", a: "When your mate arrives, you each receive a unique 4-digit code in your respective apps. You enter their code, they enter yours — care only begins after both codes are confirmed. It eliminates impersonation risk." },
  { q: "How quickly can I get a caregiver?", a: "For most metro postcodes, same-day matching within 12 minutes is typical. Emergency dispatch is available 24/7." },
  { q: "How do I track my mate's arrival?", a: "Once your booking is matched, open the Mera Mate app or /track page to see live GPS location, estimated arrival, and your mate's profile and rating." },
  { q: "What if my mate cancels?", a: "Our replacement guarantee finds you another verified professional within the hour, or the visit is on us." },
  { q: "How does payment work?", a: "We hold a card on file. Payment is only captured after care is delivered and you've rated the visit. Tax invoice is emailed instantly." },
  { q: "Is there a Mera Mate app?", a: "Yes, available on iOS and Android. The web platform offers identical booking and tracking functionality." },
  { q: "Can I request the same mate again?", a: "Yes. After a visit you can favourite your mate and request them specifically for future bookings, subject to availability." },
];

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Frequently asked questions — Mera Mate India" },
      { name: "description", content: "Answers to common questions about Mera Mate: Council verification, insurance, OTP cross-verification, tracking, payments and coverage areas." },
      { property: "og:title", content: "Mera Mate FAQ" },
      { property: "og:description", content: "Everything you need to know about booking healthcare on Mera Mate." },
      { property: "og:url", content: "/faq" },
    ],
    links: [{ rel: "canonical", href: "/faq" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: FAQS.map((f) => ({
          "@type": "Question", name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }),
    }],
  }),
  component: FaqPage,
});

function FaqPage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <>
      <PageHero image={BANNERS.faq} eyebrow="Help centre" title="Frequently asked questions." lead="The short answers to the questions Indian families ask us most." />
      <Section className="mt-16 max-w-3xl mx-auto space-y-3">
        {FAQS.map((f, i) => (
          <div key={i} className={`rounded-2xl bg-white border border-primary/15 shadow-soft overflow-hidden transition-all ${open === i ? "shadow-elevated border-primary/40" : ""}`}>
            <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between gap-4 p-6 text-left">
              <span className="font-display text-lg font-semibold text-primary-deep">{f.q}</span>
              <span className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform ${open === i ? "rotate-180" : ""}`}>
                <ChevronDown className="h-4 w-4" />
              </span>
            </button>
            {open === i && <div className="px-6 pb-6 text-foreground/75 leading-relaxed">{f.a}</div>}
          </div>
        ))}
      </Section>
      <SEOContent {...FAQ_SEO} />
      <div className="h-32" />
    </>
  );
}
