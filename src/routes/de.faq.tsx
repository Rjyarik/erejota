import { createFileRoute } from "@tanstack/react-router";
import { StudioFaq, studioFaqJsonLd } from "@/components/studio/StudioFaq";
import { studioHead } from "@/components/studio/head";

export const Route = createFileRoute("/de/faq")({
  head: () => {
    const h = studioHead("de", "faq");
    return { ...h, scripts: [...h.scripts, studioFaqJsonLd("de")] };
  },
  component: () => <StudioFaq locale="de" />,
});
