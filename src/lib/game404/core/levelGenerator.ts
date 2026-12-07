import {
  COURSE_DISTANCE,
  GROUND_Y,
  OBSTACLE_BOUNDS,
  speedAtProgress,
} from '../config/constants';
import { RARE_SKILL, REGULAR_SKILLS } from '../config/skills';
import { createRng } from './rng';
import type {
  Collectible,
  Obstacle,
  Puddle,
  SceneryProp,
  VectorObstacleKind,
  VectorSceneryKind,
} from './types';

export interface GeneratedCourse {
  obstacles: Obstacle[];
  puddles: Puddle[];
  collectibles: Collectible[];
}

const EASY_OBSTACLES: VectorObstacleKind[] = ['cone', 'banana', 'crate', 'hole'];
const ALL_OBSTACLES: VectorObstacleKind[] = ['cone', 'banana', 'crate', 'hole', 'bricks', 'dog', 'sign'];
const STREET_PROPS: VectorSceneryKind[] = ['s_tea', 's_tree', 's_rickshaw', 's_shop', 's_board'];

export function generateSceneryTrack(seed: number): SceneryProp[] {
  const rng = createRng(seed);
  const scenery: SceneryProp[] = [];

  let px = 120;
  const maxParallax = COURSE_DISTANCE * 0.6 + 1400;
  let index = 0;

  while (px < maxParallax) {
    if (index % 2 === 0) {
      scenery.push({ kind: 's_lamp', parallaxX: px - 42 });
    }

    const pick = STREET_PROPS[Math.floor(rng() * STREET_PROPS.length)];
    scenery.push({
      kind: pick,
      parallaxX: px + 44 + rng() * 44,
      yOffset: pick === 's_rickshaw' ? 7 : 0,
    });

    if (rng() > 0.55) {
      scenery.push({
        kind: 's_crow',
        parallaxX: px + 58 + rng() * 32,
        yOffset: -(86 + Math.floor(rng() * 24)),
      });
    }

    px += 205 + rng() * 115;
    index++;
  }

  return scenery;
}

export function generateCourse(seed: number): GeneratedCourse {
  const rng = createRng(seed);
  const obstacles: Obstacle[] = [];
  const puddles: Puddle[] = [];
  const collectibles: Collectible[] = [];

  let x = 560;
  const stopX = COURSE_DISTANCE - 680;

  for (let px = 420; px < stopX; px += 580 + rng() * 520) {
    puddles.push({ worldX: px, splashed: false });
  }

  let skillIdx = Math.floor(rng() * REGULAR_SKILLS.length);

  while (x < stopX) {
    const progress = x / COURSE_DISTANCE;
    const localSpeed = speedAtProgress(progress);
    const pool = progress < 0.22 ? EASY_OBSTACLES : ALL_OBSTACLES;

    const kind = pool[Math.floor(rng() * pool.length)];
    const spec = OBSTACLE_BOUNDS[kind];

    obstacles.push({
      kind,
      worldX: x,
      w: spec.w,
      h: spec.h,
      hitPadX: spec.padX,
      hitPadTop: spec.padTop,
      hit: false,
    });

    // Double-cone combo after 40% distance
    let extraGap = 0;
    if (kind === 'cone' && progress > 0.4 && rng() < 0.28) {
      obstacles.push({
        kind: 'cone',
        worldX: x + 46,
        w: spec.w,
        h: spec.h,
        hitPadX: spec.padX,
        hitPadTop: spec.padTop,
        hit: false,
      });
      extraGap = 68;
    }

    // Spawn floating skill icons in reachable jump arcs
    if (rng() < 0.75) {
      const isRare = rng() < 0.08;
      const skill = isRare ? RARE_SKILL : REGULAR_SKILLS[skillIdx++ % REGULAR_SKILLS.length];
      const overObstacle = rng() < 0.56;
      const cx = overObstacle
        ? x + (extraGap > 0 ? 22 : 0)
        : x + Math.max(150, localSpeed * 0.42) + extraGap + rng() * 65;
      const cy = overObstacle
        ? kind === 'sign'
          ? GROUND_Y - 152
          : GROUND_Y - 112 - rng() * 26
        : GROUND_Y - (rng() > 0.5 ? 92 : 46);

      collectibles.push({
        skill,
        worldX: cx,
        y: cy,
        bobPhase: rng() * Math.PI * 2,
        collected: false,
      });
    }

    // Time-scaled gap guarantees jumpability even at 3.3x top speed
    const minTimeGap = 1.24 - progress * 0.42;
    const randTimeGap = rng() * (0.45 - progress * 0.14);
    const spatialGap = Math.max(270, (minTimeGap + randTimeGap) * localSpeed);
    x += spatialGap + extraGap;
  }

  return { obstacles, puddles, collectibles };
}
