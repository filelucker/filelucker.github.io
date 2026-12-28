import type { OpenSourcePackageItem, ProductionAppItem, ProjectItem } from './types';

export const FLAGSHIP_PROJECTS: ProjectItem[] = [
  {
    id: 'mycash',
    title: 'MYCash Mobile Banking Platform',
    category: 'Fintech & Mobile Banking (HAL Technologies)',
    badgeText: '1M+ Active Users',
    description:
      'Engineered at HAL Technologies: core mobile banking suite serving 1M+ consumer installs with biometric authentication, dynamic QR payouts, and offline payload integrity.',
    fullDescription:
      'Built during tenure at HAL Technologies for MYCash Digital Financial Service (DFS). Engineered the secure mobile client layer, hardware-backed key derivation for PIN protection, instant QR code rendering, and resilient background synchronization over low-bandwidth 2G/3G networks.',
    impactMetrics: [
      { label: 'Active Installs', value: '1,000,000+' },
      { label: 'Daily Transactions', value: '650,000+' },
      { label: 'Crash-Free Rate', value: '99.98%' },
      { label: 'Sync Latency', value: '<80ms' },
    ],
    tags: ['Kotlin', 'Android NDK', 'PCI-DSS', 'Biometric Vault', 'SQLite WAL', 'Coroutines'],
    architectureHighlights: [
      'Hardware-backed Android Keystore / iOS Secure Enclave AES-GCM 256-bit encryption',
      'Custom offline transaction queue with multi-tier retries & idempotency check',
      'High-speed ISO 8583 message parser optimized for mobile runtime',
      'Dynamic background sync fallback to SMS payload relay when data network drops',
    ],
    appLinks: [
      { type: 'playstore', url: 'https://play.google.com/store/apps/details?id=com.mycash', label: 'Google Play' },
      { type: 'appstore', url: 'https://apps.apple.com/us/app/mycash/id1658736258', label: 'App Store' },
    ],
  },
  {
    id: 'dgepay',
    title: 'DGePay Interoperable Merchant Platform & POS Fleet',
    category: 'Merchant & Point of Sale (POS) Systems',
    badgeText: '10K+ POS Terminals',
    description:
      'Interoperable merchant ecosystem powering 10K+ point-of-sale terminals with <60ms QR scanning, sub-second transaction routing, and a settlement ledger.',
    fullDescription:
      'Built unified merchant ecosystem comprising DGePay Bekti (Consumer) and DGePay Saudagor / Bebshayi (Merchant) apps. Integrates multi-bank QR standards (EMVCo QR), Bluetooth POS printer hardware abstraction, universal POS terminal fleet management (Sunmi, Pax, Ingenico 45+ models), ESC/POS thermal printing, and merchant real-time settlement dashboard.',
    impactMetrics: [
      { label: 'Active POS Terminals', value: '10,000+' },
      { label: 'End-to-End QR Scan', value: '<60ms' },
      { label: 'Settlement Speed', value: '<1.2s' },
      { label: 'Hardware Support', value: '45+ POS Models' },
    ],
    tags: [
      'Flutter',
      'Dart',
      'React Native',
      'C++ Native',
      'Point of Sale (POS)',
      'ESC/POS Printing',
      'EMVCo QR',
      'BLE Protocol',
    ],
    architectureHighlights: [
      'Hardware abstraction layer (HAL) for universal thermal printers and barcode scanners across 45+ POS hardware models',
      'Native C++ QR decoding engine delivering <60ms end-to-end camera scan recognition (1.4ms raw kernel parse)',
      'Local audit ledger with cryptographic signature chaining and SQLite Write-Ahead Logging (WAL) for crash-safe offline sales',
      'Dual-display customer mirror support and direct ESC/POS byte streaming via Bluetooth LE & USB OTG',
    ],
    appLinks: [
      { type: 'playstore', url: 'https://play.google.com/store/apps/details?id=com.dgepaycustomer', label: 'DGePay Bekti (Play Store)' },
      { type: 'appstore', url: 'https://apps.apple.com/us/app/dgepay-bekti/id6456410767', label: 'DGePay Bekti (App Store)' },
      { type: 'playstore', url: 'https://play.google.com/store/apps/details?id=com.dgepaymerchant', label: 'Saudagor / Bebshayi (Play Store)' },
      { type: 'appstore', url: 'https://apps.apple.com/us/app/dgepay-saudagor/id6456410810', label: 'Saudagor / Bebshayi (App Store)' },
    ],
  },
  {
    id: 'cptu',
    title: 'Sarkari Kroy Dorpon (CPTU e-GP)',
    category: 'Government Enterprise Systems',
    badgeText: 'National Scale',
    description:
      "Bangladesh Central Procurement Technical Unit (CPTU) e-GP mobile application ('Sarkari Kroy Dorpon') enabling secure tender bidding, encrypted document vaults, and live audit workflows.",
    fullDescription:
      "Engineered secure mobile client for Bangladesh government's central e-procurement portal. Handles tens of thousands of simultaneous government contractors bidding on multi-million dollar public contracts.",
    impactMetrics: [
      { label: 'Active Bidders', value: '100,000+' },
      { label: 'Daily Procurement Audits', value: '50,000+' },
      { label: 'Payload Compression', value: '-40%' },
      { label: 'Security Compliance', value: 'Audit Passed' },
    ],
    tags: ['Kotlin', 'Clean Architecture', 'Encrypted Vault', 'OAuth2 / PKCE', 'Jetpack'],
    architectureHighlights: [
      'Zero-trust document storage vault with AES-256 local encryption',
      'Delta sync engine saving 40% bandwidth on large procurement document downloads',
      'Multi-factor biometric approval workflows for high-value tender submissions',
    ],
    appLinks: [
      { type: 'playstore', url: 'https://play.google.com/store/apps/details?id=com.cptu', label: 'Google Play' },
    ],
  },
  {
    id: 'unicef',
    title: 'UNICEF Health & Field Tech Applications',
    category: 'Humanitarian Tech & Offline Field',
    badgeText: 'Humanitarian Impact',
    description:
      'Field tech data collection suite deployed in rural Bangladesh for maternal and adolescent health tracking with crash-safe offline sync.',
    fullDescription:
      'Developed specialized low-power field survey tools used by thousands of healthcare workers in remote regions without internet connectivity. Features compressed data stores and multi-device local p2p syncing.',
    impactMetrics: [
      { label: 'Nationwide Reach', value: '100,000+ Users' },
      { label: 'Health Records', value: '2.5M+' },
      { label: 'Memory Footprint', value: '<15MB' },
      { label: 'Data Integrity', value: 'Zero-Loss WAL' },
    ],
    tags: ['Flutter', 'Android', 'Room DB', 'SQLite', 'WorkManager', 'Offline-First', 'Protobuf'],
    architectureHighlights: [
      'Protocol Buffers binary payload compression reducing field transmission times',
      'Background sync engine capable of queuing 50,000 records without dropping frames',
      'Low-RAM tuning (<15MB) for entry-level Android devices in rural field deployments',
    ],
    appLinks: [
      { type: 'playstore', url: 'https://play.google.com/store/apps/details?id=com.dnet.unicef.adolescent', label: 'Adolescent (Play Store)' },
      { type: 'appstore', url: 'https://apps.apple.com/us/app/adolescent-health/id1569604494', label: 'Adolescent (App Store)' },
    ],
  },
  {
    id: 'visual-compliance',
    title: 'Descartes Visual Compliance (Aviation Security)',
    category: 'Enterprise Aviation & Regulatory Security',
    badgeText: 'Aviation Compliance',
    description:
      'Canadian enterprise cross-platform mobile suite for airline personnel compliance screening, regulatory clearance, and offense monitoring.',
    fullDescription:
      'Enterprise cross-platform mobile client built for Descartes (Canada) supporting aviation compliance workflows. Enables authorized personnel to manage regulatory clearance lookups, compliance checks, and incident reporting with RBAC, isolated storage, and hardened session controls.',
    impactMetrics: [
      { label: 'Access Model', value: 'Enterprise RBAC' },
      { label: 'Platforms', value: 'iOS & Android' },
      { label: 'Domain', value: 'Aviation Compliance' },
      { label: 'Architecture', value: 'Cross-Platform' },
    ],
    tags: ['Xamarin / C#', 'Cross-Platform', 'iOS', 'Android', 'Aviation Compliance', 'Enterprise Auth'],
    architectureHighlights: [
      'Platform-protected secure storage isolating sensitive enterprise compliance records on-device',
      'Role-based access controls and policy-driven verification workflows for authorized personnel',
      'Hardened enterprise API transport and session lifecycle management across iOS and Android',
    ],
    appLinks: [
      { type: 'appstore', url: 'https://apps.apple.com/us/app/descartes-visual-compliance/id1573783267', label: 'App Store' },
      { type: 'playstore', url: 'https://play.google.com/store/apps/details?id=com.descartes.VisualCompliance', label: 'Google Play' },
    ],
  },
  {
    id: 'pranisheba',
    title: 'praniSheba IoT & Cattle Vision AI Platform',
    category: 'AgriTech, IoT & Computer Vision',
    badgeText: 'IoT & Edge AI',
    description:
      'Digital livestock platform leveraging IoT sensors, RFID readers, and on-device camera vision to estimate cattle weight and manage micro-lending insurance.',
    fullDescription:
      'Comprehensive AgriTech ecosystem operating across rural Bangladesh. Features AI computer vision for accurate cattle weight approximations from camera photos, RFID identification for livestock insurance, and a central portal for micro-finance loan management.',
    impactMetrics: [
      { label: 'Rural Footprint', value: 'Nationwide' },
      { label: 'Weight AI Model', value: 'Computer Vision' },
      { label: 'Technology', value: 'IoT + RFID' },
      { label: 'Impact', value: 'Precision Agri' },
    ],
    tags: ['Android', 'Flutter', 'Computer Vision', 'IoT Sensors', 'RFID', 'Agri-Lending'],
    architectureHighlights: [
      'Camera vision model analyzing cattle contours and perspective geometry for weight estimation',
      'Handheld Bluetooth RFID reader drivers recording cattle lineage and insurance tags',
      'Merchant loan monitoring and livestock micro-finance portfolio tracking engine',
    ],
    appLinks: [
      { type: 'playstore', url: 'https://play.google.com/store/apps/details?id=com.pranisheba.apsCattle', label: 'ApS Prani (Play Store)' },
      { type: 'playstore', url: 'https://play.google.com/store/apps/details?id=com.pranisheba.apsCattleWeight', label: 'ApS Cattle Weight (Play Store)' },
    ],
  },
  {
    id: 'probashi-ovijog',
    title: 'Probashi Ovijog - প্রবাসী অভিযোগ',
    category: 'Migrant Rights & Grievance (ILO)',
    badgeText: 'ILO & BMET',
    description:
      'Interactive complaint registration, inquiry, and case resolution tracking platform for Bangladeshi migrant workers initiated with ILO.',
    fullDescription:
      'Developed in partnership with ILO and BMET to give Bangladeshi migrant workers a digital grievance platform. Workers can submit confidential complaints, request legal or welfare assistance, and track real-time case resolution status from anywhere.',
    impactMetrics: [
      { label: 'Target Beneficiaries', value: 'Migrant Workers' },
      { label: 'Initiative Partner', value: 'ILO & BMET' },
      { label: 'Resolution Status', value: 'Real-time' },
      { label: 'Complaint Privacy', value: 'Encrypted API' },
    ],
    tags: ['Android', 'Java / Kotlin', 'ILO Grievance', 'Migrant Welfare', 'Secure REST API'],
    architectureHighlights: [
      'Secure ticket and grievance dispatch pipeline with end-to-end user data privacy',
      'Offline form caching allowing migrant workers to draft complaints without cellular coverage',
      'Real-time case tracking notifications and interactive help desk query routing',
    ],
    distributionNote: 'Government / ILO enterprise distribution (not currently listed on public app stores)',
  },
];

