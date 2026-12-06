export interface MetricItem {
  value: string;
  label: string;
  sublabel: string;
  trend?: string;
  icon?: string;
}

export interface IndustryRoleProfile {
  id: string;
  role: string;
  badge: string;
  industryPerception: string;
  summary: string;
  highlights: string[];
  techPillars: string[];
}

export interface ProjectAppLink {
  type: 'playstore' | 'appstore' | 'website' | 'github' | 'apk' | 'drive';
  url: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  fullDescription: string;
  impactMetrics: { label: string; value: string }[];
  tags: string[];
  architectureHighlights: string[];
  codeSnippet?: { title: string; lang: string; code: string };
  badgeText: string;
  link?: string;
  appLinks?: ProjectAppLink[];
  distributionNote?: string;
}

export interface ProductionAppItem {
  id: string;
  title: string;
  category: string;
  description: string;
  appLinks: ProjectAppLink[];
  tags: string[];
  badge?: string;
}

export interface SkillCategory {
  category: string;
  icon: string;
  skills: { name: string; level: string; detail: string; isCore?: boolean }[];
}

export interface TimelineItem {
  role: string;
  company: string;
  period: string;
  location: string;
  achievements: string[];
  skillsUsed: string[];
  metrics: string;
}

export interface SystemBenchmark {
  title: string;
  value: string;
  comparison: string;
  detail: string;
}

export interface ADR {
  id: string;
  title: string;
  status: 'ACCEPTED' | 'PROPOSED' | 'DEPRECATED';
  context: string;
  decision: string;
  consequences: string[];
}

export interface CertificationItem {
  title: string;
  institute: string;
  year: string;
  topicsCovered: string;
  badge?: string;
}

export const HERO_METRICS: MetricItem[] = [
  {
    value: "1M+",
    label: "Active Consumer Installs",
    sublabel: "Google Play & App Store Verified (MYCash DFS)",
    trend: "+24% YoY Growth"
  },
  {
    value: "10K+",
    label: "Active Merchant Terminals",
    sublabel: "DGePay Interoperable POS & QR Fleet",
    trend: "99.9% Uptime"
  },
  {
    value: "99.9%+",
    label: "Offline Pipeline Uptime",
    sublabel: "Zero-Downtime Store-and-Forward Engine",
    trend: "24/7 Resilience"
  },
  {
    value: "-30%",
    label: "Latency & Memory Footprint",
    sublabel: "Custom C++ Native NDK & JNI Bridge",
    trend: "Sub-50ms Exec"
  }
];

export const INDUSTRY_ROLE_PROFILES: IndustryRoleProfile[] = [
  {
    id: "fintech-systems-architect",
    role: "Fintech Systems Architect",
    badge: "DFS & Core Banking",
    industryPerception: "Specializing in bank-grade digital financial services (DFS), PCI-DSS v4.0.1 mobile security, high-concurrency payment routing, and offline-resilient transactional ledgers.",
    summary: "Engineered mobile banking and payment suites (MYCash DFS, DGePay, shurjoPay) with hardware-backed key derivation, biometric auth, and crash-safe transaction queues.",
    highlights: [
      "Hardware-backed Android Keystore & iOS Secure Enclave AES-GCM 256-bit cryptography",
      "High-throughput ISO 8583 & ISO 20022 financial message parsers with sub-80ms turnaround",
      "Tamper-resistant SQLite Write-Ahead Logging (WAL) protecting ledgers on flaky networks",
      "PCI-DSS v4.0.1, OWASP Mobile Security, and central bank financial compliance readiness"
    ],
    techPillars: ["PCI-DSS v4.0.1", "Hardware Keystore / TEE", "ISO 8583 / ISO 20022", "Biometric Vault", "SQLite WAL", "Coroutines"]
  },
  {
    id: "pos-systems-architect",
    role: "Point of Sale (POS) Systems Architect",
    badge: "Merchant Hardware & HAL",
    industryPerception: "Architecting hardware-integrated Point of Sale (POS) solutions—combining universal hardware abstraction layers (HAL), thermal printing, barcode scanning, EMV/NFC payments, and offline ledgers.",
    summary: "Scaled interoperable merchant Point of Sale (POS) terminal fleets to 10,000+ active devices across retail, restaurant, and distribution counters.",
    highlights: [
      "Universal Hardware Abstraction Layer (HAL) across 45+ POS models (Sunmi, Pax, Ingenico, Telpo)",
      "ESC/POS thermal printer drivers over Bluetooth LE, USB OTG, and Serial RS232",
      "EMVCo QR parsing, customer-facing mirror displays, and high-speed barcode decoding",
      "Zero-loss offline store-and-forward transaction queue backed by SQLite WAL"
    ],
    techPillars: ["Android POS HAL", "ESC/POS Thermal Engine", "EMVCo QR", "BLE / Serial RS232", "SQLite WAL", "Flutter / Kotlin"]
  },
  {
    id: "mobile-ai-engineer",
    role: "Mobile AI & Edge Vision Engineer",
    badge: "Applied ML & Streaming UX",
    industryPerception: "Bridging production mobile apps (Android, iOS, Flutter) with applied computer vision, on-device inference (LiteRT/ONNX/CoreML), and streaming cloud AI workflows.",
    summary: "Shipped camera-based computer vision in production (ApS Cattle Weight estimation) alongside edge OCR pipelines and resilient cloud LLM streaming interfaces.",
    highlights: [
      "Production camera computer vision for contour & perspective-based cattle weight estimation",
      "On-device image preprocessing (OpenCV binarization/warping) and quantized LiteRT/ONNX pipelines",
      "Streaming generative UI with SSE/WebSocket token rendering and offline graceful fallbacks",
      "Non-blocking background coroutines and Dart isolates maintaining steady 60 FPS UI response"
    ],
    techPillars: ["Computer Vision", "OpenCV", "LiteRT / ONNX", "ML Kit", "SSE / Streaming UX", "Kotlin / Flutter / Swift"]
  }
];

