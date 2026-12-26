export const SITE_URL = "https://care-er.se";

export const company = {
  email: "hej@care-er.se",
  phone: "+46 31 373 51 00",
  street: "Föreningsgatan 14",
  postalCode: "411 27",
  city: "Göteborg",
  linkedin: "https://www.linkedin.com/company/115801362/",
};

export function absoluteUrl(path = "/") {
  return new URL(path, SITE_URL).toString();
}
