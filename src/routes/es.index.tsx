import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { HomePage } from "@/components/site/Pages";

export const Route = createFileRoute("/es/")({
  head: () => pageHead("es", "home"),
  component: () => <HomePage locale="es" />,
});