export const FLAGSHIP_PROJECTS: ProjectItem[] = [
  {
    id: "mycash",
    title: "MYCash Mobile Banking Platform",
    category: "Fintech & Mobile Banking (HAL Technologies)",
    badgeText: "1M+ Active Users",
    description: "Engineered at HAL Technologies — core mobile banking suite serving 1M+ consumer installs with biometric authentication, dynamic QR payouts, and offline payload integrity.",
    fullDescription: "Built during tenure at HAL Technologies for MYCash Digital Financial Service (DFS). Engineered the secure mobile client layer, hardware-backed key derivation for PIN protection, instant QR code rendering, and resilient background synchronization over low-bandwidth 2G/3G networks.",
    impactMetrics: [
      { label: "Active Installs", value: "1,000,000+" },
      { label: "Daily Transactions", value: "650,000+" },
      { label: "Crash-Free Rate", value: "99.98%" },
      { label: "Sync Latency", value: "<80ms" }
    ],
    tags: ["Kotlin", "Android NDK", "PCI-DSS", "Biometric Vault", "SQLite WAL", "Coroutines"],
    architectureHighlights: [
      "Hardware-backed Android Keystore / iOS Secure Enclave AES-GCM 256-bit encryption",
      "Custom offline transaction queue with multi-tier retries & idempotency check",
      "High-speed ISO 8583 message parser optimized for mobile runtime",
      "Dynamic background sync fallback to SMS payload relay when data network drops"
    ],
    appLinks: [
      { type: 'playstore', url: 'https://play.google.com/store/apps/details?id=com.mycash', label: 'Google Play' },
      { type: 'appstore', url: 'https://apps.apple.com/us/app/mycash/id1658736258', label: 'App Store' }
    ]
  },
  {
    id: "dgepay",
    title: "DGePay Interoperable Merchant Platform & POS Fleet",
    category: "Merchant & Point of Sale (POS) Systems",
    badgeText: "10K+ POS Terminals",
    description: "Next-gen interoperable merchant ecosystem powering 10K+ point-of-sale terminals with ultra-fast QR scanning, sub-second transaction routing, and settlement ledger.",
    fullDescription: "Built unified merchant ecosystem comprising DGePay Bekti (Consumer) and DGePay Saudagor / Bebshayi (Merchant) apps. Integrates multi-bank QR standards (EMVCo QR), Bluetooth POS printer hardware abstraction, universal POS terminal fleet management (Sunmi, Pax, Ingenico 45+ models), ESC/POS thermal printing, and merchant real-time settlement dashboard.",
    impactMetrics: [
      { label: "Active POS Terminals", value: "10,000+" },
      { label: "End-to-End QR Scan", value: "<60ms" },
      { label: "Settlement Speed", value: "<1.2s" },
      { label: "Hardware Support", value: "45+ POS Models" }
    ],
    tags: ["Flutter", "Dart", "React Native", "C++ Native", "Point of Sale (POS)", "ESC/POS Printing", "EMVCo QR", "BLE Protocol"],
    architectureHighlights: [
      "Hardware abstraction layer (HAL) for universal thermal printers and barcode scanners across 45+ POS hardware models",
      "Native C++ QR decoding engine delivering <60ms end-to-end camera scan recognition (1.4ms raw kernel parse)",
      "Local audit ledger with cryptographic signature chaining and SQLite Write-Ahead Logging (WAL) for zero-loss offline sales",
      "Dual-display customer mirror support and direct ESC/POS byte streaming via Bluetooth LE & USB OTG"
    ],
    appLinks: [
      { type: 'playstore', url: 'https://play.google.com/store/apps/details?id=com.dgepaycustomer', label: 'DGePay Bekti (Play Store)' },
      { type: 'appstore', url: 'https://apps.apple.com/us/app/dgepay-bekti/id6456410767', label: 'DGePay Bekti (App Store)' },
      { type: 'playstore', url: 'https://play.google.com/store/apps/details?id=com.dgepaymerchant', label: 'Saudagor / Bebshayi (Play Store)' },
      { type: 'appstore', url: 'https://apps.apple.com/us/app/dgepay-saudagor/id6456410810', label: 'Saudagor / Bebshayi (App Store)' }
    ]
  },
  {
    id: "cptu",
    title: "Sarkari Kroy Dorpon (CPTU e-GP)",
    category: "Government Enterprise Systems",
    badgeText: "National Scale",
    description: "Bangladesh Central Procurement Technical Unit (CPTU) e-GP mobile application ('Sarkari Kroy Dorpon') enabling secure tender bidding, encrypted document vaults, and live audit workflows.",
    fullDescription: "Engineered secure mobile client for Bangladesh government's central e-procurement portal. Handles tens of thousands of simultaneous government contractors bidding on multi-million dollar public contracts.",
    impactMetrics: [
      { label: "Active Bidders", value: "100,000+" },
      { label: "Daily Procurement Audits", value: "50,000+" },
      { label: "Payload Compression", value: "-40%" },
      { label: "Security Compliance", value: "Audit Passed" }
    ],
    tags: ["Kotlin", "Clean Architecture", "Encrypted Vault", "OAuth2 / PKCE", "Jetpack"],
    architectureHighlights: [
      "Zero-trust document storage vault with AES-256 local encryption",
      "Delta sync engine saving 40% bandwidth on large procurement document downloads",
      "Multi-factor biometric approval workflows for high-value tender submissions"
    ],
    appLinks: [
      { type: 'playstore', url: 'https://play.google.com/store/apps/details?id=com.cptu', label: 'Google Play' }
    ]
  },
  {
    id: "unicef",
    title: "UNICEF Health & Field Tech Applications",
    category: "Humanitarian Tech & Offline Field",
    badgeText: "Humanitarian Impact",
    description: "Field tech data collection suite deployed in rural Bangladesh for maternal & adolescent health tracking with guaranteed zero-loss offline sync.",
    fullDescription: "Developed specialized low-power field survey tools used by thousands of healthcare workers in remote regions without internet connectivity. Features compressed data stores and multi-device local p2p syncing.",
    impactMetrics: [
      { label: "Nationwide Reach", value: "100,000+ Users" },
      { label: "Health Records", value: "2.5M+" },
      { label: "Memory Footprint", value: "<15MB" },
      { label: "Data Integrity", value: "Zero-Loss WAL" }
    ],
    tags: ["Flutter", "Android", "Room DB", "SQLite", "WorkManager", "Offline-First", "Protobuf"],
    architectureHighlights: [
      "Protocol Buffers binary payload compression reducing field transmission times",
      "Background sync engine capable of queuing 50,000 records without dropping frames",
      "Ultra-low RAM optimization ensuring smooth operation on entry-level $50 smartphones"
    ],
    appLinks: [
      { type: 'playstore', url: 'https://play.google.com/store/apps/details?id=com.dnet.unicef.adolescent', label: 'Adolescent (Play Store)' },
      { type: 'appstore', url: 'https://apps.apple.com/us/app/adolescent-health/id1569604494', label: 'Adolescent (App Store)' }
    ]
  },
  {
    id: "visual-compliance",
    title: "Descartes Visual Compliance (Aviation Security)",
    category: "Enterprise Aviation & Regulatory Security",
    badgeText: "Aviation Compliance",
    description: "Canadian enterprise cross-platform mobile suite for airline personnel compliance screening, regulatory clearance, and offense monitoring.",
    fullDescription: "Enterprise cross-platform mobile client built for Descartes (Canada) supporting aviation compliance workflows. Enables authorized personnel to manage regulatory clearance lookups, compliance checks, and incident reporting under strict enterprise security controls.",
    impactMetrics: [
      { label: "Access Model", value: "Enterprise RBAC" },
      { label: "Platforms", value: "iOS & Android" },
      { label: "Domain", value: "Aviation Compliance" },
      { label: "Architecture", value: "Cross-Platform" }
    ],
    tags: ["Xamarin / C#", "Cross-Platform", "iOS", "Android", "Aviation Compliance", "Enterprise Auth"],
    architectureHighlights: [
      "Platform-protected secure storage isolating sensitive enterprise compliance records on-device",
      "Role-based access controls and policy-driven verification workflows for authorized personnel",
      "Hardened enterprise API transport and session lifecycle management across iOS and Android"
    ],
    appLinks: [
      { type: 'appstore', url: 'https://apps.apple.com/us/app/descartes-visual-compliance/id1573783267', label: 'App Store' },
      { type: 'playstore', url: 'https://play.google.com/store/apps/details?id=com.descartes.VisualCompliance', label: 'Google Play' }
    ]
  },
  {
    id: "pranisheba",
    title: "praniSheba IoT & Cattle Vision AI Platform",
    category: "AgriTech, IoT & Computer Vision",
    badgeText: "IoT & Edge AI",
    description: "Digital livestock platform leveraging IoT sensors, RFID readers, and on-device camera vision to estimate cattle weight and manage micro-lending insurance.",
    fullDescription: "Comprehensive AgriTech ecosystem operating across rural Bangladesh. Features AI computer vision for accurate cattle weight approximations from camera photos, RFID identification for livestock insurance, and a central portal for micro-finance loan management.",
    impactMetrics: [
      { label: "Rural Footprint", value: "Nationwide" },
      { label: "Weight AI Model", value: "Computer Vision" },
      { label: "Technology", value: "IoT + RFID" },
      { label: "Impact", value: "Precision Agri" }
    ],
    tags: ["Android", "Flutter", "Computer Vision", "IoT Sensors", "RFID", "Agri-Lending"],
    architectureHighlights: [
      "Camera vision model analyzing cattle contours and perspective geometry for weight estimation",
      "Handheld Bluetooth RFID reader drivers recording cattle lineage and insurance tags",
      "Merchant loan monitoring and livestock micro-finance portfolio tracking engine"
    ],
    appLinks: [
      { type: 'playstore', url: 'https://play.google.com/store/apps/details?id=com.pranisheba.apsCattle', label: 'ApS Prani (Play Store)' },
      { type: 'playstore', url: 'https://play.google.com/store/apps/details?id=com.pranisheba.apsCattleWeight', label: 'ApS Cattle Weight (Play Store)' }
    ]
  },
  {
    id: "probashi-ovijog",
    title: "Probashi Ovijog - প্রবাসী অভিযোগ",
    category: "Migrant Rights & Grievance (ILO)",
    badgeText: "ILO & BMET",
    description: "Interactive complaint registration, inquiry, and case resolution tracking platform for Bangladeshi migrant workers initiated with ILO.",
    fullDescription: "Developed in partnership with ILO and BMET to empower Bangladeshi migrant workers with a transparent, accessible digital grievance platform. Workers can submit confidential complaints, request legal or welfare assistance, and track real-time case resolution status from anywhere.",
    impactMetrics: [
      { label: "Target Beneficiaries", value: "Migrant Workers" },
      { label: "Initiative Partner", value: "ILO & BMET" },
      { label: "Resolution Status", value: "Real-time" },
      { label: "Complaint Privacy", value: "Encrypted API" }
    ],
    tags: ["Android", "Java / Kotlin", "ILO Grievance", "Migrant Welfare", "Secure REST API"],
    architectureHighlights: [
      "Secure ticket and grievance dispatch pipeline with end-to-end user data privacy",
      "Offline form caching allowing migrant workers to draft complaints without cellular coverage",
      "Real-time case tracking notifications and interactive help desk query routing"
    ],
    distributionNote: "Government / ILO enterprise distribution (not currently listed on public app stores)"
  }
];

