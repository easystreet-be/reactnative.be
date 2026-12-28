const fs = require("node:fs");
const path = require("node:path");
const { JSDOM } = require("jsdom");

function pages(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === "_next" ? [] : pages(file);
    if (!file.endsWith(".html")) return [];
    const document = JSDOM.fragment(fs.readFileSync(file, "utf8"));
    const url = document
      .querySelector('link[rel="canonical"]')
      ?.getAttribute("href");
    if (
      !url ||
      document
        .querySelector('meta[name="robots"]')
        ?.getAttribute("content")
        ?.includes("noindex")
    )
      return [];
    if (!/^https:\/\/reactnative\.be\/[a-z0-9/-]*$/.test(url))
      throw Error("Unexpected canonical " + url);
    return [url];
  });
}
const urls = pages("out").sort();
if (new Set(urls).size !== urls.length) throw Error("Duplicate canonical");
fs.writeFileSync(
  "out/sitemap.xml",
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map((url) => "  <url><loc>" + url + "</loc></url>"),
    "</urlset>",
    "",
  ].join("\n")
);
