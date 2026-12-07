import type { VectorSceneryKind } from '../core/types';
import { drawCapsule, drawRoundedBox, OUTLINE } from './primitives';

export function drawVectorScenery(
  ctx: CanvasRenderingContext2D,
  kind: VectorSceneryKind,
  x: number,
  y: number,
  elapsed: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  if (kind === 's_lamp') {
    const cone = ctx.createRadialGradient(14, -138, 6, 14, -65, 108);
    cone.addColorStop(0, 'rgba(253, 224, 71, 0.28)');
    cone.addColorStop(0.55, 'rgba(251, 191, 36, 0.08)');
    cone.addColorStop(1, 'rgba(251, 191, 36, 0)');
    ctx.fillStyle = cone;
    ctx.beginPath();
    ctx.arc(14, -95, 108, 0, Math.PI * 2);
    ctx.fill();

    drawRoundedBox(ctx, -7, -12, 14, 13, 3, '#334155', OUTLINE, 2);
    drawRoundedBox(ctx, -3, -142, 6, 132, 2, '#475569', OUTLINE, 2);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(-1.5, -140, 2, 126);

    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(0, -140);
    ctx.quadraticCurveTo(4, -154, 18, -148);
    ctx.stroke();
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 3.8;
    ctx.stroke();

    drawRoundedBox(ctx, 11, -151, 15, 6, 3, '#1e293b', OUTLINE, 1.8);
    ctx.beginPath();
    ctx.arc(18.5, -144, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = '#fef08a';
    ctx.fill();
  } else if (kind === 's_tree') {
    const trunkGrad = ctx.createLinearGradient(-10, -70, 10, 0);
    trunkGrad.addColorStop(0, '#7c4d2b');
    trunkGrad.addColorStop(1, '#4a2b14');
    drawRoundedBox(ctx, -9, -68, 18, 68, 4, trunkGrad, OUTLINE, 2.2);
    drawCapsule(ctx, -2, -55, -22, -78, 7, '#5c381e');
    drawCapsule(ctx, 2, -58, 22, -80, 7, '#5c381e');

    const puffs: [number, number, number, number, string][] = [
      [0, -90, 42, 30, '#064e3b'],
      [-26, -78, 26, 20, '#065f46'],
      [26, -80, 26, 21, '#065f46'],
      [0, -100, 34, 24, '#047857'],
      [-18, -92, 22, 16, '#059669'],
      [18, -94, 21, 15, '#10b981'],
      [-2, -108, 18, 11, '#34d399'],
    ];
    for (const [px, py, rx, ry, col] of puffs) {
      ctx.beginPath();
      ctx.ellipse(px, py, rx, ry, 0, 0, Math.PI * 2);
      ctx.fillStyle = col;
      ctx.fill();
    }
    ctx.strokeStyle = 'rgba(9, 13, 26, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, -92, 43, 31, 0, Math.PI * 0.9, Math.PI * 2.1);
    ctx.stroke();
  } else if (kind === 's_tea') {
    drawRoundedBox(ctx, -50, -76, 100, 76, 5, '#1e293b', OUTLINE, 2.2);
    drawRoundedBox(ctx, -45, -70, 90, 34, 3, '#292524', '#0f172a', 1.5);

    const bulbGlow = ctx.createRadialGradient(0, -61, 2, 0, -61, 28);
    bulbGlow.addColorStop(0, 'rgba(254, 240, 138, 0.55)');
    bulbGlow.addColorStop(1, 'rgba(254, 240, 138, 0)');
    ctx.fillStyle = bulbGlow;
    ctx.beginPath();
    ctx.arc(0, -61, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, -70);
    ctx.lineTo(0, -63);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, -61, 3.6, 0, Math.PI * 2);
    ctx.fillStyle = '#fef08a';
    ctx.fill();

    for (let i = 0; i < 4; i++) {
      const jx = -36 + i * 14;
      drawRoundedBox(ctx, jx, -52, 10, 13, 2.5, '#bae6fd', OUTLINE, 1.5);
      ctx.fillStyle = i % 2 === 0 ? '#f59e0b' : '#fb7185';
      ctx.fillRect(jx + 1.8, -48, 6.4, 7.2);
      drawRoundedBox(ctx, jx - 0.5, -54, 11, 3, 1, '#dc2626', OUTLINE, 1.2);
    }

    drawRoundedBox(ctx, 22, -48, 15, 11, 3, '#cbd5e1', OUTLINE, 1.6);
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.65)';
    ctx.lineWidth = 1.6;
    const steam = Math.sin(elapsed * 4) * 2;
    ctx.beginPath();
    ctx.moveTo(29, -51);
    ctx.quadraticCurveTo(27 + steam, -56, 31 - steam, -61);
    ctx.stroke();

    const ctrGrad = ctx.createLinearGradient(-52, -36, -52, 0);
    ctrGrad.addColorStop(0, '#14b8a6');
    ctrGrad.addColorStop(0.18, '#0f766e');
    ctrGrad.addColorStop(1, '#115e59');
    drawRoundedBox(ctx, -52, -36, 104, 36, 4, ctrGrad, OUTLINE, 2.2);

    drawRoundedBox(ctx, -38, -12, 76, 6, 2, '#d97706', OUTLINE, 1.8);
    drawRoundedBox(ctx, -32, -6, 6, 7, 1, '#92400e', OUTLINE, 1.6);
    drawRoundedBox(ctx, 26, -6, 6, 7, 1, '#92400e', OUTLINE, 1.6);

    for (let i = 0; i < 9; i++) {
      const ax = -54 + i * 12;
      drawRoundedBox(ctx, ax, -88, 12, 16, [3, 3, 6, 6], i % 2 === 0 ? '#dc2626' : '#f8fafc', OUTLINE, 1.6);
    }
    drawRoundedBox(ctx, -52, -93, 104, 7, 3, '#475569', OUTLINE, 2);
  } else if (kind === 's_rickshaw') {
    const hoodGrad = ctx.createLinearGradient(-40, -68, -40, -26);
    hoodGrad.addColorStop(0, '#ef4444');
    hoodGrad.addColorStop(1, '#b91c1c');
    drawRoundedBox(ctx, -40, -66, 42, 34, [12, 12, 4, 4], hoodGrad, OUTLINE, 2.2);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(-39, -54, 40, 4);
    drawRoundedBox(ctx, -34, -47, 30, 14, 3, '#10b981', OUTLINE, 1.6);
    ctx.beginPath();
    ctx.arc(-19, -40, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = '#fb7185';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(-19, -40, 2, 0, Math.PI * 2);
    ctx.fillStyle = '#fef08a';
    ctx.fill();

    drawRoundedBox(ctx, -26, -34, 28, 11, 4, '#1e3a8a', OUTLINE, 2);
    drawCapsule(ctx, -8, -22, 24, -18, 4, '#0ea5e9');
    drawCapsule(ctx, 8, -20, 12, -44, 4, '#0ea5e9');
    drawCapsule(ctx, 26, -18, 21, -49, 4, '#38bdf8');
    drawRoundedBox(ctx, 5, -47, 13, 4.5, 2, '#1e293b', OUTLINE, 1.8);
    drawCapsule(ctx, 16, -51, 28, -51, 3.8, '#e2e8f0');

    for (const wx of [-26, 29]) {
      ctx.beginPath();
      ctx.arc(wx, -16, 15.5, 0, Math.PI * 2);
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 6.5;
      ctx.stroke();
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 3.5;
      ctx.stroke();

      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.4;
      for (let a = 0; a < 8; a++) {
        const ang = (a / 8) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(wx, -16);
        ctx.lineTo(wx + Math.cos(ang) * 13, -16 + Math.sin(ang) * 13);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(wx, -16, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = '#facc15';
      ctx.fill();
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  } else if (kind === 's_shop') {
    drawRoundedBox(ctx, -56, -92, 112, 92, 5, '#334155', OUTLINE, 2.2);
    drawRoundedBox(ctx, -58, -94, 116, 8, 3, '#475569', OUTLINE, 2);
    drawRoundedBox(ctx, -48, -108, 96, 18, 4, '#1e3a8a', '#38bdf8', 2);
    drawRoundedBox(ctx, -38, -102, 46, 6, 3, '#f8fafc', '', 0);
    drawRoundedBox(ctx, 16, -102, 24, 6, 3, '#facc15', '', 0);
    drawRoundedBox(ctx, -46, -76, 56, 74, 3, '#64748b', OUTLINE, 1.8);
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    for (let sy = -68; sy <= -8; sy += 7) {
      ctx.beginPath();
      ctx.moveTo(-44, sy);
      ctx.lineTo(8, sy);
      ctx.stroke();
    }
    const doorGrad = ctx.createLinearGradient(18, -72, 18, 0);
    doorGrad.addColorStop(0, '#fef08a');
    doorGrad.addColorStop(0.55, '#f59e0b');
    doorGrad.addColorStop(1, '#b45309');
    drawRoundedBox(ctx, 18, -72, 28, 70, 3, doorGrad, OUTLINE, 2);
  } else if (kind === 's_board') {
    drawRoundedBox(ctx, -30, -64, 8, 64, 2, '#475569', OUTLINE, 2);
    drawRoundedBox(ctx, 22, -64, 8, 64, 2, '#475569', OUTLINE, 2);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-24, -46);
    ctx.lineTo(24, -22);
    ctx.moveTo(24, -46);
    ctx.lineTo(-24, -22);
    ctx.stroke();

    const boardGrad = ctx.createLinearGradient(-56, -118, 56, -62);
    boardGrad.addColorStop(0, '#0f172a');
    boardGrad.addColorStop(1, '#1e293b');
    drawRoundedBox(ctx, -56, -118, 112, 56, 7, boardGrad, '#38bdf8', 2.4);

    for (const lx of [-34, 0, 34]) {
      drawRoundedBox(ctx, lx - 5, -124, 10, 6, 2, '#cbd5e1', OUTLINE, 1.5);
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(lx - 3, -119, 6, 2.5);
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#34d399';
    ctx.font = '800 22px "JetBrains Mono", monospace';
    ctx.fillText('404', 0, -96);
    ctx.fillStyle = '#fbbf24';
    ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('DHAKA SPRINT', 0, -75);
  } else if (kind === 's_crow') {
    const bob = Math.sin(elapsed * 4.5 + x) > 0.65 ? -2 : 0;
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-3, 0);
    ctx.lineTo(-3, -5);
    ctx.moveTo(3, 0);
    ctx.lineTo(3, -5);
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(1, -9 + bob * 0.4, 9, 5.5, -0.15, 0, Math.PI * 2);
    ctx.fillStyle = '#0f172a';
    ctx.fill();
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    drawCapsule(ctx, 8, -8, 14, -5, 3.2, '#0f172a', false);

    ctx.beginPath();
    ctx.arc(-6, -14 + bob, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = '#0f172a';
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-10, -14.5 + bob);
    ctx.lineTo(-16, -13 + bob);
    ctx.lineTo(-10, -11.5 + bob);
    ctx.closePath();
    ctx.fillStyle = '#f59e0b';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(-7.2, -15 + bob, 1.1, 0, Math.PI * 2);
    ctx.fillStyle = '#f8fafc';
    ctx.fill();
  } else if (kind === 's_gate') {
    const glow = ctx.createRadialGradient(0, -110, 14, 0, -110, 145);
    glow.addColorStop(0, 'rgba(16, 185, 129, 0.38)');
    glow.addColorStop(1, 'rgba(16, 185, 129, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, -110, 145, 0, Math.PI * 2);
    ctx.fill();

    for (const px of [-74, 54]) {
      drawRoundedBox(ctx, px, -162, 20, 162, 4, '#1e293b', OUTLINE, 2.4);
      drawRoundedBox(ctx, px - 5, -14, 30, 15, 4, '#475569', OUTLINE, 2.2);
      drawRoundedBox(ctx, px + 7.5, -150, 5, 132, 2.5, '#10b981', '', 0);
      ctx.fillStyle = '#a7f3d0';
      ctx.fillRect(px + 9.2, -148, 1.6, 128);

      const pulse = 0.75 + 0.25 * Math.sin(elapsed * 6);
      ctx.fillStyle = `rgba(250, 204, 21, ${(0.35 * pulse).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(px + 10, -172, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(px + 10, -172, 6.5, 0, Math.PI * 2);
      ctx.fillStyle = '#fde047';
      ctx.fill();
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    drawRoundedBox(ctx, -82, -168, 164, 46, 9, '#0f172a', '#10b981', 3);

    for (let i = 0; i < 16; i++) {
      const cx = -76 + i * 9.5;
      ctx.fillStyle = i % 2 === 0 ? '#f8fafc' : '#0f172a';
      ctx.fillRect(cx, -164, 9.5, 4.5);
      ctx.fillStyle = i % 2 === 0 ? '#0f172a' : '#f8fafc';
      ctx.fillRect(cx, -130.5, 9.5, 4.5);
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#fde047';
    ctx.font = '800 24px "JetBrains Mono", monospace';
    ctx.fillText('FINISH', 0, -144.5);
  }

  ctx.restore();
}
