import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { LegalPage } from "@/components/site/Pages";

export const Route = createFileRoute("/de/impressum")({
  head: () => pageHead("de", "notice"),
  component: () => <LegalPage locale="de" page="notice" />,
});
