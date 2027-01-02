import type { guides } from "../data/guides";

export type DownloadType = "playstore" | "command" | "direct" | "soon";

export interface PlatformDownload {
  readonly os: string;
  readonly heading: string;
  readonly detail: string;
  readonly type: DownloadType;
  readonly cta: string;
  readonly url?: string;
  readonly command?: string;
}

export interface FeatureItem {
  readonly title: string;
  readonly description: string;
}

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

export interface AppSpecItem {
  readonly label: string;
  readonly value: string;
  readonly href?: string;
}

export interface AppDefinition {
  readonly slug: keyof typeof guides;
  readonly name: string;
  readonly packageId: string;
  readonly version: string;
  readonly versionSummary: string;
  readonly badgeColorClass: string;
  readonly category: string;
  readonly applicationCategory: string;
  readonly operatingSystem: string;
  readonly inLanguage: readonly string[];
  readonly logoPath: string;
  readonly ogImagePath?: string;
  readonly tagline: string;
  readonly heroDescription: string;
  readonly metaTitle: string;
  readonly metaDescription: string;
  readonly platforms: readonly string[];
  readonly platformBadges: readonly { label: string; variant: "neutral" | "accent" }[];
  readonly specs: readonly AppSpecItem[];
  readonly downloads: readonly PlatformDownload[];
  readonly features: readonly FeatureItem[];
  readonly faqs: readonly FaqItem[];
  readonly companionLink?: { label: string; href: string };
}

export interface SiteConfig {
  readonly name: string;
  readonly url: string;
  readonly officialWebsite: string;
  readonly supportEmail: string;
  readonly founderName: string;
  readonly defaultOgImage: string;
}

export interface SimplePageSchemaInput {
  readonly pageType: "AboutPage" | "ContactPage";
  readonly name: string;
  readonly path: string;
  readonly description: string;
  readonly breadcrumbLabel: string;
}
