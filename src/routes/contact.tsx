import { createFileRoute } from "@tanstack/react-router";
import { BANNERS } from "@/lib/banners";
import { Mail, Phone, MapPin, Clock, User, MessageSquare, Send, Sparkles } from "lucide-react";
import { PageHero, Section, Eyebrow } from "@/components/site/Section";
import { SEOContent } from "@/components/site/SEOContent";
import { CONTACT_SEO } from "@/lib/seo-copy";

const SITE = "https://meramate.lovable.app";
const CONTACT_URL = `${SITE}/contact`;

const CONTACT_FAQS = [
  {
    q: "How quickly can I book a home healthcare visit in Delhi NCR?",
    a: "Most bookings are confirmed within 15 minutes. Same-day visits are available across Delhi, Gurgaon, Noida and Greater Noida — call +91 70000 62726 for urgent requests.",
  },
  {
    q: "Is Mera Mate available 24/7?",
    a: "Yes. Our dispatch team operates 24 hours a day, 365 days a year. You can call, email hello@meramate.in, or use the contact form on this page any time.",
  },
  {
    q: "Which cities does Mera Mate cover?",
    a: "We currently serve Delhi NCR — including New Delhi, Gurgaon, Noida and Greater Noida — with expansion to other Indian metros underway.",
  },
  {
    q: "Are your physiotherapists, caregivers and nurses verified?",
    a: "Every Mera Mate professional is council-registered, background-checked, GPS-tracked and OTP-verified before reaching your home.",
  },
  {
    q: "How can I join Mera Mate as a healthcare provider?",
    a: "Use the contact form or visit our Join as Provider page. Our partnerships team replies within one business day.",
  },
];

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Mera Mate — 24/7 Home Healthcare Support, Delhi NCR" },
      {
        name: "description",
        content:
          "Contact Mera Mate for home physiotherapy, caregivers, nurses and elder care across Delhi, Gurgaon, Noida and Greater Noida. 24/7 dispatch: +91 70000 62726 · hello@meramate.in.",
      },
      { name: "keywords", content: "contact Mera Mate, home healthcare Delhi NCR, physiotherapist at home, caregiver booking, elder care contact, 24/7 nursing support" },
      { name: "robots", content: "index,follow" },
      { property: "og:title", content: "Contact Mera Mate — 24/7 Home Healthcare Support" },
      {
        property: "og:description",
        content:
          "Call +91 70000 62726 or email hello@meramate.in. 24/7 home healthcare dispatch across Delhi NCR.",
      },
      { property: "og:url", content: CONTACT_URL },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "Contact Mera Mate — 24/7 Home Healthcare Support" },
      {
        name: "twitter:description",
        content: "Reach our 24/7 dispatch team across Delhi NCR. Call +91 70000 62726.",
      },
      { name: "geo.region", content: "IN-DL" },
      { name: "geo.placename", content: "New Delhi" },
      { name: "geo.position", content: "28.6315;77.2167" },
      { name: "ICBM", content: "28.6315, 77.2167" },
    ],
    links: [{ rel: "canonical", href: CONTACT_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact Mera Mate",
          url: CONTACT_URL,
          description:
            "Contact Mera Mate's 24/7 home healthcare dispatch team across Delhi NCR.",
          mainEntity: {
            "@type": "Organization",
            name: "Mera Mate",
            url: SITE,
            email: "hello@meramate.in",
            telephone: "+91-70000-62726",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Level 8, Statesman House, Barakhamba Road, Connaught Place",
              addressLocality: "New Delhi",
              addressRegion: "DL",
              postalCode: "110001",
              addressCountry: "IN",
            },
            contactPoint: [
              {
                "@type": "ContactPoint",
                telephone: "+91-70000-62726",
                contactType: "customer service",
                areaServed: "IN",
                availableLanguage: ["English", "Hindi"],
                hoursAvailable: "Mo-Su 00:00-23:59",
              },
              {
                "@type": "ContactPoint",
                email: "hello@meramate.in",
                contactType: "customer support",
                areaServed: "IN",
              },
              {
                "@type": "ContactPoint",
                telephone: "+91-70000-62726",
                contactType: "emergency",
                areaServed: "IN",
                hoursAvailable: "Mo-Su 00:00-23:59",
              },
            ],
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: CONTACT_FAQS.map((f) => ({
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
            { "@type": "ListItem", position: 1, name: "Home", item: SITE },
            { "@type": "ListItem", position: 2, name: "Contact", item: CONTACT_URL },
          ],
        }),
      },
    ],
  }),
  component: ContactPage,
});

