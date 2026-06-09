import { createFileRoute } from "@tanstack/react-router";
import { buildCaregiverHead, renderCaregiverLanding } from "@/lib/caregiver-route-helpers";

const SLUG = "bedridden-patient-care";

export const Route = createFileRoute("/bedridden-patient-care")({
  head: () => buildCaregiverHead(SLUG),
  component: () => renderCaregiverLanding(SLUG),
});
