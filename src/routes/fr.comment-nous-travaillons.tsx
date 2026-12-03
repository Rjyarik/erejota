import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { InnerPageView } from "@/components/site/Pages";

export const Route = createFileRoute("/fr/comment-nous-travaillons")({
  head: () => pageHead("fr", "how"),
  component: () => <InnerPageView locale="fr" page="how" />,
});
