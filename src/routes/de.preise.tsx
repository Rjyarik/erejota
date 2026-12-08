import { createFileRoute } from "@tanstack/react-router";
import { StudioPrices } from "@/components/studio/StudioPage";
import { studioHead } from "@/components/studio/head";

export const Route = createFileRoute("/de/preise")({
  head: () => studioHead("de", "prices"),
  component: () => <StudioPrices locale="de" />,
});
