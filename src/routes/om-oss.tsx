import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/AboutPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/om-oss")({
  head: () => pageHead("/om-oss"),
  component: AboutPage,
});
