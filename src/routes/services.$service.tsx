import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { BANNERS } from "@/lib/banners";
import { ArrowRight, CheckCircle2, Sparkles, MapPin, Stethoscope } from "lucide-react";
import { motion } from "framer-motion";
import { findService, SERVICES } from "@/lib/services-data";
import { SERVICE_SEO } from "@/lib/service-seo";
import { SERVICE_CONTENT } from "@/lib/service-content";
import { PageHero, Section, Eyebrow } from "@/components/site/Section";
import { CTABanner } from "@/components/site/CTABanner";
import { SEOContent } from "@/components/site/SEOContent";
import { buildServiceSEO } from "@/lib/seo-copy";

export const Route = createFileRoute("/services/$service")({
  loader: ({ params }) => {
    const s = findService(params.service);
    if (!s) throw notFound();
    return { service: s };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [{ title: "Service — Mera Mate" }] };
    const s = loaderData.service;
    const seo = SERVICE_SEO[s.slug];
    const content = SERVICE_CONTENT[s.slug];
    const heroImg = BANNERS.service[s.slug] ?? BANNERS.services;
    const kwBase = `${s.name.toLowerCase()} at home, home ${s.shortName.toLowerCase()}, ${s.shortName.toLowerCase()} near me, ${s.shortName.toLowerCase()} mumbai delhi bengaluru hyderabad chennai pune, book ${s.shortName.toLowerCase()} online india`;
    const cities = ["Delhi", "Delhi", "Noida", "Gurgaon", "Greater Noida", "Gurgaon", "Noida", "Greater Noida"];
    return {
      meta: [
        { title: `${s.name} at home in India — Book in 12 min · Mera Mate` },
        { name: "description", content: `${s.description} Book a verified ${s.shortName.toLowerCase()} from ₹${s.priceFrom} per ${s.unit} across Delhi, Noida, Greater Noida & Gurgaon. Average arrival 12 minutes.` },
        { name: "keywords", content: content ? `${kwBase}, ${content.keywords}` : kwBase },
        { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
        { name: "author", content: "Mera Mate" },
        { name: "geo.region", content: "IN" },
        { name: "geo.placename", content: "India" },
        { property: "og:title", content: `${s.name} at home — Mera Mate` },
        { property: "og:description", content: s.description },
        { property: "og:url", content: `/services/${params.service}` },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: "Mera Mate" },
        { property: "og:locale", content: "en_IN" },
        { property: "og:image", content: heroImg },
        { property: "og:image:alt", content: `${s.name} at home with Mera Mate` },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: `${s.name} at home — Mera Mate` },
        { name: "twitter:description", content: s.description },
        { name: "twitter:image", content: heroImg },
      ],
      links: [{ rel: "canonical", href: `/services/${params.service}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `/services/${params.service}#service`,
            name: s.name,
            description: s.longDescription,
            serviceType: s.name,
            category: "Home Healthcare",
            image: heroImg,
            url: `/services/${params.service}`,
            provider: {
              "@type": "Organization",
              "@id": "/#organization",
              name: "Mera Mate",
              url: "/",
              logo: "/favicon.ico",
              telephone: "+91-70000-62726",
              areaServed: "IN",
            },
            areaServed: cities.map((c) => ({ "@type": "City", name: c, containedInPlace: { "@type": "Country", name: "India" } })),
            audience: { "@type": "PeopleAudience", geographicArea: { "@type": "Country", name: "India" } },
            availableChannel: {
              "@type": "ServiceChannel",
              serviceUrl: `/book?service=${s.slug}`,
              servicePhone: "+91-70000-62726",
              availableLanguage: ["English", "Hindi", "Marathi", "Tamil", "Telugu", "Kannada", "Bengali"],
            },
            offers: {
              "@type": "Offer",
              priceCurrency: "INR",
              price: s.priceFrom,
              priceSpecification: {
                "@type": "UnitPriceSpecification",
                price: s.priceFrom,
                priceCurrency: "INR",
                unitText: s.unit,
              },
              availability: "https://schema.org/InStock",
              url: `/book?service=${s.slug}`,
            },
            ...(seo && seo.pricing.length
              ? {
                  hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: `${s.name} plans`,
                    itemListElement: seo.pricing.map((tier: typeof seo.pricing[number]) => ({
                      "@type": "Offer",
                      name: tier.name,
                      price: tier.price,
                      priceCurrency: "INR",
                      priceSpecification: { "@type": "UnitPriceSpecification", price: tier.price, priceCurrency: "INR", unitText: tier.unit },
                      description: tier.includes.join(" · "),
                    })),
                  },
                }
              : {}),
            ...(s.subs?.length
              ? {
                  hasPart: s.subs.map((sub: typeof s.subs[number]) => ({
                    "@type": "Service",
                    name: sub.title,
                    description: sub.description,
                    url: `/services/${s.slug}/${sub.slug}`,
                  })),
                }
              : {}),
            aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "1284", bestRating: "5", worstRating: "1" },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": "/#organization",
            name: "Mera Mate",
            legalName: "Mera Mate Pvt Ltd",
            url: "/",
            logo: "/favicon.ico",
            telephone: "+91-70000-62726",
            email: "care@meramate.in",
            areaServed: "IN",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Level 8, Statesman House, Barakhamba Road, Connaught Place",
              addressLocality: "Delhi",
              addressRegion: "DL",
              postalCode: "400051",
              addressCountry: "IN",
            },
            contactPoint: {
              "@type": "ContactPoint",
              telephone: "+91-70000-62726",
              contactType: "customer service",
              areaServed: "IN",
              availableLanguage: ["English", "Hindi"],
            },
            sameAs: [
              "https://www.linkedin.com/company/meramate",
              "https://www.instagram.com/meramate",
              "https://twitter.com/meramate",
              "https://www.facebook.com/meramate",
            ],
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
              { "@type": "ListItem", position: 3, name: s.name, item: `/services/${params.service}` },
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
                  mainEntity: seo.faqs.map((f: typeof seo.faqs[number]) => ({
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


  component: ServicePage,
});

function ServicePage() {
  const { service } = Route.useLoaderData();
  const seo = SERVICE_SEO[service.slug];
  const content = SERVICE_CONTENT[service.slug];


  return (
    <>
      <PageHero
        image={BANNERS.service[service.slug] ?? BANNERS.services}
        eyebrow={service.tagline}
        title={service.name + " services across India"}
        lead={service.longDescription}
      >
        <div className="flex flex-wrap gap-3">
          <Link to="/book" search={{ service: service.slug } as never} className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-glow hover:scale-[1.03] transition-smooth">
            Book a {service.shortName.toLowerCase()} <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/pricing" className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 backdrop-blur border border-primary-foreground/20 px-6 py-3.5 text-sm font-semibold hover:bg-primary-foreground/20 transition-smooth">
            View pricing
          </Link>
        </div>
      </PageHero>

      <Section className="mt-16">
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 items-center">
          <div className="relative rounded-3xl overflow-hidden shadow-3d">
            <img src={service.image} alt={service.name} className="w-full h-auto object-cover" loading="lazy" width={1400} height={900} />
          </div>
          <div>
            <Eyebrow>Why Mera Mate</Eyebrow>
            <h2 className="mt-4 font-display text-3xl md:text-4xl font-bold text-balance">A better way to get {service.shortName.toLowerCase()} care.</h2>
            <ul className="mt-8 space-y-4">
              {service.benefits.map((b: string) => (
                <li key={b} className="flex gap-3"><CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" /><span className="text-foreground/90">{b}</span></li>
              ))}
            </ul>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-primary-deep p-5 shadow-elevated ring-1 ring-white/10">
                <div className="text-xs font-semibold uppercase tracking-widest text-white/80">From</div>
                <div className="mt-1 font-display text-3xl font-bold text-white">₹{service.priceFrom}</div>
                <div className="text-xs text-white/80">per {service.unit}</div>
              </div>
              <div className="rounded-2xl bg-primary-deep p-5 shadow-elevated ring-1 ring-white/10">
                <div className="text-xs font-semibold uppercase tracking-widest text-white/80">Avg arrival</div>
                <div className="mt-1 font-display text-3xl font-bold text-white">12 min</div>
                <div className="text-xs text-white/80">capital cities</div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {content && (
        <Section className="mt-32">
          <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 items-start">
            <div>
              <Eyebrow>About {service.shortName.toLowerCase()} care</Eyebrow>
              <h2 className="mt-4 font-display text-3xl md:text-4xl font-bold text-balance">
                {service.name} care, delivered the Mera Mate way
              </h2>
              <div className="mt-6 space-y-5 text-foreground/85 leading-relaxed">
                {content.intro.map((p) => (<p key={p.slice(0, 24)}>{p}</p>))}
              </div>
            </div>
            <div className="rounded-3xl bg-gradient-soft border border-border/60 p-7 shadow-soft">
              <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                <MapPin className="h-4 w-4" /> Available across India
              </div>
              <p className="mt-2 text-xs text-muted-foreground">12-min average dispatch across Delhi NCR, scheduled visits in tier-2 cities.</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {content.cities.map((c) => (
                  <span key={c} className="rounded-full bg-card border border-border/60 px-3 py-1.5 text-xs font-medium text-foreground/80">{c}</span>
                ))}
              </div>
              <div className="mt-6 border-t border-border/60 pt-5">
                <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Empanelled with</div>
                <div className="mt-2 text-sm text-foreground/85 leading-relaxed">Ayushman Bharat PM-JAY · CGHS · ECHS · Star Health · HDFC ERGO · ICICI Lombard · Niva Bupa · corporate TPAs</div>
              </div>
            </div>
          </div>
        </Section>
      )}

      {content && (
        <Section className="mt-32">
          <div className="text-center max-w-2xl mx-auto">
            <Eyebrow>Conditions we cover</Eyebrow>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold text-balance">{service.shortName} care for every condition</h2>
            <p className="mt-4 text-muted-foreground">Our network covers the full clinical and lifestyle spectrum — from acute recovery to chronic management.</p>
          </div>
          <div className="mt-12 grid md:grid-cols-3 gap-5">
            {content.conditions.map((group) => (
              <div key={group.title} className="rounded-3xl bg-card border border-border/60 p-7 shadow-soft">
                <div className="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-accent/10 text-accent">
                  <Stethoscope className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold">{group.title}</h3>
                <ul className="mt-4 space-y-2">
                  {group.items.map((it) => (
                    <li key={it} className="flex gap-2 text-sm text-foreground/85">
                      <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" /> {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>
      )}

      {content && (
        <Section className="mt-32">
          <div className="text-center max-w-2xl mx-auto">
            <Eyebrow>How it works</Eyebrow>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold text-balance">From booking to recovery in four steps</h2>
          </div>
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {content.process.map((p) => (
              <div key={p.step} className="rounded-3xl bg-gradient-card border border-border/60 p-6 shadow-soft">
                <div className="font-display text-4xl font-bold text-accent">{p.step}</div>
                <h3 className="mt-3 font-semibold text-lg">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </Section>
      )}


      <Section className="mt-32">
        <div className="text-center max-w-2xl mx-auto">
          <Eyebrow>Specialisations</Eyebrow>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold text-balance">{service.name} subcategories</h2>
          <p className="mt-4 text-muted-foreground">Choose the type of care that fits your situation. Every Mera Mate professional carries multiple specialisations.</p>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {service.subs.map((sub: typeof service.subs[number], i: number) => (
            <motion.div
              key={sub.slug}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.08, duration: 0.55, ease: [0.21, 0.47, 0.32, 0.98] }}
              whileHover={{ y: -6 }}
            >
              <Link to="/services/$service/$sub" params={{ service: service.slug, sub: sub.slug }} className="group relative block h-full">
                {/* Outer glow */}
                <div className="pointer-events-none absolute -inset-px rounded-[1.55rem] bg-gradient-to-br from-accent/0 via-accent/0 to-primary/0 opacity-0 blur-xl transition-opacity duration-500 group-hover:from-accent/40 group-hover:via-primary-glow/30 group-hover:to-accent/40 group-hover:opacity-100" />
                <article className="relative h-full overflow-hidden rounded-3xl bg-gradient-card border border-border/60 p-7 shadow-soft transition-all duration-500 group-hover:shadow-3d group-hover:border-accent/50">
                  {/* Hover glow blob */}
                  <div className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-accent/20 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="pointer-events-none absolute -bottom-24 -left-16 h-48 w-48 rounded-full bg-primary-glow/15 blur-3xl opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

                  <div className="relative">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-accent/12 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-accent ring-1 ring-accent/20">
                      <Sparkles className="h-3 w-3" /> {sub.tagline}
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold leading-tight bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent">{sub.title}</h3>
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed line-clamp-3">{sub.description}</p>

                    {/* Top 2 bullets as benefit chips */}
                    {sub.bullets?.length ? (
                      <ul className="mt-5 space-y-2">
                        {sub.bullets.slice(0, 2).map((b: string) => (
                          <li key={b} className="flex gap-2 text-xs text-foreground/80">
                            <CheckCircle2 className="h-3.5 w-3.5 text-accent shrink-0 mt-0.5" /> {b}
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    <div className="mt-6 pt-5 border-t border-border/60 flex items-end justify-between gap-3">
                      <div>
                        <div className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">From</div>
                        <div className="font-display text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                          ₹{sub.priceFrom}
                          <span className="text-xs font-medium text-muted-foreground ml-1">/ {sub.duration}</span>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-300">
                        Learn more <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section className="mt-32">
        <div className="rounded-3xl bg-gradient-soft border border-border/60 p-10 md:p-14">
          <div className="grid lg:grid-cols-[1fr_2fr] gap-10">
            <div>
              <Eyebrow>Who it's for</Eyebrow>
              <h3 className="mt-4 font-display text-3xl font-bold">Built for your situation</h3>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {service.whoFor.map((w: string) => (
                <div key={w} className="flex items-start gap-3 rounded-2xl bg-card p-4 shadow-soft">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent shrink-0"><CheckCircle2 className="h-4 w-4" /></span>
                  <div className="text-sm font-medium">{w}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {seo && (
        <Section className="mt-32" id="pricing">
          <div className="text-center max-w-2xl mx-auto">
            <Eyebrow>Transparent pricing</Eyebrow>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold text-balance">{service.shortName} pricing in India</h2>
            <p className="mt-4 text-muted-foreground">No hidden fees. GST included. Cancel up to 2 hours before your visit at no charge.</p>
          </div>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {seo.pricing.map((tier: typeof seo.pricing[number]) => (
              <div
                key={tier.name}
                className={`relative rounded-3xl border p-7 flex flex-col ${
                  tier.highlight
                    ? "border-accent bg-card shadow-elevated ring-2 ring-accent/30"
                    : "border-border/60 bg-card shadow-soft"
                }`}
              >
                {tier.highlight && (
                  <span className="absolute -top-3 left-7 inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground shadow-soft">
                    <Sparkles className="h-3 w-3" /> Most popular
                  </span>
                )}
                <div className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">{tier.name}</div>
                <div className="mt-3 flex items-baseline gap-1">
                  {tier.price > 0 ? (
                    <>
                      <span className="font-display text-4xl font-bold text-primary">₹{tier.price.toLocaleString("en-IN")}</span>
                      <span className="text-sm text-muted-foreground">/ {tier.unit}</span>
                    </>
                  ) : (
                    <span className="font-display text-2xl font-bold text-primary">{tier.unit}</span>
                  )}
                </div>
                <ul className="mt-6 space-y-3 flex-1">
                  {tier.includes.map((inc: string) => (
                    <li key={inc} className="flex gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                      <span className="text-foreground/90">{inc}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/book"
                  search={{ service: service.slug } as never}
                  className={`mt-7 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-smooth ${
                    tier.highlight
                      ? "bg-accent text-accent-foreground hover:scale-[1.02] shadow-glow"
                      : "bg-secondary text-foreground hover:bg-secondary/80"
                  }`}
                >
                  Book this plan <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </Section>
      )}

      {seo && (
        <Section className="mt-32" id="faqs">
          <div className="grid lg:grid-cols-[1fr_2fr] gap-12">
            <div>
              <Eyebrow>FAQs</Eyebrow>
              <h2 className="mt-4 font-display text-3xl md:text-4xl font-bold text-balance">
                Everything families ask about {service.shortName.toLowerCase()} care
              </h2>
              <p className="mt-4 text-muted-foreground">Still unsure? Our dispatch team answers calls 24×7 on +91 70000 62726.</p>
            </div>
            <div className="space-y-3">
              {seo.faqs.map((f: typeof seo.faqs[number]) => (
                <details key={f.q} className="group rounded-2xl border border-primary/15 bg-white p-5 shadow-soft open:shadow-elevated open:border-primary/40 transition-all">
                  <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-semibold text-primary-deep">
                    {f.q}
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground group-open:rotate-45 transition-transform shadow-soft">+</span>
                  </summary>
                  <p className="mt-3 text-sm text-foreground/75 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </Section>
      )}

      <Section className="mt-32">
        <h3 className="font-display text-2xl font-bold mb-6">Other services</h3>
        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-3">
          {SERVICES.filter((s) => s.slug !== service.slug).map((s) => (
            <Link key={s.slug} to="/services/$service" params={{ service: s.slug }} className="rounded-2xl bg-card border border-border/60 p-4 hover:shadow-soft transition-smooth">
              <s.icon className="h-5 w-5 text-primary" />
              <div className="mt-2 font-semibold text-sm">{s.name}</div>
              <div className="text-xs text-muted-foreground mt-1 line-clamp-1">{s.tagline}</div>
            </Link>
          ))}
        </div>
      </Section>

      <SEOContent {...buildServiceSEO(service)} />

      <CTABanner title={`Book a verified ${service.shortName.toLowerCase()} today`} />
      <div className="h-20" />
    </>
  );
}
