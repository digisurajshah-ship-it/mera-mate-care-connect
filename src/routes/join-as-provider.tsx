import { createFileRoute } from "@tanstack/react-router";
import { BANNERS } from "@/lib/banners";
import { CheckCircle2, DollarSign, Calendar, Shield } from "lucide-react";
import { PageHero, Section, Eyebrow } from "@/components/site/Section";

export const Route = createFileRoute("/join-as-provider")({
  head: () => ({
    meta: [
      { title: "Join as a provider — Earn flexibly with Mera Mate India" },
      { name: "description", content: "Are you an council-registered physio, dietitian, nutritionist, caregiver or attendant? Join Mera Mate India and earn flexibly with full insurance, GPS safety and instant payments." },
      { property: "og:title", content: "Join Mera Mate as a provider" },
      { property: "og:description", content: "Flexible work, instant payments, full insurance for verified Indian healthcare professionals." },
      { property: "og:url", content: "/join-as-provider" },
    ],
    links: [{ rel: "canonical", href: "/join-as-provider" }],
  }),
  component: JoinPage,
});

function JoinPage() {
  return (
    <>
      <PageHero image={BANNERS.joinProvider} eyebrow="For healthcare professionals" title="Work the way you want." lead="Join 850+ verified Mera Mate professionals delivering care across India. Set your hours, your rates and your service area." />

      <Section className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { i: DollarSign, t: "Up to ₹950/hour", d: "Industry-leading rates. Instant weekly payouts to your bank." },
          { i: Calendar, t: "Total flexibility", d: "Set your own availability — work 4 or 40 hours a week." },
          { i: Shield, t: "Full insurance", d: "₹2 Cr professional indemnity and public liability included." },
          { i: CheckCircle2, t: "Real support", d: "24/7 dispatch team, in-app safety alarm, peer community." },
        ].map((b) => (
          <div key={b.t} className="rounded-2xl bg-gradient-card border border-border/60 p-6 shadow-soft">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent"><b.i className="h-5 w-5" /></span>
            <div className="mt-4 font-display text-lg font-semibold">{b.t}</div>
            <div className="mt-2 text-sm text-muted-foreground leading-relaxed">{b.d}</div>
          </div>
        ))}
      </Section>

      <Section className="mt-20">
        <form onSubmit={(e) => { e.preventDefault(); alert("Application received. Our onboarding team will email you within 24 hours."); }} className="rounded-3xl bg-card border border-border/60 p-8 shadow-elevated max-w-3xl mx-auto space-y-5">
          <Eyebrow>Apply now</Eyebrow>
          <h2 className="font-display text-3xl font-bold">Tell us about yourself</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block"><span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Full name</span><input required className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm" /></label>
            <label className="block"><span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Mobile</span><input required className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm" /></label>
          </div>
          <label className="block"><span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email</span><input required type="email" className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm" /></label>
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block"><span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Profession</span>
              <select required className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm">
                <option>Physiotherapist</option><option>Dietitian</option><option>Nutritionist</option><option>Caregiver</option><option>Patient Attendant</option><option>Elder Care Specialist</option>
              </select>
            </label>
            <label className="block"><span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">City</span>
              <select required className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm">
                <option>Delhi</option><option>Delhi</option><option>Noida</option><option>Gurgaon</option><option>Greater Noida</option>
              </select>
            </label>
          </div>
          <label className="block"><span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Indian Medical & Paramedical Councils / qualification number</span><input className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm" /></label>
          <label className="block"><span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Tell us about your experience</span><textarea rows={4} className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm" /></label>
          <button type="submit" className="w-full rounded-full bg-gradient-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-soft hover:shadow-glow transition-smooth">Submit application</button>
        </form>
      </Section>
      <div className="h-32" />
    </>
  );
}
