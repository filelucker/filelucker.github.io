export const SITE_URL = 'https://moniruz.dev';

export interface NavTabDef {
  id: string;
  label: string;
  href: string;
  slug: string;
}

export const NAV_TABS: NavTabDef[] = [
  { id: 'overview-tab', label: '01. Overview', href: '/', slug: '' },
  { id: 'flagship-tab', label: '02. Flagship Projects', href: '/flagship/', slug: 'flagship' },
  { id: 'skills-tab', label: '03. Skills & Timeline', href: '/skills/', slug: 'skills' },
  { id: 'playbook-tab', label: '04. System Deep Dives', href: '/playbook/', slug: 'playbook' },
];

export const SLUG_TO_TAB: Record<string, string> = {
  '': 'overview-tab',
  overview: 'overview-tab',
  flagship: 'flagship-tab',
  projects: 'flagship-tab',
  skills: 'skills-tab',
  timeline: 'skills-tab',
  playbook: 'playbook-tab',
  'deep-dives': 'playbook-tab',
};

export const TAB_TO_SLUG: Record<string, string> = {
  'overview-tab': '',
  'flagship-tab': 'flagship',
  'skills-tab': 'skills',
  'playbook-tab': 'playbook',
};

export const CANONICAL_SLUG_MAP: Record<string, string> = {
  '': '',
  overview: '',
  flagship: 'flagship',
  projects: 'flagship',
  skills: 'skills',
  timeline: 'skills',
  playbook: 'playbook',
  'deep-dives': 'playbook',
};

export const VALID_TAB_REDIRECT_SLUGS = [
  'overview',
  'flagship',
  'projects',
  'skills',
  'timeline',
  'playbook',
  'deep-dives',
];

export const TAB_META: Record<string, { title: string; description: string }> = {
  'overview-tab': {
    title: 'Md Moniruzzaman | Senior Mobile Engineer & Systems Architect',
    description:
      'Senior Mobile Engineer & Systems Architect specializing in Fintech (1M+ installs), POS fleets (10K+ terminals), PCI-DSS v4.0.1, and applied Mobile AI.',
  },
  'flagship-tab': {
    title: 'Flagship Projects & Architectures | Md Moniruzzaman',
    description:
      'Flagship mobile systems by Md Moniruzzaman: MYCash (1M+ installs), DGePay (10K+ POS terminals), CPTU e-GP, UNICEF Health, Visual Compliance & praniSheba.',
  },
  'skills-tab': {
    title: 'Skills Matrix & Career Timeline | Md Moniruzzaman',
    description:
      'Skills matrix, open-source SDKs, independent apps, certifications (PCI-DSS v4.0.1, Claude AI, CCNA), and 8+ years engineering timeline of Md Moniruzzaman.',
  },
  'playbook-tab': {
    title: 'System Architecture Playbook | Md Moniruzzaman',
    description:
      'System Architecture Playbook: Architectural Decision Records (ADRs), device benchmarks, hardware abstraction layers, and offline-first SQLite WAL patterns.',
  },
};

export function buildPortfolioJsonLd(params: {
  canonicalUrl: string;
  pageTitle: string;
  description: string;
}) {
  const { canonicalUrl, pageTitle, description } = params;
  const profileImageUrl = `${SITE_URL}/profile.jpg`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: 'Md Moniruzzaman',
        alternateName: 'filelucker',
        url: SITE_URL,
        image: profileImageUrl,
        jobTitle: 'Senior Mobile Engineer & Systems Architect',
        worksFor: {
          '@type': 'Organization',
          name: 'DG INFOTECH LTD (DGePay, Concern of Dipon Group)',
        },
        alumniOf: [
          { '@type': 'CollegeOrUniversity', name: 'Daffodil International University' },
          { '@type': 'CollegeOrUniversity', name: 'Bogura Polytechnic Institute' },
        ],
        sameAs: ['https://github.com/filelucker', 'https://www.linkedin.com/in/mon000'],
        knowsAbout: [
          'Mobile Systems Architecture',
          'Android Development (Kotlin, Java, NDK)',
          'iOS Development (Swift, SwiftUI)',
          'Cross-Platform (Flutter, Dart)',
          'On-Device AI Inference (LiteRT, ONNX, CoreML)',
          'Point of Sale (POS) Hardware Fleets & ESC/POS',
          'PCI-DSS v4.0.1 FinTech Compliance',
          'Offline-First Architecture & SQLite WAL',
          'High-Concurrency Payment Systems',
        ],
        award: 'Awarded by Bogura DC Office (Govt. of Bangladesh) for Mobile App Development (2015)',
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: 'Md Moniruzzaman Portfolio & System Playbook',
        description,
        publisher: { '@id': `${SITE_URL}/#person` },
      },
      {
        '@type': 'ProfilePage',
        '@id': canonicalUrl,
        url: canonicalUrl,
        name: pageTitle,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': `${SITE_URL}/#person` },
        description,
      },
    ],
  };
}
