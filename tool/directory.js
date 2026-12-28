const fs = require("node:fs");
const path = require("node:path");
const projectSources = require("../src/content/projectSources.json");
const root = path.resolve(
  process.env.DIRECTORY_DATA ||
    (fs.existsSync("directory-data")
      ? "directory-data"
      : "../reactnative.be_data")
);
const output = "public/directory";
const { join } = path;

function records(kind, transform) {
  const dir = join(root, kind);
  const seen = new Set();
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("."))
    .map((entry) => {
      const folder = join(dir, entry.name);
      const record = JSON.parse(
        fs.readFileSync(join(folder, "info.json"), "utf8")
      );
      const slug = record.name
        .normalize("NFKD")
        .toLowerCase()
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      if (!slug || seen.has(slug))
        throw Error("Missing or duplicate slug for " + record.name);
      seen.add(slug);
      for (const url of Object.values(record.links || {})) {
        if (url && !["https:", "http:"].includes(new URL(url).protocol))
          throw Error("Invalid link for " + record.name);
      }
      const assets = join(folder, "assets/img");
      function copy(filename) {
        const file = join(kind, slug, filename);
        fs.mkdirSync(join(output, path.dirname(file)), { recursive: true });
        fs.copyFileSync(join(assets, filename), join(output, file));
        return "/directory/" + file;
      }
      return { ...record, slug, ...transform(assets, copy, slug) };
    })
    .sort((a, b) => a.name.localeCompare(b.name, "en"));
}
if (!fs.existsSync(join(root, "projects")))
  throw Error(
    "Check out easystreet-be/reactnative.be_data beside this repo or set DIRECTORY_DATA. See README."
  );
fs.rmSync(output, { recursive: true, force: true });
const companies = records("companies", (assets, copy) => ({
  logo: copy(
    fs.existsSync(join(assets, "logo.svg")) ? "logo.svg" : "logo.webp"
  ),
}));
const projects = records("projects", (assets, copy, slug) => {
  const source = projectSources[slug];
  if (
    !source?.author?.trim() ||
    !source.checked?.trim() ||
    !source.reactNative
  ) {
    throw Error("Missing reviewed React Native source for " + slug);
  }
  for (const url of [
    source.reactNative,
    source.caseStudy ?? source.reactNative,
  ]) {
    if (new URL(url).protocol !== "https:") {
      throw Error("Invalid source for " + slug);
    }
  }
  const screens = join(assets, "screenshots");
  return {
    source,
    icon: copy("app_icon.webp"),
    screens: fs.existsSync(screens)
      ? fs
          .readdirSync(screens)
          .filter((name) => name.endsWith(".webp"))
          .sort()
          .map((name) => copy("screenshots/" + name))
      : [],
  };
});
if (!companies.length || !projects.length) throw Error("Empty directory");
fs.writeFileSync(
  "src/content/directory.json",
  JSON.stringify({ companies, projects }, null, 2) + "\n"
);
console.log(
  "Prepared",
  companies.length,
  "companies and",
  projects.length,
  "projects."
);
