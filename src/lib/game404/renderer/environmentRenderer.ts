import { COURSE_DISTANCE, GROUND_Y, SIDEWALK_TOP, VIRTUAL_H } from '../config/constants';
import { createRng } from '../core/rng';
import type { GamePhase, Puddle, SceneryProp } from '../core/types';
import { drawVectorPuddle } from './obstacleArt';
import { drawVectorScenery } from './sceneryArt';

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
}

export class EnvironmentRenderer {
  private skylineCanvas: HTMLCanvasElement | null = null;
  private readonly skylineW = 960;
  private readonly skylineH = 220;
  private stars: Star[] = [];

  constructor() {
    this.initStars();
    this.buildSkylineCache();
  }

  private initStars() {
    const rng = createRng(99173);
    this.stars = [];
    for (let i = 0; i < 52; i++) {
      this.stars.push({
        x: rng(),
        y: 12 + rng() * 150,
        r: rng() > 0.72 ? 1.8 : 1.05,
        phase: rng() * Math.PI * 2,
        speed: 1.5 + rng() * 2.5,
      });
    }
  }

  private buildSkylineCache() {
    if (typeof document === 'undefined') return;
    const scale = 2; // 2x crisp offscreen buffer
    const w = this.skylineW;
    const h = this.skylineH;
    const off = document.createElement('canvas');
    off.width = w * scale;
    off.height = h * scale;
    const g = off.getContext('2d');
    if (!g) return;

    g.scale(scale, scale);
    const rng = createRng(1337404);

    let x = 0;
    while (x < w) {
      const bw = 34 + Math.floor(rng() * 44);
      const bh = 68 + Math.floor(rng() * 118);
      g.fillStyle = '#1b1c42';
      g.beginPath();
      g.roundRect(x, h - bh, bw, bh + 4, [3, 3, 0, 0]);
      g.fill();
      if (rng() > 0.55) {
        g.fillRect(x + 8, h - bh - 10, 14, 10);
      }
      x += bw - 4;
    }

    x = 0;
    while (x < w) {
      const bw = 28 + Math.floor(rng() * 48);
      const bh = 52 + Math.floor(rng() * 102);
      const bGrad = g.createLinearGradient(x, h - bh, x, h);
      bGrad.addColorStop(0, '#181c3e');
      bGrad.addColorStop(1, '#10132c');
      g.fillStyle = bGrad;
      g.beginPath();
      g.roundRect(x, h - bh, bw, bh + 4, [2.5, 2.5, 0, 0]);
      g.fill();

      g.fillStyle = 'rgba(129, 140, 248, 0.22)';
      g.fillRect(x + 1, h - bh, bw - 2, 1.5);

      if (rng() > 0.62) {
        const ax = x + bw * 0.5;
        g.strokeStyle = '#334155';
        g.lineWidth = 1.4;
        g.beginPath();
        g.moveTo(ax, h - bh);
        g.lineTo(ax, h - bh - 18);
        g.stroke();

        g.fillStyle = 'rgba(239, 68, 68, 0.35)';
        g.beginPath();
        g.arc(ax, h - bh - 19, 4.2, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#ef4444';
        g.beginPath();
        g.arc(ax, h - bh - 19, 1.8, 0, Math.PI * 2);
        g.fill();
      }

      for (let wy = h - bh + 10; wy < h - 14; wy += 11) {
        for (let wx = x + 6; wx < x + bw - 8; wx += 9) {
          if (rng() > 0.58) {
            g.fillStyle = rng() > 0.78 ? '#fbbf24' : 'rgba(245, 158, 11, 0.62)';
            g.beginPath();
            g.roundRect(wx, wy, 4.2, 5.2, 1);
            g.fill();
          }
        }
      }

      x += bw + Math.floor(rng() * 8) - 2;
    }

    this.skylineCanvas = off;
  }

  renderSky(ctx: CanvasRenderingContext2D, viewW: number, elapsed: number) {
    const grad = ctx.createLinearGradient(0, 0, 0, SIDEWALK_TOP);
    grad.addColorStop(0, '#080d24');
    grad.addColorStop(0.45, '#181c46');
    grad.addColorStop(0.76, '#3e2a5c');
    grad.addColorStop(0.94, '#924852');
    grad.addColorStop(1, '#dd7a44');
    ctx.fillStyle = grad;
    ctx.fillRect(-10, -10, viewW + 20, SIDEWALK_TOP + 15);

    for (const star of this.stars) {
      const alpha = 0.35 + 0.65 * Math.abs(Math.sin(elapsed * star.speed + star.phase));
      ctx.fillStyle = `rgba(248, 250, 252, ${alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(star.x * viewW, star.y, star.r, 0, Math.PI * 2);
      ctx.fill();
    }

    const moonX = viewW * 0.78;
    const moonY = 74;
    const moonGlow = ctx.createRadialGradient(moonX, moonY, 12, moonX, moonY, 76);
    moonGlow.addColorStop(0, 'rgba(254, 240, 138, 0.36)');
    moonGlow.addColorStop(0.5, 'rgba(253, 224, 71, 0.12)');
    moonGlow.addColorStop(1, 'rgba(253, 224, 71, 0)');
    ctx.fillStyle = moonGlow;
    ctx.beginPath();
    ctx.arc(moonX, moonY, 76, 0, Math.PI * 2);
    ctx.fill();

    const moonDisk = ctx.createRadialGradient(moonX - 6, moonY - 6, 4, moonX, moonY, 24);
    moonDisk.addColorStop(0, '#ffffff');
    moonDisk.addColorStop(0.55, '#fef9c3');
    moonDisk.addColorStop(1, '#fde68a');
    ctx.fillStyle = moonDisk;
    ctx.beginPath();
    ctx.arc(moonX, moonY, 23, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(245, 158, 11, 0.14)';
    ctx.beginPath();
    ctx.arc(moonX - 7, moonY - 5, 4.2, 0, Math.PI * 2);
    ctx.arc(moonX + 6, moonY + 5, 5.2, 0, Math.PI * 2);
    ctx.arc(moonX + 3, moonY - 9, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  renderSkyline(ctx: CanvasRenderingContext2D, viewW: number, distance: number) {
    if (!this.skylineCanvas) return;
    const tileW = this.skylineW;
    const offset = (distance * 0.12) % tileW;
    const y = SIDEWALK_TOP - this.skylineH + 12;

    for (let sx = -offset; sx < viewW + tileW; sx += tileW) {
      ctx.drawImage(this.skylineCanvas, sx, y, this.skylineW, this.skylineH);
    }
  }

  renderWiresAndScenery(
    ctx: CanvasRenderingContext2D,
    viewW: number,
    distance: number,
    scenery: SceneryProp[],
    elapsed: number
  ) {
    const camX = distance * 0.55;

    const span = 260;
    const startPole = Math.floor((camX - 100) / span) * span;
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.52)';
    ctx.lineWidth = 1.5;
    for (let p = startPole; p < camX + viewW + span; p += span) {
      const x1 = p - camX;
      const x2 = x1 + span;
      for (const wireY of [186, 198]) {
        ctx.beginPath();
        ctx.moveTo(x1, wireY);
        ctx.quadraticCurveTo((x1 + x2) / 2, wireY + 18, x2, wireY);
        ctx.stroke();
      }
    }

    for (const prop of scenery) {
      const sx = prop.parallaxX - camX;
      if (sx < -160 || sx > viewW + 160) continue;
      drawVectorScenery(ctx, prop.kind, sx, SIDEWALK_TOP + 6 + (prop.yOffset ?? 0), elapsed);
    }
  }

  renderRoad(
    ctx: CanvasRenderingContext2D,
    viewW: number,
    worldOffset: number,
    puddles: Puddle[],
    elapsed: number
  ) {
    ctx.fillStyle = '#334155';
    ctx.fillRect(-10, SIDEWALK_TOP, viewW + 20, 14);
    ctx.fillStyle = '#475569';
    ctx.fillRect(-10, SIDEWALK_TOP, viewW + 20, 3);

    const curbW = 36;
    const curbShift = ((worldOffset % (curbW * 2)) + curbW * 2) % (curbW * 2);
    for (let cx = -curbShift - curbW; cx < viewW + curbW; cx += curbW) {
      const idx = Math.floor((cx + curbShift) / curbW);
      ctx.fillStyle = idx % 2 === 0 ? '#cbd5e1' : '#1e293b';
      ctx.fillRect(cx, SIDEWALK_TOP + 13, curbW + 0.5, 5);
    }

    const roadTop = SIDEWALK_TOP + 18;
    const roadGrad = ctx.createLinearGradient(0, roadTop, 0, VIRTUAL_H);
    roadGrad.addColorStop(0, '#1e2436');
    roadGrad.addColorStop(1, '#111625');
    ctx.fillStyle = roadGrad;
    ctx.fillRect(-10, roadTop, viewW + 20, VIRTUAL_H - roadTop + 12);

    const dashStep = 86;
    const dashShift = ((worldOffset % dashStep) + dashStep) % dashStep;
    ctx.fillStyle = 'rgba(250, 204, 21, 0.55)';
    for (let dx = -dashShift; dx < viewW + dashStep; dx += dashStep) {
      ctx.beginPath();
      ctx.roundRect(dx, GROUND_Y + 14, 42, 4.2, 2);
      ctx.fill();
    }

    for (const puddle of puddles) {
      const sx = puddle.worldX - worldOffset;
      if (sx < -80 || sx > viewW + 80) continue;
      drawVectorPuddle(ctx, sx, GROUND_Y + 2, elapsed);
    }
  }

  renderFinishGate(ctx: CanvasRenderingContext2D, viewW: number, worldOffset: number, elapsed: number) {
    const sx = COURSE_DISTANCE - worldOffset + 45;
    if (sx < -170 || sx > viewW + 190) return;
    drawVectorScenery(ctx, 's_gate', sx, GROUND_Y + 4, elapsed);
  }

  renderProgressBar(ctx: CanvasRenderingContext2D, viewW: number, phase: GamePhase, distance: number) {
    if (phase === 'idle') return;
    const progress = Math.min(1, distance / COURSE_DISTANCE);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.55)';
    ctx.fillRect(0, 0, viewW, 4);

    const grad = ctx.createLinearGradient(0, 0, viewW * progress, 0);
    grad.addColorStop(0, '#38bdf8');
    grad.addColorStop(0.55, '#34d399');
    grad.addColorStop(1, '#fde047');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, Math.round(viewW * progress), 4);
  }
}
