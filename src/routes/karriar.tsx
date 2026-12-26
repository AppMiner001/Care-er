import { createFileRoute } from "@tanstack/react-router";
import { CareerPage } from "@/components/CareerPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/karriar")({
  head: () => pageHead("/karriar"),
  component: CareerPage,
});
