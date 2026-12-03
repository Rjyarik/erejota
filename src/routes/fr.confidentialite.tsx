import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { LegalPage } from "@/components/site/Pages";

export const Route = createFileRoute("/fr/confidentialite")({
  head: () => pageHead("fr", "privacy"),
  component: () => <LegalPage locale="fr" page="privacy" />,
});
