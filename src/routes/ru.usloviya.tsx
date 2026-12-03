import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { LegalPage } from "@/components/site/Pages";

export const Route = createFileRoute("/ru/usloviya")({
  head: () => pageHead("ru", "terms"),
  component: () => <LegalPage locale="ru" page="terms" />,
});
