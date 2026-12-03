import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { HomePage } from "@/components/site/Pages";

export const Route = createFileRoute("/de/")({
  head: () => pageHead("de", "home"),
  component: () => <HomePage locale="de" />,
});
