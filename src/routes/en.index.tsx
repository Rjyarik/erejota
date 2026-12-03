import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { HomePage } from "@/components/site/Pages";

export const Route = createFileRoute("/en/")({
  head: () => pageHead("en", "home"),
  component: () => <HomePage locale="en" />,
});
