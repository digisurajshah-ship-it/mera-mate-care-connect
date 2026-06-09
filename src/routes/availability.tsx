import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Section, Eyebrow } from "@/components/site/Section";
import { CTABanner } from "@/components/site/CTABanner";
import { BANNERS } from "@/lib/banners";
import { SERVICES } from "@/lib/services-data";
import { CITIES, matesForService, type City } from "@/lib/locations";
import { LocationPicker } from "@/components/site/LocationPicker";
import { useSelectedCity } from "@/hooks/use-selected-city";
import { useMemo, useState } from "react";
import { MapPin, ShieldCheck, Star, BadgeCheck, Activity, Radio, Search } from "lucide-react";

export const Route = createFileRoute("/availability")({
  component: AvailabilityPage,
  head: () => ({
    meta: [
      { title: "Check availability in your city — Mera Mate" },
      { name: "description", content: "Choose your city and instantly see verified physiotherapists, dietitians, caregivers, attendants and elder-care specialists available near you across India." },
      { property: "og:title", content: "Find verified care near you — Mera Mate" },
      { property: "og:description", content: "Pick your city across India and view eligible mates available right now." },
      { property: "og:url", content: "/availability" },
    ],
    links: [{ rel: "canonical", href: "/availability" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Mera Mate service availability across India",
        itemListElement: CITIES.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: `${c.name}, ${c.stateName}`,
        })),
      }),
    }],
  }),
});

// Tiny deterministic mock caregiver list per city × service. Stable hash so
// SSR & client render the same content.
function makeMates(city: City, serviceSlug: string) {
  const first = ["Priya", "Aman", "Neha", "Rohit", "Anjali", "Vikram", "Pooja", "Karan", "Riya", "Sahil", "Meera", "Arjun"];
  const last = ["Sharma", "Patel", "Iyer", "Khan", "Reddy", "Nair", "Verma", "Kapoor", "Joshi", "Singh"];
  const count = Math.min(8, matesForService(city.slug, serviceSlug));
  const out = [];
  for (let i = 0; i < count; i++) {
    let h = 0;
    for (const ch of city.slug + serviceSlug + i) h = (h * 31 + ch.charCodeAt(0)) | 0;
    const ai = Math.abs(h) % first.length;
    const bi = Math.abs(h >> 4) % last.length;
    const area = city.areas[Math.abs(h >> 8) % city.areas.length];
    const yrs = 2 + (Math.abs(h >> 12) % 14);
    const rating = (47 + (Math.abs(h >> 16) % 4)) / 10; // 4.7 – 5.0
    const visits = 80 + (Math.abs(h >> 20) % 920);
    out.push({
      name: `${first[ai]} ${last[bi]}.`,
      area,
      yrs,
      rating: rating.toFixed(1),
      visits,
    });
  }
  return out;
}

