import { createFileRoute } from "@tanstack/react-router";
import { StudioHome } from "@/components/studio/StudioPage";
import { studioHead } from "@/components/studio/head";

export const Route = createFileRoute("/de/")({
  head: () => studioHead("de", "home"),
  component: () => <StudioHome locale="de" />,
});
