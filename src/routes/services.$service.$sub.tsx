import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { BANNERS } from "@/lib/banners";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  IndianRupee,
  MapPin,
  ShieldCheck,
  Star,
  Calendar,
  KeyRound,
  Stethoscope,
  HeartHandshake,
  FileText,
  Phone,
  AlertCircle,
  Sparkles,
  Users,
  Award,
  ClipboardList,
  ChevronRight,
} from "lucide-react";
import { findService, findSub } from "@/lib/services-data";
import { findSubSEO } from "@/lib/sub-seo";
import { PageHero, Section, Eyebrow } from "@/components/site/Section";
import { CTABanner } from "@/components/site/CTABanner";
import { SEOContent } from "@/components/site/SEOContent";
import { buildSubSEO } from "@/lib/seo-copy";
const IMG_MAP: Record<string, string> = BANNERS.service;
const SUB_IMG: Record<string, string> = BANNERS.sub;
const subImage = (serviceSlug: string, subSlug: string) =>
  SUB_IMG[`${serviceSlug}/${subSlug}`] ?? IMG_MAP[serviceSlug] ?? BANNERS.services;

export const Route = createFileRoute("/services/$service/$sub")({
  loader: ({ params }) => {
    const service = findService(params.service);
    const sub = findSub(params.service, params.sub);
    if (!service || !sub) throw notFound();
    return { service, sub };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [{ title: "Service — Mera Mate" }] };
    const { service, sub } = loaderData;
    const seo = findSubSEO(params.service, params.sub);
    const heroImg = subImage(service.slug, sub.slug);
    const subKwBase = `${sub.title.toLowerCase()} at home, ${sub.title.toLowerCase()} near me, ${sub.title.toLowerCase()} delhi, ${sub.title.toLowerCase()} noida, ${sub.title.toLowerCase()} gurgaon, ${sub.title.toLowerCase()} greater noida, best ${sub.title.toLowerCase()} india, book ${sub.title.toLowerCase()} online, home visit ${service.shortName.toLowerCase()}, ${service.name.toLowerCase()} at home delhi ncr`;
    const title = `${sub.title} at Home in Delhi NCR — Book in 12 min | Mera Mate`;
    const desc = seo
      ? `${sub.description} ${seo.overview[0].slice(0, 110)}… From ₹${sub.priceFrom} · ${sub.duration}. Verified ${service.shortName.toLowerCase()} across Delhi, Noida, Gurgaon & Greater Noida.`
      : `${sub.description} From ₹${sub.priceFrom} per ${sub.duration}. Book a verified ${service.shortName.toLowerCase()} home visit in Delhi NCR — average arrival 12 minutes.`;
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { name: "keywords", content: seo?.keywords ? `${seo.keywords}, ${subKwBase}` : subKwBase },
        { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
        { name: "geo.region", content: "IN" },
        { property: "og:title", content: `${sub.title} — Mera Mate India` },
        { property: "og:description", content: desc },
        { property: "og:url", content: `/services/${params.service}/${params.sub}` },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: "Mera Mate" },
        { property: "og:locale", content: "en_IN" },
        { property: "og:image", content: heroImg },
        { property: "og:image:alt", content: `${sub.title} delivered at home with Mera Mate` },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: `${sub.title} — Mera Mate India` },
        { name: "twitter:description", content: desc },
        { name: "twitter:image", content: heroImg },
      ],
      links: [{ rel: "canonical", href: `/services/${params.service}/${params.sub}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: sub.title,
            description: seo?.overview[0] ?? sub.description,
            provider: { "@type": "Organization", name: "Mera Mate", areaServed: "IN", telephone: "+91-70000-62726" },
            areaServed: ["Delhi", "Delhi", "Noida", "Gurgaon", "Greater Noida", "Gurgaon"].map((c) => ({
              "@type": "City",
              name: c,
            })),
            serviceType: service.name,
            image: heroImg,
            offers: {
              "@type": "Offer",
              priceCurrency: "INR",
              price: sub.priceFrom,
              availability: "https://schema.org/InStock",
            },
            aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "1284" },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "/" },
              { "@type": "ListItem", position: 2, name: "Services", item: "/services" },
              { "@type": "ListItem", position: 3, name: service.name, item: `/services/${params.service}` },
              { "@type": "ListItem", position: 4, name: sub.title, item: `/services/${params.service}/${params.sub}` },
            ],
          }),
        },
        ...(seo
          ? [
              {
                type: "application/ld+json",
                children: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: seo.faqs.map((f) => ({
                    "@type": "Question",
                    name: f.q,
                    acceptedAnswer: { "@type": "Answer", text: f.a },
                  })),
                }),
              },
            ]
          : []),
      ],
    };
  },
  component: SubPage,
});

const PROCESS_STEPS = [
  {
    i: Calendar,
    t: "1. Book in 60 seconds",
    d: "Pick a date and time that suits you. Select home, hospital, or aged-care facility. Add any access notes for your mate (parking, lift code, pet warning).",
  },
  {
    i: Users,
    t: "2. Instantly matched",
    d: "Our dispatch engine matches you with the closest verified professional who specialises in your exact need. You'll see their photo, bio, rating and registration number.",
  },
  {
    i: MapPin,
    t: "3. Track live arrival",
    d: "Watch your mate move toward you on the map in real time. ETA updates every 30 seconds. In-app chat and a masked phone line keep your number private.",
  },
  {
    i: KeyRound,
    t: "4. OTP at the door",
    d: "When they arrive, your app shows a 4-digit code. They enter it on their end to start the visit — proof it's really them, and really you.",
  },
  {
    i: Stethoscope,
    t: "5. Receive your care",
    d: "Your professional delivers the session with clinical notes recorded in the app. Family members can be added to receive a copy with your consent.",
  },
  {
    i: FileText,
    t: "6. Pay & rate",
    d: "Payment is captured automatically after the visit. Tax invoice and any clinical summary land in your inbox within minutes. Rate your mate to help future families.",
  },
];

const WHAT_TO_EXPECT = [
  {
    t: "Before the visit",
    d: "You'll receive an SMS confirmation, a profile of your matched professional, and a short pre-visit questionnaire so we can prepare.",
  },
  {
    t: "On arrival",
    d: "Your mate arrives in branded uniform with photo ID. Cross-verify the OTP and they'll set up using the equipment they've brought.",
  },
  {
    t: "During the session",
    d: "Active, hands-on care tailored to your goals. Family members can join via video call if you'd like — just tap 'Invite' in the app.",
  },
  {
    t: "After the visit",
    d: "Clinical notes, exercise plan or handover summary delivered to your inbox. Re-book the same mate with one tap.",
  },
];

const FAQ = [
  {
    q: "Is this covered by insurance or corporate health plans?",
    a: "Most Mera Mate clinical services qualify for cashless or reimbursement claims under Ayushman Bharat, CGHS, ECHS, and most corporate TPAs. Many physio and dietitian visits are reimbursable through your employer wellness plan with a doctor-prepared care plan. Our team confirms eligibility before booking.",
  },
  {
    q: "Will I see the same professional next time?",
    a: "Yes — once you've worked with a mate you trust, you can request them as a preferred provider for all future bookings. Continuity of care matters.",
  },
  {
    q: "What happens if I need to cancel?",
    a: "Free cancellation up to 4 hours before your booking. Inside 4 hours a small admin fee applies. Genuine medical emergencies are always free to cancel.",
  },
  {
    q: "Are all professionals council-registered?",
    a: "Every clinical professional (physio, dietitian, nurse) is verified against the state medical Indian Medical & Paramedical Councils monthly paramedical councils monthly. Caregivers and attendants hold GNM/ANM nursing diploma or NSDC-certified caregiving plus current first-aid and CPR certifications.",
  },
  {
    q: "Is the visit insured?",
    a: "Yes. Every Mera Mate visit is covered by ₹2 Cr professional indemnity and ₹2 Cr public liability insurance. You're never out of pocket if anything goes wrong.",
  },
  {
    q: "Can family members watch the visit?",
    a: "Absolutely. With your consent, family can view live location, receive clinical notes, and join via in-app video call — perfect for adult children living interstate.",
  },
];

function SubPage() {
  const { service, sub } = Route.useLoaderData();
  const params = Route.useParams();
  const seo = findSubSEO(params.service, params.sub);
  const faqs = seo?.faqs ?? FAQ;
  const heroImg = subImage(service.slug, sub.slug);

  return (
    <>
      <PageHero image={heroImg} eyebrow={`${service.name} · ${sub.tagline}`} title={sub.title} lead={sub.description}>
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <Link
            to="/book"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 sm:px-6 py-3 sm:py-3.5 text-sm font-semibold text-accent-foreground shadow-glow hover:scale-[1.03] transition-smooth"
          >
            Book now <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 backdrop-blur border border-primary-foreground/20 px-5 sm:px-6 py-3 sm:py-3.5 text-sm font-semibold hover:bg-primary-foreground/20 transition-smooth"
          >
            <Phone className="h-4 w-4" /> Speak to dispatch
          </Link>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm text-primary-foreground/80 w-full sm:w-auto">
            <span className="flex items-center gap-2">
              <IndianRupee className="h-4 w-4 text-accent" />
              <span>From ₹{sub.priceFrom}</span>
            </span>
            <span className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-accent" />
              <span>{sub.duration}</span>
            </span>
            <span className="flex items-center gap-2">
              <Star className="h-4 w-4 text-accent fill-current" />
              <span>4.9 avg rating</span>
            </span>
          </div>
        </div>
      </PageHero>

      {/* Breadcrumb */}
      <Section className="mt-8">
        <nav className="text-sm text-muted-foreground flex items-center gap-2 flex-wrap">
          <Link to="/" className="hover:text-foreground">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <Link to="/services" className="hover:text-foreground">
            Services
          </Link>
          <ChevronRight className="h-3 w-3" />
          <Link to="/services/$service" params={{ service: service.slug }} className="hover:text-foreground">
            {service.name}
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground font-medium">{sub.title}</span>
        </nav>
      </Section>

      {/* OVERVIEW + STICKY PRICING */}
      <Section className="mt-10 grid lg:grid-cols-[1.2fr_1fr] gap-12 items-start">
        <div>
          <div className="relative rounded-3xl overflow-hidden shadow-3d">
            <img
              src={heroImg}
              alt={`${sub.title} delivered at home`}
              className="w-full h-[420px] object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/45" />
            <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
              <span className="rounded-full bg-card/95 backdrop-blur px-3 py-1 text-xs font-semibold text-foreground">
                In-home
              </span>
              <span className="rounded-full bg-card/95 backdrop-blur px-3 py-1 text-xs font-semibold text-foreground">
                Hospital
              </span>
              <span className="rounded-full bg-card/95 backdrop-blur px-3 py-1 text-xs font-semibold text-foreground">
                Aged care
              </span>
            </div>
          </div>

          <div className="mt-10">
            <Eyebrow>Overview</Eyebrow>
            <h2 className="mt-4 font-display text-2xl sm:text-3xl md:text-4xl font-bold">
              About {sub.title.toLowerCase()}
            </h2>
            {seo ? (
              seo.overview.map((p, i) => (
                <p
                  key={i}
                  className={`${i === 0 ? "mt-5 text-foreground/85 text-base sm:text-lg" : "mt-4 text-muted-foreground"} leading-relaxed`}
                >
                  {p}
                </p>
              ))
            ) : (
              <>
                <p className="mt-5 text-foreground/80 leading-relaxed text-base sm:text-lg">{sub.description}</p>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  {sub.title} with Mera Mate is delivered by Indian registered professionals who specialise in this
                  area. Every mate matched holds documented experience in{" "}
                  <span className="font-semibold text-foreground">{sub.tagline.toLowerCase()}</span>.
                </p>
              </>
            )}
          </div>

          {/* WHAT'S INCLUDED */}
          <div className="mt-12">
            <Eyebrow>What's included</Eyebrow>
            <h3 className="mt-4 font-display text-2xl md:text-3xl font-bold">Every visit, every time.</h3>
            <ul className="mt-6 grid sm:grid-cols-2 gap-3">
              {sub.bullets.map((b: string) => (
                <li key={b} className="flex gap-3 p-4 rounded-2xl bg-secondary/60 border border-border/40">
                  <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                  <span className="text-foreground/90 text-sm leading-relaxed">{b}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* WHO IT'S FOR */}
          {seo?.whoFor && seo.whoFor.length > 0 && (
            <div className="mt-12">
              <Eyebrow>Who it's for</Eyebrow>
              <h3 className="mt-4 font-display text-2xl md:text-3xl font-bold">Built for people like you.</h3>
              <div className="mt-6 grid sm:grid-cols-2 gap-4">
                {seo.whoFor.map((w) => (
                  <div key={w.title} className="rounded-2xl bg-card border border-border/60 p-5 shadow-soft">
                    <div className="flex items-start gap-3">
                      <Users className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <div>
                        <div className="font-display text-lg font-semibold">{w.title}</div>
                        <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{w.body}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* BENEFITS */}
          {seo?.benefits && seo.benefits.length > 0 && (
            <div className="mt-12">
              <Eyebrow>Why families choose Mera Mate</Eyebrow>
              <h3 className="mt-4 font-display text-2xl md:text-3xl font-bold">Real benefits, measurable outcomes.</h3>
              <div className="mt-6 grid sm:grid-cols-2 gap-4">
                {seo.benefits.map((b) => (
                  <div key={b.title} className="rounded-2xl bg-gradient-card border border-border/60 p-5 shadow-soft">
                    <div className="flex items-start gap-3">
                      <Sparkles className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <div>
                        <div className="font-display text-lg font-semibold">{b.title}</div>
                        <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{b.body}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* STICKY PRICING CARD */}
        <aside className="lg:sticky lg:top-24 self-start rounded-3xl bg-gradient-card border border-border/60 p-7 shadow-elevated">
          <div className="text-xs font-semibold uppercase tracking-wider text-accent">Transparent pricing</div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-display text-5xl font-bold text-primary">₹{sub.priceFrom}</span>
            <span className="text-muted-foreground">/ {sub.duration}</span>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Flat-rate. No surge pricing. Public-holiday loading shown upfront.
          </p>

          <div className="mt-5 space-y-2.5 text-sm">
            {[
              "GST included",
              "council-registered professional",
              "Live GPS tracking + OTP verification",
              "Clinical notes & tax invoice emailed",
              "Free cancellation up to 4 hours",
            ].map((x) => (
              <div key={x} className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                <span className="text-foreground/80">{x}</span>
              </div>
            ))}
          </div>

          <Link
            to="/book"
            className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-soft hover:shadow-glow transition-smooth"
          >
            Book this service <ArrowRight className="h-4 w-4" />
          </Link>
          <div className="mt-3 text-center text-xs text-muted-foreground">No payment until after the visit</div>

          <div className="mt-6 pt-6 border-t border-border/60">
            <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
              Funding accepted
            </div>
            <div className="flex flex-wrap gap-2">
              {["Ayushman Bharat", "CGHS", "ECHS", "Corporate", "TPA", "Self-pay"].map((f) => (
                <span key={f} className="rounded-full bg-primary/8 text-primary text-[11px] font-semibold px-2.5 py-1">
                  {f}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-border/60">
            <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
              Conditions we treat
            </div>
            <div className="flex flex-wrap gap-2">
              {sub.conditions.map((c: string) => (
                <span key={c} className="rounded-full bg-accent/10 text-foreground text-xs font-medium px-3 py-1.5">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </Section>

      {/* HOW IT WORKS — 6 step timeline */}
      <Section className="mt-32">
        <div className="text-center max-w-2xl mx-auto">
          <Eyebrow>Step-by-step</Eyebrow>
          <h2 className="mt-4 font-display text-3xl md:text-5xl font-bold tracking-tight text-balance">
            How a {sub.title.toLowerCase()} booking works.
          </h2>
          <p className="mt-4 text-muted-foreground">
            From the tap of a button to a tax invoice in your inbox — here's exactly what happens.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROCESS_STEPS.map((step, idx) => (
            <div
              key={step.t}
              className="group relative rounded-3xl bg-card border border-border/60 p-7 shadow-soft hover:shadow-elevated hover:-translate-y-1 transition-smooth"
            >
              <div className="absolute top-5 right-5 font-display text-5xl font-bold text-primary/5 group-hover:text-accent/20 transition-smooth">
                0{idx + 1}
              </div>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-deep text-primary-foreground shadow-soft">
                <step.i className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold">{step.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{step.d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* WHAT TO EXPECT — instructions */}
      <Section className="mt-32">
        <div className="rounded-3xl bg-gradient-card border border-border/60 p-8 md:p-12 shadow-soft">
          <div className="grid lg:grid-cols-[1fr_2fr] gap-10">
            <div>
              <Eyebrow>Patient instructions</Eyebrow>
              <h2 className="mt-4 font-display text-3xl md:text-4xl font-bold text-balance">
                What to expect on the day.
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                A clear, simple breakdown so you and your family know exactly how the visit will run. No surprises.
              </p>
              <div className="mt-6 rounded-2xl bg-accent/10 border border-accent/20 p-5">
                <div className="flex items-center gap-2 text-accent font-semibold text-sm">
                  <AlertCircle className="h-4 w-4" /> Important
                </div>
                <p className="mt-2 text-sm text-foreground/80">
                  If your symptoms worsen acutely (chest pain, severe shortness of breath, loss of consciousness) call{" "}
                  <span className="font-bold">112</span> (India emergency) or <span className="font-bold">108</span>{" "}
                  (ambulance) immediately. Mera Mate is not an emergency service.
                </p>
              </div>
            </div>
            <ol className="space-y-5">
              {WHAT_TO_EXPECT.map((w, i) => (
                <li key={w.t} className="flex gap-4">
                  <span className="shrink-0 flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-foreground font-bold text-sm shadow-glow">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold">{w.t}</h3>
                    <p className="mt-1 text-muted-foreground leading-relaxed">{w.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      {/* PREPARE FOR YOUR VISIT — checklist */}
      <Section className="mt-32">
        <div className="grid lg:grid-cols-2 gap-10">
          <div className="rounded-3xl bg-card border border-border/60 p-8 shadow-soft">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <ClipboardList className="h-5 w-5" />
              </span>
              <h3 className="font-display text-2xl font-bold">Before your mate arrives</h3>
            </div>
            <ul className="mt-6 space-y-3 text-sm">
              {[
                "Clear a 2m x 2m space for the session (a living-room rug is perfect).",
                "Have current medications, GP letters or imaging reports ready.",
                "Wear loose, comfortable clothing — gym wear is ideal for physio.",
                "Charge your phone — you'll need it for the OTP.",
                "Add gate codes, lift numbers or pet warnings in the booking notes.",
              ].map((x) => (
                <li key={x} className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                  <span className="text-foreground/80">{x}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-primary-deep text-primary-foreground p-8 shadow-3d relative overflow-hidden">
            <div className="absolute -top-16 -right-16 blob bg-accent/30 h-56 w-56" />
            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <Sparkles className="h-5 w-5" />
                </span>
                <h3 className="font-display text-2xl font-bold">What your mate brings</h3>
              </div>
              <ul className="mt-6 space-y-3 text-sm">
                {[
                  "Professional ID badge & branded uniform.",
                  "All clinical equipment for the session (no setup required from you).",
                  "Hand sanitiser, gloves, mask — strict infection-control protocol.",
                  "A printed care plan you can keep on the fridge.",
                  "A friendly, calm, judgement-free presence. Always.",
                ].map((x) => (
                  <li key={x} className="flex gap-2">
                    <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                    <span className="text-primary-foreground/85">{x}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* TRUST STRIP */}
      <Section className="mt-32">
        <div className="grid md:grid-cols-4 gap-5">
          {[
            { i: ShieldCheck, t: "Police-checked", d: "National criminal & WWVP check on every mate." },
            { i: Award, t: "Council verified", d: "Clinical registration audited monthly." },
            { i: HeartHandshake, t: "₹2 Cr insured", d: "Professional indemnity on every visit." },
            { i: Star, t: "4.9★ rated", d: "Across 12,400+ visits Delhi NCR." },
          ].map((f) => (
            <div key={f.t} className="rounded-2xl bg-card border border-border/60 p-5 text-center shadow-soft">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                <f.i className="h-5 w-5" />
              </span>
              <div className="mt-3 font-display text-lg font-semibold">{f.t}</div>
              <div className="text-xs text-muted-foreground mt-1 leading-relaxed">{f.d}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section className="mt-32">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-10">
          <div>
            <Eyebrow>FAQs</Eyebrow>
            <h2 className="mt-4 font-display text-3xl md:text-4xl font-bold text-balance">
              Questions families ask about {sub.title.toLowerCase()}.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Can't find what you need? Our dispatch team is on the phone 24/7.
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent transition-smooth"
            >
              Talk to a human <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl bg-white border border-primary/15 p-5 shadow-soft open:shadow-elevated open:border-primary/40 transition-smooth"
              >
                <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-display text-lg font-semibold text-primary-deep">
                  {f.q}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-soft transition-transform group-open:rotate-90">
                    <ChevronRight className="h-4 w-4 text-white" />
                  </span>
                </summary>
                <p className="mt-3 text-sm text-foreground/75 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      {/* OTHER SUBS IN SAME SERVICE */}
      <Section className="mt-32">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <Eyebrow>Keep exploring</Eyebrow>
            <h3 className="mt-3 font-display text-2xl md:text-3xl font-bold">
              More {service.name.toLowerCase()} options
            </h3>
          </div>
          <Link
            to="/services/$service"
            params={{ service: service.slug }}
            className="text-sm font-semibold text-primary hover:text-accent inline-flex items-center gap-1"
          >
            All {service.name.toLowerCase()} services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {service.subs
            .filter((s: (typeof service.subs)[number]) => s.slug !== sub.slug)
            .map((s: (typeof service.subs)[number]) => (
              <Link
                key={s.slug}
                to="/services/$service/$sub"
                params={{ service: service.slug, sub: s.slug }}
                className="group rounded-2xl bg-gradient-card border border-border/60 p-5 hover:shadow-elevated hover:-translate-y-1 transition-smooth"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-accent">{s.tagline}</div>
                <div className="mt-2 font-display text-lg font-semibold group-hover:text-primary transition-smooth">
                  {s.title}
                </div>
                <div className="mt-1 text-xs text-muted-foreground line-clamp-2">{s.description}</div>
                <div className="mt-4 flex items-center justify-between pt-3 border-t border-border/60">
                  <span className="text-xs text-muted-foreground">
                    From <span className="font-semibold text-foreground">₹{s.priceFrom}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-primary group-hover:translate-x-1 transition-smooth" />
                </div>
              </Link>
            ))}
        </div>
      </Section>

      <SEOContent {...buildSubSEO(service, sub)} />

      <CTABanner
        title={`Need ${sub.title.toLowerCase()}?`}
        subtitle="Match with a verified Mera Mate professional today. GPS-tracked. OTP-verified. Insurance-ready."
      />
      <div className="h-20" />
    </>
  );
}
