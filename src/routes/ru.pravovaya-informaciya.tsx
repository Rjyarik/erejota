import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/content";
import { LegalPage } from "@/components/site/Pages";

export const Route = createFileRoute("/ru/pravovaya-informaciya")({
  head: () => pageHead("ru", "notice"),
  component: () => <LegalPage locale="ru" page="notice" />,
});
