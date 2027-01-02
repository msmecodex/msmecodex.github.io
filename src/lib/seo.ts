import type { AppDefinition, FaqItem, SimplePageSchemaInput, SiteConfig } from "../types/app";

/** Builds a normalized canonical URL without duplicate slashes. */
export function buildCanonicalUrl(baseUrl: string, path: string): string {
  const cleanBase = baseUrl.replace(/\/+$/, "");
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${cleanBase}${cleanPath}`;
}

/** Builds Organization, WebSite, ItemList, and optional FAQPage JSON-LD for the homepage. */
export function buildOrganizationGraph(
  site: SiteConfig,
  apps: readonly AppDefinition[],
  faqs: readonly FaqItem[] = []
): Record<string, unknown> {
  const rootUrl = buildCanonicalUrl(site.url, "/");
  const graph: Array<Record<string, unknown>> = [
    {
      "@type": "Organization",
      "@id": `${rootUrl}#organization`,
      name: site.name,
      url: rootUrl,
      logo: buildCanonicalUrl(site.url, "/assets/logo.svg"),
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: site.supportEmail,
        url: buildCanonicalUrl(site.url, "/contact/"),
      },
      founder: {
        "@type": "Person",
        name: site.founderName,
      },
    },
    {
      "@type": "WebSite",
      "@id": `${rootUrl}#website`,
      url: rootUrl,
      name: site.name,
      publisher: { "@id": `${rootUrl}#organization` },
    },
    {
      "@type": "ItemList",
      name: `Official ${site.name} Applications`,
      itemListElement: apps.map((app, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: app.name,
        url: buildCanonicalUrl(site.url, `/apps/${app.slug}/`),
      })),
    },
  ];

  if (faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

/** Builds SoftwareApplication, BreadcrumbList, and FAQPage JSON-LD for an app page. */
export function buildSoftwareApplicationGraph(
  site: SiteConfig,
  app: AppDefinition
): Record<string, unknown> {
  const rootUrl = buildCanonicalUrl(site.url, "/");
  const appUrl = buildCanonicalUrl(site.url, `/apps/${app.slug}/`);
  const playStore = app.downloads.find((d) => d.type === "playstore");

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: app.name,
        "@id": appUrl + "#software",
        identifier: app.packageId,
        alternateName: app.packageId,
        screenshot: buildCanonicalUrl(site.url, `/assets/guides/${app.slug}.webp`),
        applicationCategory: app.applicationCategory,
        operatingSystem: app.operatingSystem,
        softwareVersion: app.version.replace(/^v/, ""),
        description: app.heroDescription,
        url: appUrl,
        ...(playStore?.url ? { installUrl: playStore.url } : {}),
        image: buildCanonicalUrl(site.url, app.ogImagePath ?? app.logoPath),
        inLanguage: [...app.inLanguage],
        ...(playStore ? { offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        } } : {}),
        publisher: {
          "@id": `${rootUrl}#organization`,
          "@type": "Organization",
          name: site.name,
          url: rootUrl,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: rootUrl },
          { "@type": "ListItem", position: 2, name: app.name, item: appUrl },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: app.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

/** Builds AboutPage or ContactPage JSON-LD with BreadcrumbList. */
export function buildSimplePageGraph(
  site: SiteConfig,
  input: SimplePageSchemaInput
): Record<string, unknown> {
  const rootUrl = buildCanonicalUrl(site.url, "/");
  const pageUrl = buildCanonicalUrl(site.url, input.path);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": input.pageType,
        name: input.name,
        url: pageUrl,
        description: input.description,
        isPartOf: { "@id": `${rootUrl}#website` },
        about: { "@id": `${rootUrl}#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: rootUrl },
          { "@type": "ListItem", position: 2, name: input.breadcrumbLabel, item: pageUrl },
        ],
      },
    ],
  };
}