export const SKILLS_MATRIX: SkillCategory[] = [
  {
    category: "Mobile Platforms & Languages",
    icon: "smartphone",
    skills: [
      { name: "Kotlin & Android SDK", level: "Expert", detail: "NDK, Coroutines, Flow, Jetpack Compose, Memory Leaks, IPC", isCore: true },
      { name: "Flutter & Dart", level: "Senior Architect", detail: "Custom RenderObjects, Isolate pools, BLoC, FFI, Platform Channels", isCore: true },
      { name: "React Native & Xamarin (C#)", level: "Senior", detail: "Cross-platform fintech & enterprise aviation security suites", isCore: false },
      { name: "Java Enterprise", level: "Senior", detail: "JVM Tuning, Concurrency, Legacy Android Migration", isCore: false },
      { name: "Swift & iOS Runtime", level: "Proficient", detail: "SwiftUI, Objective-C FFI, iOS Secure Enclave, BackgroundTasks", isCore: false },
      { name: "C / C++ Native (NDK) & Rust", level: "Senior", detail: "JNI/FFI Bridges, Cryptographic Primitives, Image Processing", isCore: true }
    ]
  },
  {
    category: "Applied Mobile AI & Edge Vision",
    icon: "cpu",
    skills: [
      { name: "Edge Vision, ML Kit & Document OCR", level: "Senior", detail: "Production cattle weight computer vision, OpenCV preprocessing, adaptive binarization, perspective transform", isCore: true },
      { name: "LiteRT (TFLite) & ONNX Mobile", level: "Proficient", detail: "INT8/FP16 quantized model inference, NPU & GPU hardware delegates", isCore: true },
      { name: "Cloud AI Streaming & APIs", level: "Proficient", detail: "Server-Sent Events (SSE), WebSockets, gRPC token streaming, structured JSON outputs", isCore: false },
      { name: "Apple CoreML & Metal", level: "Working", detail: "Neural Engine inference integration and Vision framework pipelines", isCore: false },
      { name: "Client-Side AI Agent Workflows", level: "Applied", detail: "Tool use, structured function calling, local caching & offline fallbacks", isCore: false }
    ]
  },
  {
    category: "Point of Sale (POS) Systems & Hardware HAL",
    icon: "terminal",
    skills: [
      { name: "Universal POS Hardware HAL", level: "Architect", detail: "Sunmi, Pax, Ingenico, Verifone, Telpo Android POS SDKs and native driver bridges", isCore: true },
      { name: "ESC/POS Thermal Printing", level: "Expert", detail: "Bluetooth LE, USB OTG, Serial RS232 raw byte streams, bitmap graphics rasterization", isCore: true },
      { name: "EMVCo QR & NFC Tap-to-Pay", level: "Specialist", detail: "Dynamic/Static EMVCo QR generators, ISO/IEC 14443 contactless card handling", isCore: true },
      { name: "Dual-Display & Peripherals", level: "Senior", detail: "Merchant + customer mirror displays, 1D/2D laser scanners, electronic cash drawers", isCore: false }
    ]
  },
  {
    category: "Core Engineering & Security",
    icon: "shield-check",
    skills: [
      { name: "PCI-DSS v4.0.1 Payment Security", level: "Expert", detail: "Hardware Keystore, AES-GCM, RSA/ECDSA, HSM integration", isCore: true },
      { name: "Offline-First & WAL Sync", level: "Specialist", detail: "SQLite WAL, Room, Realm, Conflict-free Replicated Data Types (CRDTs)", isCore: true },
      { name: "Clean & MVI Architecture", level: "Architect", detail: "Modular Monoliths, Multi-module Gradle, Hexagonal Architecture", isCore: true },
      { name: "Biometric Authentication Enclaves", level: "Specialist", detail: "Fingerprint/Face Biometric Prompt API, optical scanner HAL, TEE key attestation", isCore: false }
    ]
  },
  {
    category: "DevOps, CI/CD & Infra",
    icon: "server",
    skills: [
      { name: "Automated Build Pipelines", level: "Senior", detail: "Fastlane, GitHub Actions, GitLab CI, Bitrise, Jenkins", isCore: true },
      { name: "Code Quality & Security", level: "Senior", detail: "SonarQube, Detekt, Lint rule enforcement, OWASP Mobile Top 10", isCore: false },
      { name: "Containers & Cloud", level: "Proficient", detail: "Docker, Kubernetes basics, AWS (S3, EC2, Lambda), Firebase, GCP", isCore: false }
    ]
  },
  {
    category: "Testing, QA & Production Observability",
    icon: "check-circle",
    skills: [
      { name: "Automated Mobile Testing (TDD)", level: "Senior", detail: "JUnit, Mockito, Espresso, Flutter integration tests, 80%+ critical path coverage", isCore: true },
      { name: "Crash & Performance Telemetry", level: "Senior", detail: "Firebase Crashlytics, Android Profiler, ANR mitigation, 99.98% crash-free stability", isCore: true },
      { name: "App Hardening & Release QA", level: "Senior", detail: "ProGuard/R8 obfuscation, staged rollouts, zero-regression release checklists", isCore: false }
    ]
  }
];

