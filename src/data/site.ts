import type { FaqItem, SiteConfig } from "../types/app";

export const SITE_CONFIG: SiteConfig = {
  name: "MSMECodex",
  url: "https://msmecodex.com",
  officialWebsite: "https://msmecodex.com",
  supportEmail: "question24x7.com@gmail.com",
  founderName: "Tarun Kumar",
  defaultOgImage: "/assets/og-default.png",
};

export const HOME_FAQS: readonly FaqItem[] = [
  {
    question: "Are MSMECodex apps free and privacy-first?",
    answer:
      "Mobilev, Mobilev TV, TactPDF and Floorify 3D are free to download on Google Play. Mobilev is also available for Mac via Homebrew. Core media casting, document processing, and 3D floor plan viewing run locally on your device or local Wi-Fi without cloud uploads. The Android apps Mobilev, TactPDF, and Floorify 3D contain ads.",
  },
  {
    question: "How do I install Mobilev on macOS?",
    answer:
      "Run `brew install --cask msmecodex/tap/mobilev` in your macOS Terminal to install the latest Mobilev desktop sender via Homebrew Cask.",
  },
  {
    question: "Do I need both Mobilev and Mobilev TV to cast to my TV?",
    answer:
      "Yes. Install Mobilev on your Android phone or Mac (sender) and Mobilev TV on your Android TV or Google TV (receiver), then pair over local Wi-Fi using QR code or 6-digit PIN.",
  },
  {
    question: "Can I scan a document and recognize Hindi text offline?",
    answer:
      "Yes. TactPDF processes scans and English or Hindi OCR on your Android device. You can use these features without an account. The Android app contains ads.",
  },
];
