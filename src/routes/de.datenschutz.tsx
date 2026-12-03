import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { LegalPage } from "@/components/site/Pages";

export const Route = createFileRoute("/de/datenschutz")({
  head: () => pageHead("de", "privacy"),
  component: () => <LegalPage locale="de" page="privacy" />,
});
