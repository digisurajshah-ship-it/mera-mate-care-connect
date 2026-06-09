import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Calendar, Clock, User } from "lucide-react";
import { BLOG_POSTS, findPost } from "@/lib/blog-data";
import { Section } from "@/components/site/Section";
import { CTABanner } from "@/components/site/CTABanner";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = findPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [{ title: "Article — Mera Mate" }] };
    const p = loaderData.post;
    const url = `https://meramate.lovable.app/blog/${params.slug}`;
    return {
      meta: [
        { title: `${p.title} | Mera Mate Blog` },
        { name: "description", content: p.excerpt },
        { name: "keywords", content: p.keywords },
        { name: "author", content: p.author },
        { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
        { property: "og:title", content: p.title },
        { property: "og:description", content: p.excerpt },
        { property: "og:url", content: url },
        { property: "og:type", content: "article" },
        { property: "og:image", content: p.image },
        { property: "article:published_time", content: p.date },
        { property: "article:author", content: p.author },
        { property: "article:section", content: p.category },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: p.title },
        { name: "twitter:description", content: p.excerpt },
        { name: "twitter:image", content: p.image },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: p.title,
            description: p.excerpt,
            image: p.image,
            datePublished: p.date,
            dateModified: p.date,
            author: { "@type": "Person", name: p.author },
            publisher: {
              "@type": "Organization",
              name: "Mera Mate",
              logo: { "@type": "ImageObject", url: "https://meramate.lovable.app/favicon.ico" },
            },
            mainEntityOfPage: { "@type": "WebPage", "@id": url },
            articleSection: p.category,
            keywords: p.keywords,
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://meramate.lovable.app/" },
              { "@type": "ListItem", position: 2, name: "Blog", item: "https://meramate.lovable.app/blog" },
              { "@type": "ListItem", position: 3, name: p.title, item: url },
            ],
          }),
        },
      ],
    };
  },
  component: BlogPostPage,
});

const fmt = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" });

function BlogPostPage() {
  const { post } = Route.useLoaderData();
  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      {/* Cover */}
      <div className="relative h-[52vh] min-h-[420px] w-full overflow-hidden">
        <img src={post.image} alt={post.title} className="absolute inset-0 h-full w-full object-cover" loading="eager" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/50 to-black/80" />
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-end pb-12">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/85 hover:text-white transition-colors w-fit"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to blog
          </Link>
          <div className="mt-4 inline-flex items-center gap-2">
            <span className="rounded-full bg-accent px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-accent-foreground">
              {post.category}
            </span>
          </div>
          <h1 className="mt-4 font-display text-3xl md:text-5xl font-bold text-white text-balance drop-shadow-[0_2px_24px_rgba(0,0,0,0.5)]">
            {post.title}
          </h1>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/85">
            <span className="flex items-center gap-1.5">
              <User className="h-3.5 w-3.5" /> {post.author}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" /> {fmt(post.date)}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" /> {post.readMinutes} min read
            </span>
          </div>
        </div>
      </div>

      {/* Body */}
      <Section className="mt-14">
        <article className="mx-auto max-w-3xl">
          <p className="text-lg md:text-xl text-foreground/85 leading-relaxed font-medium">{post.excerpt}</p>
          <div className="mt-10 space-y-6">
            {post.body.map((block: (typeof post.body)[number], i: number) => {
              if (block.type === "h2") {
                return (
                  <h2 key={i} className="mt-10 font-display text-2xl md:text-3xl font-bold text-balance">
                    {block.text}
                  </h2>
                );
              }
              if (block.type === "h3") {
                return (
                  <h3 key={i} className="mt-6 font-display text-xl font-bold">
                    {block.text}
                  </h3>
                );
              }
              if (block.type === "ul") {
                return (
                  <ul key={i} className="space-y-2.5 pl-5 list-disc marker:text-accent">
                    {block.items?.map((it: string) => (
                      <li key={it} className="text-foreground/85 leading-relaxed">
                        {it}
                      </li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={i} className="text-foreground/85 leading-relaxed">
                  {block.text}
                </p>
              );
            })}
          </div>

          {/* In-content CTA */}
          <div className="mt-14 rounded-3xl bg-gradient-card border border-border/60 p-7 md:p-9 shadow-soft">
            <div className="text-xs font-semibold uppercase tracking-widest text-accent">Get help in Delhi NCR</div>
            <h3 className="mt-3 font-display text-2xl font-bold">Need a verified mate at home?</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Registered professionals across Delhi, Noida, Gurgaon and Greater Noida. Average arrival 12 minutes.
            </p>
            <Link
              to="/book"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-soft hover:shadow-glow transition-smooth"
            >
              Book a mate <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </article>
      </Section>

      {/* Related */}
      <Section className="mt-20">
        <h2 className="font-display text-2xl md:text-3xl font-bold">Keep reading</h2>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {related.map((p) => (
            <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }} className="group block">
              <article className="overflow-hidden rounded-3xl bg-card border border-border/60 shadow-soft hover:shadow-3d transition-all duration-500 group-hover:-translate-y-1">
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="p-5">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-accent">{p.category}</div>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug line-clamp-2">{p.title}</h3>
                  <p className="mt-2 text-xs text-muted-foreground line-clamp-2">{p.excerpt}</p>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </Section>

      <div className="mt-20">
        <CTABanner />
      </div>
      <div className="h-20" />
    </>
  );
}
