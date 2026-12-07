export type SkillId =
  | 'video'
  | 'design'
  | 'ai'
  | 'career'
  | 'business'
  | 'voice'
  | 'code'
  | 'book'
  | 'star';

export interface SkillDefinition {
  id: SkillId;
  label: string;
  unlockTitle: string;
  tagline: string;
  color: string;
  rare?: boolean;
}

export type GamePhase = 'idle' | 'playing' | 'won' | 'lost';

export type RunnerAnimMode =
  | 'idle'
  | 'run'
  | 'jump'
  | 'fall'
  | 'land'
  | 'spin'
  | 'dizzy'
  | 'cheer';

export type VectorObstacleKind =
  | 'cone'
  | 'crate'
  | 'hole'
  | 'banana'
  | 'bricks'
  | 'dog'
  | 'sign';

export type VectorSceneryKind =
  | 's_tea'
  | 's_tree'
  | 's_rickshaw'
  | 's_shop'
  | 's_board'
  | 's_lamp'
  | 's_crow'
  | 's_gate';

export interface Obstacle {
  kind: VectorObstacleKind;
  worldX: number;
  w: number;
  h: number;
  hitPadX: number;
  hitPadTop: number;
  hit: boolean;
}

export interface Puddle {
  worldX: number;
  splashed: boolean;
}

export interface Collectible {
  skill: SkillDefinition;
  worldX: number;
  y: number;
  bobPhase: number;
  collected: boolean;
}

export interface SceneryProp {
  kind: VectorSceneryKind;
  parallaxX: number;
  yOffset?: number;
}

export interface RunnerRenderState {
  x: number;
  y: number;
  mode: RunnerAnimMode;
  elapsed: number;
  runPhase: number;
  spinProgress: number;
  speedRatio: number;
}

export interface GameHudState {
  phase: GamePhase;
  lives: number;
  maxLives: number;
  skillsCount: number;
  score: number;
  progress: number;
  speedMultiplier: number;
}

export interface RunSummary {
  won: boolean;
  skillsCount: number;
  skillPoints: number;
  gateBonus: number;
  lifeBonus: number;
  totalScore: number;
  livesLeft: number;
  collectedIds: SkillId[];
  progressPercent: number;
}

export interface EngineCallbacks {
  onHudChange: (hud: GameHudState) => void;
  onSkillCollected: (skill: SkillDefinition, totalSkills: number, score: number) => void;
  onRunEnd: (summary: RunSummary) => void;
}
