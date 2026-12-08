import { createFileRoute } from "@tanstack/react-router";
import { StudioFaq, studioFaqJsonLd } from "@/components/studio/StudioFaq";
import { studioHead } from "@/components/studio/head";

export const Route = createFileRoute("/en/faq")({
  head: () => {
    const h = studioHead("en", "faq");
    return { ...h, scripts: [...h.scripts, studioFaqJsonLd("en")] };
  },
  component: () => <StudioFaq locale="en" />,
});
