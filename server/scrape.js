import * as cheerio from "cheerio";

export async function scrape(url) {
  const response = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0 (compatible; AIWebScraper/1.0)" },
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) throw new Error(`Page returned ${response.status}`);
  if (!response.headers.get("content-type")?.includes("text/html")) {
    throw new Error("Not an HTML page");
  }

  const $ = cheerio.load(await response.text());
  $("script, style, noscript, nav, header, footer, aside, form, svg, iframe").remove();

  const title = $("title").first().text().trim() || url;
  const main = $("article").length ? $("article") : $("body");
  const text = main.text().replace(/\s+/g, " ").trim().slice(0, 15000);

  return { title, text };
}
