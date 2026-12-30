import { captureException } from "@sentry/react";
import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRoute,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import comfortaaUrl from "#app/fonts/Comfortaa.woff2?url";
import interUrl from "#app/fonts/Inter.woff2?url";
import majorMonoDisplayUrl from "#app/fonts/MajorMonoDisplay.woff2?url";
import { Footer } from "#components/footer";
import { Header } from "#components/header";
import stylesUrl from "#styles/globals.css?url";

const touchIconSizes = [
  "57x57",
  "114x114",
  "72x72",
  "144x144",
  "60x60",
  "120x120",
  "76x76",
  "152x152",
];

const icons = [
  { file: "favicon-196x196.png", sizes: "196x196" },
  { file: "favicon-96x96.png", sizes: "96x96" },
  { file: "favicon-128.png", sizes: "128x128" },
];

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Fullstack Developer | Fullchee Zhang" },
    ],
    links: [
      ...[interUrl, comfortaaUrl, majorMonoDisplayUrl].map((href) => ({
        rel: "preload",
        href,
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous" as const,
      })),
      { rel: "stylesheet", href: stylesUrl },
      ...touchIconSizes.map((sizes) => ({
        rel: "apple-touch-icon-precomposed",
        sizes,
        href: `/favicon/apple-touch-icon-${sizes}.png`,
      })),
      ...icons.map(({ file, sizes }) => ({
        rel: "icon",
        type: "image/png",
        sizes,
        href: `/favicon/${file}`,
      })),
    ],
  }),
  shellComponent: RootDocument,
  component: Outlet,
  notFoundComponent: NotFound,
  errorComponent: PageError,
});

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="bg-page text-ink">
        <Header />
        <div className="mx-auto min-h-screen max-w-6xl px-6 pt-8 md:px-24">
          <main>{children}</main>
        </div>
        <Footer />
        <Scripts />
      </body>
    </html>
  );
}

function NotFound() {
  return (
    <>
      <h1>Page not found</h1>
      <p>
        This address has no page. <Link to="/">Go to the home page</Link>.
      </p>
    </>
  );
}

function PageError({ error }: ErrorComponentProps) {
  useEffect(() => {
    captureException(error);
  }, [error]);

  return (
    <>
      <h1>This page has a problem</h1>
      <p>Reload the page to try again.</p>
    </>
  );
}
