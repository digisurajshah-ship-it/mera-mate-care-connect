import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { BANNERS } from "@/lib/banners";
import {
  HeartHandshake, Stethoscope, Sparkles, Users, MapPin, Clock,
  GraduationCap, ShieldCheck, BadgeIndianRupee, Briefcase, ArrowRight, CheckCircle2,
  Upload, X,
} from "lucide-react";
import { PageHero, Section, Eyebrow } from "@/components/site/Section";
import { CTABanner } from "@/components/site/CTABanner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers — Build the future of home healthcare | Mera Mate" },
      { name: "description", content: "Join Mera Mate. Open roles for caregivers, physiotherapists, dietitians, attendants, dispatch ops, engineering and design across India. Verified, insured, well paid." },
      { property: "og:title", content: "Careers at Mera Mate" },
      { property: "og:description", content: "Work that matters. Hours that suit you. Pay that respects you. Join 2,400+ verified mates across India." },
      { property: "og:url", content: "/careers" },
    ],
    links: [{ rel: "canonical", href: "/careers" }],
  }),
  component: CareersPage,
});

const ROLES = [
  { icon: Stethoscope, dept: "Field · Clinical", title: "Physiotherapist", type: "Full-time / Part-time", locs: "Delhi, Noida, Greater Noida, Gurgaon", pay: "₹45,000 – ₹95,000 / mo" },
  { icon: HeartHandshake, dept: "Field · Care", title: "Caregiver & Patient Attendant", type: "Shifts available", locs: "Delhi, Noida, Greater Noida, Gurgaon", pay: "₹22,000 – ₹48,000 / mo" },
  { icon: Sparkles, dept: "Field · Wellness", title: "Dietitian / Nutritionist", type: "Part-time", locs: "Hybrid · across Delhi NCR", pay: "₹35,000 – ₹70,000 / mo" },
  { icon: Users, dept: "Field · Senior care", title: "Elder Care Specialist", type: "Full-time", locs: "Delhi, Noida, Gurgaon", pay: "₹38,000 – ₹65,000 / mo" },
  { icon: Briefcase, dept: "Operations", title: "City Dispatch Lead", type: "Full-time · On-site", locs: "Delhi, Gurgaon", pay: "₹6 – 9 LPA" },
  { icon: GraduationCap, dept: "Engineering", title: "Senior Full-Stack Engineer", type: "Full-time · Remote", locs: "India remote", pay: "₹24 – 38 LPA" },
];

const BENEFITS = [
  { i: BadgeIndianRupee, t: "Transparent pay", d: "Weekly payouts, visible per-visit rates, performance bonuses up to 35%." },
  { i: ShieldCheck, t: "Insurance & PPE", d: "₹5 lakh group health, accidental cover and a quarterly PPE kit on us." },
  { i: GraduationCap, t: "Continuous learning", d: "Free monthly CPD modules, council re-registration support, mentorship circles." },
  { i: Clock, t: "Hours that fit you", d: "Choose your shift windows. Block leave in-app. No 2 AM surprise calls." },
];

