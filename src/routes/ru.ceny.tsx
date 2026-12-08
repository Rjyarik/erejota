import { createFileRoute } from "@tanstack/react-router";
import { StudioPrices } from "@/components/studio/StudioPage";
import { studioHead } from "@/components/studio/head";

export const Route = createFileRoute("/ru/ceny")({
  head: () => studioHead("ru", "prices"),
  component: () => <StudioPrices locale="ru" />,
});
