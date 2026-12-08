import { createFileRoute } from "@tanstack/react-router";
import { StudioFaq, studioFaqJsonLd } from "@/components/studio/StudioFaq";
import { studioHead } from "@/components/studio/head";

export const Route = createFileRoute("/es/preguntas-frecuentes")({
  head: () => {
    const h = studioHead("es", "faq");
    return { ...h, scripts: [...h.scripts, studioFaqJsonLd("es")] };
  },
  component: () => <StudioFaq locale="es" />,
});
