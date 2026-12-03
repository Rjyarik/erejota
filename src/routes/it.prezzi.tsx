import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { InnerPageView } from "@/components/site/Pages";

export const Route = createFileRoute("/it/prezzi")({
  head: () => pageHead("it", "prices"),
  component: () => <InnerPageView locale="it" page="prices" />,
});
