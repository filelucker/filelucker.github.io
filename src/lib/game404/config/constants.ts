import type { VectorObstacleKind } from '../core/types';

// Virtual vertical coordinate space
export const VIRTUAL_H = 432;
export const GROUND_Y = 376;
export const SIDEWALK_TOP = 342;

// Course length & gradual slow-to-hyper speed curve
export const COURSE_DISTANCE = 20500;
export const BASE_SPEED = 230; // 1.0x relaxed start
export const MAX_SPEED = 760; // 3.3x blazing finish sprint
export const SPEED_EXPONENT = 1.35;

// Player survivability & scoring rules
export const MAX_LIVES = 3;
export const INVULN_DURATION = 1.4;
export const POINTS_PER_SKILL = 100;
export const FINISH_GATE_BONUS = 1000;
export const POINTS_PER_LIFE = 200;

// Jump & gravity feel constants
export const BASE_GRAVITY = 2150;
export const BASE_JUMP_VEL = -730;
export const BASE_DOUBLE_JUMP_VEL = -670;
export const COYOTE_TIME = 0.085;
export const JUMP_BUFFER_TIME = 0.12;
export const LAND_SQUASH_DURATION = 0.085;
export const HIT_SHAKE_DURATION = 0.28;
export const HIT_SLOWDOWN_DURATION = 0.5;
export const HIT_KNOCKBACK_VEL = -330;

// Player hitbox dimensions (world space)
export const PLAYER_HALF_W = 14;
export const PLAYER_HIT_HEIGHT = 56;

// Local storage keys
export const MUTE_STORAGE_KEY = 'game404-muted';
export const BEST_SCORE_STORAGE_KEY = 'game404-best-score';

// Forgiving inner hitboxes aligned with the crisp vector obstacles
export const OBSTACLE_BOUNDS: Record<
  VectorObstacleKind,
  { w: number; h: number; padX: number; padTop: number }
> = {
  cone: { w: 34, h: 43, padX: 8, padTop: 8 },
  crate: { w: 46, h: 46, padX: 7, padTop: 6 },
  hole: { w: 56, h: 16, padX: 14, padTop: 4 },
  banana: { w: 34, h: 22, padX: 9, padTop: 7 },
  bricks: { w: 52, h: 34, padX: 9, padTop: 7 },
  dog: { w: 56, h: 36, padX: 11, padTop: 8 },
  sign: { w: 32, h: 78, padX: 9, padTop: 12 },
};

export function speedAtProgress(progress: number): number {
  const p = Math.max(0, Math.min(1, progress));
  return BASE_SPEED + (MAX_SPEED - BASE_SPEED) * Math.pow(p, SPEED_EXPONENT);
}
