import { createFileRoute } from "@tanstack/react-router";
import { BANNERS } from "@/lib/banners";
import { HeartHandshake, Award, Users, Globe2, Target, Eye, Flag, Calendar, Home, Stethoscope, ShieldCheck, Sparkles } from "lucide-react";
import { PageHero, Section, Eyebrow } from "@/components/site/Section";
import { CTABanner } from "@/components/site/CTABanner";
import { SEOContent } from "@/components/site/SEOContent";
import { ABOUT_SEO } from "@/lib/seo-copy";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import heroImg from "@/assets/hero-caregiver.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Mera Mate — India's healthcare-on-demand marketplace" },
      { name: "description", content: "Mera Mate connects Indian families with verified, council-registered healthcare professionals. Founded in Delhi, operating in 5 capital cities. Our mission, team and values." },
      { property: "og:title", content: "About Mera Mate" },
      { property: "og:description", content: "Verified caregivers, on-demand. The story behind India's healthcare marketplace." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero image={BANNERS.about} eyebrow="Our story" title="Healthcare should feel like family." lead="Mera Mate — Hindi for 'my mate' — is the Indian healthcare marketplace built on the belief that great care shouldn't depend on your postcode, your plan, or the hour on the clock." />

      <Section className="mt-16 grid lg:grid-cols-[1.1fr_1fr] gap-12 items-center">
        <div className="relative rounded-3xl overflow-hidden shadow-3d">
          <img src={heroImg} alt="Mera Mate caregiver with patient" className="w-full h-auto" loading="lazy" />
        </div>
        <div>
          <Eyebrow>The mission</Eyebrow>
          <h2 className="mt-4 font-display text-4xl font-bold text-balance">Bringing professional care to every Indian door.</h2>
          <div className="mt-6 space-y-5 text-foreground/85 leading-relaxed">
            <p>Mera Mate was founded in Delhi in 2024 by a team of clinicians, software engineers and aged-care advocates after watching their own families struggle to find dignified, on-demand care.</p>
            <p>Our platform combines the trust and clinical rigour of traditional Indian healthcare with the convenience of modern on-demand technology: live GPS tracking, transparent flat-rate pricing, and two-way OTP verification on every visit.</p>
            <p>We're proudly empanelled with major TPAs and aligned to NABH home-healthcare standards, and every clinician is verified against the Indian Medical & Paramedical Councils register before they ever knock on your door.</p>
          </div>
        </div>
      </Section>

      {/* Vision · Mission · Goal */}
      <Section className="mt-32">
        <div className="text-center max-w-2xl mx-auto">
          <Eyebrow>Why we exist</Eyebrow>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold text-balance">Our vision, mission and goal.</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">A young company with an old-school promise — that no Indian family should ever feel alone when a loved one needs care.</p>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {[
            { i: Eye, label: "Our Vision", title: "A mate at every Indian door.", body: "To become the most trusted at-home healthcare brand in India — where any family, in any city, can summon a verified caregiver in minutes, not months." },
            { i: Target, label: "Our Mission", title: "Bring the hospital home.", body: "We deliver all essential services — physiotherapy, nutrition, nursing, attendants and elder care — straight to the patient's home, with clinical rigour and digital transparency." },
            { i: Flag, label: "Our Goal", title: "2,000+ families by 2027.", body: "By 2027 we aim to support 2,000+ Indian families who have no one at home to care for their elders or recovering loved ones — wrapping them in dependable, dignified daily care." },
          ].map((card) => (
            <div key={card.label} className="relative rounded-3xl bg-card border border-border/60 p-8 shadow-soft hover:shadow-elevated transition-smooth overflow-hidden group">
              <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-accent/10 group-hover:bg-accent/20 transition-smooth" />
              <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-soft">
                <card.i className="h-6 w-6" />
              </span>
              <div className="relative mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-accent">{card.label}</div>
              <h3 className="relative mt-2 font-display text-2xl font-bold text-balance leading-tight">{card.title}</h3>
              <p className="relative mt-3 text-sm text-muted-foreground leading-relaxed">{card.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Who we are / journey */}
      <Section className="mt-32 grid lg:grid-cols-[1fr_1.2fr] gap-12 items-center">
        <div>
          <Eyebrow>Our journey</Eyebrow>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold text-balance">Two years young. Built for the next twenty.</h2>
          <p className="mt-5 text-foreground/85 leading-relaxed">
            Founded in <strong>2024 in Delhi</strong>, Mera Mate is a young Indian healthcare startup born from a simple frustration — finding good, on-demand care for an ageing parent was almost impossible. So we built it ourselves.
          </p>
          <p className="mt-4 text-foreground/85 leading-relaxed">
            In under two years we have grown from a single neighbourhood pilot to a multi-city marketplace across <strong>five capital cities</strong>, delivering every essential at-home service a patient could need — under one roof, one app, and one accountable team.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-4">
            {[
              { v: "2024", l: "Founded in Delhi" },
              { v: "2 yrs", l: "Young and growing" },
              { v: "5", l: "Capital cities live" },
            ].map((m) => (
              <div key={m.l} className="rounded-2xl border border-border/60 bg-card p-4 text-center shadow-soft">
                <div className="font-display text-2xl font-bold text-primary">{m.v}</div>
                <div className="mt-1 text-[11px] text-muted-foreground leading-tight">{m.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-accent/10 blur-3xl" />
          <ol className="relative space-y-5 border-l-2 border-dashed border-primary/30 pl-8">
            {[
              { y: "2024", t: "Born in Delhi", d: "A small team launches Mera Mate after a family crisis exposes how broken at-home care is in India." },
              { y: "2025", t: "All services, one app", d: "Physiotherapy, dietitian, nutritionist, caregiver, patient attendant and elder care — every essential service available on-demand." },
              { y: "2026", t: "5 capital cities", d: "Live in Delhi, Delhi, Noida, Gurgaon and Noida with 850+ verified professionals." },
              { y: "2027", t: "2,000+ families supported", d: "Our north-star goal — to be the daily companion for 2,000+ households who have no one in the family to care for their elders." },
            ].map((step, idx) => (
              <li key={step.y} className="relative">
                <span className="absolute -left-[42px] flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold shadow-soft ring-4 ring-background">
                  {idx + 1}
                </span>
                <div className="flex items-center gap-3">
                  <Calendar className="h-4 w-4 text-accent" />
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{step.y}</span>
                </div>
                <h3 className="mt-1 font-display text-xl font-semibold">{step.t}</h3>
                <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{step.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* All services, one home */}
      <Section className="mt-32">
        <div className="rounded-3xl border border-border/60 bg-gradient-soft p-10 md:p-14 relative overflow-hidden">
          <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-accent/15 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
          <div className="relative grid lg:grid-cols-[1fr_1fr] gap-12 items-center">
            <div>
              <Eyebrow>One platform · every service</Eyebrow>
              <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold text-balance">The hospital, reimagined at home.</h2>
              <p className="mt-5 text-foreground/85 leading-relaxed">
                From a sports-injury physio session to round-the-clock elder care, Mera Mate delivers <strong>every essential healthcare service at the patient's home</strong>. One verified network, one transparent price, one accountable mate.
              </p>
              <p className="mt-4 text-foreground/85 leading-relaxed">
                That's our promise to the families who don't have anyone at home to look after their loved ones — we'll be the family they've been missing.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { i: Stethoscope, t: "Physiotherapy" },
                { i: Sparkles, t: "Dietitian & nutritionist" },
                { i: HeartHandshake, t: "Caregivers" },
                { i: Users, t: "Patient attendants" },
                { i: Home, t: "Elder care at home" },
                { i: ShieldCheck, t: "Verified · insured" },
              ].map((s) => (
                <div key={s.t} className="flex items-center gap-3 rounded-2xl border border-border/60 bg-card p-4 shadow-soft">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <s.i className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-semibold">{s.t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section className="mt-32">
        <div className="text-center max-w-2xl mx-auto">
          <Eyebrow>Our values</Eyebrow>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold text-balance">What we stand for.</h2>
        </div>
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { i: HeartHandshake, t: "Dignity first", d: "Every patient is somebody's mum, dad, partner or mate. We act accordingly." },
            { i: Award, t: "Clinical excellence", d: "Council verified. Insured. Evidence-based. No shortcuts on care quality." },
            { i: Users, t: "Real people", d: "Behind every booking is a human dispatcher ready to help. 24/7." },
            { i: Globe2, t: "Made for India", d: "From Connaught Place to Cyber City — built around Indian healthcare frameworks." },
          ].map((v) => (
            <div key={v.t} className="rounded-2xl bg-card border border-border/60 p-7 shadow-soft">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent"><v.i className="h-5 w-5" /></span>
              <h3 className="mt-4 font-display text-xl font-semibold">{v.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{v.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="mt-32">
        <div className="rounded-3xl bg-primary-deep text-primary-foreground p-10 md:p-14 grid md:grid-cols-4 gap-8 text-center shadow-3d relative overflow-hidden">
          <div className="absolute inset-0 grid-bg opacity-15" />
          {[
            { v: "12,000+", l: "Visits delivered" },
            { v: "5", l: "Capital cities" },
            { v: "850+", l: "Verified professionals" },
            { v: "4.9★", l: "Family rating" },
          ].map((s) => (
            <div key={s.l} className="relative">
              <div className="font-display text-5xl font-bold text-accent">{s.v}</div>
              <div className="mt-1 text-sm text-primary-foreground/70">{s.l}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ banner */}
      <Section className="mt-32">
        <div className="relative isolate overflow-hidden rounded-3xl shadow-3d">
          <img src={BANNERS.faq} alt="Mera Mate care conversation" className="absolute inset-0 -z-10 h-full w-full object-cover" loading="lazy" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary-deep/95 via-primary-deep/85 to-primary-deep/60" />
          <div className="grid md:grid-cols-[1.2fr_1fr] gap-8 items-center px-8 md:px-14 py-14 md:py-20 text-primary-foreground">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-accent/30 backdrop-blur px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent-glow ring-1 ring-accent/40">
                <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" /> Got questions?
              </div>
              <h2 className="mt-5 font-display text-4xl md:text-5xl font-bold text-balance leading-tight drop-shadow-[0_2px_16px_rgba(0,0,0,0.4)]">Everything you need to know before your first visit.</h2>
              <p className="mt-4 max-w-xl text-primary-foreground/90 leading-relaxed">From booking and pricing to OTP verification and live tracking — the answers are right below.</p>
            </div>
            <div className="hidden md:flex justify-end">
              <div className="rounded-2xl bg-primary-deep/70 backdrop-blur-md border border-primary-foreground/25 p-6 text-sm max-w-xs shadow-elevated">
                <p className="font-display text-lg font-semibold text-primary-foreground">24/7 dispatch desk</p>
                <p className="mt-2 text-primary-foreground/90 leading-relaxed">Can't find your answer? Our team picks up day or night.</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section className="mt-32">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-12 items-start">
          <div className="lg:sticky lg:top-24">
            <Eyebrow>Common questions</Eyebrow>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold text-balance">Booking, pricing, OTP &amp; tracking — answered.</h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              Everything families ask before their first visit. Still unsure? Our 24/7 dispatch team is one tap away.
            </p>
          </div>
          <Accordion type="single" collapsible className="space-y-3">
            {[
              { q: "How do I book a caregiver on Mera Mate?", a: "Open the app or website, choose the service you need (physio, nurse, attendant, elder care, dietitian), pick a time slot, drop a pin on your home address, and confirm. The nearest verified mate is matched in under 60 seconds — most arrive at your door within 12 minutes for on-demand bookings." },
              { q: "How does Mera Mate's pricing work?", a: "Every service has a transparent flat rate shown before you confirm — no surge, no hidden visit fees, no card-on-file surprises. You can pay per visit or subscribe to a daily/weekly care plan for recurring patients. GST is always included in the displayed price." },
              { q: "What is OTP verification and why does it matter?", a: "When your mate arrives, they share a 4-digit OTP that you confirm in the app before the session begins — and another OTP at the end before payment is released. This two-way check guarantees that only the verified professional we dispatched enters your home, and that the visit actually happened as billed." },
              { q: "Can I track my caregiver in real time?", a: "Yes. From the moment a mate accepts your booking you'll see their live GPS location, photo, council registration, ETA and contact number on the tracking screen — just like a ride-share. You'll get push alerts at 'on the way', 'arriving in 2 minutes' and 'arrived'." },
              { q: "Are all caregivers verified and insured?", a: "Every clinician is checked against the Indian Medical &amp; Paramedical Councils register, police-verified, reference-checked, and covered by our professional indemnity insurance. We re-verify credentials every 12 months." },
              { q: "What if I need to cancel or reschedule?", a: "Free cancellation up to 30 minutes before a scheduled visit, or anytime before a mate is dispatched for on-demand bookings. Reschedule directly from the app in one tap." },
              { q: "Do you offer 24/7 care?", a: "Yes. Patient attendants and elder-care mates are available for 12-hour and 24-hour shifts, including overnight. Our dispatch desk is staffed round-the-clock — call any time." },
            ].map((f, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="rounded-2xl border border-primary/15 bg-white px-5 shadow-soft data-[state=open]:shadow-elevated data-[state=open]:border-primary/40 transition-smooth">
                <AccordionTrigger className="text-left font-display text-base md:text-lg font-semibold text-primary-deep hover:no-underline py-5">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm md:text-[15px] text-foreground/75 leading-relaxed pb-5">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Section>

      <SEOContent {...ABOUT_SEO} />

      <CTABanner />
      <div className="h-20" />
    </>
  );
}
