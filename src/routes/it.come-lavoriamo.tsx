import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { InnerPageView } from "@/components/site/Pages";

export const Route = createFileRoute("/it/come-lavoriamo")({
  head: () => pageHead("it", "how"),
  component: () => <InnerPageView locale="it" page="how" />,
});
