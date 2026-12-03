import { createFileRoute } from "@tanstack/react-router";
import { faqJsonLd, pageHead } from "@/content";
import { InnerPageView } from "@/components/site/Pages";

export const Route = createFileRoute("/fr/questions-frequentes")({
  head: () => ({ ...pageHead("fr", "faq"), scripts: [faqJsonLd("fr")] }),
  component: () => <InnerPageView locale="fr" page="faq" />,
});
