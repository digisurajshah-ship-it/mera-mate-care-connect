import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Phone,
  ShieldCheck,
  Star,
  IndianRupee,
  MapPin,
  Sparkles,
  HeartHandshake,
  Clock,
  MessageCircle,
} from "lucide-react";
import { useState } from "react";
import { Section, Eyebrow, PageHero } from "@/components/site/Section";
import { CTABanner } from "@/components/site/CTABanner";
import { SERVICE_CITIES, type CaregiverLanding, CAREGIVER_LANDINGS } from "@/lib/caregiver-landing-data";

const PROCESS = [
  { step: "01", title: "Consultation", desc: "Free 10-minute call to understand the patient's needs, schedule and preferences." },
  { step: "02", title: "Requirement Assessment", desc: "Detailed care plan built with our supervising nurse, factoring conditions, mobility and family routine." },
  { step: "03", title: "Caregiver Matching", desc: "We shortlist verified caregivers; you review profiles, photos and ratings before approving." },
  { step: "04", title: "Service Begins", desc: "Caregiver arrives at the booked time. OTP-verified entry, daily logs in the family app." },
  { step: "05", title: "Ongoing Supervision", desc: "Weekly nurse review, monthly care-plan refresh, free replacement if not a perfect fit." },
];

const PRICING_TIERS = [
  { hours: "8 Hours", note: "Day or night shift", from: "₹3,499", per: "/day" },
  { hours: "12 Hours", note: "Most-booked option", from: "₹4,499", per: "/day", featured: true },
  { hours: "24 Hours", note: "Two caregivers rotating", from: "₹7,999", per: "/day" },
  { hours: "Monthly Live-In", note: "All-inclusive, 1 day off/week", from: "₹22,000", per: "/month" },
];

const TESTIMONIALS = [
  { name: "Priya Sharma", service: "Elderly Care", rating: 5, text: "Our caregiver Anita has been with my mother for 4 months. She's patient, punctual and treats my mother like her own. The app updates give me peace of mind even from Singapore." },
  { name: "Rajesh Mehta", service: "Post-Surgery Care", rating: 5, text: "Booked Mera Mate the day my father was discharged after knee replacement. The attendant met us at Max Saket and didn't leave our side for 3 weeks. Recovery has been textbook." },
  { name: "Anjali Verma", service: "Dementia Care", rating: 5, text: "After two failed agency attempts, Mera Mate's dementia-trained caregiver finally understood my father-in-law's sundowning. We finally sleep through the night again." },
];

const TRUST_BADGES = [
  { icon: ShieldCheck, label: "Police-Verified Caregivers" },
  { icon: Sparkles, label: "GNM / NSDC Trained" },
  { icon: HeartHandshake, label: "24×7 Nurse Support" },
  { icon: Clock, label: "12-Minute Average Dispatch" },
];

const OTHER_SERVICES_ORDER = [
  "elderly-care-services",
  "bedridden-patient-care",
  "post-surgery-care-at-home",
  "icu-trained-attendant-services",
  "dementia-alzheimers-care",
  "night-shift-caregiver",
  "child-caregiver-services",
  "female-caregiver-services",
  "male-caregiver-services",
];

