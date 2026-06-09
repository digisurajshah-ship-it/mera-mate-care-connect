import { Section, Eyebrow } from "@/components/site/Section";

export type SEOBlock = {
  /** Section sub-heading shown above the paragraphs */
  heading: string;
  /** Paragraphs — may contain inline <strong>…</strong> HTML for bolded keywords */
  paragraphs: string[];
};

interface SEOContentProps {
  eyebrow?: string;
  title: string;
  intro?: string;
  blocks: SEOBlock[];
  /** Keyword chips rendered at the bottom — boosts crawlable relevance */
  keywords?: string[];
}

/**
 * Long-form, SEO-friendly content block with prominently bolded
 * focus keywords. Used at the bottom of every public page so
 * search engines see rich, keyword-dense context for each route.
 */
export function SEOContent({ eyebrow, title, intro, blocks, keywords }: SEOContentProps) {
  return (
    <Section className="mt-24">
      <div className="max-w-4xl">
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold text-balance text-primary-deep">
          {title}
        </h2>
        {intro ? (
          <p className="mt-5 text-foreground/85 leading-relaxed text-base md:text-lg"
             dangerouslySetInnerHTML={{ __html: intro }} />
        ) : null}
      </div>

      <div className="mt-10 grid md:grid-cols-2 gap-6 md:gap-8">
        {blocks.map((b) => (
          <article
            key={b.heading}
            className="rounded-2xl bg-white border border-primary/15 p-6 md:p-7 shadow-soft hover:shadow-elevated transition-smooth"
          >
            <h3 className="font-display text-lg md:text-xl font-bold text-primary-deep">
              {b.heading}
            </h3>
            <div className="mt-3 space-y-3 text-sm md:text-[15px] text-foreground/80 leading-relaxed">
              {b.paragraphs.map((p, i) => (
                <p key={i} dangerouslySetInnerHTML={{ __html: p }} />
              ))}
            </div>
          </article>
        ))}
      </div>

      {keywords && keywords.length ? (
        <div className="mt-10 rounded-2xl bg-secondary/50 border border-primary/10 p-5 md:p-6">
          <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
            Popular searches
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {keywords.map((k) => (
              <span
                key={k}
                className="rounded-full bg-white border border-primary/20 px-3 py-1 text-xs font-medium text-primary-deep"
              >
                {k}
              </span>
            ))}
          </div>
        </div>
      ) : null}
    </Section>
  );
}
