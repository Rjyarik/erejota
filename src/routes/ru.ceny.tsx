import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { InnerPageView } from "@/components/site/Pages";

export const Route = createFileRoute("/ru/ceny")({
  head: () => pageHead("ru", "prices"),
  component: () => <InnerPageView locale="ru" page="prices" />,
});
