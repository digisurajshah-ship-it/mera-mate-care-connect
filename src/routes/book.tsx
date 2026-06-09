import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { BANNERS } from "@/lib/banners";
import { useState } from "react";
import { ArrowRight, Check, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { SERVICES } from "@/lib/services-data";
import { PageHero, Section } from "@/components/site/Section";
import { submitCareRequest } from "@/lib/care-request.functions";

export const Route = createFileRoute("/book")({
  head: () => ({
    meta: [
      { title: "Book a Mera Mate professional — Healthcare in minutes" },
      { name: "description", content: "Book a verified physio, dietitian, nutritionist, caregiver, attendant or elder-care specialist anywhere in India. GPS-tracked, OTP-verified." },
      { property: "og:title", content: "Book Mera Mate" },
      { property: "og:description", content: "Pick your service, time and address. We'll match you with a verified professional." },
      { property: "og:url", content: "/book" },
    ],
    links: [{ rel: "canonical", href: "/book" }],
  }),
  component: BookPage,
});

function BookPage() {
  const submit = useServerFn(submitCareRequest);
  const [step, setStep] = useState(1);
  const [data, setData] = useState({ service: "", sub: "", date: "", time: "", address: "", postcode: "", notes: "", name: "", phone: "", email: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [requestId, setRequestId] = useState<string>("");
  const service = SERVICES.find((s) => s.slug === data.service);

  const handleSubmit = async () => {
    setStatus("submitting");
    setErrorMsg("");
    try {
      const res = await submit({
        data: {
          full_name: data.name,
          phone: data.phone,
          email: data.email || undefined,
          city: data.postcode || "Unspecified",
          area: data.address || undefined,
          care_type: data.service,
          care_for: data.sub || data.service,
          urgency: "standard" as const,
          schedule_type: "scheduled" as const,
          start_date: data.date || undefined,
          notes: [data.time ? `Preferred time: ${data.time}` : "", data.notes].filter(Boolean).join(" | ") || undefined,
        },
      });
      setRequestId(res.id);
      setStatus("success");
    } catch (e) {
      console.error(e);
      setErrorMsg(e instanceof Error ? e.message : "Submission failed");
      setStatus("error");
    }
  };

  return (
    <>
      <PageHero image={BANNERS.book} eyebrow="Book a mate" title="Three steps to care." lead="Choose your service, your time, and your details. We'll match you with the closest verified professional." />

      <Section className="mt-16 grid lg:grid-cols-[1fr_2fr] gap-10">
        <ol className="space-y-3">
          {["Choose service", "Time & address", "Your details"].map((label, i) => (
            <li key={label} className={`flex items-center gap-3 rounded-xl p-4 border ${step === i + 1 ? "bg-gradient-card border-accent shadow-soft" : "bg-card border-border/60"}`}>
              <span className={`flex h-9 w-9 items-center justify-center rounded-full font-bold ${step > i + 1 ? "bg-accent text-accent-foreground" : step === i + 1 ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"}`}>
                {step > i + 1 ? <Check className="h-4 w-4" /> : i + 1}
              </span>
              <div className="font-semibold">{label}</div>
            </li>
          ))}
        </ol>

        <div className="rounded-3xl bg-card border border-border/60 p-8 shadow-soft">
          {step === 1 && (
            <div>
              <h2 className="font-display text-2xl font-bold">Which service do you need?</h2>
              <div className="mt-6 grid sm:grid-cols-2 gap-3">
                {SERVICES.map((s) => (
                  <button key={s.slug} onClick={() => setData({ ...data, service: s.slug, sub: "" })}
                    className={`flex items-start gap-3 rounded-2xl p-4 text-left transition-smooth border ${data.service === s.slug ? "border-accent bg-accent/5" : "border-border hover:bg-secondary"}`}>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><s.icon className="h-5 w-5" /></span>
                    <div>
                      <div className="font-semibold">{s.name}</div>
                      <div className="text-xs text-muted-foreground line-clamp-2 mt-0.5">{s.tagline}</div>
                    </div>
                  </button>
                ))}
              </div>
              {service && (
                <div className="mt-6">
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Specialisation</div>
                  <div className="flex flex-wrap gap-2">
                    {service.subs.map((sub) => (
                      <button key={sub.slug} onClick={() => setData({ ...data, sub: sub.slug })}
                        className={`rounded-full px-4 py-2 text-sm font-medium border transition-smooth ${data.sub === sub.slug ? "bg-accent text-accent-foreground border-accent" : "border-border hover:bg-accent hover:text-accent-foreground hover:border-accent"}`}>
                        {sub.title}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <button disabled={!data.service} onClick={() => setStep(2)} className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-accent disabled:opacity-40 disabled:cursor-not-allowed px-6 py-3 text-sm font-semibold text-accent-foreground shadow-soft">
                Next <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <h2 className="font-display text-2xl font-bold">When and where?</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <label className="block"><span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Date</span><input type="date" value={data.date} onChange={(e) => setData({ ...data, date: e.target.value })} className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm" /></label>
                <label className="block"><span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Time</span><input type="time" value={data.time} onChange={(e) => setData({ ...data, time: e.target.value })} className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm" /></label>
              </div>
              <label className="block"><span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Address</span><input value={data.address} onChange={(e) => setData({ ...data, address: e.target.value })} placeholder="123 Example St, Suburb" className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm" /></label>
              <label className="block"><span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Postcode</span><input value={data.postcode} onChange={(e) => setData({ ...data, postcode: e.target.value })} placeholder="2000" className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm" /></label>
              <label className="block"><span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Notes for your mate (optional)</span><textarea rows={3} value={data.notes} onChange={(e) => setData({ ...data, notes: e.target.value })} className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm" /></label>
              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="rounded-full border border-border px-6 py-3 text-sm font-semibold">Back</button>
                <button onClick={() => setStep(3)} className="inline-flex items-center gap-2 rounded-full bg-gradient-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-soft">Next <ArrowRight className="h-4 w-4" /></button>
              </div>
            </div>
          )}

          {step === 3 && status !== "success" && (
            <div className="space-y-5">
              <h2 className="font-display text-2xl font-bold">Your details</h2>
              <label className="block"><span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Full name</span><input value={data.name} onChange={(e) => setData({ ...data, name: e.target.value })} className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm" /></label>
              <div className="grid sm:grid-cols-2 gap-4">
                <label className="block"><span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Mobile</span><input value={data.phone} onChange={(e) => setData({ ...data, phone: e.target.value })} placeholder="+91 9xxxx xxxxx" className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm" /></label>
                <label className="block"><span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email</span><input type="email" value={data.email} onChange={(e) => setData({ ...data, email: e.target.value })} className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm" /></label>
              </div>
              <div className="rounded-2xl bg-secondary p-5 text-sm space-y-1">
                <div><span className="text-muted-foreground">Service:</span> <strong>{service?.name}</strong></div>
                {data.sub && <div><span className="text-muted-foreground">Specialisation:</span> <strong>{service?.subs.find((s) => s.slug === data.sub)?.title}</strong></div>}
                {data.date && <div><span className="text-muted-foreground">When:</span> <strong>{data.date} {data.time}</strong></div>}
                {data.address && <div><span className="text-muted-foreground">Where:</span> <strong>{data.address}, {data.postcode}</strong></div>}
              </div>
              {status === "error" && (
                <div className="flex items-start gap-3 rounded-xl bg-destructive/10 border border-destructive/30 p-4 text-sm text-destructive">
                  <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                  <div>{errorMsg || "Something went wrong. Please try again."}</div>
                </div>
              )}
              <div className="flex gap-3">
                <button onClick={() => setStep(2)} disabled={status === "submitting"} className="rounded-full border border-border px-6 py-3 text-sm font-semibold disabled:opacity-50">Back</button>
                <button
                  onClick={handleSubmit}
                  disabled={status === "submitting" || !data.name || !data.phone}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-accent disabled:opacity-50 disabled:cursor-not-allowed px-6 py-3 text-sm font-semibold text-accent-foreground shadow-soft"
                >
                  {status === "submitting" ? (<><Loader2 className="h-4 w-4 animate-spin" /> Submitting…</>) : (<>Confirm booking <ArrowRight className="h-4 w-4" /></>)}
                </button>
              </div>
            </div>
          )}

          {step === 3 && status === "success" && (
            <div className="text-center py-8">
              <div className="mx-auto h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                <CheckCircle2 className="h-9 w-9 text-primary" />
              </div>
              <h2 className="mt-5 font-display text-3xl font-bold">Care request received!</h2>
              <p className="mt-3 text-muted-foreground max-w-md mx-auto">
                Thank you, {data.name.split(" ")[0]}. Our care team will call you on {data.phone} within 30 minutes to confirm your booking and match you with a verified professional.
              </p>
              <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-mono text-muted-foreground">
                Reference: {requestId.slice(0, 8).toUpperCase()}
              </div>
              <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
                <Link to="/" className="rounded-full border border-border px-6 py-3 text-sm font-semibold">Back to home</Link>
                <Link to="/track" className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-soft">Track your booking <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </div>
          )}
        </div>
      </Section>
      <div className="h-32" />
    </>
  );
}