export const OPEN_SOURCE_PACKAGES = [
  {
    name: "chip_radio_button",
    platform: "Pub.dev (Flutter / Dart)",
    stars: "v1.1.3 • MIT",
    downloads: "Pub.dev Package",
    description: "Flutter UI package providing an alternative, modern chip-based presentation for radio button selections with support for horizontal/vertical layouts and unselected/null states.",
    link: "https://pub.dev/packages/chip_radio_button"
  },
  {
    name: "dgepay",
    platform: "Pub.dev (Flutter / Dart)",
    stars: "v1.0.0 • Licensed PSO",
    downloads: "Official Fintech SDK",
    description: "Official merchant payment integration SDK for DGePay—the first licensed Payment System Operator (PSO) in Bangladesh from Bangladesh Bank for White Label Merchant Acquiring (WLMA).",
    link: "https://pub.dev/packages/dgepay"
  },
  {
    name: "english-date-to-bangla-date",
    platform: "Android (Java / JitPack)",
    stars: "JitPack • Open Source",
    downloads: "Calendar Library",
    description: "Reliable and efficient date conversion library translating Gregorian / English calendar dates to the Bengali calendar system with accurate astronomical calculation and leap year handling.",
    link: "https://github.com/filelucker/english-date-to-bangla-date"
  },
  {
    name: "sp-plugin-android",
    platform: "Android (Kotlin / JitPack)",
    stars: "shurjoMukhi Ltd • Open Source",
    downloads: "Payment Gateway Plugin",
    description: "Official shurjoPay Android plugin enabling seamless payment gateway connectivity for merchants, managing automated token acquisition, checkout lifecycle, and transaction verification.",
    link: "https://github.com/shurjopay-plugins/sp-plugin-android"
  }
];

