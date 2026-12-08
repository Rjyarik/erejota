import { createFileRoute } from "@tanstack/react-router";
import { StudioPrices } from "@/components/studio/StudioPage";
import { studioHead } from "@/components/studio/head";

export const Route = createFileRoute("/it/prezzi")({
  head: () => studioHead("it", "prices"),
  component: () => <StudioPrices locale="it" />,
});
