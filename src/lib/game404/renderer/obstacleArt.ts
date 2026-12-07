import type { VectorObstacleKind } from '../core/types';
import { drawCapsule, drawRoundedBox, OUTLINE } from './primitives';

export function drawVectorPuddle(ctx: CanvasRenderingContext2D, x: number, y: number, elapsed: number) {
  ctx.save();
  ctx.translate(x, y);

  const grad = ctx.createRadialGradient(-8, -1, 4, 0, 0, 36);
  grad.addColorStop(0, 'rgba(96, 165, 250, 0.78)');
  grad.addColorStop(0.6, 'rgba(37, 99, 235, 0.62)');
  grad.addColorStop(1, 'rgba(30, 58, 138, 0.45)');

  ctx.beginPath();
  ctx.ellipse(0, 0, 34, 6.5, 0, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(147, 197, 253, 0.45)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  const shift = Math.sin(elapsed * 3.5 + x * 0.02) * 3;
  ctx.strokeStyle = 'rgba(224, 242, 254, 0.7)';
  ctx.lineWidth = 1.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-14 + shift, -1.5);
  ctx.lineTo(-2 + shift, -1.5);
  ctx.moveTo(7 - shift, 1.8);
  ctx.lineTo(17 - shift, 1.8);
  ctx.stroke();

  ctx.restore();
}

