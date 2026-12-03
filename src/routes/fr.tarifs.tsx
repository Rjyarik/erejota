import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { InnerPageView } from "@/components/site/Pages";

export const Route = createFileRoute("/fr/tarifs")({
  head: () => pageHead("fr", "prices"),
  component: () => <InnerPageView locale="fr" page="prices" />,
});
