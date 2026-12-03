import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { InnerPageView } from "@/components/site/Pages";

export const Route = createFileRoute("/de/kontakt")({
  head: () => pageHead("de", "contact"),
  component: () => <InnerPageView locale="de" page="contact" />,
});
