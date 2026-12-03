import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { InnerPageView } from "@/components/site/Pages";

export const Route = createFileRoute("/fr/formats")({
  head: () => pageHead("fr", "formats"),
  component: () => <InnerPageView locale="fr" page="formats" />,
});