function CareersPage() {
  const [openApply, setOpenApply] = useState(false);
  const [selectedRole, setSelectedRole] = useState<string>("");
  const openFor = (role: string) => { setSelectedRole(role); setOpenApply(true); };
  return (
    <>
      <PageHero
        image={BANNERS.joinProvider}
        eyebrow="We're hiring across India"
        title="Build the future of home healthcare with us."
        lead="At Mera Mate we're rebuilding how India receives care at home — verified, fast, kind, accountable. Join a team where every shift you take, someone's family breathes easier."
      >
        <div className="flex flex-wrap gap-3">
          <a href="#open-roles" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-glow hover:scale-[1.02] transition-smooth">
            See open roles <ArrowRight className="h-4 w-4" />
          </a>
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 backdrop-blur border border-primary-foreground/20 px-6 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary-foreground/20 transition-smooth">
            Talk to recruiting
          </Link>
        </div>
      </PageHero>

      {/* Stats strip */}
      <Section className="mt-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { k: "2,400+", v: "Verified mates" },
            { k: "12", v: "Cities live" },
            { k: "4.9★", v: "Avg mate rating" },
            { k: "₹38k", v: "Median monthly pay" },
          ].map((s) => (
            <div key={s.v} className="rounded-2xl bg-card border border-border/60 p-6 shadow-soft text-center">
              <div className="font-display text-3xl md:text-4xl font-bold text-primary">{s.k}</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{s.v}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* Why join */}
      <Section className="mt-24">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 items-start">
          <div>
            <Eyebrow>Why Mera Mate</Eyebrow>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight">Care work, finally treated like the profession it is.</h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              We're a healthcare-first company — not a marketplace. Every mate is background-checked, council-registered, insured, paid weekly and supported by a real dispatch desk 24/7.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {BENEFITS.map((b) => (
              <div key={b.t} className="rounded-2xl bg-card border border-border/60 p-6 shadow-soft hover:shadow-elevated transition-smooth">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent"><b.i className="h-5 w-5" /></span>
                <div className="mt-4 font-display text-lg font-bold">{b.t}</div>
                <div className="mt-1 text-sm text-muted-foreground leading-relaxed">{b.d}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Open roles */}
      <Section id="open-roles" className="mt-24 scroll-mt-24">
        <Eyebrow>Open roles</Eyebrow>
        <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight">Find a role that fits your skills.</h2>
        <p className="mt-3 text-muted-foreground max-w-2xl">Field, ops and product roles across India. Apply in 3 minutes — our team responds within 48 hours.</p>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {ROLES.map((r) => (
            <article key={r.title} className="group rounded-2xl bg-card border border-border/60 p-6 shadow-soft hover:shadow-elevated hover:-translate-y-0.5 transition-smooth">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-deep text-primary-foreground"><r.icon className="h-5 w-5" /></span>
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-accent">{r.dept}</div>
                  <h3 className="mt-1 font-display text-xl font-bold">{r.title}</h3>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1"><Briefcase className="h-3 w-3" /> {r.type}</span>
                    <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" /> {r.locs}</span>
                  </div>
                  <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-2.5 py-1 text-xs font-bold text-accent">
                    <BadgeIndianRupee className="h-3 w-3" /> {r.pay}
                  </div>
                </div>
              </div>
              <button type="button" onClick={() => openFor(r.title)} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground hover:bg-accent-glow transition-smooth">
                Apply now <ArrowRight className="h-4 w-4" />
              </button>
            </article>
          ))}
        </div>
      </Section>

      {/* Hiring process */}
      <Section className="mt-24">
        <Eyebrow>Our hiring process</Eyebrow>
        <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight">Four honest steps. No ghosting.</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { n: "01", t: "Apply", d: "Submit your details, certifications and preferred city in 3 minutes." },
            { n: "02", t: "Verify", d: "We complete police, ID, council and reference checks within 5 working days." },
            { n: "03", t: "Onboard", d: "Two-day paid orientation covering app, safety protocols and concierge tone." },
            { n: "04", t: "Go live", d: "Activate your shift windows and take your first verified booking the same week." },
          ].map((s) => (
            <div key={s.n} className="rounded-3xl bg-gradient-card border border-border/60 p-7 shadow-soft">
              <div className="font-display text-6xl font-bold text-accent/20">{s.n}</div>
              <h3 className="mt-2 font-display text-xl font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Eligibility */}
      <Section className="mt-24">
        <div className="rounded-3xl bg-primary-deep text-primary-foreground p-10 md:p-14 shadow-3d">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <Eyebrow>Eligibility</Eyebrow>
              <h2 className="mt-4 font-display text-3xl md:text-4xl font-bold tracking-tight">What we look for in a mate.</h2>
              <p className="mt-4 text-primary-foreground/80 leading-relaxed">We hire for character first, credentials second. If you bring kindness and reliability, we'll help with the rest.</p>
            </div>
            <ul className="space-y-3">
              {[
                "Relevant qualification or 1+ year of hands-on care experience",
                "Valid government ID and address proof for verification",
                "Smartphone with Android 10+ / iOS 14+ for the mate app",
                "Comfort with English or Hindi (regional languages a plus)",
                "Willingness to commit to a minimum of 20 hours per week",
                "A clean professional appearance and concierge-grade manners",
              ].map((c) => (
                <li key={c} className="flex gap-3 text-primary-foreground/90"><CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" /><span>{c}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section className="mt-24">
        <CTABanner
          title="Ready to become a Mera Mate?"
          subtitle="Apply once. Get verified. Start earning weekly. Our recruiting desk responds within 48 hours."
        />
      </Section>

      <div className="h-20" />

      <ApplyDialog open={openApply} onOpenChange={setOpenApply} role={selectedRole} roles={ROLES.map(r => r.title)} />
    </>
  );
}

function ApplyDialog({
  open, onOpenChange, role, roles,
}: { open: boolean; onOpenChange: (o: boolean) => void; role: string; roles: string[] }) {
  const [submitting, setSubmitting] = useState(false);
  const [resumeName, setResumeName] = useState<string>("");

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (f.size > 5 * 1024 * 1024) {
      toast.error("Resume must be under 5MB");
      e.target.value = "";
      return;
    }
    setResumeName(f.name);
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const phone = String(fd.get("phone") || "").trim();
    const position = String(fd.get("position") || "").trim();
    if (!name || !email || !phone || !position) {
      toast.error("Please fill all required fields");
      return;
    }
    if (!resumeName) {
      toast.error("Please upload your resume");
      return;
    }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 700));
    setSubmitting(false);
    toast.success("Application received", { description: `Thanks ${name.split(" ")[0]} — our recruiting desk will reach out within 48 hours.` });
    onOpenChange(false);
    setResumeName("");
    (e.target as HTMLFormElement).reset();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Job Application</DialogTitle>
          <DialogDescription>Fill out the form below to apply for any of our open positions.</DialogDescription>
        </DialogHeader>

        <form onSubmit={onSubmit} className="mt-2 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="name">Full Name *</Label>
              <Input id="name" name="name" placeholder="Enter your full name" required maxLength={100} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">Email Address *</Label>
              <Input id="email" name="email" type="email" placeholder="Enter your email" required maxLength={150} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="phone">Phone Number *</Label>
              <Input id="phone" name="phone" type="tel" placeholder="Enter your phone number" required maxLength={20} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="position">Position Applied For *</Label>
              <Select name="position" defaultValue={role} required>
                <SelectTrigger id="position"><SelectValue placeholder="Select a position" /></SelectTrigger>
                <SelectContent>
                  {roles.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="experience">Years of Experience</Label>
            <Select name="experience">
              <SelectTrigger id="experience"><SelectValue placeholder="Select your experience level" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="0-1">0 – 1 year</SelectItem>
                <SelectItem value="1-3">1 – 3 years</SelectItem>
                <SelectItem value="3-5">3 – 5 years</SelectItem>
                <SelectItem value="5-10">5 – 10 years</SelectItem>
                <SelectItem value="10+">10+ years</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label>Upload Resume *</Label>
            <label htmlFor="resume" className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-accent/40 bg-accent/5 px-6 py-8 cursor-pointer hover:bg-accent/10 transition-smooth">
              {resumeName ? (
                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <CheckCircle2 className="h-4 w-4 text-accent" /> {resumeName}
                  <button type="button" onClick={(e) => { e.preventDefault(); setResumeName(""); (document.getElementById("resume") as HTMLInputElement).value = ""; }} className="ml-2 text-muted-foreground hover:text-foreground">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <>
                  <Upload className="h-6 w-6 text-accent" />
                  <div className="mt-2 text-sm font-medium">Click to upload resume</div>
                  <div className="text-xs text-muted-foreground">PDF, DOC, or DOCX (max 5MB)</div>
                </>
              )}
              <input id="resume" name="resume" type="file" accept=".pdf,.doc,.docx" onChange={onFile} className="hidden" />
            </label>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="cover">Cover Letter</Label>
            <Textarea id="cover" name="cover" rows={4} maxLength={1000} placeholder="Tell us why you're interested in this position and what makes you a great fit..." />
          </div>

          <Button type="submit" disabled={submitting} className="w-full bg-accent text-accent-foreground hover:bg-accent-glow rounded-full">
            {submitting ? "Submitting…" : "Submit Application"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
