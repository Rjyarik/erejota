import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { InnerPageView } from "@/components/site/Pages";

export const Route = createFileRoute("/de/preise")({
  head: () => pageHead("de", "prices"),
  component: () => <InnerPageView locale="de" page="prices" />,
});
