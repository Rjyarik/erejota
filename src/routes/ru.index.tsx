import { createFileRoute } from "@tanstack/react-router";
import { StudioHome } from "@/components/studio/StudioPage";
import { studioHead } from "@/components/studio/head";

export const Route = createFileRoute("/ru/")({
  head: () => studioHead("ru", "home"),
  component: () => <StudioHome locale="ru" />,
});