export const CONTACT_INFO = {
  github: "https://github.com/filelucker",
  email: "contact@moniruz.dev",
  linkedin: "https://www.linkedin.com/in/mon000",
  phone: "+8801721915013",
  whatsapp: "https://wa.me/8801721915013",
  displayPhone: "+8801721915013"
};

export const WORK_TIMELINE: TimelineItem[] = [
  {
    role: "Senior App Developer",
    company: "DG INFOTECH LTD (DGePay, Concern of Dipon Group)",
    period: "JAN 2025 — PRESENT",
    location: "Dhaka, Bangladesh",
    achievements: [
      "Led end-to-end development of DGePay Bekti & Saudagor / Bebshayi mobile apps, scaling the active fleet to 10,000+ merchant POS terminals and 5,000+ consumer accounts.",
      "Managed client relationships and key enterprise rollouts, accelerating merchant terminal adoption by 25% within 6 months.",
      "Ensured PCI-DSS v4.0.1 compliant payment operations with 99.9% uptime across the national White Label Merchant Acquiring network."
    ],
    skillsUsed: ["Flutter", "Dart", "React Native", "Android", "iOS", "PCI-DSS v4.0.1", "FinTech & POS"],
    metrics: "10K+ Merchant POS Terminals • 99.9% Uptime"
  },
  {
    role: "App Developer",
    company: "DG INFOTECH LTD (DGePay, Concern of Dipon Group)",
    period: "AUG 2023 — DEC 2024",
    location: "Dhaka, Bangladesh",
    achievements: [
      "Digitized initial POS checkout and QR workflows across 1,000+ retail and restaurant merchant terminals during early nationwide rollout.",
      "Facilitated multi-channel interoperable payment acquiring (Dynamic QR, digital wallet, bank transfer) through intuitive one-tap flows.",
      "Reduced app crash rate by 30% through improved QA processes, proactive debugging, and clean architectural refactoring."
    ],
    skillsUsed: ["Flutter", "React Native", "Kotlin", "Java", "Mobile POS", "Interoperable QR", "Clean Architecture"],
    metrics: "1,000+ Initial POS Rollouts • -30% Crash Rate"
  },
  {
    role: "Sr. Software Engineer",
    company: "shurjoMukhi Limited",
    period: "DEC 2022 — JUL 2023",
    location: "Dhaka, Bangladesh",
    achievements: [
      "Architected, developed, and maintained shurjoPay payment gateway applications across Android, iOS, Web, and Desktop.",
      "Enforced strict engineering best practices and coding standards, securing 95% on-time delivery across sprint goals.",
      "Mentored a team of 5+ developers in cross-platform mobile patterns, API reliability, and modern reactive state management.",
      "Optimized application performance, slashing startup/screen load time by 20% and reducing manual reporting time by 40% through automation."
    ],
    skillsUsed: ["Android (Kotlin / Java)", "Flutter", "iOS", "Payment Gateway Plugins", "Performance Optimization", "Team Leadership"],
    metrics: "95% Sprint Delivery • 20% Faster Load Time • 5+ Developers Mentored"
  },
  {
    role: "Software Engineer",
    company: "Dnet - A Social Enterprise",
    period: "JAN 2021 — NOV 2022",
    location: "Dhaka, Bangladesh",
    achievements: [
      "Developed UNICEF’s Adolescent Health & Kala-azar nationwide epidemic tracking mobile applications.",
      "Delivered resilient mobile solutions supporting 100,000+ users and healthcare workers nationwide.",
      "Engineered offline-first functionality, ensuring uninterrupted data capture and record persistence in remote areas without internet.",
      "Improved bug resolution cycle by 40% through rigorous proactive QA and clear technical communication with international stakeholders."
    ],
    skillsUsed: ["Android SDK", "Room DB", "Offline-First Sync", "UNICEF HealthTech", "Dart / Flutter", "REST APIs"],
    metrics: "100K+ Users Nationwide • Offline-First Sync • 40% Faster QA Cycle"
  },
  {
    role: "Software Engineer",
    company: "HAL Technologies Ltd.",
    period: "MAY 2018 — DEC 2020",
    location: "Dhaka, Bangladesh",
    achievements: [
      "Engineered core mobile features for the MYCash Digital Financial Service (DFS) platform, supporting secured daily transactions, biometric verification, and QR payouts for a mass-market consumer base.",
      "Improved transaction processing time by 30% through optimized API communication and caching strategies, reducing failed transaction occurrences by 25%.",
      "Collaborated on fintech, POS, and biometric attendance systems—integrating with ATMs, CDMs, optical fingerprint scanners, and ESC/POS thermal printers to cut invoice generation turnaround by 60%."
    ],
    skillsUsed: ["Android SDK", "Java", "C#", "MYCash DFS", "Hardware HAL (ATM/CDM)", "ESC/POS Thermal Printing", "SQLite"],
    metrics: "MYCash DFS • -30% Latency • -25% Failed Txns • 60% Faster Invoicing"
  }
];

