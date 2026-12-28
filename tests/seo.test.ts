import { describe, expect, it } from "vitest";
import { APPS } from "../src/data/apps";
import { HOME_FAQS, SITE_CONFIG } from "../src/data/site";
import {
  buildCanonicalUrl,
  buildOrganizationGraph,
  buildSimplePageGraph,
  buildSoftwareApplicationGraph,
} from "../src/lib/seo";

describe("SEO & AEO Schema Builders (SRP & DIP)", () => {
  it("builds normalized canonical URLs without double slashes", () => {
    expect(buildCanonicalUrl("https://msmecodex.com", "/")).toBe("https://msmecodex.com/");
    expect(buildCanonicalUrl("https://msmecodex.com/", "/apps/mobilev/")).toBe(
      "https://msmecodex.com/apps/mobilev/"
    );
  });

  it("builds Organization, WebSite, ItemList, and FAQPage JSON-LD for the homepage", () => {
    const graph = buildOrganizationGraph(SITE_CONFIG, APPS, HOME_FAQS);
    const items = graph["@graph"] as Array<Record<string, unknown>>;

    expect(graph["@context"]).toBe("https://schema.org");
    expect(items.map((i) => i["@type"])).toEqual(["Organization", "WebSite", "ItemList", "FAQPage"]);

    expect(items[0].logo).toBe("https://msmecodex.com/assets/logo.svg");
    expect(items[1].name).toBe("MSMECodex");
    expect(items[1].publisher).toEqual({ "@id": items[0]["@id"] });

    const itemList = items[2];
    expect((itemList.itemListElement as Array<unknown>)).toHaveLength(APPS.length);
  });

  it("builds SoftwareApplication, BreadcrumbList, and FAQPage JSON-LD for an app", () => {
    const tactpdf = APPS.find((a) => a.slug === "tactpdf")!;
    const graph = buildSoftwareApplicationGraph(SITE_CONFIG, tactpdf);
    const items = graph["@graph"] as Array<Record<string, unknown>>;

    expect(items.map((i) => i["@type"])).toEqual([
      "SoftwareApplication",
      "BreadcrumbList",
      "FAQPage",
    ]);

    const software = items[0];
    expect(software.publisher).toMatchObject({ "@id": "https://msmecodex.com/#organization" });
    expect(software.name).toBe("TactPDF");
    expect(software.alternateName).toBe("com.msmecodex.tactpdf");
    expect(software.inLanguage).toEqual(["en", "hi"]);

    const faqPage = items[2];
    expect((faqPage.mainEntity as Array<unknown>).length).toBeGreaterThanOrEqual(3);
  });

  it("builds AboutPage / ContactPage schema with BreadcrumbList", () => {
    const graph = buildSimplePageGraph(SITE_CONFIG, {
      pageType: "AboutPage",
      name: "About MSMECodex",
      path: "/about/",
      description: "About MSMECodex",
      breadcrumbLabel: "About",
    });
    const items = graph["@graph"] as Array<Record<string, unknown>>;
    expect(items.map((i) => i["@type"])).toEqual(["AboutPage", "BreadcrumbList"]);
  });
});
