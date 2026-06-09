import { createFileRoute, Link } from "@tanstack/react-router";
import { BANNERS } from "@/lib/banners";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { SERVICES } from "@/lib/services-data";
import { PageHero, Section } from "@/components/site/Section";
import { CTABanner } from "@/components/site/CTABanner";
import { SEOContent } from "@/components/site/SEOContent";
import { SERVICES_INDEX_SEO } from "@/lib/seo-copy";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "All healthcare services — Mera Mate India" },
      { name: "description", content: "Browse all six core Mera Mate services: physiotherapy, dietitian, nutritionist, caregiver, patient attendant, elder-care specialist. Verified, council-registered, Insurance-ready." },
      { property: "og:title", content: "All services — Mera Mate" },
      { property: "og:description", content: "Six healthcare services delivered to your door across India." },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesIndex,
});

function ServicesIndex() {
  return (
    <>
      <PageHero
        image={BANNERS.services}
        eyebrow="6 services · 15+ specialisations"
        title="Every kind of care, one app."
        lead="From physiotherapy to palliative companionship — every Mera Mate professional is verified, insured and ready to come to you."
      />

      <Section className="mt-16 space-y-7">
        {SERVICES.map((s, i) => (
          <motion.div
            key={s.slug}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: i * 0.09, duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <Link to="/services/$service" params={{ service: s.slug }} className="group relative block">
              {/* Outer animated glow */}
              <div className="pointer-events-none absolute -inset-px rounded-[1.55rem] bg-gradient-to-r from-accent/0 via-primary-glow/0 to-accent/0 opacity-0 blur-2xl transition-opacity duration-500 group-hover:from-accent/40 group-hover:via-primary-glow/30 group-hover:to-accent/40 group-hover:opacity-100" />

              <article className="relative grid md:grid-cols-[1fr_2fr] gap-6 rounded-3xl bg-gradient-card border border-border/60 overflow-hidden shadow-soft transition-all duration-500 group-hover:shadow-3d group-hover:border-accent/50 group-hover:-translate-y-1">
                <div className="relative h-56 md:h-auto overflow-hidden">
                  <img src={s.image} alt={s.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-110" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/40 to-black/70 transition-opacity duration-500 group-hover:opacity-80" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-accent/30 via-transparent to-primary-glow/30 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  <div className="absolute top-4 left-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-card/95 backdrop-blur text-primary shadow-elevated ring-1 ring-white/20 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                    <s.icon className="h-5 w-5" />
                  </div>

                  {/* Price floating badge */}
                  <div className="absolute bottom-4 left-4 rounded-2xl bg-white/95 backdrop-blur px-3.5 py-2 shadow-elevated ring-1 ring-white/40">
                    <div className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">From</div>
                    <div className="font-display text-lg font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent leading-none">
                      ₹{s.priceFrom}<span className="text-[10px] text-muted-foreground font-medium ml-0.5">/{s.unit}</span>
                    </div>
                  </div>
                </div>

                <div className="relative p-7 md:p-10">
                  {/* Hover glow blob */}
                  <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-accent/15 blur-3xl opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

                  <div className="relative">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-accent/12 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-accent ring-1 ring-accent/20">
                      <Sparkles className="h-3 w-3" /> {s.tagline}
                    </div>
                    <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold bg-gradient-to-br from-foreground via-foreground to-foreground/70 bg-clip-text text-transparent">{s.name}</h2>
                    <p className="mt-3 text-muted-foreground leading-relaxed line-clamp-2 md:line-clamp-none">{s.longDescription}</p>

                    {/* Top benefits */}
                    {s.benefits?.length ? (
                      <ul className="mt-5 grid sm:grid-cols-2 gap-x-5 gap-y-2">
                        {s.benefits.slice(0, 4).map((b: string) => (
                          <li key={b} className="flex items-start gap-2 text-xs text-foreground/85">
                            <CheckCircle2 className="h-3.5 w-3.5 text-accent shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {s.subs.map((sub) => (
                        <span key={sub.slug} className="rounded-full bg-accent/90 border border-accent/40 text-[11px] font-medium text-accent-foreground px-2.5 py-1 transition-colors duration-300 group-hover:bg-accent group-hover:border-accent">
                          {sub.title}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-4">
                      <span className="text-xs text-muted-foreground">
                        From <span className="font-bold text-foreground">₹{s.priceFrom}</span> / {s.unit}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-accent-foreground shadow-soft transition-all duration-300 group-hover:shadow-glow">
                        Explore {s.shortName} <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            </Link>
          </motion.div>
        ))}
      </Section>

      <SEOContent {...SERVICES_INDEX_SEO} />
      <CTABanner />
      <div className="h-20" />
    </>
  );
}
