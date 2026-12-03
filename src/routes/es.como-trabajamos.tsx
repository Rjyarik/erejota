import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { InnerPageView } from "@/components/site/Pages";

export const Route = createFileRoute("/es/como-trabajamos")({
  head: () => pageHead("es", "how"),
  component: () => <InnerPageView locale="es" page="how" />,
});
