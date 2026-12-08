import { createFileRoute } from "@tanstack/react-router";
import { StudioHome } from "@/components/studio/StudioPage";
import { studioHead } from "@/components/studio/head";

export const Route = createFileRoute("/es/")({
  head: () => studioHead("es", "home"),
  component: () => <StudioHome locale="es" />,
});
