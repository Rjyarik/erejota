import { createFileRoute } from "@tanstack/react-router";
import { StudioFaq, studioFaqJsonLd } from "@/components/studio/StudioFaq";
import { studioHead } from "@/components/studio/head";

export const Route = createFileRoute("/fr/questions-frequentes")({
  head: () => {
    const h = studioHead("fr", "faq");
    return { ...h, scripts: [...h.scripts, studioFaqJsonLd("fr")] };
  },
  component: () => <StudioFaq locale="fr" />,
});
