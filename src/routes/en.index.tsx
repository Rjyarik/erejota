import { createFileRoute } from "@tanstack/react-router";
import { StudioHome } from "@/components/studio/StudioPage";
import { studioHead } from "@/components/studio/head";

export const Route = createFileRoute("/en/")({
  head: () => studioHead("en", "home"),
  component: () => <StudioHome locale="en" />,
});