const OFFICES = [
  { city: "Delhi HQ", addr: "Level 8, Statesman House, Barakhamba Road, Connaught Place, New Delhi 110001", phone: "+91 70000 62726" },
  { city: "Gurgaon", addr: "Tower B, DLF Cyber Park, Sector 20, Gurugram, Haryana 122008", phone: "+91 70000 62726" },
  { city: "Noida", addr: "Level 6, Logix Cyber Park, Sector 62, Noida, Uttar Pradesh 201309", phone: "+91 70000 62726" },
  { city: "Greater Noida", addr: "Knowledge Park III, Greater Noida, Uttar Pradesh 201310", phone: "+91 70000 62726" },
];

function ContactPage() {
  return (
    <>
      <PageHero image={BANNERS.contact} eyebrow="We're here, 24/7" title="Get in touch with Mera Mate." lead="Whether you're booking your first visit, joining as a provider, or escalating an issue — our human dispatch team is on, around the clock." />

      <Section className="mt-16 grid lg:grid-cols-[1.2fr_1fr] gap-12">
        <div className="relative group animate-fade-in">
          {/* glow halo */}
          <div className="absolute -inset-1 rounded-[2rem] bg-gradient-accent opacity-40 blur-2xl group-hover:opacity-70 transition-opacity duration-500" aria-hidden />
          <div className="absolute -top-6 -right-6 h-24 w-24 rounded-full bg-accent/30 blur-3xl animate-pulse" aria-hidden />

          <form
            className="relative rounded-[2rem] bg-card/95 backdrop-blur border border-border/60 p-8 md:p-10 shadow-3d space-y-6 overflow-hidden"
            onSubmit={(e) => { e.preventDefault(); alert("Thanks! Our team will be in touch shortly."); }}
          >
            {/* top accent bar */}
            <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-accent" aria-hidden />

            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-accent text-accent-foreground shadow-glow">
                <Sparkles className="h-5 w-5" />
              </span>
              <div>
                <div className="font-display text-2xl font-bold leading-tight">Send us a message</div>
                <div className="text-xs text-muted-foreground">We reply within 15 minutes, 24/7.</div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <label className="block group/field">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">First name</span>
                <div className="relative mt-1.5">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within/field:text-accent transition-colors" />
                  <input required className="w-full rounded-xl border border-input bg-background pl-10 pr-4 py-3 text-sm focus:ring-2 focus:ring-accent focus:border-accent focus:outline-none transition-all" />
                </div>
              </label>
              <label className="block group/field">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Last name</span>
                <div className="relative mt-1.5">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within/field:text-accent transition-colors" />
                  <input required className="w-full rounded-xl border border-input bg-background pl-10 pr-4 py-3 text-sm focus:ring-2 focus:ring-accent focus:border-accent focus:outline-none transition-all" />
                </div>
              </label>
            </div>

            <label className="block group/field">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email</span>
              <div className="relative mt-1.5">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within/field:text-accent transition-colors" />
                <input required type="email" className="w-full rounded-xl border border-input bg-background pl-10 pr-4 py-3 text-sm focus:ring-2 focus:ring-accent focus:border-accent focus:outline-none transition-all" />
              </div>
            </label>

            <label className="block group/field">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Phone (India)</span>
              <div className="relative mt-1.5">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within/field:text-accent transition-colors" />
                <input className="w-full rounded-xl border border-input bg-background pl-10 pr-4 py-3 text-sm focus:ring-2 focus:ring-accent focus:border-accent focus:outline-none transition-all" placeholder="+91 9xxxx xxxxx" />
              </div>
            </label>

            <label className="block group/field">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">How can we help?</span>


              <div className="relative mt-1.5">
                <MessageSquare className="absolute left-3.5 top-3.5 h-4 w-4 text-muted-foreground group-focus-within/field:text-accent transition-colors" />
                <textarea required rows={5} className="w-full rounded-xl border border-input bg-background pl-10 pr-4 py-3 text-sm focus:ring-2 focus:ring-accent focus:border-accent focus:outline-none transition-all resize-none" />
              </div>
            </label>

            <button type="submit" className="group/btn relative w-full overflow-hidden rounded-full bg-gradient-accent px-6 py-4 text-sm font-semibold text-accent-foreground shadow-soft hover:shadow-glow transition-all hover:scale-[1.02] active:scale-[0.99]">
              <span className="relative z-10 inline-flex items-center justify-center gap-2">
                Send message
                <Send className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
              </span>
              <span className="absolute inset-0 -translate-x-full bg-white/20 skew-x-12 group-hover/btn:translate-x-full transition-transform duration-700" aria-hidden />
            </button>
          </form>
        </div>

        <div className="space-y-6 animate-fade-in">
          <div className="relative rounded-3xl bg-primary-deep p-7 text-primary-foreground shadow-3d overflow-hidden">
            <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-accent/20 blur-3xl" aria-hidden />
            <Eyebrow>Quick contact</Eyebrow>
            <div className="mt-6 space-y-4 relative">
              <div className="flex items-center gap-3 group/q hover:translate-x-1 transition-transform"><span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 group-hover/q:bg-accent/25 transition-colors"><Phone className="h-5 w-5 text-accent" /></span><div><div className="text-xs text-primary-foreground/60">24/7 dispatch</div><div className="font-semibold">+91 70000 62726</div></div></div>
              <div className="flex items-center gap-3 group/q hover:translate-x-1 transition-transform"><span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 group-hover/q:bg-accent/25 transition-colors"><Mail className="h-5 w-5 text-accent" /></span><div><div className="text-xs text-primary-foreground/60">Email</div><div className="font-semibold">hello@meramate.in</div></div></div>
              <div className="flex items-center gap-3 group/q hover:translate-x-1 transition-transform"><span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 group-hover/q:bg-accent/25 transition-colors"><Clock className="h-5 w-5 text-accent" /></span><div><div className="text-xs text-primary-foreground/60">Hours</div><div className="font-semibold">24 / 7 / 365</div></div></div>
            </div>
          </div>

          <div className="relative rounded-3xl bg-card border border-border/60 p-7 shadow-3d overflow-hidden">
            <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-accent/10 blur-3xl" aria-hidden />
            <Eyebrow>Location</Eyebrow>
            <div className="mt-6 space-y-4 relative">
              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 shrink-0"><MapPin className="h-5 w-5 text-accent" /></span>
                <div>
                  <div className="text-xs text-muted-foreground">Headquarters</div>
                  <div className="font-semibold text-foreground">Mera Mate HQ</div>
                  <div className="text-sm text-foreground/75 mt-1 leading-relaxed">Level 8, Statesman House, Barakhamba Road, Connaught Place, New Delhi 110001</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 shrink-0"><Clock className="h-5 w-5 text-accent" /></span>
                <div>
                  <div className="text-xs text-muted-foreground">Service area</div>
                  <div className="font-semibold text-foreground">Delhi · Gurgaon · Noida · Greater Noida</div>
                </div>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Statesman+House+Barakhamba+Road+New+Delhi+110001"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-2 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-accent-foreground shadow-soft hover:shadow-glow transition-all"
              >
                <MapPin className="h-3.5 w-3.5" /> Get directions
              </a>
            </div>
          </div>

        </div>
      </Section>


      <Section className="mt-24">
        <Eyebrow>Frequently asked</Eyebrow>
        <h2 className="mt-4 font-display text-3xl md:text-4xl font-bold">Contact &amp; booking FAQs</h2>
        <div className="mt-8 grid md:grid-cols-2 gap-4">
          {CONTACT_FAQS.map((f) => (
            <details key={f.q} className="group rounded-2xl bg-white border border-primary/15 p-5 shadow-soft open:shadow-elevated open:border-primary/40 transition-smooth">
              <summary className="flex cursor-pointer items-center justify-between gap-3 list-none">
                <span className="font-display text-base font-semibold text-primary-deep">{f.q}</span>
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-3 text-sm text-foreground/75 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <SEOContent {...CONTACT_SEO} />
      <div className="h-32" />
    </>
  );
}
