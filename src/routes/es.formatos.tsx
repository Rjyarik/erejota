import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { InnerPageView } from "@/components/site/Pages";

export const Route = createFileRoute("/es/formatos")({
  head: () => pageHead("es", "formats"),
  component: () => <InnerPageView locale="es" page="formats" />,
});
