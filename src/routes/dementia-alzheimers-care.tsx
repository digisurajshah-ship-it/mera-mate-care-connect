import { createFileRoute } from "@tanstack/react-router";
import { buildCaregiverHead, renderCaregiverLanding } from "@/lib/caregiver-route-helpers";

const SLUG = "dementia-alzheimers-care";

export const Route = createFileRoute("/dementia-alzheimers-care")({
  head: () => buildCaregiverHead(SLUG),
  component: () => renderCaregiverLanding(SLUG),
});
