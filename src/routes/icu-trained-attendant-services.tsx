import { createFileRoute } from "@tanstack/react-router";
import { buildCaregiverHead, renderCaregiverLanding } from "@/lib/caregiver-route-helpers";

const SLUG = "icu-trained-attendant-services";

export const Route = createFileRoute("/icu-trained-attendant-services")({
  head: () => buildCaregiverHead(SLUG),
  component: () => renderCaregiverLanding(SLUG),
});