export const OPEN_SOURCE_PACKAGES: OpenSourcePackageItem[] = [
  {
    name: 'chip_radio_button',
    platform: 'Pub.dev (Flutter / Dart)',
    stars: 'v1.1.3, MIT',
    downloads: 'Pub.dev Package',
    description:
      'Flutter UI package offering chip-based radio button selections with horizontal or vertical layouts and unselected/null state support.',
    link: 'https://pub.dev/packages/chip_radio_button',
  },
  {
    name: 'dgepay',
    platform: 'Pub.dev (Flutter / Dart)',
    stars: 'v1.0.0, Licensed PSO',
    downloads: 'Official Fintech SDK',
    description:
      'Official merchant payment integration SDK for DGePay, the first Payment System Operator (PSO) licensed by Bangladesh Bank for White Label Merchant Acquiring (WLMA).',
    link: 'https://pub.dev/packages/dgepay',
  },
  {
    name: 'english-date-to-bangla-date',
    platform: 'Android (Java / JitPack)',
    stars: 'JitPack, Open Source',
    downloads: 'Calendar Library',
    description:
      'Gregorian-to-Bengali date conversion library with astronomical calculation and leap-year handling.',
    link: 'https://github.com/filelucker/english-date-to-bangla-date',
  },
  {
    name: 'sp-plugin-android',
    platform: 'Android (Kotlin / JitPack)',
    stars: 'shurjoMukhi Ltd, Open Source',
    downloads: 'Payment Gateway Plugin',
    description:
      'Official shurjoPay Android plugin connecting merchants to the payment gateway, managing automated token acquisition, checkout lifecycle, and transaction verification.',
    link: 'https://github.com/shurjopay-plugins/sp-plugin-android',
  },
];

