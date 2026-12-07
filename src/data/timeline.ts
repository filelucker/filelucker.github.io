import type { RecognitionItem, TimelineItem, VolunteerItem } from './types';

export const WORK_TIMELINE: TimelineItem[] = [
  {
    role: 'Senior App Developer',
    company: 'DG INFOTECH LTD (DGePay, Concern of Dipon Group)',
    period: 'JAN 2025 — PRESENT',
    location: 'Dhaka, Bangladesh',
    achievements: [
      'Led end-to-end development of DGePay Bekti & Saudagor / Bebshayi mobile apps, scaling the active fleet to 10,000+ merchant POS terminals and 5,000+ consumer accounts.',
      'Managed client relationships and key enterprise rollouts, accelerating merchant terminal adoption by 25% within 6 months.',
      'Ensured PCI-DSS v4.0.1 compliant payment operations with 99.9% uptime across the national White Label Merchant Acquiring network.',
    ],
    skillsUsed: ['Flutter', 'Dart', 'React Native', 'Android', 'iOS', 'PCI-DSS v4.0.1', 'FinTech & POS'],
    metrics: '10K+ Merchant POS Terminals • 99.9% Uptime',
  },
  {
    role: 'App Developer',
    company: 'DG INFOTECH LTD (DGePay, Concern of Dipon Group)',
    period: 'AUG 2023 — DEC 2024',
    location: 'Dhaka, Bangladesh',
    achievements: [
      'Digitized initial POS checkout and QR workflows across 1,000+ retail and restaurant merchant terminals during early nationwide rollout.',
      'Facilitated multi-channel interoperable payment acquiring (Dynamic QR, digital wallet, bank transfer) through intuitive one-tap flows.',
      'Reduced app crash rate by 30% through improved QA processes, proactive debugging, and clean architectural refactoring.',
    ],
    skillsUsed: ['Flutter', 'React Native', 'Kotlin', 'Java', 'Mobile POS', 'Interoperable QR', 'Clean Architecture'],
    metrics: '1,000+ Initial POS Rollouts • -30% Crash Rate',
  },
  {
    role: 'Sr. Software Engineer',
    company: 'shurjoMukhi Limited',
    period: 'DEC 2022 — JUL 2023',
    location: 'Dhaka, Bangladesh',
    achievements: [
      'Architected, developed, and maintained shurjoPay payment gateway applications across Android, iOS, Web, and Desktop.',
      'Enforced strict engineering best practices and coding standards, securing 95% on-time delivery across sprint goals.',
      'Mentored a team of 5+ developers in cross-platform mobile patterns, API reliability, and modern reactive state management.',
      'Optimized application performance, slashing startup/screen load time by 20% and reducing manual reporting time by 40% through automation.',
    ],
    skillsUsed: ['Android (Kotlin / Java)', 'Flutter', 'iOS', 'Payment Gateway Plugins', 'Performance Optimization', 'Team Leadership'],
    metrics: '95% Sprint Delivery • 20% Faster Load Time • 5+ Developers Mentored',
  },
  {
    role: 'Software Engineer',
    company: 'Dnet - A Social Enterprise',
    period: 'JAN 2021 — NOV 2022',
    location: 'Dhaka, Bangladesh',
    achievements: [
      'Developed UNICEF’s Adolescent Health & Kala-azar nationwide epidemic tracking mobile applications.',
      'Delivered resilient mobile solutions supporting 100,000+ users and healthcare workers nationwide.',
      'Engineered offline-first functionality, ensuring uninterrupted data capture and record persistence in remote areas without internet.',
      'Improved bug resolution cycle by 40% through rigorous proactive QA and clear technical communication with international stakeholders.',
    ],
    skillsUsed: ['Android SDK', 'Room DB', 'Offline-First Sync', 'UNICEF HealthTech', 'Dart / Flutter', 'REST APIs'],
    metrics: '100K+ Users Nationwide • Offline-First Sync • 40% Faster QA Cycle',
  },
  {
    role: 'Software Engineer',
    company: 'HAL Technologies Ltd.',
    period: 'MAY 2018 — DEC 2020',
    location: 'Dhaka, Bangladesh',
    achievements: [
      'Engineered core mobile features for the MYCash Digital Financial Service (DFS) platform, supporting secured daily transactions, biometric verification, and QR payouts for a mass-market consumer base.',
      'Improved transaction processing time by 30% through optimized API communication and caching strategies, reducing failed transaction occurrences by 25%.',
      'Collaborated on fintech, POS, and biometric attendance systems—integrating with ATMs, CDMs, optical fingerprint scanners, and ESC/POS thermal printers to cut invoice generation turnaround by 60%.',
    ],
    skillsUsed: ['Android SDK', 'Java', 'C#', 'MYCash DFS', 'Hardware HAL (ATM/CDM)', 'ESC/POS Thermal Printing', 'SQLite'],
    metrics: 'MYCash DFS • -30% Latency • -25% Failed Txns • 60% Faster Invoicing',
  },
];

export const RECOGNITIONS: RecognitionItem[] = [
  {
    title: 'Awarded for Mobile App Development',
    organization: 'Bogura DC Office (Govt. of Bangladesh)',
    year: '2015',
    category: 'Government Recognition & Award',
    description:
      "Honored by the Deputy Commissioner's (DC) Office, Bogura (Government of the People's Republic of Bangladesh) for exceptional mobile application engineering and technological innovation.",
    badge: 'Government Award',
  },
];

export const VOLUNTEER_WORK: VolunteerItem[] = [
  {
    role: 'Technical Advisor & Contributor',
    event: 'Digital Innovation Fair 2015',
    year: '2015',
    location: 'Bangladesh',
    description:
      'Served as Technical Advisor and technology contributor at the Digital Innovation Fair 2015, supporting national digital initiatives, evaluating student software projects, and advising on mobile solutions.',
    badge: 'Civic & Tech Advisory',
  },
];
