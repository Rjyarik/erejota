import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { LegalPage } from "@/components/site/Pages";

export const Route = createFileRoute("/es/cookies")({
  head: () => pageHead("es", "cookies"),
  component: () => <LegalPage locale="es" page="cookies" />,
});
