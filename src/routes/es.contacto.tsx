import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { InnerPageView } from "@/components/site/Pages";

export const Route = createFileRoute("/es/contacto")({
  head: () => pageHead("es", "contact"),
  component: () => <InnerPageView locale="es" page="contact" />,
});
