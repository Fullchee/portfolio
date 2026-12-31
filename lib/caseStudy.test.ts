import assert from "node:assert/strict";
import { globSync } from "node:fs";
import { test } from "vite-plus/test";

import { caseStudyHead, caseStudyUrl, getCaseStudy } from "#lib/caseStudy";
import { siteBaseUrl } from "#lib/metadata";
import { roles, type Role } from "#lib/roles";

const byText = (left: string, right: string) => left.localeCompare(right);

const urls = roles.map((role) => caseStudyUrl(role));

test("every Role has a Case study page, and every Case study page has a Role", () => {
  const pageUrls = globSync("app/routes/role/*.tsx").map((page) =>
    page.replace(/^app\/routes/, "").replace(/\.tsx$/, ""),
  );

  assert.deepEqual(urls.toSorted(byText), pageUrls.toSorted(byText));
});

test("Case study URLs are unique", () => {
  assert.equal(new Set(urls).size, urls.length);
});

test("getCaseStudy finds a Role by slug", () => {
  assert.equal(getCaseStudy("ibm").title, "Working at IBM");
  assert.throws(() => getCaseStudy("reminders"), /Unknown role: reminders/);
});

test("caseStudyUrl puts the slug under /role", () => {
  assert.equal(caseStudyUrl(getCaseStudy("ibm")), "/role/ibm");
});

const socialImageUrl = (role: Role) =>
  caseStudyHead(role).meta.find((tag) => "property" in tag && tag.property === "og:image")?.content;

test("the social image prefers ogImage to the card image", () => {
  const ibm = getCaseStudy("ibm");
  const forma = getCaseStudy("forma");

  assert.ok(ibm.ogImage);
  assert.equal(socialImageUrl(ibm), `${siteBaseUrl}${ibm.ogImage.path}`);
  assert.equal(socialImageUrl(forma), `${siteBaseUrl}${forma.image.path}`);
});
