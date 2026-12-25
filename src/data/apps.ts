import type { AppDefinition } from "../types/app";

export const APPS: readonly AppDefinition[] = [
  {
    slug: "mobilev",
    name: "Mobilev",
    packageId: "com.msmecodex.mobilev_sender",
    version: "v2.0.0",
    versionSummary: "v2.0.0 (Android) • v2.0.2 (macOS Homebrew)",
    badgeColorClass: "bg-pink-50 text-pink-600",
    category: "Media Casting",
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Android, macOS",
    inLanguage: ["en"],
    logoPath: "/assets/apps/mobilev_logo.png",
    tagline:
      "Cast local videos, music, photos, and PDF documents directly to Android TV or Google TV over local Wi-Fi with QR pairing, subtitles & play queue.",
    heroDescription:
      "Cast local videos, music, photos, and PDF documents directly to Android TV or Google TV over your local Wi-Fi network. Local files stay on your network—no cloud uploads.",
    metaTitle: "Mobilev (v2.0.0) – Play Store & macOS Homebrew | MSMECodex",
    metaDescription:
      "Install Mobilev on Google Play Store or macOS via Homebrew (brew install --cask msmecodex/tap/mobilev). Cast local videos, music, photos, and PDFs to Android TV or Google TV.",
    platforms: ["Android", "macOS"],
    platformBadges: [
      { label: "Play Store (Android)", variant: "neutral" },
      { label: "macOS (Homebrew)", variant: "accent" },
    ],
    specs: [
      { label: "Android Package", value: "com.msmecodex.mobilev_sender" },
      { label: "Android Version", value: "v2.0.0" },
      { label: "macOS Installer", value: "v2.0.2 (Homebrew Cask)" },
      { label: "Companion TV App", value: "MobilevTv →", href: "/apps/mobilev-tv/" },
      { label: "Languages", value: "20 Languages ✓" },
    ],
    downloads: [
      {
        os: "Android",
        heading: "Google Play Store",
        detail: "v2.0.0 • com.msmecodex.mobilev_sender",
        type: "playstore",
        url: "https://play.google.com/store/apps/details?id=com.msmecodex.mobilev_sender",
        cta: "Open Play Store",
      },
      {
        os: "macOS",
        heading: "Homebrew Cask",
        detail: "v2.0.2 • Run in Terminal",
        type: "command",
        command: "brew install --cask msmecodex/tap/mobilev",
        cta: "Copy Command",
      },
      {
        os: "Windows / iOS / Linux",
        heading: "Coming Soon",
        detail: "Additional platforms will be added gradually.",
        type: "soon",
        cta: "In Roadmap",
      },
    ],
    features: [
      {
        title: "QR & PIN Pairing",
        description: "Scan the TV QR code or connect via IP and 6-digit PIN over local Wi-Fi.",
      },
      {
        title: "Subtitles & Speed",
        description:
          "Apply UTF-8 SRT or WebVTT captions with timing, size, color, and 0.5×–2× playback speed.",
      },
      {
        title: "Custom Play Queue",
        description: "Mix local videos & audio, reorder tracks, and toggle Auto Play Next.",
      },
      {
        title: "Private Mode & PDFs",
        description:
          "Cast single files without sharing your library; zoom, pan & rotate images or PDF pages.",
      },
    ],
    faqs: [
      {
        question: "How does Mobilev cast media to Android TV without cloud uploads?",
        answer:
          "Mobilev streams local videos, music, photos, and PDFs directly over your local Wi-Fi network to the MobilevTv receiver app, so your files never leave your network.",
      },
      {
        question: "Which platforms support Mobilev?",
        answer:
          "Mobilev is available on Android via Google Play Store (v2.0.0, com.msmecodex.mobilev_sender) and on macOS via Homebrew Cask (v2.0.2): brew install --cask msmecodex/tap/mobilev.",
      },
      {
        question: "How do I pair Mobilev with my TV?",
        answer:
          "Install MobilevTv on your Android TV or Google TV, then scan the on-screen QR code or enter the TV IP address and 6-digit PIN from Mobilev on your phone or Mac.",
      },
      {
        question: "Does Mobilev support subtitles and playback speed controls?",
        answer:
          "Yes. Mobilev supports UTF-8 SRT and WebVTT subtitles with customizable timing, size, and color, along with 0.5x to 2x playback speed and custom play queues.",
      },
    ],
  },
  {
    slug: "mobilev-tv",
    name: "MobilevTv",
    packageId: "com.msmecodex.mobilev_tv",
    version: "v2.0.0",
    versionSummary: "v2.0.0 • Android TV & Google TV",
    badgeColorClass: "bg-orange-50 text-orange-600",
    category: "Android TV Receiver",
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Android TV, Google TV",
    inLanguage: ["en"],
    logoPath: "/assets/apps/mobilev_logo.png",
    tagline:
      "The TV receiver for Android TV & Google TV. Auto-discovers Mobilev via mDNS, displays QR/PIN pairing, and plays cast media smoothly with Media3.",
    heroDescription:
      "The official big-screen TV receiver for Mobilev. Automatically discovers your phone or Mac on local Wi-Fi via mDNS, displays QR/PIN pairing, and plays videos, music, photos, and PDFs smoothly.",
    metaTitle: "MobilevTv (v2.0.0) – Android TV Play Store | MSMECodex",
    metaDescription:
      "Download MobilevTv on Google Play Store for Android TV and Google TV. Companion receiver for Mobilev local media casting.",
    platforms: ["Android TV"],
    platformBadges: [{ label: "Play Store (Android TV)", variant: "neutral" }],
    companionLink: { label: "Need Sender? Get Mobilev →", href: "/apps/mobilev/" },
    specs: [
      { label: "TV Package", value: "com.msmecodex.mobilev_tv" },
      { label: "Version", value: "v2.0.0" },
      { label: "Platform", value: "Android TV & Google TV" },
      { label: "Discovery", value: "mDNS + WSS + HTTPS" },
      { label: "Sender App", value: "Mobilev →", href: "/apps/mobilev/" },
    ],
    downloads: [
      {
        os: "Android TV / Google TV",
        heading: "Google Play Store",
        detail: "v2.0.0 • com.msmecodex.mobilev_tv",
        type: "playstore",
        url: "https://play.google.com/store/apps/details?id=com.msmecodex.mobilev_tv",
        cta: "Open Play Store",
      },
      {
        os: "Samsung Tizen / LG webOS / Apple TV",
        heading: "Coming Soon",
        detail: "Additional Smart TV platforms will be rolled out gradually.",
        type: "soon",
        cta: "In Roadmap",
      },
    ],
    features: [
      {
        title: "Instant mDNS Discovery",
        description: "Automatically finds Mobilev senders on your Wi-Fi with zero manual IP setup.",
      },
      {
        title: "Smooth TV Playback",
        description: "Smooth video & audio playback with Fit, Stretch, and Zoom screen modes.",
      },
      {
        title: "8s Photo Slideshow",
        description:
          "View cast photos and PDF pages on your TV with remote zoom, pan, and rotation.",
      },
      {
        title: "Authenticated WSS",
        description:
          "Secure QR & PIN pairing ensures only your authorized devices can cast to your TV.",
      },
    ],
    faqs: [
      {
        question: "What is MobilevTv used for?",
        answer:
          "MobilevTv is the official Android TV and Google TV receiver app for Mobilev. It receives and plays local videos, music, photos, and PDFs cast from your Android phone or Mac over local Wi-Fi.",
      },
      {
        question: "How does MobilevTv discover my phone or Mac?",
        answer:
          "MobilevTv uses mDNS for instant automatic discovery on your local Wi-Fi network, so you do not need manual IP configuration.",
      },
      {
        question: "Is casting to MobilevTv secure?",
        answer:
          "Yes. MobilevTv uses authenticated WebSocket (WSS) and HTTPS with QR code and 6-digit PIN pairing so only authorized devices can cast to your TV.",
      },
      {
        question: "Which TV platforms are supported by MobilevTv?",
        answer:
          "MobilevTv (v2.0.0, com.msmecodex.mobilev_tv) is available on Google Play Store for Android TV and Google TV. Samsung Tizen, LG webOS, and Apple TV are on the roadmap.",
      },
    ],
  },
  {
    slug: "tactpdf",
    name: "TactPDF",
    packageId: "com.msmecodex.tactpdf",
    version: "v0.6.0",
    versionSummary: "v0.6.0 • Android 8.0+",
    badgeColorClass: "bg-purple-50 text-purple-600",
    category: "PDF & Document Tools",
    applicationCategory: "ProductivityApplication",
    operatingSystem: "Android 8.0+",
    inLanguage: ["en", "hi"],
    logoPath: "/assets/apps/tactpdf_logo.svg",
    tagline:
      "Offline-first PDF scanner, reader, and editor for Android 8.0+. Includes on-device English & Hindi OCR, merge/split, stamps, and passport photo studio.",
    heroDescription:
      "Offline-first PDF scanner, reader, and editor for Android. Scanning, English & Hindi OCR, page organization, stamps, and PDF processing run 100% on-device with no account required.",
    metaTitle: "TactPDF (v0.6.0) – Android Play Store | MSMECodex",
    metaDescription:
      "Download TactPDF on Google Play Store. Offline-first PDF scanner, reader, English & Hindi OCR, and document editor for Android 8.0+.",
    platforms: ["Android"],
    platformBadges: [{ label: "Play Store (Android)", variant: "neutral" }],
    specs: [
      { label: "Android Package", value: "com.msmecodex.tactpdf" },
      { label: "Version", value: "v0.6.0" },
      { label: "Requirement", value: "Android 8.0+" },
      { label: "On-Device OCR", value: "English & Hindi ✓" },
      { label: "Offline Workspaces", value: "No Account Needed ✓" },
    ],
    downloads: [
      {
        os: "Android 8.0+",
        heading: "Google Play Store",
        detail: "v0.6.0 • com.msmecodex.tactpdf",
        type: "playstore",
        url: "https://play.google.com/store/apps/details?id=com.msmecodex.tactpdf",
        cta: "Open Play Store",
      },
      {
        os: "iOS / macOS / Windows",
        heading: "Coming Soon",
        detail: "Additional platforms will be rolled out gradually.",
        type: "soon",
        cta: "In Roadmap",
      },
    ],
    features: [
      {
        title: "Smart Document Scan",
        description:
          "Scan ID cards, books, receipts, and passports with CameraX + OpenCV edge detection.",
      },
      {
        title: "English & Hindi OCR",
        description:
          "Extract and correct text on-device, export TXT, or build searchable PDFs.",
      },
      {
        title: "Organize & Merge",
        description:
          "Merge, split, extract, rotate, sort by printed number, and pair fronts & backs.",
      },
      {
        title: "Stamps & Photo Studio",
        description:
          "Add self-attestation or purpose stamps, prepare passport photos, and compress PDFs.",
      },
    ],
    faqs: [
      {
        question: "Does TactPDF work completely offline without an account?",
        answer:
          "Yes. TactPDF is offline-first and requires no account. Scanning, English and Hindi OCR, page organization, stamps, and PDF processing all run 100% on your Android device.",
      },
      {
        question: "Which languages does TactPDF OCR support?",
        answer:
          "TactPDF supports on-device English and Hindi OCR, letting you extract and correct text, export TXT files, or create searchable PDFs.",
      },
      {
        question: "What document editing tools are included in TactPDF?",
        answer:
          "TactPDF includes CameraX + OpenCV smart document scanning, merge, split, extract, rotate, sort by printed number, front/back pairing, self-attestation stamps, PDF compression, and passport photo preparation.",
      },
      {
        question: "What Android version is required for TactPDF?",
        answer:
          "TactPDF (v0.6.0, com.msmecodex.tactpdf) requires Android 8.0 or higher and is available on the Google Play Store.",
      },
    ],
  },
];
