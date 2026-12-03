import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { LegalPage } from "@/components/site/Pages";

export const Route = createFileRoute("/it/condizioni")({
  head: () => pageHead("it", "terms"),
  component: () => <LegalPage locale="it" page="terms" />,
});
