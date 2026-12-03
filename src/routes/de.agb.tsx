import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { LegalPage } from "@/components/site/Pages";

export const Route = createFileRoute("/de/agb")({
  head: () => pageHead("de", "terms"),
  component: () => <LegalPage locale="de" page="terms" />,
});
