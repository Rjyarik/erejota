import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { LegalPage } from "@/components/site/Pages";

export const Route = createFileRoute("/en/terms")({
  head: () => pageHead("en", "terms"),
  component: () => <LegalPage locale="en" page="terms" />,
});
