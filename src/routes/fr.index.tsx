import { createFileRoute } from "@tanstack/react-router";
import { StudioHome } from "@/components/studio/StudioPage";
import { studioHead } from "@/components/studio/head";

export const Route = createFileRoute("/fr/")({
  head: () => studioHead("fr", "home"),
  component: () => <StudioHome locale="fr" />,
});
