import { createFileRoute } from "@tanstack/react-router";
import { StudioHome } from "@/components/studio/StudioPage";
import { studioHead } from "@/components/studio/head";

export const Route = createFileRoute("/it/")({
  head: () => studioHead("it", "home"),
  component: () => <StudioHome locale="it" />,
});
