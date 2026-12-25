import type { AppDefinition } from "../types/app";

export interface CatalogFilterCriteria {
  readonly query: string;
  readonly platform: string;
}

/** Filters apps by case-insensitive query and platform selection. */
export function filterApps(
  apps: readonly AppDefinition[],
  criteria: CatalogFilterCriteria
): AppDefinition[] {
  const normalizedQuery = criteria.query.trim().toLowerCase();
  const targetPlatform = criteria.platform || "All";

  return apps.filter((app) => {
    const matchesQuery =
      !normalizedQuery ||
      app.name.toLowerCase().includes(normalizedQuery) ||
      app.tagline.toLowerCase().includes(normalizedQuery) ||
      app.heroDescription.toLowerCase().includes(normalizedQuery);

    const matchesPlatform =
      targetPlatform === "All" || app.platforms.includes(targetPlatform);

    return matchesQuery && matchesPlatform;
  });
}

/** Finds a single application by its URL slug. */
export function findAppBySlug(
  apps: readonly AppDefinition[],
  slug: string
): AppDefinition | undefined {
  return apps.find((app) => app.slug === slug);
}

/** Collects unique platform filter labels across all catalog entries. */
export function getSupportedPlatforms(apps: readonly AppDefinition[]): string[] {
  const platforms = new Set<string>();
  for (const app of apps) {
    for (const platform of app.platforms) {
      platforms.add(platform);
    }
  }
  return ["All", ...Array.from(platforms).sort()];
}
