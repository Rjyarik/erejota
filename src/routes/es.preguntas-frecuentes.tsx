import { createFileRoute } from "@tanstack/react-router";
import { faqJsonLd, pageHead } from "@/content";
import { InnerPageView } from "@/components/site/Pages";

export const Route = createFileRoute("/es/preguntas-frecuentes")({
  head: () => ({ ...pageHead("es", "faq"), scripts: [faqJsonLd("es")] }),
  component: () => <InnerPageView locale="es" page="faq" />,
});
