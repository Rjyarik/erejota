import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { InnerPageView } from "@/components/site/Pages";

export const Route = createFileRoute("/ru/kontakty")({
  head: () => pageHead("ru", "contact"),
  component: () => <InnerPageView locale="ru" page="contact" />,
});
