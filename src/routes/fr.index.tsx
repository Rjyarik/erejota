import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { HomePage } from "@/components/site/Pages";

export const Route = createFileRoute("/fr/")({
  head: () => pageHead("fr", "home"),
  component: () => <HomePage locale="fr" />,
});
