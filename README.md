# MSMECodex Official App Hub (`msmecodex.com`)

Official company app hub and download portal for **MSMECodex** and **Tarun Kumar**, built in the visual style of [msmecodex.com](https://msmecodex.com/).

## Applications

| App | Package ID | Current Version | Platforms | Links |
| --- | --- | --- | --- | --- |
| **Mobilev** | `com.msmecodex.mobilev_sender` | `v2.1.1` (Android), `v2.1.1` (macOS) | Android (Google Play), macOS (Homebrew: `brew install --cask msmecodex/tap/mobilev`) | [App Page](apps/mobilev/index.html) · [Privacy](apps/mobilev/privacy-policy.html) · [Terms](apps/mobilev/terms-and-conditions.html) |
| **Mobilev TV** | `com.msmecodex.mobilev_tv` | `v2.1.1` | Android TV / Google TV (Google Play) | [App Page](apps/mobilev-tv/index.html) · [Privacy](apps/mobilev-tv/privacy-policy.html) · [Terms](apps/mobilev-tv/terms-and-conditions.html) |
| **TactPDF** | `com.msmecodex.tactpdf` | `v0.6.0` | Android 8.0+ (Google Play) | [App Page](apps/tactpdf/index.html) · [Privacy](apps/tactpdf/privacy-policy.html) · [Terms](apps/tactpdf/terms-and-conditions.html) |

## Repository Structure

```text
.
├── index.html                          # Main company app hub
├── about.html                          # About MSMECodex
├── contact.html                        # Support & inquiries
├── apps/
│   ├── mobilev/
│   │   ├── index.html
│   │   ├── privacy-policy.html
│   │   └── terms-and-conditions.html
│   ├── mobilev-tv/
│   │   ├── index.html
│   │   ├── privacy-policy.html
│   │   └── terms-and-conditions.html
│   └── tactpdf/
│       ├── index.html
│       ├── privacy-policy.html
│       └── terms-and-conditions.html
├── assets/
│   ├── logo.svg
│   ├── favicon.svg
│   ├── apps/
│   │   ├── mobilev_logo.png
│   │   └── tactpdf_logo.svg
│   ├── css/
│   │   └── styles.css
│   └── js/
│       ├── apps-data.js
│       └── main.js
└── downloads/
    └── Mobilev-v2.1.1-macOS.dmg        # Official macOS installer for Mobilev
```

## Local Preview

This is a static site ready for GitHub Pages with no build step required. To preview locally:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Ownership & Contact

Published and maintained by **MSMECodex** & **Tarun Kumar** ([msmecodex.com](https://msmecodex.com/)).
