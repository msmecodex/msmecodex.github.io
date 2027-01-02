import { describe, expect, it } from "vitest";
import { APPS } from "../src/data/apps";
import { filterApps, findAppBySlug, getSupportedPlatforms } from "../src/lib/catalog";

describe("App Catalog (SRP & OCP)", () => {
  it("contains all 4 official MSMECodex apps with required metadata", () => {
    expect(APPS).toHaveLength(4);
    expect(APPS.map((a) => a.slug)).toEqual(["mobilev", "mobilev-tv", "tactpdf", "floorify3d"]);
  });

  it("finds an app by slug and returns undefined for unknown slug", () => {
    const mobilev = findAppBySlug(APPS, "mobilev");
    expect(mobilev?.name).toBe("Mobilev");
    expect(mobilev?.packageId).toBe("com.msmecodex.mobilev_sender");
    expect(findAppBySlug(APPS, "non-existent")).toBeUndefined();
  });

  it("filters apps by search query (case-insensitive) across name and description", () => {
    expect(filterApps(APPS, { query: "ocr", platform: "All" }).map((a) => a.slug)).toEqual(["tactpdf"]);
    expect(filterApps(APPS, { query: "MOBILEV", platform: "All" }).map((a) => a.slug)).toEqual([
      "mobilev",
      "mobilev-tv",
    ]);
  });

  it("filters apps by platform filter", () => {
    expect(filterApps(APPS, { query: "", platform: "macOS" }).map((a) => a.slug)).toEqual(["mobilev"]);
    expect(filterApps(APPS, { query: "", platform: "Android TV" }).map((a) => a.slug)).toEqual(["mobilev-tv"]);
    expect(filterApps(APPS, { query: "", platform: "Android" }).map((a) => a.slug)).toEqual([
      "mobilev",
      "tactpdf",
      "floorify3d",
    ]);
  });

  it("collects unique supported platforms across the catalog", () => {
    expect(getSupportedPlatforms(APPS)).toEqual(["All", "Android", "Android TV", "macOS"]);
  });

  it("matches every Play Store download id parameter to its app packageId", () => {
    for (const app of APPS) {
      const playStore = app.downloads.find((d) => d.type === "playstore");
      expect(playStore?.url).toBeDefined();
      const url = new URL(playStore!.url!);
      expect(url.searchParams.get("id")).toBe(app.packageId);
    }
  });

  it("provides a raster (non-SVG) social preview image for every app", () => {
    for (const app of APPS) {
      const ogImage = app.ogImagePath ?? app.logoPath;
      expect(ogImage.endsWith(".svg")).toBe(false);
    }
  });
});
