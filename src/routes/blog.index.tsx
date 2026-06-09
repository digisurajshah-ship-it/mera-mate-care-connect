import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Clock, Sparkles } from "lucide-react";
import { PageHero, Section } from "@/components/site/Section";
import { CTABanner } from "@/components/site/CTABanner";
import { BLOG_POSTS } from "@/lib/blog-data";
import { BANNERS } from "@/lib/banners";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Home Healthcare Blog — Mera Mate India" },
      { name: "description", content: "Expert guides on home physiotherapy, dementia care, post-surgery recovery, diabetic diets, sports nutrition and hospital attendants in Delhi NCR — by Mera Mate clinicians." },
      { name: "keywords", content: "home healthcare blog india, physiotherapy blog delhi, elder care articles, diabetes diet india, post surgery recovery noida, hospital attendant gurgaon" },
      { property: "og:title", content: "Mera Mate Blog — Home Healthcare in Delhi NCR" },
      { property: "og:description", content: "Practical guides on home physiotherapy, elder care, recovery and nutrition by India's home-healthcare clinicians." },
      { property: "og:url", content: "https://meramate.lovable.app/blog" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: BANNERS.howItWorks },
    ],
    links: [{ rel: "canonical", href: "https://meramate.lovable.app/blog" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Blog",
        name: "Mera Mate Home Healthcare Blog",
        url: "https://meramate.lovable.app/blog",
        blogPost: BLOG_POSTS.map((p) => ({
          "@type": "BlogPosting",
          headline: p.title,
          datePublished: p.date,
          author: { "@type": "Person", name: p.author },
          url: `https://meramate.lovable.app/blog/${p.slug}`,
          image: p.image,
        })),
      }),
    }],
  }),
  component: BlogIndex,
});

const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" });

function BlogIndex() {
  const [featured, ...rest] = BLOG_POSTS;
  return (
    <>
      <PageHero
        image={BANNERS.howItWorks}
        eyebrow="Home healthcare journal"
        title="Practical guides from India's home-care clinicians."
        lead="Expert-written articles on physiotherapy, elder care, post-surgery recovery and clinical nutrition — written for Indian families."
      />

      {/* Featured */}
      <Section className="mt-16">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <Link to="/blog/$slug" params={{ slug: featured.slug }} className="group relative block overflow-hidden rounded-3xl border border-border/60 shadow-soft hover:shadow-3d transition-all duration-500">
            <div className="grid md:grid-cols-2">
              <div className="relative h-72 md:h-auto overflow-hidden">
                <img src={featured.image} alt={featured.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-transparent to-primary/30" />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-accent-foreground shadow-soft">
                  <Sparkles className="h-3 w-3" /> Featured
                </span>
              </div>
              <div className="bg-gradient-card p-8 md:p-10 flex flex-col justify-center">
                <div className="text-xs font-semibold uppercase tracking-wider text-accent">{featured.category}</div>
                <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold leading-tight">{featured.title}</h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">{featured.excerpt}</p>
                <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> {fmt(featured.date)}</span>
                  <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {featured.readMinutes} min read</span>
                  <span>By {featured.author}</span>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 self-start rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground group-hover:bg-accent group-hover:text-accent-foreground transition-all">
                  Read the guide <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </div>
          </Link>
        </motion.div>
      </Section>

      {/* Grid */}
      <Section className="mt-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((post, i) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
            >
              <Link to="/blog/$slug" params={{ slug: post.slug }} className="group block h-full">
                <article className="relative h-full overflow-hidden rounded-3xl bg-card border border-border/60 shadow-soft hover:shadow-3d hover:border-accent/40 transition-all duration-500 group-hover:-translate-y-1">
                  <div className="relative h-48 overflow-hidden">
                    <img src={post.image} alt={post.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 rounded-full bg-card/95 backdrop-blur px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-primary">{post.category}</span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl font-bold leading-snug line-clamp-2">{post.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-3">{post.excerpt}</p>
                    <div className="mt-5 pt-4 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground">
                      <span className="flex items-center gap-1.5"><Clock className="h-3 w-3" /> {post.readMinutes} min</span>
                      <span className="font-semibold text-primary group-hover:text-accent transition-colors inline-flex items-center gap-1">
                        Read <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            </motion.div>
          ))}
        </div>
      </Section>

      <CTABanner />
      <div className="h-20" />
    </>
  );
}
