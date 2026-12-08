import { createFileRoute } from "@tanstack/react-router";
import { StudioPrices } from "@/components/studio/StudioPage";
import { studioHead } from "@/components/studio/head";

export const Route = createFileRoute("/fr/tarifs")({
  head: () => studioHead("fr", "prices"),
  component: () => <StudioPrices locale="fr" />,
});
