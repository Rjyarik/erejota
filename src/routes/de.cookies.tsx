import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { LegalPage } from "@/components/site/Pages";

export const Route = createFileRoute("/de/cookies")({
  head: () => pageHead("de", "cookies"),
  component: () => <LegalPage locale="de" page="cookies" />,
});
