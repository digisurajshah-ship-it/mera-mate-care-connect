import { createFileRoute } from "@tanstack/react-router";
import { buildCaregiverHead, renderCaregiverLanding } from "@/lib/caregiver-route-helpers";

const SLUG = "post-surgery-care-at-home";

export const Route = createFileRoute("/post-surgery-care-at-home")({
  head: () => buildCaregiverHead(SLUG),
  component: () => renderCaregiverLanding(SLUG),
});
