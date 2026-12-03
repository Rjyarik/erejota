import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { InnerPageView } from "@/components/site/Pages";

export const Route = createFileRoute("/en/formats")({
  head: () => pageHead("en", "formats"),
  component: () => <InnerPageView locale="en" page="formats" />,
});
