import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { LegalPage } from "@/components/site/Pages";

export const Route = createFileRoute("/fr/conditions")({
  head: () => pageHead("fr", "terms"),
  component: () => <LegalPage locale="fr" page="terms" />,
});
