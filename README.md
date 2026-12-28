# React Native Belgium

A static directory of Belgian React Native projects, their publishers and the teams involved. Easy Street maintains the site and is listed alongside other agencies.

## Local development

Use Node 22. Check out [reactnative.be_data](https://github.com/easystreet-be/reactnative.be_data) next to this repository. For a different location set `DIRECTORY_DATA` to its root. CI checks the data out into `directory-data`.

```sh
npm ci
npm run dev
```

Starting development or building reads the data once. Repeat `npm run directory` after editing listings locally. It recreates the ignored `public/directory/` and `src/content/directory.json`. Edit the source data in its own repository.

```sh
npm run lint
npm run build
npm test
npm start
```

The build produces a static site in `out/`. The post-build test reads exported HTML without JavaScript and checks directory links, images, metadata, canonical URLs, the sitemap, legacy routes and campaign codes. Test a new data revision against the site before merging. The data release must include Easy Street, icapps, Open-to, My Viking, Onecta and UiTPAS because guides link to them.

## Editorial process

- Confirm the Belgian connection, evidence of React Native use, exact role and permission for supplied images. Keep publisher, contributors and current maintenance distinct. Screenshots are optional.
- Add company and project records using the data repository’s schema. Keep names stable because they determine the URLs. Place any English descriptions and agency location details in `src/content/directory.ts`.
- Check that the source explicitly identifies the mobile app and its use of React Native. Record its URL, author and review date by project slug in `src/content/projectSources.json`. If a separate case study supports the credit in `src/content/credits.ts`, add its URL as `caseStudy`. The build rejects projects without a reviewed source. The export test checks that each profile links to its evidence. Review the content of each source manually before adding or updating an entry.
- Check the alphabetical lists, app store links, case studies and credit lines on mobile and desktop. Publish corrections through the same review process.
- Put buyer articles in `src/content/guides.ts`. Attribute company claims, disclose authorship and keep commercial links separate from editorial sources. The Easy Street contact form accepts a fixed list of referral placements.

## Release

GitHub Pages publishes the data API separately. The site reads the data repository at build time and has no runtime API dependency. Publish the data changes first, then the site. The site workflow builds on pushes to main and can also be run manually after a data update.

Retain the existing Google verification file. Verify `/projects`, `/companies`, one nested page of each type and `/sitemap.xml` on the deployed host. Old `/company?name=…` and `/project?name=…` links resolve to the new pages in the browser.

Inspired by [Made in Flutter Belgium](https://github.com/flutter-belgium/made_in_flutter_belgium).
