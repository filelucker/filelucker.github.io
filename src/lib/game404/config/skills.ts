import type { SkillDefinition, SkillId } from '../core/types';

export const SKILLS_CATALOG: SkillDefinition[] = [
  {
    id: 'video',
    label: 'Video',
    unlockTitle: 'Video Skill Unlocked!',
    tagline: 'Storytelling, editing & motion craft',
    color: '#fb7185',
  },
  {
    id: 'design',
    label: 'Design',
    unlockTitle: 'Design Skill Unlocked!',
    tagline: 'Visual systems, UI & brand craft',
    color: '#e879f9',
  },
  {
    id: 'ai',
    label: 'AI',
    unlockTitle: 'AI Skill Unlocked!',
    tagline: 'Applied intelligence & automation',
    color: '#22d3ee',
  },
  {
    id: 'career',
    label: 'Career',
    unlockTitle: 'Career Skill Unlocked!',
    tagline: 'Leadership, growth & interviews',
    color: '#fbbf24',
  },
  {
    id: 'business',
    label: 'Business',
    unlockTitle: 'Business Skill Unlocked!',
    tagline: 'Product strategy & market scale',
    color: '#34d399',
  },
  {
    id: 'voice',
    label: 'Voice',
    unlockTitle: 'Voice Skill Unlocked!',
    tagline: 'Public speaking & clear communication',
    color: '#fb923c',
  },
  {
    id: 'code',
    label: 'Code',
    unlockTitle: 'Coding Skill Unlocked!',
    tagline: 'Clean architecture & shipping fast',
    color: '#60a5fa',
  },
  {
    id: 'book',
    label: 'Reading',
    unlockTitle: 'Study Skill Unlocked!',
    tagline: 'Deep focus & lifelong learning',
    color: '#818cf8',
  },
  {
    id: 'star',
    label: 'Bonus Star',
    unlockTitle: 'Rare Star Caught!',
    tagline: 'Golden Dhaka streak bonus',
    color: '#fde047',
    rare: true,
  },
];

export const SKILL_MAP: Record<SkillId, SkillDefinition> = SKILLS_CATALOG.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<SkillId, SkillDefinition>
);

export const REGULAR_SKILLS = SKILLS_CATALOG.filter((s) => !s.rare);
export const RARE_SKILL = SKILLS_CATALOG.find((s) => s.rare) ?? SKILLS_CATALOG[0];
