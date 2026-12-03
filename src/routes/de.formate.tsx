import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { InnerPageView } from "@/components/site/Pages";

export const Route = createFileRoute("/de/formate")({
  head: () => pageHead("de", "formats"),
  component: () => <InnerPageView locale="de" page="formats" />,
});
