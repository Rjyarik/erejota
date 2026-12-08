import { createFileRoute } from "@tanstack/react-router";
import { StudioFaq, studioFaqJsonLd } from "@/components/studio/StudioFaq";
import { studioHead } from "@/components/studio/head";

export const Route = createFileRoute("/ru/voprosy")({
  head: () => {
    const h = studioHead("ru", "faq");
    return { ...h, scripts: [...h.scripts, studioFaqJsonLd("ru")] };
  },
  component: () => <StudioFaq locale="ru" />,
});
