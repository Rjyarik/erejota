import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { LegalPage } from "@/components/site/Pages";

export const Route = createFileRoute("/en/cookies")({
  head: () => pageHead("en", "cookies"),
  component: () => <LegalPage locale="en" page="cookies" />,
});
