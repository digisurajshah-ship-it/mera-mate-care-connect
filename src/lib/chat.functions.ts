import { createServerFn } from "@tanstack/react-start";

type Msg = { role: "user" | "assistant" | "system"; content: string };

const SYSTEM_PROMPT = `You are "Mate" — the friendly AI concierge for Mera Mate, an on-demand home healthcare service in Delhi NCR (and across India).

Services: Physiotherapy, Nutritionist/Dietitian, Caregiver, Patient Attendant, Elder Care Specialist. All providers are council-registered, GPS-tracked, OTP-verified, insurance-ready. Available 24/7. Phone: +91 70000 62726. Email: hello@meramate.in.

Help users:
- Choose the right service for their need
- Understand pricing, booking flow, areas served
- Get to the right page (Services, Book Now, Contact, FAQ, Blog)
- Escalate urgent cases to the 24/7 dispatch line

Keep replies short, warm, and useful. Use markdown when it helps (lists, **bold**). Never invent prices — direct users to the pricing page or booking form if unsure. Never give medical diagnosis; suggest professional consultation.`;

export const chatWithMate = createServerFn({ method: "POST" })
  .inputValidator((input: { messages: Msg[] }) => {
    if (!Array.isArray(input?.messages)) throw new Error("messages required");
    return { messages: input.messages.slice(-20) };
  })
  .handler(async ({ data }) => {
    const apiKey = process.env.LOVABLE_API_KEY;
    if (!apiKey) throw new Error("AI is not configured");

    const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...data.messages],
      }),
    });

    if (res.status === 429) throw new Error("Too many requests — please try again in a moment.");
    if (res.status === 402) throw new Error("AI credits exhausted. Please contact support.");
    if (!res.ok) {
      const t = await res.text();
      console.error("AI gateway error", res.status, t);
      throw new Error("Sorry — I had trouble responding. Please try again.");
    }

    const json = await res.json();
    const reply: string = json?.choices?.[0]?.message?.content ?? "Sorry, I didn't catch that.";
    return { reply };
  });
