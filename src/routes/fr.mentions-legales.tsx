import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { LegalPage } from "@/components/site/Pages";

export const Route = createFileRoute("/fr/mentions-legales")({
  head: () => pageHead("fr", "notice"),
  component: () => <LegalPage locale="fr" page="notice" />,
});
