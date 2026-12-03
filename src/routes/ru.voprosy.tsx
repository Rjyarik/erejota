import { createFileRoute } from "@tanstack/react-router";
import { faqJsonLd, pageHead } from "@/content";
import { InnerPageView } from "@/components/site/Pages";

export const Route = createFileRoute("/ru/voprosy")({
  head: () => ({ ...pageHead("ru", "faq"), scripts: [faqJsonLd("ru")] }),
  component: () => <InnerPageView locale="ru" page="faq" />,
});
