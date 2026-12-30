import assert from "node:assert/strict";
import { globSync } from "node:fs";
import { test } from "vite-plus/test";

import {
  caseStudies,
  caseStudiesOf,
  caseStudyHead,
  caseStudyUrl,
  getCaseStudy,
  type CaseStudy,
} from "#lib/caseStudy";
import { siteBaseUrl } from "#lib/metadata";

const byText = (left: string, right: string) => left.localeCompare(right);

const urls = caseStudies.map((caseStudy) => caseStudyUrl(caseStudy));

test("every Case study has a page, and every Case study page has an entry", () => {
  const pageUrls = globSync("app/routes/{project,role}/*.tsx")
    .map((page) => page.replace(/^app\/routes/, "").replace(/\.tsx$/, ""))
    .filter((url) => !url.endsWith("/index"));

  assert.deepEqual(urls.toSorted(byText), pageUrls.toSorted(byText));
});

test("Case study URLs are unique", () => {
  assert.equal(new Set(urls).size, urls.length);
});

test("caseStudiesOf returns only the given kind", () => {
  assert.deepEqual(
    caseStudiesOf("role").map(({ slug }) => slug),
    ["forma", "ibm"],
  );
});

test("getCaseStudy finds by kind and slug", () => {
  assert.equal(getCaseStudy("role", "ibm").title, "Working at IBM");
  assert.throws(() => getCaseStudy("project", "ibm"), /Unknown project: ibm/);
});

test("caseStudyUrl prefixes the slug with the kind", () => {
  assert.equal(caseStudyUrl(getCaseStudy("project", "reminders")), "/project/reminders");
});

const socialImageUrl = (caseStudy: CaseStudy) =>
  caseStudyHead(caseStudy).meta.find((tag) => "property" in tag && tag.property === "og:image")
    ?.content;

test("the social image prefers ogImage, then a Project's hero, then the card image", () => {
  const ibm = getCaseStudy("role", "ibm");
  const forma = getCaseStudy("role", "forma");
  const water = getCaseStudy("project", "toronto-water-monitor");

  assert.ok(ibm.ogImage && water.hero);
  assert.equal(socialImageUrl(ibm), `${siteBaseUrl}${ibm.ogImage.path}`);
  assert.equal(socialImageUrl(water), water.hero.path);
  assert.equal(socialImageUrl(forma), `${siteBaseUrl}${forma.image.path}`);
});
