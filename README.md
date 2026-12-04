# Md Moniruzzaman — Senior Mobile Engineer & Systems Architect | Mobile AI Engineer & POS Specialist

[![Astro](https://img.shields.io/badge/Astro-v5.3.0-orange.svg)](https://astro.build/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.0.9-blue.svg)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-blue.svg)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

A high-performance, developer-first portfolio website and system architecture playbook for **Md Moniruzzaman** (Senior Mobile Engineer & Systems Architect / Mobile AI Engineer / POS & Fintech Specialist with 8+ years of production engineering experience).

Architected using **Astro v5**, **Tailwind CSS v4**, **TypeScript**, and **Vite 6**. Displays high-concurrency fintech engines, Point of Sale (POS) hardware HAL execution (10K+ terminals), on-device AI inference runtimes (LiteRT, ONNX, CoreML), clean architecture enclave diagrams, flagship production project case studies, open-source packages, and verifiable Architectural Decision Records (ADRs).

---

## ⚡ Core Role Specializations

- **Mobile AI Engineer**:
  - *Role Focus*: Bridging native and cross-platform mobile applications (Android, iOS, Flutter) with on-device neural inference (LiteRT, ONNX, CoreML) and low-latency cloud AI streaming.
  - *Engineering Pillars*: On-device quantized model execution (INT8/FP16), Qualcomm Hexagon / Apple Neural Engine acceleration, real-time camera OpenCV preprocessing, Server-Sent Events (SSE) & gRPC token streaming, and client-side agent tool calling.

- **AI Mobile Developer**:
  - *Role Focus*: Building responsive, production-hardened mobile experiences powered by multimodal AI—combining real-time camera/voice pipelines with smooth 60–120 FPS generative interfaces.
  - *Engineering Pillars*: High-polish generative UI with real-time typewriter token streaming, multimodal input processing (voice audio, camera viewfinders), and resilient offline edge fallbacks.

- **Point of Sale (POS) Systems Architect & Specialist**:
  - *Role Focus*: Architecting hardware-integrated Point of Sale (POS) solutions—combining universal hardware abstraction layers (HAL), thermal printing, barcode scanning, EMV/NFC payment processing, and offline-first transactional ledgers.
  - *Engineering Pillars*: Universal POS HAL for Sunmi, Pax, and Ingenico fleets (10,000+ active terminals); ESC/POS thermal printing over Bluetooth LE/USB OTG; EMVCo QR & NFC contactless card kernels; and sub-second offline SQLite WAL ledger commits.

- **Fintech Systems Architect & DFS Specialist**:
  - *Role Focus*: Specializing in bank-grade digital financial services (DFS), zero-trust PCI-DSS v4.0.1 security enclaves, high-concurrency payment routing, and offline-resilient transactional store-and-forward engines.
  - *Engineering Pillars*: Hardware-backed Android Keystore & iOS Secure Enclave AES-GCM 256-bit cryptography with HSM derivation; sub-80ms ISO 8583 & ISO 20022 message parsers; SQLite Write-Ahead Logging (WAL) preventing transaction corruption; and PCI-DSS v4.0.1 compliance.

---

## ⚡ Key Highlights & Features

- **Interactive Runtime Diagnostics Viewport**:
  - Dual-mode **POS Hardware & Mobile AI Simulator**:
    - **POS Fleet Mode**: Simulates 384-dot ESC/POS bitmap receipt rasterization, raw byte streaming over Bluetooth/Serial HAL, and sub-320ms transaction cut.
    - **Mobile AI Mode**: Simulates real-time OpenCV camera frame binarization and on-device INT8 LiteRT NPU neural inference (`14ms`) with real-time terminal output logs.
  - Dynamic balance masking and live execution duration counters.

- **Clean-URL Tabbed Architecture (`/`, `/flagship/`, `/skills/`, `/playbook/`)**:
  - `01. Overview`: Executive Hero section, impact metrics grid, Fintech & Mobile AI Runtime Viewport, Flagship summary cards, Clean Architecture Enclave breakdown.
  - `02. Flagship Projects`: Deep-dive production case studies (MYCash DFS 1M+ installs, DGePay 10K+ POS fleet, Sarkari Kroy Dorpon / CPTU e-GP 100K+ bidders, UNICEF Health 100K+ reach, Descartes Visual Compliance, praniSheba IoT, Probashi Ovijog) and Hardware HAL utilities.
  - `03. Skills & Timeline`: Technical Skills Matrix (Android NDK, Flutter/Dart, React Native, Xamarin/C#, Swift, Rust), Pub.dev & GitHub Open Source packages (`chip_radio_button`, `dgepay`, `sp-plugin-android`, `english-date-to-bangla-date`), work timeline, certifications, and direct consultation form.
  - `04. System Deep Dives`: Zero-trust offline relay topologies, Swift/iOS Secure Enclave code viewports, empirical production benchmarks, and Architectural Decision Records (ADRs).

- **Theme Engine & Sleek Design Tokens**:
  - Cyber-tech Dark Mode ("Terminal Core" dark obsidian with glowing emerald/cyan highlights) and Light Mode ("Senior Systems Architect" cool slate).
  - Custom design system tokens, cyber grid background overlays, glassmorphism panels, and smooth scroll behaviors.

- **Symmetrical UI & Interactive Components**:
  - Direct PDF resume download CTAs (`DOWNLOAD RESUME (PDF)`) in header and hero.
  - Natural portrait avatar frame without boxy letterboxing crop (`public/profile.jpg`).
  - Anti-bot protected direct contact form powered by FormSubmit.co AJAX API.

---

## 🛠️ Technology Stack

| Component | Technology / Library |
| :--- | :--- |
| **Framework** | [Astro v5](https://astro.build/) (Static Site Generation - SSG) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) via `@tailwindcss/vite` |
| **Language** | [TypeScript](https://www.typescriptlang.org/) (Strict Mode) |
| **Build Tool** | [Vite 6](https://vitejs.dev/) |
| **Typography** | JetBrains Mono & Plus Jakarta Sans |
| **Icons** | Custom inline SVG icons |

---

## 📂 Project Architecture & Directory Structure

```
portfolio_website/
├── astro.config.mjs              # Astro v5 config with @tailwindcss/vite plugin
├── package.json                  # Dependencies (Astro v5, Tailwind CSS v4)
├── tsconfig.json                 # Strict TypeScript configuration
├── LICENSE                       # MIT License
├── README.md                     # Project documentation
├── scripts/
│   ├── generate-favicons.mjs     # Generates favicon set & site.webmanifest
│   └── generate-og-image.mjs     # Generates public/og-image.png (1200x630)
├── public/
│   ├── CNAME                     # Custom domain (moniruz.dev)
│   ├── llms.txt                  # LLM-readable portfolio summary
│   ├── robots.txt                # Crawler rules
│   ├── sitemap.xml               # Static route sitemap
│   ├── og-image.png              # Social sharing card image
│   ├── profile.jpg               # Professional portrait photo
│   ├── Md_Moniruzzaman_Senior_Mobile_Engineer_Resume.pdf
│   └── favicon.svg               # Site favicon (+ PNG/ICO icons & manifest)
└── src/
    ├── data/
    │   └── portfolioData.ts      # Structured data layer (Metrics, Projects, Skills, ADRs)
    ├── layouts/
    │   └── PortfolioLayout.astro # Shared shell, SEO metadata, JSON-LD, tab views
    ├── styles/
    │   └── global.css            # Tailwind CSS v4 design tokens, matrix grids & animations
    ├── components/
    │   ├── Header.astro          # Sticky top bar, status pills, tab switcher, theme toggle
    │   ├── HeroOverview.astro    # Hero headline, profile photo card, 4-metric grid
    │   ├── FintechViewport.astro # Mobile terminal mockup & live execution simulator
    │   ├── FlagshipProjectsOverview.astro # Flagship overview grid with deep-link scroll
    │   ├── CleanArchitectureDiagram.astro # Production Clean Architecture & enclave layers
    │   ├── FlagshipDeepDives.astro        # Case studies, architecture highlights & HAL SDKs
    │   ├── SkillsAndTimeline.astro        # Skills matrix, pub.dev packages, timeline & form
    │   ├── SystemDeepDives.astro          # Topology flows, Swift code viewer, benchmarks & ADRs
    │   ├── GoogleAnalytics.astro          # Privacy-preserving GA4 integration
    │   └── Footer.astro                   # Site footer with contact links
    └── pages/
        ├── index.astro           # Root overview route
        ├── [tab].astro           # Clean URL routes (/flagship/, /skills/, /playbook/, etc.)
        └── 404.astro             # Custom 404 & SPA redirect fallback
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: `v20.0.0` or higher (CI runs on Node `20`)
- **NPM**: `v10.0.0` or higher

### Installation

1. Clone the repository or navigate to the project directory:
   ```bash
   cd portfolio_website
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Run the development server with live reload:
```bash
npm run dev
```
Open [http://localhost:4321](http://localhost:4321) in your browser.

### Production Build

Build the optimized static bundle for deployment:
```bash
npm run build
```

Preview the static production build locally:
```bash
npm run preview
```

---

## 📊 Performance & Optimization Metrics

- **Static Generation**: 100% static HTML routes built in `<1.5s`.
- **Zero Heavy JS Bundles**: Pure Astro zero-JS baseline with light interactive scripts.
- **CSS Footprint**: Tailored Tailwind CSS v4 utilities with minimal bundle size.
- **Accessibility & SEO**: Semantic HTML5 elements, descriptive ARIA attributes, structured meta titles, OpenGraph data, and dynamic theme switching without layout flicker.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---
*Created for **Md Moniruzzaman** — Senior Mobile Engineer & Systems Architect.*
