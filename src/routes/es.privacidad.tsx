import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { LegalPage } from "@/components/site/Pages";

export const Route = createFileRoute("/es/privacidad")({
  head: () => pageHead("es", "privacy"),
  component: () => <LegalPage locale="es" page="privacy" />,
});
