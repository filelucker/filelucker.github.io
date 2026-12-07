import type { SkillId } from '../core/types';
import { drawRoundedBox, drawStarShape, OUTLINE } from './primitives';

export function drawVectorSkillIcon(
  ctx: CanvasRenderingContext2D,
  id: SkillId,
  x: number,
  y: number,
  color: string
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const halo = ctx.createRadialGradient(0, 0, 3, 0, 0, 28);
  halo.addColorStop(0, `${color}66`);
  halo.addColorStop(0.6, `${color}1e`);
  halo.addColorStop(1, `${color}00`);
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, 0, 28, 0, Math.PI * 2);
  ctx.fill();

  if (id === 'video') {
    for (const rx of [-6, 4.5]) {
      ctx.beginPath();
      ctx.arc(rx, -9, 5.2, 0, Math.PI * 2);
      ctx.fillStyle = '#475569';
      ctx.fill();
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(rx, -9, 2, 0, Math.PI * 2);
      ctx.fillStyle = '#e2e8f0';
      ctx.fill();
    }
    const camGrad = ctx.createLinearGradient(-12, -5, -12, 11);
    camGrad.addColorStop(0, '#fb7185');
    camGrad.addColorStop(1, '#be123c');
    drawRoundedBox(ctx, -13, -5, 22, 16, 4, camGrad, OUTLINE, 2.2);

    ctx.beginPath();
    ctx.moveTo(9, -1);
    ctx.lineTo(16, -4.5);
    ctx.lineTo(16, 10.5);
    ctx.lineTo(9, 7);
    ctx.closePath();
    ctx.fillStyle = '#64748b';
    ctx.fill();
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(-4, -1);
    ctx.lineTo(3, 3);
    ctx.lineTo(-4, 7);
    ctx.closePath();
    ctx.fill();
  } else if (id === 'design') {
    ctx.beginPath();
    ctx.ellipse(0, 1, 14.5, 11.5, -0.15, 0, Math.PI * 2);
    ctx.fillStyle = '#fae8ff';
    ctx.fill();
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(6.5, 5, 3, 0, Math.PI * 2);
    ctx.fillStyle = '#6b21a8';
    ctx.fill();
    ctx.stroke();

    const dabs: [number, number, string][] = [
      [-7, -2.5, '#f43f5e'],
      [-1, -6, '#facc15'],
      [6, -4, '#38bdf8'],
      [-6.5, 5, '#10b981'],
    ];
    for (const [dx, dy, c] of dabs) {
      ctx.beginPath();
      ctx.arc(dx, dy, 2.8, 0, Math.PI * 2);
      ctx.fillStyle = c;
      ctx.fill();
    }
  } else if (id === 'ai') {
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.lineTo(0, -16);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, -16.5, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = '#22d3ee';
    ctx.fill();
    ctx.stroke();

    drawRoundedBox(ctx, -16.5, -3.5, 4.5, 9, 2, '#38bdf8', OUTLINE, 1.8);
    drawRoundedBox(ctx, 12, -3.5, 4.5, 9, 2, '#38bdf8', OUTLINE, 1.8);

    const headGrad = ctx.createLinearGradient(0, -10, 0, 12);
    headGrad.addColorStop(0, '#ffffff');
    headGrad.addColorStop(1, '#cbd5e1');
    drawRoundedBox(ctx, -13, -10, 26, 22, 7.5, headGrad, OUTLINE, 2.2);

    drawRoundedBox(ctx, -9.5, -5, 19, 11.5, 4.5, '#0f172a', '', 0);
    for (const ex of [-4.2, 4.2]) {
      ctx.beginPath();
      ctx.arc(ex, 0.8, 2.7, 0, Math.PI * 2);
      ctx.fillStyle = '#22d3ee';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(ex - 0.8, -0.2, 0.9, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
    }
  } else if (id === 'career') {
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 4.6;
    ctx.beginPath();
    ctx.roundRect(-6, -13, 12, 7, 3);
    ctx.stroke();
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 2.4;
    ctx.stroke();

    const bagGrad = ctx.createLinearGradient(0, -8, 0, 12);
    bagGrad.addColorStop(0, '#fbbf24');
    bagGrad.addColorStop(1, '#b45309');
    drawRoundedBox(ctx, -14.5, -8, 29, 20, 4.5, bagGrad, OUTLINE, 2.2);
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-13.5, 1);
    ctx.lineTo(13.5, 1);
    ctx.stroke();
    drawRoundedBox(ctx, -3, -2, 6, 6.5, 1.5, '#fef08a', OUTLINE, 1.5);
  } else if (id === 'business') {
    drawRoundedBox(ctx, -13, 2, 7, 10, 2, '#10b981', OUTLINE, 2);
    drawRoundedBox(ctx, -3.5, -4, 7, 16, 2, '#34d399', OUTLINE, 2);
    drawRoundedBox(ctx, 6, -10, 7, 22, 2, '#6ee7b7', OUTLINE, 2);

    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-12, -4);
    ctx.lineTo(10, -15);
    ctx.stroke();
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 2.6;
    ctx.stroke();
  } else if (id === 'voice') {
    const micGrad = ctx.createLinearGradient(-6, -13, 6, 4);
    micGrad.addColorStop(0, '#fed7aa');
    micGrad.addColorStop(0.5, '#fb923c');
    micGrad.addColorStop(1, '#c2410c');
    drawRoundedBox(ctx, -6.5, -14, 13, 18, 6.5, micGrad, OUTLINE, 2.2);
    ctx.strokeStyle = '#9a3412';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-4, -8);
    ctx.lineTo(4, -8);
    ctx.moveTo(-4, -4);
    ctx.lineTo(4, -4);
    ctx.stroke();

    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(0, -1, 10, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 9);
    ctx.lineTo(0, 14);
    ctx.moveTo(-6, 14);
    ctx.lineTo(6, 14);
    ctx.stroke();
  } else if (id === 'code') {
    drawRoundedBox(ctx, -14.5, -11, 29, 20, 4.5, '#3b82f6', OUTLINE, 2.2);
    drawRoundedBox(ctx, -11.5, -8, 23, 14, 2.5, '#0f172a', '', 0);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#38bdf8';
    ctx.font = '800 10px "JetBrains Mono", monospace';
    ctx.fillText('</>', 0, -0.5);
    drawRoundedBox(ctx, -3.5, 9, 7, 3.5, 1, '#94a3b8', OUTLINE, 1.5);
    drawRoundedBox(ctx, -8, 12, 16, 3, 1.5, '#cbd5e1', OUTLINE, 1.5);
  } else if (id === 'book') {
    drawRoundedBox(ctx, -14, -10, 14, 21, 3, '#6366f1', OUTLINE, 2.1);
    drawRoundedBox(ctx, 0, -10, 14, 21, 3, '#4f46e5', OUTLINE, 2.1);
    drawRoundedBox(ctx, -11.5, -8, 10.5, 16, 1.5, '#f8fafc', '', 0);
    drawRoundedBox(ctx, 1, -8, 10.5, 16, 1.5, '#e0e7ff', '', 0);
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.4;
    for (const ly of [-4, 0, 4]) {
      ctx.beginPath();
      ctx.moveTo(-9.5, ly);
      ctx.lineTo(-3, ly);
      ctx.moveTo(3, ly);
      ctx.lineTo(9.5, ly);
      ctx.stroke();
    }
    ctx.fillStyle = '#facc15';
    ctx.fillRect(4.5, -8.5, 3, 9);
  } else {
    const starGrad = ctx.createRadialGradient(-2, -3, 2, 0, 0, 16);
    starGrad.addColorStop(0, '#fef9c3');
    starGrad.addColorStop(0.55, '#fde047');
    starGrad.addColorStop(1, '#f59e0b');
    drawStarShape(ctx, 0, 0, 5, 15.5, 7);
    ctx.fillStyle = starGrad;
    ctx.fill();
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(-2.5, -3.5, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}
