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

export interface OpenSourcePackageItem {
  name: string;
  platform: string;
  stars: string;
  downloads: string;
  description: string;
  link: string;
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

export interface ContactInfo {
  github: string;
  email: string;
  linkedin: string;
  phone: string;
  whatsapp: string;
  displayPhone: string;
}