export function CaregiverLandingPage({ data }: { data: CaregiverLanding }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const others = CAREGIVER_LANDINGS.filter((l) => l.slug !== data.slug).sort(
    (a, b) => OTHER_SERVICES_ORDER.indexOf(a.slug) - OTHER_SERVICES_ORDER.indexOf(b.slug)
  );

  return (
    <div className="pb-24">
      {/* HERO */}
      <PageHero
        eyebrow={`${data.serviceName} · Delhi NCR`}
        title={data.h1}
        lead={data.trustHeadline}
        image={data.heroImage}
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            to="/book"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-glow hover:scale-[1.02] transition-smooth"
          >
            Book a Caregiver <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="tel:+917000062726"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-foreground/10 backdrop-blur border border-primary-foreground/20 px-6 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary-foreground/20 transition-smooth"
          >
            <Phone className="h-4 w-4" /> Call Now
          </a>
          <div className="inline-flex items-center gap-2 rounded-full bg-accent/20 backdrop-blur px-4 py-3.5 text-sm font-semibold text-accent-glow">
            <IndianRupee className="h-4 w-4" /> Starting ₹{data.startingPrice}/hour
          </div>
        </div>
      </PageHero>

      {/* TRUST BAR */}
      <Section className="mt-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {TRUST_BADGES.map((b) => (
            <div key={b.label} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm">
              <b.icon className="h-5 w-5 text-accent" />
              <span className="text-sm font-medium">{b.label}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* ABOUT */}
      <Section className="mt-20">
        <Eyebrow>About the Service</Eyebrow>
        <h2 className="mt-4 font-display text-3xl md:text-4xl font-bold tracking-tight">
          What is {data.serviceName}?
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {data.about.map((p, i) => (
            <p key={i} className="text-muted-foreground leading-relaxed">{p}</p>
          ))}
        </div>
      </Section>

      {/* SERVICES INCLUDED */}
      <Section className="mt-20">
        <Eyebrow>Services Included</Eyebrow>
        <h2 className="mt-4 font-display text-3xl md:text-4xl font-bold tracking-tight">
          What's covered
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {data.included.map((item) => (
            <div key={item.title} className="rounded-2xl border border-border bg-card p-5 shadow-sm hover:shadow-md transition-smooth">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-accent">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <h3 className="font-display text-base font-semibold">{item.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* WHY CHOOSE US */}
      <Section className="mt-20">
        <Eyebrow>Why Mera Mate</Eyebrow>
        <h2 className="mt-4 font-display text-3xl md:text-4xl font-bold tracking-tight">
          Why families choose us
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {data.whyChoose.map((item) => (
            <div key={item.title} className="rounded-2xl border border-border bg-gradient-to-br from-card to-secondary/30 p-5 shadow-sm">
              <ShieldCheck className="h-5 w-5 text-accent" />
              <h3 className="mt-3 font-display text-base font-semibold">{item.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* IDEAL FOR */}
      <Section className="mt-20">
        <div className="rounded-3xl bg-secondary/40 p-8 md:p-12">
          <Eyebrow>Ideal For</Eyebrow>
          <h2 className="mt-4 font-display text-3xl md:text-4xl font-bold tracking-tight">
            Who this service is for
          </h2>
          <ul className="mt-6 grid gap-3 md:grid-cols-2">
            {data.idealFor.map((item) => (
              <li key={item} className="flex items-start gap-3 text-foreground">
                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* CARE PROCESS */}
      <Section className="mt-20">
        <Eyebrow>Care Process</Eyebrow>
        <h2 className="mt-4 font-display text-3xl md:text-4xl font-bold tracking-tight">
          From enquiry to ongoing care
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-5">
          {PROCESS.map((p) => (
            <div key={p.step} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
              <div className="font-display text-3xl font-bold text-accent">{p.step}</div>
              <h3 className="mt-2 font-display text-base font-semibold">{p.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* PRICING */}
      <Section className="mt-20" id="pricing">
        <Eyebrow>Pricing</Eyebrow>
        <h2 className="mt-4 font-display text-3xl md:text-4xl font-bold tracking-tight">
          Transparent pricing
        </h2>
        <p className="mt-3 text-muted-foreground">
          Starting from ₹{data.startingPrice} per hour. Custom packages and monthly plans available.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.hours}
              className={`rounded-2xl border p-6 shadow-sm ${
                tier.featured
                  ? "border-accent bg-gradient-to-br from-accent/10 to-primary/5 shadow-glow"
                  : "border-border bg-card"
              }`}
            >
              {tier.featured && (
                <div className="mb-3 inline-block rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent-foreground">
                  Most Popular
                </div>
              )}
              <h3 className="font-display text-lg font-semibold">{tier.hours}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{tier.note}</p>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-display text-3xl font-bold">{tier.from}</span>
                <span className="text-sm text-muted-foreground">{tier.per}</span>
              </div>
              <Link
                to="/book"
                className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground hover:opacity-90"
              >
                Book this plan <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </Section>

      {/* SERVICE AREAS */}
      <Section className="mt-20">
        <Eyebrow>Service Areas</Eyebrow>
        <h2 className="mt-4 font-display text-3xl md:text-4xl font-bold tracking-tight">
          We provide {data.serviceName} across Delhi NCR
        </h2>
        <div className="mt-6 flex flex-wrap gap-2">
          {SERVICE_CITIES.map((city) => (
            <span key={city} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm">
              <MapPin className="h-3.5 w-3.5 text-accent" /> {city}
            </span>
          ))}
        </div>
      </Section>

      {/* TESTIMONIALS */}
      <Section className="mt-20">
        <Eyebrow>What Families Say</Eyebrow>
        <h2 className="mt-4 font-display text-3xl md:text-4xl font-bold tracking-tight">
          Stories from Delhi NCR families
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <div className="flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">"{t.text}"</p>
              <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.service}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section className="mt-20">
        <Eyebrow>FAQs</Eyebrow>
        <h2 className="mt-4 font-display text-3xl md:text-4xl font-bold tracking-tight">
          {data.serviceName} — frequently asked questions
        </h2>
        <div className="mt-8 space-y-3">
          {data.faqs.map((f, i) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-border bg-card p-5 shadow-sm"
              open={openFaq === i}
              onToggle={(e) => {
                if ((e.target as HTMLDetailsElement).open) setOpenFaq(i);
              }}
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 font-display text-base font-semibold">
                <span>{f.q}</span>
                <span className="text-accent transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      {/* SEO LONG-FORM */}
      <Section className="mt-20">
        <div className="max-w-4xl">
          <Eyebrow>In-depth</Eyebrow>
          <h2 className="mt-4 font-display text-3xl md:text-4xl font-bold tracking-tight">
            More about {data.serviceName}
          </h2>
          <div className="mt-6 space-y-5">
            {data.seoLongform.map((p, i) => (
              <p key={i} className="text-foreground/80 leading-relaxed">{p}</p>
            ))}
          </div>
        </div>
      </Section>

      {/* INTERNAL LINKS */}
      <Section className="mt-20">
        <Eyebrow>Explore other services</Eyebrow>
        <h2 className="mt-4 font-display text-3xl md:text-4xl font-bold tracking-tight">
          All caregiving services
        </h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((o) => (
            <a
              key={o.slug}
              href={`/${o.slug}`}
              className="group rounded-2xl border border-border bg-card p-4 shadow-sm hover:border-accent transition-smooth"
            >
              <div className="text-sm font-semibold">{o.serviceName}</div>
              <div className="mt-1 text-xs text-muted-foreground">From ₹{o.startingPrice}/hour</div>
              <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent">
                Learn more <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
              </div>
            </a>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-2 text-sm">
          <Link to="/about" className="text-accent hover:underline">About Us</Link>
          <span className="text-muted-foreground">·</span>
          <Link to="/contact" className="text-accent hover:underline">Contact</Link>
          <span className="text-muted-foreground">·</span>
          <Link to="/blog" className="text-accent hover:underline">Blog</Link>
          <span className="text-muted-foreground">·</span>
          <Link to="/join-as-provider" className="text-accent hover:underline">Caregiver Hiring Process</Link>
        </div>
      </Section>

      <CTABanner
        title={`Book a ${data.serviceName} caregiver today`}
        subtitle="Verified, trained, insured caregivers across Delhi NCR. Average dispatch in 12 minutes. Free replacement if it's not a perfect fit."
      />

      {/* Sticky mobile CTA */}
      <div className="fixed bottom-4 left-4 right-4 z-40 flex gap-2 md:hidden">
        <a
          href="tel:+917000062726"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-3d"
        >
          <Phone className="h-4 w-4" /> Call
        </a>
        <a
          href="https://wa.me/917000062726"
          target="_blank"
          rel="noopener"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-accent px-4 py-3 text-sm font-semibold text-accent-foreground shadow-3d"
        >
          <MessageCircle className="h-4 w-4" /> WhatsApp
        </a>
        <Link
          to="/book"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-foreground px-4 py-3 text-sm font-semibold text-background shadow-3d"
        >
          Book
        </Link>
      </div>
    </div>
  );
}
