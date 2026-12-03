import { createFileRoute } from "@tanstack/react-router";
import { faqJsonLd, pageHead } from "@/content";
import { InnerPageView } from "@/components/site/Pages";

export const Route = createFileRoute("/de/faq")({
  head: () => ({ ...pageHead("de", "faq"), scripts: [faqJsonLd("de")] }),
  component: () => <InnerPageView locale="de" page="faq" />,
});
