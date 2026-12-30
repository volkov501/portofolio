// lib/site.ts
// Site-wide constants for metadata, sitemap, robots and structured data.

import type { Metadata } from "next";

// The bare domain redirects to www, so every absolute URL has to use www.
export const SITE_URL = "https://www.volkovindustry.online";

export const LINKEDIN_URL = "https://www.linkedin.com/in/arrashi-satyadi-476918241/";
export const GITHUB_URL = "https://github.com/volkov501";

// A page's openGraph object replaces the layout's instead of merging with it, so each page builds a full one.
// Twitter/X tags are filled in from these by Next.js. Images live in public/ and are 1200x630.
export function openGraph({
  title,
  description,
  path,
  image,
  imageAlt,
}: {
  title: string;
  description: string;
  path: string;
  image: string;
  imageAlt: string;
}): Metadata["openGraph"] {
  return {
    type: "website",
    locale: "en_US",
    siteName: "Arrashi Satyadi Portfolio",
    url: path,
    title,
    description,
    images: [{ url: image, width: 1200, height: 630, alt: imageAlt }],
  };
}
