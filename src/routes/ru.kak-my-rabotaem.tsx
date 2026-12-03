import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { InnerPageView } from "@/components/site/Pages";

export const Route = createFileRoute("/ru/kak-my-rabotaem")({
  head: () => pageHead("ru", "how"),
  component: () => <InnerPageView locale="ru" page="how" />,
});
