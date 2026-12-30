// Guards config values a routine command rewrites, so the failure names the reason instead of a far-off symptom.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "vite-plus/test";

interface PackageJson {
  dependencies: Partial<Record<string, string>>;
  devDependencies: Partial<Record<string, string>>;
  overrides: Partial<Record<string, string>>;
}

const readPackageJson = (path: string) =>
  // SAFETY: each caller reads only the fields its package.json has.
  JSON.parse(readFileSync(path, "utf8")) as PackageJson;

test("the typescript package stays the TS 6 alias the lint plugins need", () => {
  const { devDependencies } = readPackageJson("package.json");

  assert.match(
    devDependencies["typescript"] ?? "",
    /^npm:@typescript\/typescript6@/,
    "@eslint-react needs TS 6's API; Vite+ checks types with its own compiler. Never bun add typescript@7.",
  );
});

test("packages that must match Vite+ have the versions it uses", () => {
  const { dependencies } = readPackageJson("node_modules/vite-plus/package.json");
  const { devDependencies, overrides } = readPackageJson("package.json");

  assert.equal(
    overrides["vite"],
    dependencies["vite"],
    "set package.json overrides.vite to vite-plus's own vite, or bun installs a second copy for the plugins",
  );
  assert.equal(
    `=${devDependencies["@oxlint/plugins"] ?? ""}`,
    dependencies["@oxlint/plugins"],
    "set @oxlint/plugins to vite-plus's version, or the anti-slop plugin runs on another Oxlint's API",
  );
  assert.equal(
    devDependencies["@vitest/browser-playwright"],
    dependencies["vitest"],
    "set @vitest/browser-playwright to vite-plus's Vitest version",
  );
});

test("mise.toml alone pins Node and Bun", () => {
  const mise = readFileSync("mise.toml", "utf8");

  for (const tool of [/^node = "\d+\.\d+\.\d+"$/mu, /^bun = "\d+\.\d+\.\d+"$/mu]) {
    assert.match(mise, tool);
  }

  // SAFETY: package.json is always a JSON object.
  const keys = Object.keys(JSON.parse(readFileSync("package.json", "utf8")) as object);

  for (const key of ["engines", "devEngines", "packageManager"]) {
    assert.ok(
      !keys.includes(key),
      `drop package.json ${key}: a second copy of the versions drifts`,
    );
  }
});