export const BENCHMARKS: SystemBenchmark[] = [
  { title: "EMVCo QR Kernel Parse", value: "1.4ms", comparison: "Internal C++ SIMD bench", detail: "Raw pixel-buffer decode on mid-tier Android POS hardware (<60ms end-to-end camera scan)." },
  { title: "Hardware Keystore Sign", value: "21ms", comparison: "On-device TEE signing", detail: "Hardware-attested ECDSA secp256r1 signature generation profiled on ARM64 Android devices." },
  { title: "Cold App Launch Time", value: "<380ms", comparison: "Android 12+ release build", detail: "Measured with Baseline Profiles, lazy module loading, and Jetpack App Startup." },
  { title: "Idle Memory Footprint", value: "18MB", comparison: "Android Profiler baseline", detail: "Native allocator tuning and bounded image caching in release builds." },
  { title: "Offline WAL Durability", value: "100%", comparison: "Atomic WAL + CRC checks", detail: "Committed SQLite Write-Ahead Log entries survive unexpected power loss with idempotent retry." },
  { title: "On-Device AI Inference", value: "14ms", comparison: "Hexagon NPU delegate", detail: "INT8 quantized LiteRT model latency profiled per 224x224 frame on mobile NPU." },
  { title: "POS Print & Cut Latency", value: "320ms", comparison: "Direct ESC/POS stream", detail: "Measured receipt rasterization and cut over Bluetooth LE/USB OTG with hardware flow control." }
];

