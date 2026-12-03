import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { LegalPage } from "@/components/site/Pages";

export const Route = createFileRoute("/ru/cookies")({
  head: () => pageHead("ru", "cookies"),
  component: () => <LegalPage locale="ru" page="cookies" />,
});
