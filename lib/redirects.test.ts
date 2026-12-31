import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "vite-plus/test";

test("every old address redirects for good to the page that replaced it", () => {
  const redirects = readFileSync("public/_redirects", "utf8").trim().split("\n");

  assert.deepEqual(redirects, [
    "/project /work 308",
    "/project/forma /role/forma 308",
    "/project/ibm /role/ibm 308",
    "/project/toronto-water-monitor / 308",
    "/project/hong-fa-granite / 308",
    "/project/reminders / 308",
    "/project/batch-calendar-events / 308",
    "/llm/tooling /ai 308",
  ]);
});
