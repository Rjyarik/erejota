import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { LegalPage } from "@/components/site/Pages";

export const Route = createFileRoute("/it/cookie")({
  head: () => pageHead("it", "cookies"),
  component: () => <LegalPage locale="it" page="cookies" />,
});