function AvailabilityPage() {
  const { city, setCity, cities } = useSelectedCity();
  const [query, setQuery] = useState("");
  const [activeService, setActiveService] = useState<string>(SERVICES[0].slug);

  const filteredCities = useMemo(
    () => cities.filter((c) => c.name.toLowerCase().includes(query.toLowerCase()) || c.stateName.toLowerCase().includes(query.toLowerCase())),
    [cities, query],
  );

  const selectedService = SERVICES.find((s) => s.slug === activeService)!;
  const mates = city ? makeMates(city, activeService) : [];
  const available = city ? city.services.includes(activeService) : true;

  return (
    <>
      <PageHero
        image={BANNERS.availability}
        eyebrow="Service availability"
        title="See who's available in your city — right now."
        lead="Pick a location, pick a service, and we'll show the verified mates within a 7 km radius. Live counts update every minute."
      />

      {/* CONTROL BAR */}
      <Section className="mt-16">
        <div className="rounded-3xl border border-border/60 bg-card p-6 md:p-8 shadow-soft">
          <div className="grid lg:grid-cols-[1fr_auto] gap-6 items-end">
            <div>
              <Eyebrow>Step 1 · Pick a location</Eyebrow>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <LocationPicker />
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search across Delhi NCR…"
                    className="rounded-full bg-secondary/60 border border-border/60 pl-9 pr-4 py-2 text-sm w-[260px] focus:outline-none focus:ring-2 focus:ring-accent/30"
                  />
                </div>
              </div>
            </div>
            <div className="rounded-2xl bg-primary-deep/95 text-primary-foreground px-5 py-4 flex items-center gap-4">
              <span className="relative flex h-3 w-3">
                <span className="absolute inset-0 rounded-full bg-accent/60 animate-ping" />
                <span className="relative rounded-full h-3 w-3 bg-accent" />
              </span>
              <div className="text-sm">
                <div className="font-semibold">{city ? `${city.liveNow} mates live in ${city.name}` : "Pick a city to go live"}</div>
                <div className="text-primary-foreground/70 text-xs">{city ? `${city.mates.toLocaleString("en-IN")} verified · ${city.pincodes} pincodes covered` : "Operating across Delhi NCR, 1,500+ pincodes."}</div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* CITY GRID */}
      <Section className="mt-12">
        <div className="flex items-end justify-between gap-6 mb-6">
          <div>
            <Eyebrow>Where we operate</Eyebrow>
            <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold tracking-tight">Tap a city to set it as your location.</h2>
          </div>
          {city && (
            <button onClick={() => setCity(null)} className="text-sm font-semibold text-accent hover:underline shrink-0">Clear selection</button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredCities.map((c) => {
            const active = city?.slug === c.slug;
            return (
              <button
                key={c.slug}
                type="button"
                onClick={() => setCity(c.slug)}
                className={`text-left rounded-2xl border p-5 transition-smooth hover:-translate-y-0.5 hover:shadow-elevated ${active ? "bg-primary-deep text-primary-foreground border-primary-deep shadow-elevated" : "bg-card border-border/60"}`}
              >
                <div className={`flex items-center justify-between text-[10px] font-bold uppercase tracking-widest ${active ? "text-accent-glow" : "text-accent"}`}>
                  <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" /> {c.stateName}</span>
                  <span>{c.state}</span>
                </div>
                <div className="mt-2 font-display text-2xl font-bold">{c.name}</div>
                <div className={`mt-3 text-xs ${active ? "text-primary-foreground/75" : "text-muted-foreground"}`}>Active mates</div>
                <div className={`font-display text-lg font-bold ${active ? "text-accent" : "text-primary"}`}>{c.mates.toLocaleString("en-IN")}</div>
                <div className={`mt-1 text-[11px] ${active ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                  {c.services.length}/{SERVICES.length} services · {c.pincodes} pincodes
                </div>
              </button>
            );
          })}
          {filteredCities.length === 0 && (
            <div className="col-span-full rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
              No matching cities. Try another spelling or <Link to="/contact" className="text-accent font-semibold hover:underline">request your area</Link>.
            </div>
          )}
        </div>
      </Section>

      {/* SERVICE TABS + ELIGIBLE MATES */}
      <Section className="mt-16">
        <Eyebrow>Step 2 · Pick a service</Eyebrow>
        <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold tracking-tight">
          {city ? `Eligible mates in ${city.name}` : "Eligible mates near you"}
        </h2>
        <p className="mt-3 text-muted-foreground max-w-2xl">
          Switch between services to see verified professionals available {city ? `in ${city.name}` : "in your city"}.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {SERVICES.map((s) => {
            const count = city ? matesForService(city.slug, s.slug) : null;
            const blocked = city ? !city.services.includes(s.slug) : false;
            const active = s.slug === activeService;
            return (
              <button
                key={s.slug}
                onClick={() => setActiveService(s.slug)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold border transition-smooth ${active ? "bg-primary text-primary-foreground border-primary" : blocked ? "bg-secondary/40 text-muted-foreground border-border/60 line-through" : "bg-card text-foreground border-border hover:bg-secondary"}`}
              >
                <s.icon className="h-4 w-4" /> {s.shortName}
                {count !== null && (
                  <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${active ? "bg-accent text-accent-foreground" : "bg-accent/15 text-accent"}`}>
                    {blocked ? "0" : count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-10">
          {!city ? (
            <div className="rounded-3xl border border-dashed border-border/60 p-10 text-center bg-secondary/30">
              <MapPin className="h-7 w-7 mx-auto text-accent" />
              <h3 className="mt-3 font-display text-xl font-bold">Set your city to see mates</h3>
              <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto">Choose a location above and we'll instantly surface every verified {selectedService.shortName.toLowerCase()} within 7 km of you.</p>
            </div>
          ) : !available ? (
            <div className="rounded-3xl border border-dashed border-border/60 p-10 text-center bg-secondary/30">
              <Radio className="h-7 w-7 mx-auto text-accent" />
              <h3 className="mt-3 font-display text-xl font-bold">{selectedService.name} isn't live in {city.name} yet</h3>
              <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto">We're onboarding mates for this service right now. Join the waitlist and we'll text you when we go live.</p>
              <Link to="/contact" className="mt-5 inline-flex rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground shadow-soft">Join waitlist</Link>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {mates.map((m) => (
                <article key={m.name + m.area} className="rounded-2xl bg-card border border-border/60 p-5 shadow-soft hover:shadow-elevated transition-smooth">
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-deep text-primary-foreground font-display text-lg font-bold">{m.name[0]}</span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <h3 className="font-display text-base font-bold truncate">{m.name}</h3>
                        <BadgeCheck className="h-4 w-4 text-accent shrink-0" />
                      </div>
                      <div className="text-xs text-muted-foreground">{selectedService.shortName} · {m.area}</div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-2 py-0.5 text-[11px] font-bold text-accent">
                      <Star className="h-3 w-3 fill-current" /> {m.rating}
                    </span>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-lg bg-secondary/60 py-2">
                      <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Exp</div>
                      <div className="font-display text-sm font-bold">{m.yrs}y</div>
                    </div>
                    <div className="rounded-lg bg-secondary/60 py-2">
                      <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Visits</div>
                      <div className="font-display text-sm font-bold">{m.visits}</div>
                    </div>
                    <div className="rounded-lg bg-secondary/60 py-2">
                      <div className="text-[10px] uppercase tracking-widest text-muted-foreground">ETA</div>
                      <div className="font-display text-sm font-bold">{8 + (m.yrs % 7)}m</div>
                    </div>
                  </div>
                  <Link
                    to="/book"
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground hover:bg-accent-glow transition-smooth"
                  >
                    Book {m.name.split(" ")[0]}
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </Section>

      {/* TRUST STRIP */}
      <Section className="mt-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { i: ShieldCheck, t: "Background checked", d: "Police verification + ID + reference checks." },
            { i: BadgeCheck, t: "Council registered", d: "AHPRA-equivalent registration audited monthly." },
            { i: Star, t: "4.9★ across visits", d: "Real ratings from real patients." },
            { i: Activity, t: "12-minute promise", d: "Or the visit is on us in metro pincodes." },
          ].map((t) => (
            <div key={t.t} className="rounded-2xl bg-card border border-border/60 p-5 shadow-soft">
              <t.i className="h-5 w-5 text-accent" />
              <div className="mt-3 font-display text-sm font-bold">{t.t}</div>
              <div className="text-xs text-muted-foreground mt-1">{t.d}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section className="mt-20">
        <CTABanner title="Care delivered where you are." subtitle="Set your city, choose a service, and a verified mate is at your door in 12 minutes flat." />
      </Section>
    </>
  );
}
