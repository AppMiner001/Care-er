import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import server from "../.vercel/output/functions/__server.func/index.mjs";

// Exercise the actual production handler and static assets, without a network connection.
const origin = "https://care-er.se";
const request = (url) => server.fetch(new Request(url));
const asset = (path) =>
  readFile(new URL(`../.vercel/output/static/${path}`, import.meta.url), "utf8");

const robots = await asset("robots.txt");
assert.match(robots, /^User-agent: \*\s+Allow: \/\s*$/im);
assert.doesNotMatch(robots, /^Disallow:\s*\//im);
assert.ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`));

const sitemap = await asset("sitemap.xml");
const fallback = await request(`${origin}/sitemap.xml`);
assert.equal(fallback.status, 200);
assert.match(fallback.headers.get("content-type"), /application\/xml/);
assert.equal(await fallback.text(), sitemap);
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
assert.ok(urls.includes(`${origin}/`));
assert.equal(new Set(urls).size, urls.length);

const titles = new Set();
const descriptions = new Set();
const links = new Set();
for (const url of urls) {
  const { pathname } = new URL(url);
  assert.equal(url, origin + pathname);
  const response = await request(url);
  assert.equal(response.status, 200, url);
  assert.match(response.headers.get("content-type"), /text\/html/);
  assert.doesNotMatch(response.headers.get("x-robots-tag") ?? "", /noindex|nofollow|none/i);
  const html = await response.text();
  assert.ok(!html.includes("\0"), `Binary separator in ${url}`);

  function single(pattern) {
    const matches = [...html.matchAll(pattern)];
    assert.equal(matches.length, 1, `Expected one ${pattern} at ${url}`);
    return matches[0][1];
  }

  const title = single(/<title>([^<]+)<\/title>/g);
  const description = single(/<meta name="description" content="([^"]+)"/g);
  titles.add(title);
  descriptions.add(description);
  assert.match(single(/<meta name="robots" content="([^"]+)"/g), /^index, follow\b/);
  assert.equal(single(/<link rel="canonical" href="([^"]+)"/g), url);
  assert.equal(single(/<meta property="og:url" content="([^"]+)"/g), url);
  assert.match(single(/<h1\b[^>]*>(.*?)<\/h1>/gs).replace(/<[^>]+>/g, ""), /\S/);
  assert.match(html, /<main\b[^>]*id="main-content"/);
  assert.match(html, /<footer\b[^>]*id="sidfot"/);
  const graph = JSON.parse(single(/<script type="application\/ld\+json">(.*?)<\/script>/gs))[
    "@graph"
  ];
  const page = graph.find((item) => item["@id"] === `${url}#webpage`);
  assert.equal(page?.name, title);
  assert.equal(page.description, description);
  if (pathname.startsWith("/tjanster/")) assert.equal(page.mainEntity["@type"], "Service");

  for (const [, href] of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
    const target = new URL(href, url);
    if (target.origin !== origin || href.startsWith("#")) continue;
    const dest = origin + target.pathname;
    assert.ok(urls.includes(dest), `Missing from sitemap: ${dest}`);
    if (pathname === "/") links.add(dest);
  }
  console.log("OK", pathname, title);
}
assert.equal(titles.size, urls.length, "Duplicate titles");
assert.equal(descriptions.size, urls.length, "Duplicate descriptions");
assert.deepEqual(links, new Set(urls), "Homepage links and sitemap differ");

const redirect = await request("https://www.care-er.se/karriar?utm_source=test");
assert.equal(redirect.status, 308);
assert.equal(redirect.headers.get("location"), `${origin}/karriar?utm_source=test`);
const missing = await request(`${origin}/missing-test-page`);
assert.equal(missing.status, 404);
assert.match(await missing.text(), /name="robots" content="noindex/);
console.log(`SEO checks passed for ${urls.length} pages, robots.txt, sitemap, redirect and 404.`);
