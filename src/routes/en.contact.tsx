import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { InnerPageView } from "@/components/site/Pages";

export const Route = createFileRoute("/en/contact")({
  head: () => pageHead("en", "contact"),
  component: () => <InnerPageView locale="en" page="contact" />,
});
