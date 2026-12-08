import { createFileRoute } from "@tanstack/react-router";
import { StudioPrices } from "@/components/studio/StudioPage";
import { studioHead } from "@/components/studio/head";

export const Route = createFileRoute("/es/precios")({
  head: () => studioHead("es", "prices"),
  component: () => <StudioPrices locale="es" />,
});