export function drawVectorObstacle(
  ctx: CanvasRenderingContext2D,
  kind: VectorObstacleKind,
  x: number,
  y: number,
  elapsed: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  if (kind === 'cone') {
    drawRoundedBox(ctx, -18, -7, 36, 8, 3, '#ea580c', OUTLINE, 2.2);
    const coneGrad = ctx.createLinearGradient(-12, -40, 12, -6);
    coneGrad.addColorStop(0, '#fb923c');
    coneGrad.addColorStop(0.55, '#f97316');
    coneGrad.addColorStop(1, '#c2410c');
    ctx.beginPath();
    ctx.moveTo(-13, -6);
    ctx.lineTo(-3.5, -42);
    ctx.quadraticCurveTo(0, -45, 3.5, -42);
    ctx.lineTo(13, -6);
    ctx.closePath();
    ctx.fillStyle = coneGrad;
    ctx.fill();
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    ctx.save();
    ctx.clip();
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(-15, -32, 30, 6);
    ctx.fillRect(-15, -20, 30, 5.5);
    ctx.restore();
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.2;
    ctx.stroke();
  } else if (kind === 'crate') {
    const woodGrad = ctx.createLinearGradient(-22, -46, 22, 0);
    woodGrad.addColorStop(0, '#f59e0b');
    woodGrad.addColorStop(0.55, '#d97706');
    woodGrad.addColorStop(1, '#92400e');
    drawRoundedBox(ctx, -23, -46, 46, 46, 5, woodGrad, OUTLINE, 2.4);
    drawRoundedBox(ctx, -17, -40, 34, 34, 2, '#b45309', '#78350f', 1.6);

    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-17, -28);
    ctx.lineTo(17, -28);
    ctx.moveTo(-17, -17);
    ctx.lineTo(17, -17);
    ctx.stroke();

    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-15, -8);
    ctx.lineTo(15, -38);
    ctx.stroke();
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 1.4;
    ctx.strokeRect(-17, -40, 34, 34);

    ctx.fillStyle = '#e2e8f0';
    for (const [bx, by] of [[-19.5, -42.5], [19.5, -42.5], [-19.5, -3.5], [19.5, -3.5]]) {
      ctx.beginPath();
      ctx.arc(bx, by, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (kind === 'hole') {
    ctx.save();
    ctx.translate(22, -9);
    ctx.rotate(0.28);
    ctx.beginPath();
    ctx.ellipse(0, 0, 14, 5.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#475569';
    ctx.fill();
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, -1, 10, 3.2, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#64748b';
    ctx.fill();
    ctx.restore();

    ctx.beginPath();
    ctx.ellipse(-5, -3, 27, 8, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#64748b';
    ctx.fill();
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    const pitGrad = ctx.createRadialGradient(-5, -2, 3, -5, -2, 22);
    pitGrad.addColorStop(0, '#020617');
    pitGrad.addColorStop(1, '#0f172a');
    ctx.beginPath();
    ctx.ellipse(-5, -2.5, 21, 5.8, 0, 0, Math.PI * 2);
    ctx.fillStyle = pitGrad;
    ctx.fill();

    ctx.fillStyle = '#facc15';
    ctx.fillRect(-22, -10, 7, 2.5);
    ctx.fillRect(-11, -11, 7, 2.5);
  } else if (kind === 'banana') {
    const peelGrad = ctx.createLinearGradient(0, -24, 0, 0);
    peelGrad.addColorStop(0, '#fef08a');
    peelGrad.addColorStop(0.6, '#facc15');
    peelGrad.addColorStop(1, '#ca8a04');
    ctx.fillStyle = peelGrad;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.1;

    ctx.beginPath();
    ctx.moveTo(0, -19);
    ctx.quadraticCurveTo(-12, -14, -18, -2);
    ctx.quadraticCurveTo(-10, -1, -3, -9);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, -19);
    ctx.quadraticCurveTo(13, -14, 18, -2);
    ctx.quadraticCurveTo(10, -1, 3, -9);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-2, -18);
    ctx.quadraticCurveTo(0, -8, 2, -1);
    ctx.quadraticCurveTo(6, -3, 3, -18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    drawRoundedBox(ctx, -2.5, -23, 5, 6, 2, '#713f12', OUTLINE, 1.8);
  } else if (kind === 'bricks') {
    const drawBrick = (bx: number, by: number, shade: boolean) => {
      const g = ctx.createLinearGradient(bx, by, bx, by + 11);
      g.addColorStop(0, shade ? '#dc2626' : '#ef4444');
      g.addColorStop(1, shade ? '#7f1d1d' : '#991b1b');
      drawRoundedBox(ctx, bx, by, 18, 11, 2.2, g, OUTLINE, 2);
      ctx.fillStyle = 'rgba(254, 202, 202, 0.25)';
      ctx.fillRect(bx + 2.5, by + 2, 13, 2);
    };
    drawBrick(-27, -11, false);
    drawBrick(-9, -11, true);
    drawBrick(9, -11, false);
    drawBrick(-18, -22, true);
    drawBrick(0, -22, false);
    drawBrick(-9, -33, false);
  } else if (kind === 'dog') {
    const trot = Math.sin(elapsed * 13);
    const legShift = trot * 4.2;
    const wag = Math.sin(elapsed * 18) * 5;

    drawCapsule(ctx, 18, -20, 27, -30 + wag * 0.4, 4.5, '#b45309');
    drawCapsule(ctx, 13, -14, 15 + legShift, -3, 5, '#92400e');
    drawCapsule(ctx, -8, -14, -10 - legShift, -3, 5, '#92400e');

    const dogGrad = ctx.createLinearGradient(0, -28, 0, -10);
    dogGrad.addColorStop(0, '#f59e0b');
    dogGrad.addColorStop(0.7, '#d97706');
    dogGrad.addColorStop(1, '#b45309');
    drawRoundedBox(ctx, -14, -27, 34, 16, 8, dogGrad, OUTLINE, 2.2);

    ctx.fillStyle = '#fde68a';
    ctx.beginPath();
    ctx.ellipse(2, -13.5, 11, 3.2, 0, 0, Math.PI * 2);
    ctx.fill();

    drawCapsule(ctx, 10, -14, 8 - legShift, -3, 5.2, '#d97706');
    drawCapsule(ctx, -6, -14, -4 + legShift, -3, 5.2, '#d97706');
    drawRoundedBox(ctx, -15, -26, 4.5, 13, 2, '#ef4444', OUTLINE, 1.6);

    ctx.beginPath();
    ctx.ellipse(-18, -26, 10, 8.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#f59e0b';
    ctx.fill();
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    drawRoundedBox(ctx, -31, -26.5, 12, 8.5, 4, '#fbbf24', OUTLINE, 2);
    ctx.beginPath();
    ctx.arc(-30, -24.5, 2.5, 0, Math.PI * 2);
    ctx.fillStyle = '#0f172a';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(-21, -28, 2.5, 0, Math.PI * 2);
    ctx.fillStyle = '#0f172a';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(-21.6, -28.8, 0.9, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(-12.5, -23, 4.2, 7.2, -0.2, 0, Math.PI * 2);
    ctx.fillStyle = '#92400e';
    ctx.fill();
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2;
    ctx.stroke();
  } else if (kind === 'sign') {
    drawRoundedBox(ctx, -10, -8, 20, 9, 3, '#64748b', OUTLINE, 2.2);
    drawRoundedBox(ctx, -3.5, -56, 7, 49, 2, '#cbd5e1', OUTLINE, 2);
    ctx.fillStyle = '#ef4444';
    for (let sy = -48; sy <= -16; sy += 12) {
      ctx.fillRect(-2.5, sy, 5, 5);
    }

    ctx.save();
    ctx.translate(0, -66);
    ctx.rotate(Math.PI / 4);
    const signGrad = ctx.createLinearGradient(-14, -14, 14, 14);
    signGrad.addColorStop(0, '#fef08a');
    signGrad.addColorStop(1, '#eab308');
    drawRoundedBox(ctx, -14, -14, 28, 28, 4, signGrad, OUTLINE, 2.4);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(-10.5, -10.5, 21, 21);
    ctx.restore();

    drawRoundedBox(ctx, -2, -75, 4, 11, 2, '#0f172a', '', 0);
    ctx.beginPath();
    ctx.arc(0, -59, 2.3, 0, Math.PI * 2);
    ctx.fillStyle = '#0f172a';
    ctx.fill();
  }

  ctx.restore();
}
