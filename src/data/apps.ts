import type { AppDefinition } from "../types/app";

export const APPS: readonly AppDefinition[] = [
  {
    slug: "mobilev",
    name: "Mobilev",
    packageId: "com.msmecodex.mobilev_sender",
    version: "v2.1.1",
    versionSummary: "v2.1.1 (Android) • v2.1.1 (macOS Homebrew)",
    badgeColorClass: "bg-pink-50 text-pink-600",
    category: "Media Casting",
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Android, macOS",
    inLanguage: ["en"],
    logoPath: "/assets/apps/mobilev_logo_256.png",
    ogImagePath: "/assets/apps/mobilev_logo.png",
    tagline:
      "Cast local videos, music, photos, and PDF documents directly to Android TV or Google TV over local Wi-Fi with QR pairing, subtitles & play queue.",
    heroDescription:
      "Cast local videos, music, photos, and PDF documents directly to Android TV or Google TV over your local Wi-Fi network. Local files stay on your network—no cloud uploads.",
    metaTitle: "Mobilev – Cast from Android or Mac to TV | MSMECodex",
    metaDescription:
      "Cast videos, music, photos and PDFs from Android or macOS to Android TV or Google TV over Wi-Fi. Get Mobilev on Google Play or via Homebrew.",
    platforms: ["Android", "macOS"],
    platformBadges: [
      { label: "Play Store (Android)", variant: "neutral" },
      { label: "macOS (Homebrew)", variant: "accent" },
    ],
    specs: [
      { label: "Android Package", value: "com.msmecodex.mobilev_sender" },
      { label: "Android Version", value: "v2.1.1" },
      { label: "macOS Installer", value: "v2.1.1 (Homebrew Cask)" },
      { label: "Companion TV App", value: "Mobilev TV →", href: "/apps/mobilev-tv/" },
      { label: "Languages", value: "20 Languages ✓" },
    ],
    downloads: [
      {
        os: "Android",
        heading: "Google Play Store",
        detail: "v2.1.1 • com.msmecodex.mobilev_sender",
        type: "playstore",
        url: "https://play.google.com/store/apps/details?id=com.msmecodex.mobilev_sender",
        cta: "Open Play Store",
      },
      {
        os: "macOS",
        heading: "Homebrew Cask",
        detail: "v2.1.1 • Run in Terminal",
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
          "Mobilev streams local videos, music, photos, and PDFs directly over your local Wi-Fi network to the Mobilev TV receiver app, so your files never leave your network.",
      },
      {
        question: "Which platforms support Mobilev?",
        answer:
          "Mobilev is available on Android via Google Play Store (v2.1.1, com.msmecodex.mobilev_sender) and on macOS via Homebrew Cask (v2.1.1): brew install --cask msmecodex/tap/mobilev.",
      },
      {
        question: "How do I pair Mobilev with my TV?",
        answer:
          "Install Mobilev TV on your Android TV or Google TV, then scan the on-screen QR code or enter the TV IP address and 6-digit PIN from Mobilev on your phone or Mac.",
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
    name: "Mobilev TV",
    packageId: "com.msmecodex.mobilev_tv",
    version: "v2.1.1",
    versionSummary: "v2.1.1 • Android TV & Google TV",
    badgeColorClass: "bg-orange-50 text-orange-600",
    category: "Android TV Receiver",
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Android TV, Google TV",
    inLanguage: ["en"],
    logoPath: "/assets/apps/mobilev_logo_256.png",
    ogImagePath: "/assets/apps/mobilev_logo.png",
    tagline:
      "The TV receiver for Android TV & Google TV. Auto-discovers Mobilev via mDNS, displays QR/PIN pairing, and plays cast media smoothly with Media3.",
    heroDescription:
      "The official big-screen TV receiver for Mobilev. Automatically discovers your phone or Mac on local Wi-Fi via mDNS, displays QR/PIN pairing, and plays videos, music, photos, and PDFs smoothly.",
    metaTitle: "Mobilev TV – Casting Receiver for Android TV | MSMECodex",
    metaDescription:
      "Download Mobilev TV on Google Play Store for Android TV and Google TV. Companion receiver for Mobilev local media casting.",
    platforms: ["Android TV"],
    platformBadges: [{ label: "Play Store (Android TV)", variant: "neutral" }],
    companionLink: { label: "Need Sender? Get Mobilev →", href: "/apps/mobilev/" },
    specs: [
      { label: "TV Package", value: "com.msmecodex.mobilev_tv" },
      { label: "Version", value: "v2.1.1" },
      { label: "Platform", value: "Android TV & Google TV" },
      { label: "Discovery", value: "mDNS + WSS + HTTPS" },
      { label: "Sender App", value: "Mobilev →", href: "/apps/mobilev/" },
    ],
    downloads: [
      {
        os: "Android TV / Google TV",
        heading: "Google Play Store",
        detail: "v2.1.1 • com.msmecodex.mobilev_tv",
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
        question: "What is Mobilev TV used for?",
        answer:
          "Mobilev TV is the official Android TV and Google TV receiver app for Mobilev. It receives and plays local videos, music, photos, and PDFs cast from your Android phone or Mac over local Wi-Fi.",
      },
      {
        question: "How does Mobilev TV discover my phone or Mac?",
        answer:
          "Mobilev TV uses mDNS for instant automatic discovery on your local Wi-Fi network, so you do not need manual IP configuration.",
      },
      {
        question: "Is casting to Mobilev TV secure?",
        answer:
          "Yes. Mobilev TV uses authenticated WebSocket (WSS) and HTTPS with QR code and 6-digit PIN pairing so only authorized devices can cast to your TV.",
      },
      {
        question: "Which TV platforms are supported by Mobilev TV?",
        answer:
          "Mobilev TV (v2.1.1, com.msmecodex.mobilev_tv) is available on Google Play Store for Android TV and Google TV. Samsung Tizen, LG webOS, and Apple TV are on the roadmap.",
      },
    ],
  },
  {
    slug: "tactpdf",
    name: "TactPDF",
    packageId: "com.msmecodex.tactpdf",
    version: "v1.0.0",
    versionSummary: "v1.0.0 • Android 8.0+",
    badgeColorClass: "bg-purple-50 text-purple-600",
    category: "PDF & Document Tools",
    applicationCategory: "ProductivityApplication",
    operatingSystem: "Android 8.0+",
    inLanguage: ["en", "hi"],
    logoPath: "/assets/apps/tactpdf_logo.svg",
    ogImagePath: "/assets/apps/tactpdf_og.png",
    tagline:
      "Offline-first PDF scanner, reader, and editor for Android 8.0+. Includes on-device English & Hindi OCR, merge/split, stamps, and passport photo studio.",
    heroDescription:
      "Offline-first PDF scanner, reader, and editor for Android. Scanning, English & Hindi OCR, page organization, stamps, and PDF processing run on your device without an account. The Android app contains ads.",
    metaTitle: "TactPDF – Offline PDF Scanner & OCR for Android | MSMECodex",
    metaDescription:
      "Download TactPDF on Google Play Store. Offline-first PDF scanner, reader, English & Hindi OCR, and document editor for Android 8.0+.",
    platforms: ["Android"],
    platformBadges: [{ label: "Play Store (Android)", variant: "neutral" }],
    specs: [
      { label: "Android Package", value: "com.msmecodex.tactpdf" },
      { label: "Version", value: "v1.0.0" },
      { label: "Requirement", value: "Android 8.0+" },
      { label: "On-Device OCR", value: "English & Hindi ✓" },
      { label: "Offline Workspaces", value: "No Account Needed ✓" },
    ],
    downloads: [
      {
        os: "Android 8.0+",
        heading: "Google Play Store",
        detail: "v1.0.0 • com.msmecodex.tactpdf",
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
        question: "Can I scan a document and recognize Hindi text offline?",
        answer:
          "Yes. TactPDF processes document scans, English and Hindi OCR, page organization, stamps, and PDF compression on your Android device without an account. The Android app contains ads.",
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
          "TactPDF (v1.0.0, com.msmecodex.tactpdf) requires Android 8.0 or higher and is available on the Google Play Store.",
      },
    ],
  },
  {
    slug: "floorify3d",
    name: "Floorify 3D",
    packageId: "com.msmecodex.floorify3d",
    version: "v1.0.1",
    versionSummary: "Android • v1.0.1",
    badgeColorClass: "bg-blue-100 text-blue-800",
    category: "Home design",
    applicationCategory: "DesignApplication",
    operatingSystem: "Android 7.0+",
    inLanguage: ["en"],
    logoPath: "/assets/apps/floorify3d.png",
    tagline: "Turn a 2D floor plan image or PDF into a 3D model you can rotate, adjust and share.",
    heroDescription: "See how the rooms in your floor plan fit together. Import a drawing or PDF on Android, rotate the 3D model, then look down from above to check the layout.",
    metaTitle: "Floorify 3D | 2D to 3D floor plans for Android | MSMECodex",
    metaDescription: "Turn a floor plan image or PDF into an interactive 3D model on Android. Adjust walls and floors, cast to a TV or export an OBJ, GLB or glTF file.",
    platforms: ["Android"],
    platformBadges: [{ label: "Play Store (Android)", variant: "neutral" }],
    specs: [
      { label: "Platform", value: "Android 7.0+" },
      { label: "Import", value: "JPG, PNG, PDF" },
      { label: "Export", value: "OBJ, GLB, glTF" },
      { label: "Project storage", value: "On your device" },
    ],
    companionLink: { label: "Open in Floorify 3D", href: "/floorify3d/" },
    downloads: [{
      os: "Android 7.0+",
      heading: "Google Play Store",
      detail: "v1.0.1 • com.msmecodex.floorify3d",
      type: "playstore",
      url: "https://play.google.com/store/apps/details?id=com.msmecodex.floorify3d",
      cta: "Open Play Store",
    }],
    features: [
      { title: "Start with a drawing", description: "Import a floor plan image or a CAD drawing saved as a PDF. Use optional Offline AI to detect walls, openings, stairs, and symbols on-device." },
      { title: "Check the layout", description: "Pinch to zoom, rotate around the walls or switch to an isometric or top-down view." },
      { title: "Try different finishes", description: "Move the wall height slider and change the floor color to compare how the rooms look." },
      { title: "Review together", description: "Cast the view to a compatible TV, send a plan link or export the model for another 3D tool." },
    ],
    faqs: [
      { question: "How do I open a plan shared on WhatsApp?", answer: "Tap the full link on an Android phone with Floorify 3D installed. If your browser opens, tap Open in Floorify 3D. Anyone with the full link can view the plan, so share it only with people you trust." },
      { question: "Can I revisit a plan later?", answer: "Save the project in Floorify 3D and reopen it from your project list on the same device." },
      { question: "Which format should I export?", answer: "Choose GLB for a single file, glTF for a JSON model or OBJ for tools that use Wavefront files. When exporting OBJ, keep the companion MTL file with it for materials." },
      { question: "How do I show a plan on a TV?", answer: "Connect your phone and a compatible TV to the same Wi-Fi network. Open the plan, tap Cast and select the TV." },
    ],
  },
];
