import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { InnerPageView } from "@/components/site/Pages";

export const Route = createFileRoute("/it/contatti")({
  head: () => pageHead("it", "contact"),
  component: () => <InnerPageView locale="it" page="contact" />,
});
