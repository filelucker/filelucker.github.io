import {
  BASE_DOUBLE_JUMP_VEL,
  BASE_GRAVITY,
  BASE_JUMP_VEL,
  COYOTE_TIME,
  GROUND_Y,
  HIT_KNOCKBACK_VEL,
  INVULN_DURATION,
  JUMP_BUFFER_TIME,
  LAND_SQUASH_DURATION,
} from '../config/constants';
import type { GamePhase, RunnerAnimMode } from './types';

export interface JumpResult {
  kind: 'none' | 'primary' | 'double';
}

export class RunnerController {
  public y = GROUND_Y;
  public vy = 0;
  public runPhase = 0;
  public invulnTimer = 0;

  private jumpsUsed = 0;
  private coyoteTimer = 0;
  private jumpBufferTimer = 0;
  private landSquashTimer = 0;
  private spinTimer = 0;
  private spinDuration = 0.34;
  private dustTimer = 0;

  reset() {
    this.y = GROUND_Y;
    this.vy = 0;
    this.runPhase = 0;
    this.jumpsUsed = 0;
    this.coyoteTimer = 0;
    this.jumpBufferTimer = 0;
    this.landSquashTimer = 0;
    this.spinTimer = 0;
    this.invulnTimer = 0;
    this.dustTimer = 0;
  }

  snapToGround() {
    this.y = GROUND_Y;
    this.vy = 0;
    this.jumpsUsed = 0;
  }

  private getPhysicsScales(speedRatio: number) {
    // Keep peak jump height constant while making airtime snappier at higher speeds
    const gravScale = 1 + speedRatio * 0.42;
    const velScale = Math.sqrt(gravScale);
    return {
      gravity: BASE_GRAVITY * gravScale,
      jumpVel: BASE_JUMP_VEL * velScale,
      doubleJumpVel: BASE_DOUBLE_JUMP_VEL * velScale,
    };
  }

  requestJump(speedRatio: number): JumpResult {
    const onGround = this.y >= GROUND_Y - 0.5;
    if (onGround || this.coyoteTimer > 0) {
      this.executePrimaryJump(speedRatio);
      return { kind: 'primary' };
    }

    if (this.jumpsUsed < 2) {
      this.executeDoubleJump(speedRatio);
      return { kind: 'double' };
    }

    this.jumpBufferTimer = JUMP_BUFFER_TIME;
    return { kind: 'none' };
  }

  private executePrimaryJump(speedRatio: number) {
    const { jumpVel } = this.getPhysicsScales(speedRatio);
    this.vy = jumpVel;
    this.jumpsUsed = 1;
    this.coyoteTimer = 0;
    this.jumpBufferTimer = 0;
    this.landSquashTimer = 0;
  }

  private executeDoubleJump(speedRatio: number) {
    const { doubleJumpVel } = this.getPhysicsScales(speedRatio);
    this.vy = doubleJumpVel;
    this.jumpsUsed = 2;
    this.jumpBufferTimer = 0;
    this.spinDuration = Math.max(0.26, 0.36 - speedRatio * 0.08);
    this.spinTimer = this.spinDuration;
  }

  applyHitKnockback() {
    this.invulnTimer = INVULN_DURATION;
    this.vy = HIT_KNOCKBACK_VEL;
  }

  tickTimers(dt: number) {
    if (this.invulnTimer > 0) this.invulnTimer = Math.max(0, this.invulnTimer - dt);
    if (this.landSquashTimer > 0) this.landSquashTimer = Math.max(0, this.landSquashTimer - dt);
    if (this.spinTimer > 0) this.spinTimer = Math.max(0, this.spinTimer - dt);
  }

  updatePlaying(
    dt: number,
    speed: number,
    speedRatio: number
  ): { landedHard: boolean; bufferedJump: boolean; emitFootDust: boolean } {
    this.runPhase += dt * (speed / 24);

    const wasOnGround = this.y >= GROUND_Y - 0.5;
    this.coyoteTimer = wasOnGround ? COYOTE_TIME : Math.max(0, this.coyoteTimer - dt);
    if (this.jumpBufferTimer > 0) {
      this.jumpBufferTimer = Math.max(0, this.jumpBufferTimer - dt);
    }

    const { gravity } = this.getPhysicsScales(speedRatio);
    this.vy += gravity * dt;
    this.y += this.vy * dt;

    let landedHard = false;
    let bufferedJump = false;

    if (this.y >= GROUND_Y) {
      landedHard = !wasOnGround && this.vy > 180;
      this.y = GROUND_Y;
      this.vy = 0;
      this.jumpsUsed = 0;

      if (landedHard) {
        this.landSquashTimer = LAND_SQUASH_DURATION;
      }
      if (this.jumpBufferTimer > 0) {
        this.executePrimaryJump(speedRatio);
        bufferedJump = true;
      }
    }

    let emitFootDust = false;
    if (this.y >= GROUND_Y - 0.5) {
      this.dustTimer += dt;
      const dustInterval = Math.max(0.06, 0.15 - speedRatio * 0.08);
      if (this.dustTimer > dustInterval) {
        this.dustTimer = 0;
        emitFootDust = true;
      }
    }

    return { landedHard, bufferedJump, emitFootDust };
  }

  isInvulnerable(): boolean {
    return this.invulnTimer > 0;
  }

  isBlinkHidden(): boolean {
    return this.invulnTimer > 0 && Math.floor(this.invulnTimer * 14) % 2 === 0;
  }

  getSpinProgress(): number {
    return this.spinTimer > 0 ? 1 - this.spinTimer / this.spinDuration : 0;
  }

  getAnimMode(phase: GamePhase): RunnerAnimMode {
    if (phase === 'idle') return 'idle';
    if (phase === 'won') return 'cheer';
    if (phase === 'lost') return 'dizzy';
    if (this.spinTimer > 0) return 'spin';
    if (this.y < GROUND_Y - 2) return this.vy < 0 ? 'jump' : 'fall';
    if (this.landSquashTimer > 0) return 'land';
    return 'run';
  }
}
