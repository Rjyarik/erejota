import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { InnerPageView } from "@/components/site/Pages";

export const Route = createFileRoute("/de/so-arbeiten-wir")({
  head: () => pageHead("de", "how"),
  component: () => <InnerPageView locale="de" page="how" />,
});
