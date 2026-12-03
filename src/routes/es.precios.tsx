import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { InnerPageView } from "@/components/site/Pages";

export const Route = createFileRoute("/es/precios")({
  head: () => pageHead("es", "prices"),
  component: () => <InnerPageView locale="es" page="prices" />,
});
