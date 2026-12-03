import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { LegalPage } from "@/components/site/Pages";

export const Route = createFileRoute("/es/aviso-legal")({
  head: () => pageHead("es", "notice"),
  component: () => <LegalPage locale="es" page="notice" />,
});