export const ARCHITECTURAL_DECISION_RECORDS: ADR[] = [
  {
    id: "ADR-01",
    title: "MVVM + MVI Hybrid State Machine for Financial Transactions",
    status: "ACCEPTED",
    context: "Financial transactions require strict single-source-of-truth state transitions to prevent duplicate payments or unhandled UI states during network timeouts.",
    decision: "Adopted MVI (Model-View-Intent) pattern with immutable state flows for transaction checkout flows, backed by standard MVVM for non-stateful screens.",
    consequences: [
      "Prevents duplicate concurrent payment submissions via single-flight state transitions",
      "Deterministic state playback for debugging production crashes",
      "Slightly increased boilerplate mitigated by custom LiveTemplates"
    ]
  },
  {
    id: "ADR-02",
    title: "SQLite Write-Ahead Logging (WAL) for Zero-Loss Offline Engine",
    status: "ACCEPTED",
    context: "Field applications operating under 2G networks frequently lose power or experience OS process kills while syncing pending transactions.",
    decision: "Configured Room DB with Write-Ahead Logging (WAL) and explicit synchronous commit flags, paired with encrypted binary log rotation.",
    consequences: [
      "Crash-safe recovery of committed offline entries after sudden power outage or battery drain",
      "Atomic transaction commits prevent partially written transaction payloads"
    ]
  },
  {
    id: "ADR-03",
    title: "Native C++ NDK Engine for High-Throughput Cryptographic Payloads",
    status: "ACCEPTED",
    context: "Processing thousands of batch barcode scans and payload decryption loops on mid-tier mobile hardware caused UI micro-stutters in pure Java/Dart.",
    decision: "Offloaded cryptographic key derivation (PBKDF2) and image binarization to compiled C++ shared libraries via JNI / Dart FFI.",
    consequences: [
      "Frame rate maintained at steady 60 FPS during heavy processing",
      "Reduced CPU thermal throttling during continuous barcode scanning"
    ]
  },
  {
    id: "ADR-04",
    title: "Hybrid On-Device (LiteRT/ONNX) vs Streaming Cloud AI for Mobile & POS Workflows",
    status: "ACCEPTED",
    context: "Real-time merchant scanning and user authentication require immediate latency (<50ms) and must function offline, while complex reasoning queries require deep cloud LLM knowledge.",
    decision: "Deployed dual-tier AI topology: on-device LiteRT / ONNX models handle instant OCR, barcode parsing, and biometric verification locally; cloud AI streaming (SSE / gRPC) is invoked asynchronously for intelligent analytics and summaries.",
    consequences: [
      "Sub-20ms feedback on edge camera viewfinders with no network dependency",
      "Graceful offline operation on low-connectivity POS terminals",
      "Avoids cloud API round-trips and cost for routine on-device vision tasks"
    ]
  }
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Claude 101: LLM & AI Agents",
    institute: "Anthropic (Credential ID: zhe8r9pm56o9)",
    year: "2026",
    topicsCovered: "Prompt Engineering, Agentic Workflows, Tool Use, Evaluation & Production Alignment",
    badge: "AI Agentic"
  },
  {
    title: "PCI-DSS v4.0.1 Compliance",
    institute: "DGePay Services Ltd / EIC Limited",
    year: "2025",
    topicsCovered: "Payment Security Standards, Cardholder Data Protection, Zero-Trust Architecture, Vulnerability Management",
    badge: "Fintech Security"
  },
  {
    title: "Project Management Fundamentals",
    institute: "VUMI Bangladesh Ltd., Dhaka",
    year: "2023",
    topicsCovered: "Process Groups, Cost Management, Risk Management, Task Management, Project Constraints, Project Communication Management, Change Management",
    badge: "Leadership"
  },
  {
    title: "C Programming Language",
    institute: "National Academy For Computer Training And Research (NACTAR), Bogura",
    year: "2020",
    topicsCovered: "Functions, Variables, Statements & Expressions, Structures, Recursion",
    badge: "Core Systems"
  },
  {
    title: "Android App Development",
    institute: "RR Foundation, Dhaka",
    year: "2015",
    topicsCovered: "Android SDK, Java OOP, SQLite Database, Intents, Threads, Basic UI design, Android Components, Performance Optimization, App Testing and Debugging",
    badge: "Specialized"
  },
  {
    title: "CCNA Routing & Switching",
    institute: "New Horizon Computer Learning Center Of Bangladesh, Dhaka",
    year: "2014",
    topicsCovered: "Network Fundamentals, Network Services, LAN Switching, Access Control, Router Configuration, WAN Technologies, Network Device Security",
    badge: "Networking"
  }
];

