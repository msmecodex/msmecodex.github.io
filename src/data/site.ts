import type { FaqItem, SiteConfig } from "../types/app";

export const SITE_CONFIG: SiteConfig = {
  name: "MSMECodex",
  fullTitle: "MSMECodex Official App Hub",
  url: "https://msmecodex.com",
  officialWebsite: "https://msmecodex.com",
  founderName: "Tarun Kumar",
  defaultOgImage: "/assets/apps/mobilev_logo.png",
};

export const HOME_FAQS: readonly FaqItem[] = [
  {
    question: "Are MSMECodex apps free and privacy-first?",
    answer:
      "Yes. Mobilev, MobilevTv, and TactPDF are free to download on Google Play Store (and Homebrew for macOS Mobilev). They are local-first—your media and documents stay on your device or local Wi-Fi without cloud uploads.",
  },
  {
    question: "How do I install Mobilev on macOS?",
    answer:
      "Run `brew install --cask msmecodex/tap/mobilev` in your macOS Terminal to install the latest Mobilev desktop sender via Homebrew Cask.",
  },
  {
    question: "Do I need both Mobilev and MobilevTv to cast to my TV?",
    answer:
      "Yes. Install Mobilev on your Android phone or Mac (sender) and MobilevTv on your Android TV or Google TV (receiver), then pair over local Wi-Fi using QR code or 6-digit PIN.",
  },
  {
    question: "Does TactPDF require an account or internet connection for OCR?",
    answer:
      "No. TactPDF works 100% offline with no account required. Smart document scanning, English & Hindi OCR, page organization, stamps, and PDF compression all run on-device.",
  },
];
