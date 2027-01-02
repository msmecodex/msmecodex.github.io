import type { APIRoute } from "astro";
import { guides } from "../data/guides";
import { APPS } from "../data/apps";
import { SITE_CONFIG } from "../data/site";
import { buildCanonicalUrl } from "../lib/seo";

export const GET: APIRoute = () => {
  const appLines = APPS.map((app) => {
    const appUrl = buildCanonicalUrl(SITE_CONFIG.url, `/apps/${app.slug}/`);
    const playStore = app.downloads.find((d) => d.type === "playstore");
    const brew = app.downloads.find((d) => d.type === "command");
    const distribution: string[] = [];

    if (playStore?.url) {
      distribution.push(`\`${app.packageId}\`, ${app.version} on [Google Play](${playStore.url})`);
    }
    if (brew?.command) {
      distribution.push(`macOS via Homebrew Cask: \`${brew.command}\``);
    }

    const suffix = distribution.length > 0 ? ` (${distribution.join("; ")})` : "";
    return `- [${app.name}](${appUrl})${suffix}: ${app.heroDescription} [${guides[app.slug].title}](${appUrl}#guide)`;
  }).join("\n");

  const body = `# ${SITE_CONFIG.name} Official App Hub

> Official app hub and download portal for ${SITE_CONFIG.name} and ${SITE_CONFIG.founderName} (${SITE_CONFIG.officialWebsite}). ${SITE_CONFIG.name} builds privacy-first, local-first mobile, TV, and desktop software.

## Official Applications

${appLines}

## Company & Support

- [App Hub Home](${buildCanonicalUrl(SITE_CONFIG.url, "/")}): Overview and downloads for all ${SITE_CONFIG.name} apps.
- [About ${SITE_CONFIG.name}](${buildCanonicalUrl(SITE_CONFIG.url, "/about/")}): Mission and local-first software philosophy.
- [Contact & Support](${buildCanonicalUrl(SITE_CONFIG.url, "/contact/")}): App support and platform requests.
- [Official Website](${SITE_CONFIG.officialWebsite}): ${SITE_CONFIG.name} main website.
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
