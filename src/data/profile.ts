import type { ContactInfo, IndustryRoleProfile, MetricItem } from './types';

export const HERO_METRICS: MetricItem[] = [
  {
    value: '1M+',
    label: 'Active Consumer Installs',
    sublabel: 'Google Play & App Store Verified (MYCash DFS)',
    trend: '+24% YoY Growth',
  },
  {
    value: '10K+',
    label: 'Active Merchant Terminals',
    sublabel: 'DGePay Interoperable POS & QR Fleet',
    trend: '99.9% Uptime',
  },
  {
    value: '99.9%+',
    label: 'Offline Pipeline Uptime',
    sublabel: 'Zero-Downtime Store-and-Forward Engine',
    trend: '24/7 Resilience',
  },
  {
    value: '-30%',
    label: 'Latency & Memory Footprint',
    sublabel: 'Custom C++ Native NDK & JNI Bridge',
    trend: 'Sub-50ms Exec',
  },
];

export const INDUSTRY_ROLE_PROFILES: IndustryRoleProfile[] = [
  {
    id: 'fintech-systems-architect',
    role: 'Fintech Systems Architect',
    badge: 'DFS & Core Banking',
    industryPerception:
      'Specializing in bank-grade digital financial services (DFS), PCI-DSS v4.0.1 mobile security, high-concurrency payment routing, and offline-resilient transactional ledgers.',
    summary:
      'Engineered mobile banking and payment suites (MYCash DFS, DGePay, shurjoPay) with hardware-backed key derivation, biometric auth, and crash-safe transaction queues.',
    highlights: [
      'Hardware-backed Android Keystore & iOS Secure Enclave AES-GCM 256-bit cryptography',
      'High-throughput ISO 8583 & ISO 20022 financial message parsers with sub-80ms turnaround',
      'Tamper-resistant SQLite Write-Ahead Logging (WAL) protecting ledgers on flaky networks',
      'PCI-DSS v4.0.1, OWASP Mobile Security, and central bank financial compliance readiness',
    ],
    techPillars: [
      'PCI-DSS v4.0.1',
      'Hardware Keystore / TEE',
      'ISO 8583 / ISO 20022',
      'Biometric Vault',
      'SQLite WAL',
      'Coroutines',
    ],
  },
  {
    id: 'pos-systems-architect',
    role: 'Point of Sale (POS) Systems Architect',
    badge: 'Merchant Hardware & HAL',
    industryPerception:
      'Architecting hardware-integrated Point of Sale (POS) solutions—combining universal hardware abstraction layers (HAL), thermal printing, barcode scanning, EMV/NFC payments, and offline ledgers.',
    summary:
      'Scaled interoperable merchant Point of Sale (POS) terminal fleets to 10,000+ active devices across retail, restaurant, and distribution counters.',
    highlights: [
      'Universal Hardware Abstraction Layer (HAL) across 45+ POS models (Sunmi, Pax, Ingenico, Telpo)',
      'ESC/POS thermal printer drivers over Bluetooth LE, USB OTG, and Serial RS232',
      'EMVCo QR parsing, customer-facing mirror displays, and high-speed barcode decoding',
      'Zero-loss offline store-and-forward transaction queue backed by SQLite WAL',
    ],
    techPillars: [
      'Android POS HAL',
      'ESC/POS Thermal Engine',
      'EMVCo QR',
      'BLE / Serial RS232',
      'SQLite WAL',
      'Flutter / Kotlin',
    ],
  },
  {
    id: 'mobile-ai-engineer',
    role: 'Mobile AI & Edge Vision Engineer',
    badge: 'Applied ML & Streaming UX',
    industryPerception:
      'Bridging production mobile apps (Android, iOS, Flutter) with applied computer vision, on-device inference (LiteRT/ONNX/CoreML), and streaming cloud AI workflows.',
    summary:
      'Shipped camera-based computer vision in production (ApS Cattle Weight estimation) alongside edge OCR pipelines and resilient cloud LLM streaming interfaces.',
    highlights: [
      'Production camera computer vision for contour & perspective-based cattle weight estimation',
      'On-device image preprocessing (OpenCV binarization/warping) and quantized LiteRT/ONNX pipelines',
      'Streaming generative UI with SSE/WebSocket token rendering and offline graceful fallbacks',
      'Non-blocking background coroutines and Dart isolates maintaining steady 60 FPS UI response',
    ],
    techPillars: [
      'Computer Vision',
      'OpenCV',
      'LiteRT / ONNX',
      'ML Kit',
      'SSE / Streaming UX',
      'Kotlin / Flutter / Swift',
    ],
  },
];

export const CONTACT_INFO: ContactInfo = {
  github: 'https://github.com/filelucker',
  email: 'contact@moniruz.dev',
  linkedin: 'https://www.linkedin.com/in/mon000',
  phone: '+8801721915013',
  whatsapp: 'https://wa.me/8801721915013',
  displayPhone: '+8801721915013',
};
