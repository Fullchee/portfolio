import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router";
import { labelContrast, swipe } from "groundwork/testing";
import { afterEach, beforeEach, describe, expect, test } from "vite-plus/test";
import { cdp, page } from "vite-plus/test/browser";
import { render } from "vitest-browser-react";
import { SiteFrame } from "#components/SiteFrame";
import "#styles/globals.css";

const MIN_CONTRAST = 4.5;

const PHONE = [390, 844] as const;

const MENU = ["Home", "Work", "Uses", "How I use AI", "Resume"];

const renderSite = async () => {
  const root = createRootRoute({
    component: () => (
      <SiteFrame>
        <Outlet />
      </SiteFrame>
    ),
  });

  const home = createRoute({
    getParentRoute: () => root,
    path: "/",
    component: () => <h1>Home page</h1>,
  });

  const ai = createRoute({
    getParentRoute: () => root,
    path: "/ai",
    component: () => (
      <>
        <h1>AI page</h1>
        <a href="https://example.com">{`https://example.com/${"long".repeat(20)}`}</a>
      </>
    ),
  });

  const router = createRouter({
    routeTree: root.addChildren([home, ai]),
    history: createMemoryHistory({ initialEntries: ["/"] }),
  });

  await render(<RouterProvider router={router} />);
  await expect.element(page.getByRole("heading", { name: "Home page" })).toBeVisible();
};

const setScheme = (value: string) =>
  cdp().send("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-color-scheme", value }],
  });

const settledContrast = async (element: Element) => {
  await Promise.all(element.getAnimations().map((transition) => transition.finished));

  return labelContrast(element);
};

const menu = page.getByRole("dialog", { name: "Sidebar" });

describe("on a phone", () => {
  beforeEach(async () => {
    await page.viewport(...PHONE);
    await renderSite();
  });

  test("the menu button opens the five pages, and a page closes the menu", async () => {
    await page.getByRole("button", { name: "Open sidebar" }).click();
    await expect.element(menu).toBeVisible();

    const links = menu.getByRole("link").elements();
    expect(links.map((link) => link.textContent)).toEqual(MENU);
    await expect
      .element(menu.getByRole("link", { name: "Home" }))
      .toHaveAttribute("aria-current", "page");

    await menu.getByRole("link", { name: "How I use AI" }).click();
    await expect.element(page.getByRole("heading", { name: "AI page" })).toBeVisible();
    await expect.element(menu).not.toBeInTheDocument();
    expect(document.documentElement.scrollWidth, "a long URL wraps").toBeLessThanOrEqual(PHONE[0]);
  });

  test("a swipe to the right opens the menu", async () => {
    await swipe({ from: [100, 400], to: [250, 405] });
    await expect.element(menu).toBeVisible();
  });
});

test("a wide screen shows the pages in the header and has no phone menu", async () => {
  await page.viewport(768, 900);
  await renderSite();

  const links = page.getByRole("navigation", { name: "Pages" }).getByRole("link").elements();
  expect(links.map((link) => link.textContent)).toEqual(MENU.slice(1));
  await expect.element(page.getByRole("button", { name: "Open sidebar" })).not.toBeInTheDocument();
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(768);

  await swipe({ from: [100, 400], to: [250, 405] });
  await expect.element(menu).not.toBeInTheDocument();
});

describe.each(["light", "dark"])("in %s mode, WCAG AA contrast holds", (scheme) => {
  beforeEach(async () => {
    await page.viewport(...PHONE);
    await setScheme(scheme);
    await renderSite();
  });

  afterEach(async () => {
    await cdp().send("Emulation.setEmulatedMedia", { features: [] });
  });

  test("for each menu row, at rest and under a pointer", async () => {
    await page.getByRole("button", { name: "Open sidebar" }).click();
    await expect.element(menu).toBeVisible();

    for (const name of MENU) {
      const row = menu.getByRole("link", { name });
      expect(await settledContrast(row.element())).toBeGreaterThanOrEqual(MIN_CONTRAST);

      await row.hover();
      await expect.poll(() => row.element().matches(":hover")).toBe(true);
      expect(await settledContrast(row.element())).toBeGreaterThanOrEqual(MIN_CONTRAST);
    }
  });
});
