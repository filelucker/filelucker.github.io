import type { CertificationItem, SkillCategory } from './types';

export const SKILLS_MATRIX: SkillCategory[] = [
  {
    category: 'Mobile Platforms & Languages',
    icon: 'smartphone',
    skills: [
      { name: 'Kotlin & Android SDK', level: 'Primary', detail: 'NDK, Coroutines, Flow, Jetpack Compose, Memory Leaks, IPC', isCore: true },
      { name: 'Flutter & Dart', level: 'Primary', detail: 'Custom RenderObjects, Isolate pools, BLoC, FFI, Platform Channels', isCore: true },
      { name: 'React Native & Xamarin (C#)', level: 'Production', detail: 'Cross-platform fintech & enterprise aviation security suites', isCore: false },
      { name: 'Java Enterprise', level: 'Production', detail: 'JVM Tuning, Concurrency, Legacy Android Migration', isCore: false },
      { name: 'Swift & iOS Runtime', level: 'Production', detail: 'SwiftUI, Objective-C FFI, iOS Secure Enclave, BackgroundTasks', isCore: false },
      { name: 'C / C++ Native (NDK) & Rust', level: 'Production', detail: 'JNI/FFI Bridges, Cryptographic Primitives, Image Processing', isCore: true },
    ],
  },
  {
    category: 'Applied Mobile AI & Edge Vision',
    icon: 'cpu',
    skills: [
      { name: 'Edge Vision, ML Kit & Document OCR', level: 'Production', detail: 'Production cattle weight computer vision, OpenCV preprocessing, adaptive binarization, perspective transform', isCore: true },
      { name: 'LiteRT (TFLite) & ONNX Mobile', level: 'Production', detail: 'INT8/FP16 quantized model inference, NPU & GPU hardware delegates', isCore: true },
      { name: 'Cloud AI Streaming & APIs', level: 'Production', detail: 'Server-Sent Events (SSE), WebSockets, gRPC token streaming, structured JSON outputs', isCore: false },
      { name: 'Apple CoreML & Metal', level: 'Working', detail: 'Neural Engine inference integration and Vision framework pipelines', isCore: false },
      { name: 'Client-Side AI Agent Workflows', level: 'Working', detail: 'Tool use, structured function calling, local caching & offline fallbacks', isCore: false },
    ],
  },
  {
    category: 'POS Systems & Hardware HAL',
    icon: 'terminal',
    skills: [
      { name: 'Universal POS Hardware HAL', level: 'Primary', detail: 'Sunmi, Pax, Ingenico, Verifone, Telpo Android POS SDKs and native driver bridges', isCore: true },
      { name: 'ESC/POS Thermal Printing', level: 'Primary', detail: 'Bluetooth LE, USB OTG, Serial RS232 raw byte streams, bitmap graphics rasterization', isCore: true },
      { name: 'EMVCo QR & NFC Tap-to-Pay', level: 'Primary', detail: 'Dynamic/Static EMVCo QR generators, ISO/IEC 14443 contactless card handling', isCore: true },
      { name: 'Dual-Display & Peripherals', level: 'Production', detail: 'Merchant + customer mirror displays, 1D/2D laser scanners, electronic cash drawers', isCore: false },
    ],
  },
  {
    category: 'Core Engineering & Security',
    icon: 'shield-check',
    skills: [
      { name: 'PCI-DSS v4.0.1 Payment Security', level: 'Primary', detail: 'Hardware Keystore, AES-GCM, RSA/ECDSA, HSM integration', isCore: true },
      { name: 'Offline-First & WAL Sync', level: 'Primary', detail: 'SQLite WAL, Room, Realm, Conflict-free Replicated Data Types (CRDTs)', isCore: true },
      { name: 'Clean & MVI Architecture', level: 'Primary', detail: 'Modular Monoliths, Multi-module Gradle, Hexagonal Architecture', isCore: true },
      { name: 'Biometric Authentication Enclaves', level: 'Primary', detail: 'Fingerprint/Face Biometric Prompt API, optical scanner HAL, TEE key attestation', isCore: false },
    ],
  },
  {
    category: 'DevOps, CI/CD & Infra',
    icon: 'server',
    skills: [
      { name: 'Automated Build Pipelines', level: 'Production', detail: 'Fastlane, GitHub Actions, GitLab CI, Bitrise, Jenkins', isCore: true },
      { name: 'Code Quality & Security', level: 'Production', detail: 'SonarQube, Detekt, Lint rule enforcement, OWASP Mobile Top 10', isCore: false },
      { name: 'Containers & Cloud', level: 'Working', detail: 'Docker, Kubernetes basics, AWS (S3, EC2, Lambda), Firebase, GCP', isCore: false },
    ],
  },
  {
    category: 'Testing, QA & Production Observability',
    icon: 'check-circle',
    skills: [
      { name: 'Automated Mobile Testing (TDD)', level: 'Production', detail: 'JUnit, Mockito, Espresso, Flutter integration tests, 80%+ critical path coverage', isCore: true },
      { name: 'Crash & Performance Telemetry', level: 'Production', detail: 'Firebase Crashlytics, Android Profiler, ANR mitigation, 99.98% crash-free stability', isCore: true },
      { name: 'App Hardening & Release QA', level: 'Production', detail: 'ProGuard/R8 obfuscation, staged rollouts, zero-regression release checklists', isCore: false },
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Claude 101: LLM & AI Agents',
    institute: 'Anthropic (Credential ID: zhe8r9pm56o9)',
    year: '2026',
    topicsCovered: 'Prompt Engineering, Agentic Workflows, Tool Use, Evaluation & Production Alignment',
    badge: 'AI Agentic',
  },
  {
    title: 'PCI-DSS v4.0.1 Compliance',
    institute: 'DGePay Services Ltd / EIC Limited',
    year: '2025',
    topicsCovered: 'Payment Security Standards, Cardholder Data Protection, Zero-Trust Architecture, Vulnerability Management',
    badge: 'Fintech Security',
  },
  {
    title: 'Project Management Fundamentals',
    institute: 'VUMI Bangladesh Ltd., Dhaka',
    year: '2023',
    topicsCovered: 'Process Groups, Cost Management, Risk Management, Task Management, Project Constraints, Project Communication Management, Change Management',
    badge: 'Leadership',
  },
  {
    title: 'C Programming Language',
    institute: 'National Academy For Computer Training And Research (NACTAR), Bogura',
    year: '2020',
    topicsCovered: 'Functions, Variables, Statements & Expressions, Structures, Recursion',
    badge: 'Core Systems',
  },
  {
    title: 'Android App Development',
    institute: 'RR Foundation, Dhaka',
    year: '2015',
    topicsCovered: 'Android SDK, Java OOP, SQLite Database, Intents, Threads, Basic UI design, Android Components, Performance Optimization, App Testing and Debugging',
    badge: 'Specialized',
  },
  {
    title: 'CCNA Routing & Switching',
    institute: 'New Horizon Computer Learning Center Of Bangladesh, Dhaka',
    year: '2014',
    topicsCovered: 'Network Fundamentals, Network Services, LAN Switching, Access Control, Router Configuration, WAN Technologies, Network Device Security',
    badge: 'Networking',
  },
];

export const ADDITIONAL_TRAININGS: string[] = [
  'Artificial Intelligence Beginners Guide',
  'Machine Learning using Python',
  'Amazon Simple Storage Service (Amazon S3) Storage Classes',
  "AWS EC2 and Lambda: Beginner's guide to cloud architecture",
  'Introduction to Kali Linux Basics',
  'Introduction to PHP',
];

export const EARLIER_FOUNDATIONAL_COURSES: string[] = [
  'Computer ICT, Sunshine Institute Of IT, Bogura (2013)',
  'Digital Marketing, Creative IT Institute, Dhaka (2016)',
  'Affiliate Marketing, BITM, SEIP Project BASIS, Dhaka (2016)',
];
