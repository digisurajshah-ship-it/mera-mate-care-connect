import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

const submitSchema = z.object({
  full_name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(7).max(20).regex(/^[+\d\s\-()]+$/, "Invalid phone"),
  email: z.string().trim().email().max(255).optional().or(z.literal("").transform(() => undefined)),
  city: z.string().trim().min(1).max(100),
  area: z.string().trim().max(255).optional().or(z.literal("").transform(() => undefined)),
  care_type: z.string().trim().min(1).max(100),
  care_for: z.string().trim().min(1).max(100),
  urgency: z.enum(["urgent", "standard", "flexible"]).default("standard"),
  schedule_type: z.enum(["one-time", "scheduled", "live-in", "recurring"]),
  start_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().or(z.literal("").transform(() => undefined)),
  language_preference: z.string().trim().max(100).optional().or(z.literal("").transform(() => undefined)),
  notes: z.string().trim().max(2000).optional().or(z.literal("").transform(() => undefined)),
});

export const submitCareRequest = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => submitSchema.parse(input))
  .handler(async ({ data }) => {
    const { error, data: row } = await supabaseAdmin
      .from("care_requests")
      .insert({
        full_name: data.full_name,
        phone: data.phone,
        email: data.email ?? null,
        city: data.city,
        area: data.area ?? null,
        care_type: data.care_type,
        care_for: data.care_for,
        urgency: data.urgency,
        schedule_type: data.schedule_type,
        start_date: data.start_date ?? null,
        language_preference: data.language_preference ?? null,
        notes: data.notes ?? null,
      })
      .select("id")
      .single();

    if (error) {
      console.error("care_requests insert failed:", error);
      throw new Error("Could not submit your request. Please try again.");
    }

    return { id: row.id };
  });
