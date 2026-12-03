import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { LegalPage } from "@/components/site/Pages";

export const Route = createFileRoute("/fr/cookies")({
  head: () => pageHead("fr", "cookies"),
  component: () => <LegalPage locale="fr" page="cookies" />,
});