export const GOOGLE_PLAY_DEV_URL =
  'https://play.google.com/store/apps/developer?id=Md.+Moniruzzaman';

export const INDEPENDENT_APPS: ProductionAppItem[] = [
  {
    id: 'sanchoy-tracker',
    title: 'Sanchoy Tracker',
    category: 'Android Finance Utility',
    badge: 'Offline-first',
    description:
      'AES-256 SQLCipher-encrypted personal finance and net worth tracker for Bangladesh (Sanchayapatra, DPS, FDR, gold, MFS, stocks) with NBR Section 44 tax rebate math, PDF reports, AIT/TDS, and Zakat calculation.',
    tags: ['SQLCipher', 'AES-256', 'PDF Reports', 'Bilingual'],
    appLinks: [
      {
        type: 'playstore',
        url: 'https://play.google.com/store/apps/details?id=com.sanchoy.tracker',
        label: 'Google Play',
      },
    ],
  },
  {
    id: 'sim-offers-bd',
    title: 'SIM Offers BD',
    category: 'Android Utility',
    badge: 'Ad-free',
    description:
      'Offline-first bilingual comparator for mobile data, minute, combo, and SMS packs across GP, Cirkel (Robi), Banglalink, and Teletalk, with automatic value-per-GB calculation and one-tap USSD dial/copy.',
    tags: ['Offline-first', 'USSD', 'Bilingual', 'Dark Mode'],
    appLinks: [
      {
        type: 'playstore',
        url: 'https://play.google.com/store/apps/details?id=com.simoffersbd.app',
        label: 'Google Play',
      },
    ],
  },
];
