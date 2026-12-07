import { RetroAudio } from './audio/retroAudio';
import {
  BASE_SPEED,
  COURSE_DISTANCE,
  FINISH_GATE_BONUS,
  GROUND_Y,
  HIT_SHAKE_DURATION,
  HIT_SLOWDOWN_DURATION,
  MAX_LIVES,
  MAX_SPEED,
  PLAYER_HALF_W,
  PLAYER_HIT_HEIGHT,
  POINTS_PER_LIFE,
  POINTS_PER_SKILL,
  speedAtProgress,
  VIRTUAL_H,
} from './config/constants';
import { generateCourse, generateSceneryTrack } from './core/levelGenerator';
import { ParticleSystem } from './core/particleSystem';
import { RunnerController } from './core/runnerController';
import type {
  Collectible,
  EngineCallbacks,
  GamePhase,
  Obstacle,
  Puddle,
  RunSummary,
  SceneryProp,
  SkillId,
} from './core/types';
import { EnvironmentRenderer } from './renderer/environmentRenderer';
import { drawVectorObstacle } from './renderer/obstacleArt';
import { drawVectorRunner } from './renderer/runnerArt';
import { drawVectorSkillIcon } from './renderer/skillIconArt';

export class DhakaRunnerEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private callbacks: EngineCallbacks;

  public readonly audio = new RetroAudio();
  private readonly runner = new RunnerController();
  private readonly particles = new ParticleSystem();
  private readonly env = new EnvironmentRenderer();

  private rafId: number | null = null;
  private lastTime = 0;
  private elapsed = 0;
  private destroyed = false;

  private viewW = 800;
  private dpr = 1;

  private phase: GamePhase = 'idle';
  private distance = 0;
  private speed = BASE_SPEED;
  private slowdownTimer = 0;
  private lives = MAX_LIVES;
  private skillsCount = 0;
  private collectedIds: SkillId[] = [];
  private shakeTimer = 0;
  private confettiTimer = 0;

  private obstacles: Obstacle[] = [];
  private puddles: Puddle[] = [];
  private collectibles: Collectible[] = [];
  private scenery: SceneryProp[] = [];

  private resizeObserver: ResizeObserver | null = null;

  constructor(canvas: HTMLCanvasElement, callbacks: EngineCallbacks) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Could not acquire 2D canvas context');
    this.ctx = ctx;
    this.callbacks = callbacks;

    this.scenery = generateSceneryTrack(4042026);
    this.setupResize();
    this.emitHud();
    this.startLoop();
  }

  private setupResize() {
    const syncSize = () => {
      const rect = this.canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      this.dpr = Math.min(window.devicePixelRatio || 1, 3);
      this.canvas.width = Math.round(rect.width * this.dpr);
      this.canvas.height = Math.round(rect.height * this.dpr);
      this.viewW = Math.max(360, (rect.width / rect.height) * VIRTUAL_H);
    };

    syncSize();
    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(syncSize);
      this.resizeObserver.observe(this.canvas);
    } else {
      window.addEventListener('resize', syncSize);
    }
  }

  public startRun() {
    const seed = (Date.now() ^ Math.floor(Math.random() * 0xffffff)) >>> 0;
    this.phase = 'playing';
    this.distance = 0;
    this.speed = BASE_SPEED;
    this.slowdownTimer = 0;
    this.lives = MAX_LIVES;
    this.skillsCount = 0;
    this.collectedIds = [];
    this.shakeTimer = 0;

    this.runner.reset();
    this.particles.clear();

    const course = generateCourse(seed);
    this.obstacles = course.obstacles;
    this.puddles = course.puddles;
    this.collectibles = course.collectibles;
    this.scenery = generateSceneryTrack(seed + 17);

    this.emitHud();
  }

  public triggerJump() {
    if (this.phase !== 'playing') return;
    const speedRatio = this.getSpeedRatio();
    const res = this.runner.requestJump(speedRatio);
    const px = this.getPlayerScreenX();

    if (res.kind === 'primary') {
      this.audio.jump();
      this.particles.spawnDust(px, GROUND_Y, 6, speedRatio);
    } else if (res.kind === 'double') {
      this.audio.doubleJump();
      this.particles.spawnDoubleJumpBurst(px, this.runner.y);
    }
  }

  private getSpeedRatio(): number {
    return Math.max(0, Math.min(1, (this.speed - BASE_SPEED) / (MAX_SPEED - BASE_SPEED)));
  }

  private getPlayerScreenX(): number {
    return Math.min(185, Math.max(96, this.viewW * 0.2));
  }

  private emitHud() {
    this.callbacks.onHudChange({
      phase: this.phase,
      lives: this.lives,
      maxLives: MAX_LIVES,
      skillsCount: this.skillsCount,
      score: this.skillsCount * POINTS_PER_SKILL,
      progress: Math.min(1, this.distance / COURSE_DISTANCE),
      speedMultiplier: Number((this.speed / BASE_SPEED).toFixed(1)),
    });
  }

  private finishRun(won: boolean) {
    this.phase = won ? 'won' : 'lost';
    const skillPoints = this.skillsCount * POINTS_PER_SKILL;
    const gateBonus = won ? FINISH_GATE_BONUS : 0;
    const lifeBonus = won ? this.lives * POINTS_PER_LIFE : 0;
    const totalScore = skillPoints + gateBonus + lifeBonus;

    if (won) {
      this.audio.win();
      this.particles.spawnConfetti(this.getPlayerScreenX(), this.runner.y - 65, 48);
    } else {
      this.audio.lose();
    }

    this.emitHud();
    const summary: RunSummary = {
      won,
      skillsCount: this.skillsCount,
      skillPoints,
      gateBonus,
      lifeBonus,
      totalScore,
      livesLeft: this.lives,
      collectedIds: [...this.collectedIds],
      progressPercent: Math.round(Math.min(1, this.distance / COURSE_DISTANCE) * 100),
    };
    this.callbacks.onRunEnd(summary);
  }

  private startLoop() {
    const tick = (ts: number) => {
      if (this.destroyed) return;
      if (!this.lastTime) this.lastTime = ts;
      const dt = Math.min(0.05, Math.max(0.001, (ts - this.lastTime) / 1000));
      this.lastTime = ts;
      this.elapsed += dt;

      this.update(dt);
      this.render();
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  private update(dt: number) {
    const speedRatio = this.getSpeedRatio();
    this.particles.update(dt, this.phase === 'playing', this.speed, speedRatio, this.viewW);
    this.runner.tickTimers(dt);
    if (this.shakeTimer > 0) this.shakeTimer = Math.max(0, this.shakeTimer - dt);

    if (this.phase === 'won') {
      this.confettiTimer += dt;
      if (this.confettiTimer > 0.34) {
        this.confettiTimer = 0;
        this.particles.spawnConfetti(this.getPlayerScreenX() + (Math.random() - 0.5) * 190, 90, 14);
      }
      return;
    }
    if (this.phase !== 'playing') return;

    // Gradual slow-to-hyper speed ramp
    const progress = Math.min(1, this.distance / COURSE_DISTANCE);
    const targetSpeed = speedAtProgress(progress);
    if (this.slowdownTimer > 0) {
      this.slowdownTimer = Math.max(0, this.slowdownTimer - dt);
      this.speed = Math.max(BASE_SPEED * 0.85, targetSpeed * 0.62);
    } else {
      this.speed += (targetSpeed - this.speed) * Math.min(1, dt * 5.5);
    }
    this.distance += this.speed * dt;

    const px = this.getPlayerScreenX();
    const step = this.runner.updatePlaying(dt, this.speed, speedRatio);
    if (step.landedHard) this.particles.spawnDust(px, GROUND_Y, 6, speedRatio);
    if (step.bufferedJump) {
      this.audio.jump();
      this.particles.spawnDust(px, GROUND_Y, 6, speedRatio);
    }
    if (step.emitFootDust) this.particles.spawnDust(px - 12, GROUND_Y, 2, speedRatio);

    this.checkCollisions(px);

    if (this.distance >= COURSE_DISTANCE && this.phase === 'playing') {
      this.distance = COURSE_DISTANCE;
      this.runner.snapToGround();
      this.finishRun(true);
    } else if (this.phase === 'playing') {
      this.emitHud();
    }
  }

  private checkCollisions(px: number) {
    const playerWorldX = this.distance;
    const pLeft = playerWorldX - PLAYER_HALF_W;
    const pRight = playerWorldX + PLAYER_HALF_W;
    const pTop = this.runner.y - PLAYER_HIT_HEIGHT;
    const pBottom = this.runner.y;

    // Puddle splashes
    if (this.runner.y >= GROUND_Y - 4) {
      for (const puddle of this.puddles) {
        if (!puddle.splashed && Math.abs(puddle.worldX - playerWorldX) < 32) {
          puddle.splashed = true;
          this.audio.splash();
          this.particles.spawnSplash(px, GROUND_Y - 2);
        }
      }
    }

    // Skill icon pickups
    for (const item of this.collectibles) {
      if (item.collected) continue;
      const dx = item.worldX - playerWorldX;
      const bobY = item.y + Math.sin(this.elapsed * 4.2 + item.bobPhase) * 6;
      const dy = bobY - (this.runner.y - 30);
      if (dx * dx + dy * dy < 40 * 40) {
        item.collected = true;
        this.skillsCount++;
        this.collectedIds.push(item.skill.id);
        this.audio.pickup(Boolean(item.skill.rare));
        this.particles.spawnBurst(px + dx, bobY, item.skill.color, item.skill.rare ? 20 : 13);
        this.emitHud();
        this.callbacks.onSkillCollected(
          item.skill,
          this.skillsCount,
          this.skillsCount * POINTS_PER_SKILL
        );
      }
    }

    // Obstacle collisions
    if (!this.runner.isInvulnerable()) {
      for (const obs of this.obstacles) {
        if (obs.hit) continue;
        const oLeft = obs.worldX - obs.w / 2 + obs.hitPadX;
        const oRight = obs.worldX + obs.w / 2 - obs.hitPadX;
        const oTop = GROUND_Y - obs.h + obs.hitPadTop;
        const oBottom = GROUND_Y;

        if (pRight > oLeft && pLeft < oRight && pBottom > oTop && pTop < oBottom) {
          obs.hit = true;
          this.handleObstacleHit(px);
          break;
        }
      }
    }
  }

  private handleObstacleHit(px: number) {
    this.lives = Math.max(0, this.lives - 1);
    this.shakeTimer = HIT_SHAKE_DURATION;
    this.slowdownTimer = HIT_SLOWDOWN_DURATION;
    this.runner.applyHitKnockback();
    this.audio.hurt();
    this.particles.spawnBurst(px, this.runner.y - 26, '#f87171', 15);

    if (this.lives <= 0) {
      this.runner.snapToGround();
      this.finishRun(false);
    } else {
      this.emitHud();
    }
  }

  private render() {
    const ctx = this.ctx;
    const scaleY = this.canvas.height / VIRTUAL_H;

    ctx.save();
    ctx.setTransform(scaleY, 0, 0, scaleY, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    if (this.shakeTimer > 0) {
      const mag = (this.shakeTimer / HIT_SHAKE_DURATION) * 7;
      ctx.translate((Math.random() - 0.5) * mag * 2, (Math.random() - 0.5) * mag * 2);
    }

    const px = this.getPlayerScreenX();
    const worldOffset = this.distance - px;

    this.env.renderSky(ctx, this.viewW, this.elapsed);
    this.env.renderSkyline(ctx, this.viewW, this.distance);
    this.env.renderWiresAndScenery(ctx, this.viewW, this.distance, this.scenery, this.elapsed);
    this.env.renderRoad(ctx, this.viewW, worldOffset, this.puddles, this.elapsed);
    this.env.renderFinishGate(ctx, this.viewW, worldOffset, this.elapsed);

    for (const obs of this.obstacles) {
      const sx = obs.worldX - worldOffset;
      if (sx < -90 || sx > this.viewW + 90) continue;
      drawVectorObstacle(ctx, obs.kind, sx, GROUND_Y + 2, this.elapsed);
    }

    for (const item of this.collectibles) {
      if (item.collected) continue;
      const sx = item.worldX - worldOffset;
      if (sx < -55 || sx > this.viewW + 55) continue;
      const sy = item.y + Math.sin(this.elapsed * 4.2 + item.bobPhase) * 6;
      drawVectorSkillIcon(ctx, item.skill.id, sx, sy, item.skill.color);
    }

    this.renderPlayer(ctx, px);
    this.particles.renderParticles(ctx);
    this.particles.renderSpeedStreaks(ctx, this.phase === 'playing', this.getSpeedRatio());
    this.env.renderProgressBar(ctx, this.viewW, this.phase, this.distance);

    ctx.restore();
  }

  private renderPlayer(ctx: CanvasRenderingContext2D, px: number) {
    const heightAboveGround = Math.max(0, GROUND_Y - this.runner.y);
    const shadowScale = Math.max(0.35, 1 - heightAboveGround / 220);
    ctx.fillStyle = 'rgba(2, 6, 23, 0.45)';
    ctx.beginPath();
    ctx.ellipse(px, GROUND_Y + 2, 19 * shadowScale, 5.2 * shadowScale, 0, 0, Math.PI * 2);
    ctx.fill();

    if (this.runner.isBlinkHidden()) return;

    drawVectorRunner(ctx, {
      x: px,
      y: this.runner.y + 1,
      mode: this.runner.getAnimMode(this.phase),
      elapsed: this.elapsed,
      runPhase: this.runner.runPhase,
      spinProgress: this.runner.getSpinProgress(),
      speedRatio: this.getSpeedRatio(),
    });
  }

  public destroy() {
    this.destroyed = true;
    if (this.rafId !== null) cancelAnimationFrame(this.rafId);
    if (this.resizeObserver) this.resizeObserver.disconnect();
  }
}
