const assert = require("node:assert/strict");
const fs = require("node:fs");
const { JSDOM } = require("jsdom");
const directory = require("../src/content/directory.json");
const sources = require("../src/content/projectSources.json");
const origin = "https://reactnative.be";
const read = (file) => fs.readFileSync("out/" + file, "utf8");
const sitemap = new JSDOM(read("sitemap.xml"), {
  contentType: "application/xml",
}).window.document;
const urls = new Set(
  [...sitemap.querySelectorAll("loc")].map((node) => node.textContent)
);
const placements = new Set();
const titles = new Set();
const linked = new Set([origin + "/"]);
const page = (path) =>
  JSDOM.fragment(read((path === "/" ? "index" : path.slice(1)) + ".html"));

const home = page("/");
assert.ok(home.querySelector('link[rel="icon"][href="/favicon.ico"]'));
for (const link of home.querySelectorAll('link[rel$="icon"]')) {
  const href = link.getAttribute("href");
  assert.ok(href && fs.existsSync("out" + href), "Missing icon " + href);
}
assert.deepEqual(
  fs.readFileSync("out/favicon.ico"),
  fs.readFileSync("out/favicon/favicon.ico"),
  "The root and legacy favicons must match"
);

function structuredData(text, url) {
  const items = JSON.parse(text)["@graph"];
  const types = items.map((item) => item["@type"]);
  const { pathname } = new URL(url);
  const expected = {
    "/": "WebSite",
    "/companies": "CollectionPage",
    "/projects": "CollectionPage",
  };
  const nested = {
    companies: "Organization",
    guides: "Article",
    projects: "MobileApplication",
  };
  assert.equal(
    types[0],
    expected[pathname] ?? nested[pathname.split("/")[1]],
    url
  );
  const trail = items.find((item) => item["@type"] === "BreadcrumbList");
  assert.ok(pathname === "/" || trail, url + " needs breadcrumbs");
  trail?.itemListElement.forEach(({ item }) =>
    assert.ok(urls.has(item), url + " has a missing breadcrumb " + item)
  );
  assert.ok(items[0].name || items[0].headline, url);
}

for (const url of urls) {
  const { pathname, origin: host } = new URL(url);
  assert.equal(host, origin);
  const document = page(pathname);
  assert.equal(document.querySelectorAll("h1").length, 1, url);
  assert.equal(
    document.querySelector('link[rel="canonical"]').getAttribute("href"),
    url
  );
  assert.ok(
    document.querySelector('meta[name="description"]').getAttribute("content"),
    url
  );
  assert.ok(
    !titles.has(document.querySelector("title").textContent),
    "Duplicate title on " + url
  );
  titles.add(document.querySelector("title").textContent);
  const structured = document.querySelectorAll(
    'script[type="application/ld+json"]'
  );
  for (const script of structured) structuredData(script.textContent, url);
  if (/^\/(?:$|(?:companies|projects)(?:\/|$)|guides\/)/.test(pathname))
    assert.equal(structured.length, 1, url + " needs structured data");
  document.querySelectorAll("a").forEach((a) => {
    const href = a.getAttribute("href");
    assert.ok(href, "Missing link on " + url);
    const target = new URL(href, url);
    if (target.origin === origin) {
      assert.ok(
        urls.has(origin + target.pathname),
        url + " has a missing destination " + href
      );
      linked.add(origin + target.pathname);
    }
    if (
      target.hostname === "www.easystreet.be" &&
      target.pathname !== "/privacy"
    ) {
      const tags = target.searchParams;
      assert.equal(tags.get("utm_source"), "reactnative.be", href);
      assert.equal(tags.get("utm_medium"), "referral", href);
      assert.equal(tags.get("utm_campaign"), "directory", href);
      placements.add(tags.get("utm_content"));
    }
  });
  document.querySelectorAll("img").forEach((img) => {
    const src = img.getAttribute("src");
    assert.ok(src && fs.existsSync("out" + src), url + " missing " + src);
    assert.notEqual(img.getAttribute("alt"), null, src);
  });
}
for (const path of ["/companies", "/companies/easy-street"]) {
  assert.ok(
    page(path).querySelector(
      'main a[href^="https://www.easystreet.be/contact?"][href$="#call"]'
    ),
    path + " needs a link to the contact form"
  );
}
assert.deepEqual(linked, urls, "Every indexable page needs a link");
for (const [source, guide] of [
  ["/companies", "react-native-app-takeover"],
  ["/guides/react-native-app-takeover", "react-native-code-audit"],
  ["/projects", "belgian-react-native-apps"],
]) {
  for (const from of ["/guides", source]) {
    assert.ok(
      page(from).querySelector('main a[href="/guides/' + guide + '"]'),
      from + " needs a contextual link to " + guide
    );
  }
}
assert.doesNotMatch(
  page("/projects").querySelector(".intro").textContent,
  /[.]\p{Lu}/u
);
for (const project of directory.projects) {
  const source = sources[project.slug];
  assert.ok(
    source?.reactNative && source.checked,
    "Missing React Native source for " + project.name
  );
  const profile = page("/projects/" + project.slug);
  const links = [...profile.querySelectorAll("main a[href]")].map((anchor) => {
    const target = new URL(anchor.getAttribute("href"), origin);
    if (target.hostname === "www.easystreet.be") target.search = "";
    return target.href;
  });
  assert.ok(
    links.includes(source.reactNative),
    "Missing React Native evidence on " + project.name
  );
  if (source.caseStudy)
    assert.ok(links.includes(source.caseStudy), project.name);
  assert.ok(
    profile.querySelector("main").textContent.includes(source.checked),
    project.name
  );
}
for (const kind of ["companies", "projects"]) {
  const document = page("/" + kind);
  for (const item of directory[kind]) {
    const href = "/" + kind + "/" + item.slug;
    assert.ok(
      document
        .querySelector('main a[href="' + href + '"]')
        .textContent.includes(item.name),
      href + " missing from initial HTML"
    );
  }
}
assert.equal(
  page("/404").querySelector('meta[name="robots"]').getAttribute("content"),
  "noindex"
);
for (const legacy of ["/project", "/company", "/developer"]) {
  assert.equal(
    page(legacy).querySelectorAll('link[rel="canonical"]').length,
    0
  );
  assert.ok(!urls.has(origin + legacy));
}
for (const id of ["open-to", "my-viking", "izimi", "djlingo", "nuanza"]) {
  assert.ok(
    urls.has(origin + "/projects/" + id),
    "Missing featured project " + id
  );
}
for (const project of directory.projects) {
  for (const developer of project.developers || []) {
    if (!developer.companyName || developer.companyName === project.publisher)
      continue;
    const team = directory.companies.find(
      (c) => c.name === developer.companyName
    );
    assert.ok(team, "Unknown contributor " + developer.companyName);
    assert.ok(
      page("/companies").querySelectorAll(
        '#agencies a[href="/companies/' + team.slug + '"]'
      ).length,
      team.name
    );
    assert.ok(
      page("/companies/" + team.slug).querySelectorAll(
        'a[href="/projects/' + project.slug + '"]'
      ).length,
      project.name
    );
  }
}
assert.deepEqual(
  placements,
  new Set([
    "company_build",
    "project_case",
    "company_audit",
    "maintainer",
    "guide_cost",
    "guide_agency",
    "guide_flutter",
    "guide_takeover",
    "guide_audit",
    "guide_apps",
    "partner_staff",
  ])
);
console.log(
  "Verified",
  urls.size,
  "canonical pages, directory credits, internal links, images and",
  placements.size,
  "referral placements."
);
