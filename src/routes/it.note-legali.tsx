import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { LegalPage } from "@/components/site/Pages";

export const Route = createFileRoute("/it/note-legali")({
  head: () => pageHead("it", "notice"),
  component: () => <LegalPage locale="it" page="notice" />,
});
