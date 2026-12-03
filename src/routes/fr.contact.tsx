import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { InnerPageView } from "@/components/site/Pages";

export const Route = createFileRoute("/fr/contact")({
  head: () => pageHead("fr", "contact"),
  component: () => <InnerPageView locale="fr" page="contact" />,
});
