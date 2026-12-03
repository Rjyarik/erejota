import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { HomePage } from "@/components/site/Pages";

export const Route = createFileRoute("/ru/")({
  head: () => pageHead("ru", "home"),
  component: () => <HomePage locale="ru" />,
});
