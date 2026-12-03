import { createFileRoute } from "@tanstack/react-router";
import { faqJsonLd, pageHead } from "@/content";
import { InnerPageView } from "@/components/site/Pages";

export const Route = createFileRoute("/en/faq")({
  head: () => ({ ...pageHead("en", "faq"), scripts: [faqJsonLd("en")] }),
  component: () => <InnerPageView locale="en" page="faq" />,
});
