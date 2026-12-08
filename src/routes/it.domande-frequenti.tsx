import { createFileRoute } from "@tanstack/react-router";
import { StudioFaq, studioFaqJsonLd } from "@/components/studio/StudioFaq";
import { studioHead } from "@/components/studio/head";

export const Route = createFileRoute("/it/domande-frequenti")({
  head: () => {
    const h = studioHead("it", "faq");
    return { ...h, scripts: [...h.scripts, studioFaqJsonLd("it")] };
  },
  component: () => <StudioFaq locale="it" />,
});
