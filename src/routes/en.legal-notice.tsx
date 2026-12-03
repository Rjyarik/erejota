import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { LegalPage } from "@/components/site/Pages";

export const Route = createFileRoute("/en/legal-notice")({
  head: () => pageHead("en", "notice"),
  component: () => <LegalPage locale="en" page="notice" />,
});