export const ADDITIONAL_TRAININGS: string[] = [
  "Artificial Intelligence Beginners Guide",
  "Machine Learning using Python",
  "Amazon Simple Storage Service (Amazon S3) Storage Classes",
  "AWS EC2 and Lambda: Beginner's guide to cloud architect",
  "Introduction to Kali Linux Basics",
  "Introduction to PHP"
];

export const EARLIER_FOUNDATIONAL_COURSES: string[] = [
  "Computer ICT — Sunshine Institute Of IT, Bogura (2013)",
  "Digital Marketing — Creative IT Institute, Dhaka (2016)",
  "Affiliate Marketing — BITM, SEIP Project BASIS, Dhaka (2016)"
];

export interface RecognitionItem {
  title: string;
  organization: string;
  year: string;
  category: string;
  description: string;
  badge?: string;
}

export interface VolunteerItem {
  role: string;
  event: string;
  year: string;
  location: string;
  description: string;
  badge?: string;
}

export const RECOGNITIONS: RecognitionItem[] = [
  {
    title: "Awarded for Mobile App Development",
    organization: "Bogura DC Office (Govt. of Bangladesh)",
    year: "2015",
    category: "Government Recognition & Award",
    description: "Honored by the Deputy Commissioner's (DC) Office, Bogura (Government of the People's Republic of Bangladesh) for exceptional mobile application engineering and technological innovation.",
    badge: "Government Award"
  }
];

export const VOLUNTEER_WORK: VolunteerItem[] = [
  {
    role: "Technical Advisor & Contributor",
    event: "Digital Innovation Fair 2015",
    year: "2015",
    location: "Bangladesh",
    description: "Served as Technical Advisor and technology contributor at the Digital Innovation Fair 2015, supporting national digital initiatives, evaluating student software projects, and advising on mobile solutions.",
    badge: "Civic & Tech Advisory"
  }
];

