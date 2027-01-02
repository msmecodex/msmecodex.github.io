import { existsSync } from "node:fs";
import { expect, it } from "vitest";
import { APPS } from "../src/data/apps";
import { SITE_CONFIG } from "../src/data/site";
import { buildOrganizationGraph, buildSoftwareApplicationGraph } from "../src/lib/seo";
import { GET } from "../src/pages/llms.txt";

it("keeps support and discovery links consistent with the catalog", async () => {
  const response = await GET({} as Parameters<typeof GET>[0]);
  const directory = await response.text();
  for (const path of ["/about/", "/contact/"]) {
    expect(directory).toContain(`(${SITE_CONFIG.url}${path})`);
  }
  for (const app of APPS) {
    expect(directory).toContain(`/apps/${app.slug}/#guide)`);
    expect(directory).toContain(`details?id=${app.packageId})`);
  }
  const organization = buildOrganizationGraph(SITE_CONFIG, APPS)["@graph"] as object[];
  expect(organization[0]).toMatchObject({ contactPoint: { email: SITE_CONFIG.supportEmail } });
});

it.each(APPS)("publishes the correct install URL and local media for $slug", (app) => {
  const graph = buildSoftwareApplicationGraph(SITE_CONFIG, app)["@graph"] as Record<string, string>[];
  const software = graph[0];
  expect(new URL(software.installUrl).searchParams.get("id")).toBe(app.packageId);
  for (const url of [software.image, software.screenshot]) {
    expect(existsSync("public" + new URL(url).pathname)).toBe(true);
  }
});
