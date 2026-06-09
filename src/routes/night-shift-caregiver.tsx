import { createFileRoute } from "@tanstack/react-router";
import { buildCaregiverHead, renderCaregiverLanding } from "@/lib/caregiver-route-helpers";

const SLUG = "night-shift-caregiver";

export const Route = createFileRoute("/night-shift-caregiver")({
  head: () => buildCaregiverHead(SLUG),
  component: () => renderCaregiverLanding(SLUG),
});
