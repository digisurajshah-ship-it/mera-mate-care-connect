import { ReactNode } from "react";

export function Section({
  children, className = "", id,
}: { children: ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-accent-foreground/90">
      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
      {children}
    </div>
  );
}

export function PageHero({
  eyebrow, title, lead, children, image,
}: { eyebrow?: string; title: string; lead?: string; children?: ReactNode; image?: string }) {
  return (
    <div className="relative overflow-hidden text-primary-foreground isolate">
      {image ? (
        <>
          <img
            src={image}
            alt=""
            aria-hidden
            className="absolute inset-0 -z-10 h-full w-full object-cover scale-105"
            loading="eager"
          />
          {/* Soft light-black overlay for readability */}
          <div className="absolute inset-0 -z-10 bg-[oklch(0.25_0_0/0.55)]" />
        </>
      ) : (
        <>
          <div className="absolute inset-0 -z-10 bg-gradient-hero" />
          <div className="absolute inset-0 -z-10 hex-bg opacity-60" />
          <div className="absolute -top-24 -right-24 -z-10 blob bg-accent/30 h-96 w-96" />
          <div className="absolute -bottom-24 -left-24 -z-10 blob bg-primary-glow/20 h-96 w-96" />
        </>
      )}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        {eyebrow && (
          <div className="inline-flex items-center gap-2 rounded-full bg-accent/25 backdrop-blur px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent-glow ring-1 ring-accent/30">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" /> {eyebrow}
          </div>
        )}
        <h1 className="mt-6 font-display text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance max-w-4xl drop-shadow-[0_2px_24px_rgba(0,0,0,0.4)]">
          {title}
        </h1>
        {lead && <p className="mt-6 max-w-2xl text-lg md:text-xl text-primary-foreground/90 leading-relaxed">{lead}</p>}
        {children && <div className="mt-10">{children}</div>}
      </div>
    </div>
  );
}
