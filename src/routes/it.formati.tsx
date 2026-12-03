import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { InnerPageView } from "@/components/site/Pages";

export const Route = createFileRoute("/it/formati")({
  head: () => pageHead("it", "formats"),
  component: () => <InnerPageView locale="it" page="formats" />,
});
