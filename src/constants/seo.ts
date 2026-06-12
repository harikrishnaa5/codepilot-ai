import { SITE_CONFIG } from "./site";

export const SEO_CONFIG = {
  title: `${SITE_CONFIG.name} — AI-Powered Development Assistant`,
  description: SITE_CONFIG.description,
  keywords: [
    "AI code review",
    "AI pair programming",
    "developer productivity",
    "code documentation",
    "engineering tools",
    "SaaS",
    "CodePilot AI",
  ],
  openGraph: {
    type: "website" as const,
    locale: "en_US",
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} — Ship Better Code, Faster`,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    images: [
      {
        url: SITE_CONFIG.ogImage,
        width: 1200,
        height: 630,
        alt: SITE_CONFIG.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: `${SITE_CONFIG.name} — Ship Better Code, Faster`,
    description: SITE_CONFIG.description,
    images: [SITE_CONFIG.ogImage],
  },
};
