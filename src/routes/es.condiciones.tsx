import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { LegalPage } from "@/components/site/Pages";

export const Route = createFileRoute("/es/condiciones")({
  head: () => pageHead("es", "terms"),
  component: () => <LegalPage locale="es" page="terms" />,
});
