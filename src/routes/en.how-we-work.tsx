import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { InnerPageView } from "@/components/site/Pages";

export const Route = createFileRoute("/en/how-we-work")({
  head: () => pageHead("en", "how"),
  component: () => <InnerPageView locale="en" page="how" />,
});
