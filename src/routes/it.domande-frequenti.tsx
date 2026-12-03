import { createFileRoute } from "@tanstack/react-router";
import { faqJsonLd, pageHead } from "@/content";
import { InnerPageView } from "@/components/site/Pages";

export const Route = createFileRoute("/it/domande-frequenti")({
  head: () => ({ ...pageHead("it", "faq"), scripts: [faqJsonLd("it")] }),
  component: () => <InnerPageView locale="it" page="faq" />,
});
