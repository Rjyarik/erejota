import { createFileRoute } from "@tanstack/react-router";
import { StudioPrices } from "@/components/studio/StudioPage";
import { studioHead } from "@/components/studio/head";

export const Route = createFileRoute("/en/pricing")({
  head: () => studioHead("en", "prices"),
  component: () => <StudioPrices locale="en" />,
});
