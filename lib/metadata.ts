export const siteBaseUrl = "https://fullchee.com";

const siteName = "Fullchee Zhang";

export interface SiteImage {
  path: string;
  width: number;
  height: number;
  alt: string;
}

const defaultSiteImage: SiteImage = {
  path: "/fullchee-og.png",
  width: 1743,
  height: 915,
  alt: "Fullchee favicon, full at the top, chee at the bottom",
};

interface PageHeadArgs {
  title: string;
  /** The browser tab's title, when it isn't the page's title plus the site's name. */
  documentTitle?: string;
  description: string;
  path: string;
  image?: SiteImage;
}

/** What a route's `head` returns. */
export const pageHead = ({
  title,
  documentTitle = `${title} | ${siteName}`,
  description,
  path,
  image = defaultSiteImage,
}: PageHeadArgs) => ({
  meta: [
    { title: documentTitle },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: new URL(path, siteBaseUrl).href },
    { property: "og:site_name", content: siteName },
    { property: "og:type", content: "website" },
    { property: "og:image", content: new URL(image.path, siteBaseUrl).href },
    { property: "og:image:width", content: String(image.width) },
    { property: "og:image:height", content: String(image.height) },
    { property: "og:image:alt", content: image.alt },
    { name: "twitter:card", content: "summary_large_image" },
  ],
});
