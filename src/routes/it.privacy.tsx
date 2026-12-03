import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { LegalPage } from "@/components/site/Pages";

export const Route = createFileRoute("/it/privacy")({
  head: () => pageHead("it", "privacy"),
  component: () => <LegalPage locale="it" page="privacy" />,
});
