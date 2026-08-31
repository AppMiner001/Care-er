import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/AboutPage";
import { absoluteUrl } from "@/lib/site-config";

export const Route = createFileRoute("/om-oss")({
  head: () => ({
    meta: [
      { title: "Om care-er — människorna bakom kundmötet" },
      {
        name: "description",
        content:
          "Lär känna care-er, vår övertygelse om kundmötet och människorna som bygger företaget.",
      },
      { property: "og:title", content: "Om care-er" },
      {
        property: "og:description",
        content: "Omtanke om kunden. Karriär genom kundmötet. Care and career. care-er.",
      },
      { property: "og:url", content: absoluteUrl("/om-oss") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/om-oss") }],
  }),
  component: AboutPage,
});
