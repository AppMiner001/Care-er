import type { FileRoutesByTo } from "../routeTree.gen";
import { absoluteUrl } from "./site-config";

type Page = {
  title: string;
  description: string;
  service?: string;
};

export function sitemapXml() {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...Object.keys(pages).map((path) => `  <url><loc>${absoluteUrl(path)}</loc></url>`),
    "</urlset>",
  ].join("\n");
}

// Keep page metadata and the sitemap in sync when a public route changes.
export type PagePath = Exclude<keyof FileRoutesByTo, "/sitemap.xml">;

export const pages: Record<PagePath, Page> = {
  "/": {
    title: "care-er | Rekrytering och bemanning inom kundservice",
    description:
      "Med bas i Göteborg hjälper care-er företag att hitta och utveckla människor som möter kunder genom rekrytering, bemanning, utbildning och transformation.",
  },
  "/tjanster/rekrytering": {
    title: "Rekrytering inom kundservice | care-er",
    description:
      "Med kundmötesbaserad rekrytering bedömer vi varje kandidat utifrån de beteenden och kompetenser som era kundmöten kräver. Se hur vi arbetar.",
    service: "Rekrytering inom kundservice",
  },
  "/tjanster/bemanning": {
    title: "Bemanning inom kundservice i Göteborg | care-er",
    description:
      "Vi matchar konsulter med er verksamhet, förbereder dem för era kundmöten och följer upp hur det går från första passet.",
    service: "Bemanning inom kundservice",
  },
  "/tjanster/utbildning": {
    title: "Utbildning i kundservice och ledarskap | care-er",
    description:
      "Träna på verkliga kundmöten med workshoppar och coachning. Vi ger chefer verktyg och följer upp hur teamets arbetssätt förändras i vardagen.",
    service: "Utbildning i kundservice och ledarskap",
  },
  "/tjanster/change": {
    title: "Transformation och förändringsledning i kundservice | care-er",
    description:
      "Vi hjälper chefer och team att omsätta strategin i rutiner och beteenden som stärker kundmötet även när projektet är slut.",
    service: "Transformation och förändringsledning",
  },
  "/karriar": {
    title: "Jobb och karriär inom kundservice | care-er",
    description:
      "Vill du arbeta med människor och utvecklas i kundmötet? Lär känna vår rekryteringsprocess och ta kontakt även om du inte söker jobb just nu.",
  },
  "/om-oss": {
    title: "Om care-er i Göteborg | Team och kontaktuppgifter",
    description:
      "Lär känna människorna bakom care-er och vår syn på kundmötet. Här hittar du telefonnummer, e-postadresser och vår adress i Göteborg.",
  },
  "/integritet": {
    title: "Integritetspolicy | care-er",
    description: "Så behandlar Care-er AB personuppgifter när du kontaktar oss.",
  },
};
