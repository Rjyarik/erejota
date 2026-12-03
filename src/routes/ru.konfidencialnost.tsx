import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { LegalPage } from "@/components/site/Pages";

export const Route = createFileRoute("/ru/konfidencialnost")({
  head: () => pageHead("ru", "privacy"),
  component: () => <LegalPage locale="ru" page="privacy" />,
});
