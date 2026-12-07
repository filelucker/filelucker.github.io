import type { RunnerRenderState } from '../core/types';
import { drawCapsule, drawRoundedBox, drawSneaker, drawStarShape, OUTLINE } from './primitives';

type HeadExpression = 'idle' | 'run' | 'jump' | 'fall' | 'dizzy' | 'cheer';

function drawChibiHead(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  expression: HeadExpression,
  elapsed: number,
  speedRatio: number
) {
  ctx.save();
  ctx.translate(cx, cy);

  const windFlutter = Math.sin(elapsed * (12 + speedRatio * 14)) * (0.8 + speedRatio * 2.2);

  // Flowing back hair spikes
  ctx.fillStyle = '#14192e';
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-8, -8);
  ctx.quadraticCurveTo(-18 - speedRatio * 5, -10 + windFlutter, -20 - speedRatio * 7, -4 + windFlutter);
  ctx.quadraticCurveTo(-15, -3, -18 - speedRatio * 5, 2 + windFlutter * 0.7);
  ctx.quadraticCurveTo(-13, 3, -15, 7);
  ctx.quadraticCurveTo(-9, 6, -7, 3);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Round cartoon head base
  const skinGrad = ctx.createRadialGradient(4, -3, 2, 0, 1, 16);
  skinGrad.addColorStop(0, '#fbd6b8');
  skinGrad.addColorStop(0.7, '#f0b68a');
  skinGrad.addColorStop(1, '#d89262');

  ctx.beginPath();
  ctx.ellipse(1, 1, 13.5, 12.6, 0, 0, Math.PI * 2);
  ctx.fillStyle = skinGrad;
  ctx.fill();
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 2.2;
  ctx.stroke();

  // Ear
  ctx.beginPath();
  ctx.arc(-11, 2.5, 3.6, 0, Math.PI * 2);
  ctx.fillStyle = '#f0b68a';
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(-11, 2.8, 1.6, 0, Math.PI * 2);
  ctx.fillStyle = '#d48d5d';
  ctx.fill();

  // Fluffy hair cap + swoopy front bangs
  const hairGrad = ctx.createLinearGradient(-10, -14, 12, 0);
  hairGrad.addColorStop(0, '#232c50');
  hairGrad.addColorStop(0.5, '#14192e');
  hairGrad.addColorStop(1, '#0e1326');

  ctx.beginPath();
  ctx.moveTo(-12.5, 1);
  ctx.bezierCurveTo(-15, -11, -5, -16, 4, -14.5);
  ctx.bezierCurveTo(11, -13.5, 15.5, -8.5, 14.5, -4);
  ctx.quadraticCurveTo(10, -6.5, 5.5, -3.8);
  ctx.quadraticCurveTo(2, -7.2, -2.5, -4.5);
  ctx.quadraticCurveTo(-6.5, -6.5, -9, -1);
  ctx.quadraticCurveTo(-11, 2, -12.5, 1);
  ctx.closePath();
  ctx.fillStyle = hairGrad;
  ctx.fill();
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 2.2;
  ctx.stroke();

  // Hair crown shine
  ctx.fillStyle = 'rgba(125, 160, 235, 0.35)';
  ctx.beginPath();
  ctx.ellipse(-1, -10, 6.5, 2.2, -0.15, 0, Math.PI * 2);
  ctx.fill();

  // Rosy cheek blush
  const blushGrad = ctx.createRadialGradient(4.5, 5.5, 0.5, 4.5, 5.5, 4.2);
  blushGrad.addColorStop(0, 'rgba(244, 114, 182, 0.58)');
  blushGrad.addColorStop(1, 'rgba(244, 114, 182, 0)');
  ctx.fillStyle = blushGrad;
  ctx.beginPath();
  ctx.ellipse(4.5, 5.5, 4.2, 2.6, 0, 0, Math.PI * 2);
  ctx.fill();

  const blinking = expression === 'idle' && Math.sin(elapsed * 1.9) > 0.96;

  if (expression === 'dizzy') {
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(4.5, -1.5);
    ctx.lineTo(10, 3.5);
    ctx.moveTo(10, -1.5);
    ctx.lineTo(4.5, 3.5);
    ctx.stroke();

    ctx.strokeStyle = '#9a3412';
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.moveTo(4.5, 8.2);
    ctx.quadraticCurveTo(7.5, 6.2, 10.5, 8.2);
    ctx.stroke();
  } else if (expression === 'cheer' || blinking) {
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(4.5, 1.5);
    ctx.quadraticCurveTo(7.5, -2.5, 10.5, 1.5);
    ctx.stroke();

    if (expression === 'cheer') {
      ctx.fillStyle = '#9a3412';
      ctx.beginPath();
      ctx.arc(8, 5.6, 4.2, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(5, 5.6, 6, 1.5);
    } else {
      ctx.strokeStyle = '#9a3412';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(7.5, 5.2, 3.2, 0.15, Math.PI * 0.85);
      ctx.stroke();
    }
  } else {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(7.8, 0.8, 3.8, 4.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.ellipse(8.8, 1.1, 2.5, 3.2, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(7.5, -0.6, 1.35, 0, Math.PI * 2);
    ctx.arc(9.7, 2.2, 0.7, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#14192e';
    ctx.lineWidth = 1.9;
    ctx.lineCap = 'round';
    const browLift = expression === 'jump' ? -1.4 : expression === 'run' ? -0.4 : 0;
    ctx.beginPath();
    ctx.moveTo(4.5, -4.8 + browLift);
    ctx.quadraticCurveTo(7.8, -6.2 + browLift, 10.8, -4.6 + browLift);
    ctx.stroke();

    if (expression === 'jump' || (expression === 'run' && speedRatio > 0.35)) {
      ctx.fillStyle = '#9a3412';
      ctx.beginPath();
      ctx.arc(8.2, 5.6, 3.5, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(5.6, 5.6, 5.2, 1.3);
      ctx.strokeStyle = '#7c2d12';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    } else if (expression === 'fall') {
      ctx.fillStyle = '#9a3412';
      ctx.beginPath();
      ctx.ellipse(8.2, 6.8, 2.2, 2.6, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.strokeStyle = '#9a3412';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(5.2, 6.2);
      ctx.quadraticCurveTo(8.4, 8.6, 11.2, 5.8);
      ctx.stroke();
    }
  }

  ctx.restore();
}

function drawSpinPose(ctx: CanvasRenderingContext2D, spinProgress: number) {
  const cy = -34;
  const angle = spinProgress * Math.PI * 4;

  ctx.strokeStyle = 'rgba(147, 197, 253, 0.75)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, cy, 24, angle, angle + Math.PI * 1.45);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, cy, 20, angle + 1.2, angle + Math.PI * 2.1);
  ctx.stroke();

  ctx.save();
  ctx.translate(0, cy);
  ctx.rotate(angle);

  const grad = ctx.createRadialGradient(-3, -3, 2, 0, 0, 16);
  grad.addColorStop(0, '#60a5fa');
  grad.addColorStop(0.55, '#2563eb');
  grad.addColorStop(1, '#1d4ed8');
  ctx.fillStyle = grad;
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(0, 0, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, -10, 8.5, 0, Math.PI * 2);
  ctx.fillStyle = '#f0b68a';
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(0, -13.5, 8.5, 4.8, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#14192e';
  ctx.fill();
  ctx.stroke();

  drawSneaker(ctx, 8, 9, 0.7);
  drawSneaker(ctx, -6, 11, 1.4);
  ctx.restore();
}

function drawDizzyPose(ctx: CanvasRenderingContext2D, elapsed: number) {
  drawCapsule(ctx, 2, -9, 17, -6, 7.5, '#1e293b');
  drawCapsule(ctx, 0, -7, 13, -3.5, 7.5, '#334155');
  drawSneaker(ctx, 21, -6, -0.35);
  drawSneaker(ctx, 16, -2.5, -0.2);

  drawCapsule(ctx, -6, -20, -13, -6, 6.2, '#1d4ed8');
  ctx.beginPath();
  ctx.arc(-13, -4.5, 3.6, 0, Math.PI * 2);
  ctx.fillStyle = '#f0b68a';
  ctx.fill();
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 2;
  ctx.stroke();

  const hoodieGrad = ctx.createLinearGradient(-8, -32, 10, -8);
  hoodieGrad.addColorStop(0, '#3b82f6');
  hoodieGrad.addColorStop(1, '#1d4ed8');
  drawRoundedBox(ctx, -10, -30, 20, 22, 8, hoodieGrad, OUTLINE, 2.2);

  drawCapsule(ctx, 4, -22, 9, -11, 6.2, '#3b82f6');
  ctx.beginPath();
  ctx.arc(9.5, -9.5, 3.5, 0, Math.PI * 2);
  ctx.fillStyle = '#f0b68a';
  ctx.fill();
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 1.9;
  ctx.stroke();

  const headTilt = Math.sin(elapsed * 4.5) * 1.4;
  drawChibiHead(ctx, 2 + headTilt, -41, 'dizzy', elapsed, 0);

  for (let i = 0; i < 3; i++) {
    const a = elapsed * 3.8 + (i * Math.PI * 2) / 3;
    const sx = 2 + Math.cos(a) * 16;
    const sy = -60 + Math.sin(a) * 4.8;
    ctx.fillStyle = '#fde047';
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 1.4;
    drawStarShape(ctx, sx, sy, 4, 4.8, 2);
    ctx.fill();
    ctx.stroke();
  }
}

export function drawVectorRunner(ctx: CanvasRenderingContext2D, state: RunnerRenderState) {
  const { x, y, mode, elapsed, runPhase, spinProgress, speedRatio } = state;

  ctx.save();
  ctx.translate(x, y);

  if (mode === 'spin') {
    drawSpinPose(ctx, spinProgress);
    ctx.restore();
    return;
  }

  if (mode === 'dizzy') {
    drawDizzyPose(ctx, elapsed);
    ctx.restore();
    return;
  }

  let bobY = 0;
  let leanRad = 0;
  let squashX = 1;
  let squashY = 1;

  let bKnee: [number, number] = [-2, 10];
  let bFoot: [number, number] = [-4, 19];
  let fKnee: [number, number] = [2, 10];
  let fFoot: [number, number] = [4, 19];
  let bFootAngle = 0;
  let fFootAngle = 0;

  let bElbow: [number, number] = [-4, 7];
  let bHand: [number, number] = [-5, 13];
  let fElbow: [number, number] = [4, 7];
  let fHand: [number, number] = [5, 13];
  let expression: HeadExpression = 'idle';

  if (mode === 'idle') {
    bobY = Math.sin(elapsed * 3.2) * 1.4;
    const waveAmt = Math.sin(elapsed * 5.2);
    fElbow = [9, -1];
    fHand = [15 + waveAmt * 2.5, -10 + Math.abs(waveAmt) * 1.5];
  } else if (mode === 'run') {
    const s = Math.sin(runPhase);
    const c = Math.cos(runPhase);
    const stride = 1 + speedRatio * 0.28;
    bobY = -Math.abs(s) * (3.2 + speedRatio * 1.5);
    leanRad = 0.08 + speedRatio * 0.14;

    const fSwing = s * 11.5 * stride;
    const fLift = Math.max(0, -c) * 8.5;
    fKnee = [fSwing * 0.65 + 2, 9 - fLift * 0.45];
    fFoot = [fSwing, 19 - fLift];
    fFootAngle = -c * 0.25;

    const bSwing = -s * 11.5 * stride;
    const bLift = Math.max(0, c) * 8.5;
    bKnee = [bSwing * 0.65 + 2, 9 - bLift * 0.45];
    bFoot = [bSwing, 19 - bLift];
    bFootAngle = c * 0.25;

    fElbow = [-s * 7, 6 - Math.abs(s) * 2];
    fHand = [-s * 11 + 3, 10 - s * 4];
    bElbow = [s * 7, 6 - Math.abs(s) * 2];
    bHand = [s * 11 + 3, 10 + s * 4];
    expression = 'run';
  } else if (mode === 'jump') {
    bobY = -3;
    leanRad = 0.06;
    squashX = 0.94;
    squashY = 1.07;
    fKnee = [9, 3];
    fFoot = [11, 13];
    fFootAngle = 0.2;
    bKnee = [-7, 7];
    bFoot = [-13, 13];
    bFootAngle = 0.45;
    fElbow = [7, -2];
    fHand = [13, -11];
    bElbow = [-8, 1];
    bHand = [-14, -5];
    expression = 'jump';
  } else if (mode === 'fall') {
    bobY = -2;
    leanRad = -0.04;
    fKnee = [6, 7];
    fFoot = [9, 17];
    fFootAngle = 0.25;
    bKnee = [-6, 8];
    bFoot = [-9, 17];
    bFootAngle = -0.15;
    fElbow = [9, -2];
    fHand = [15, -9];
    bElbow = [-9, -2];
    bHand = [-15, -9];
    expression = 'fall';
  } else if (mode === 'land') {
    bobY = 3;
    squashX = 1.12;
    squashY = 0.88;
    fKnee = [7, 6];
    fFoot = [8, 16];
    bKnee = [-7, 6];
    bFoot = [-8, 16];
    fElbow = [8, 4];
    fHand = [13, 8];
    bElbow = [-8, 4];
    bHand = [-13, 8];
    expression = 'run';
  } else if (mode === 'cheer') {
    const hop = Math.abs(Math.sin(elapsed * 7.5));
    bobY = -hop * 9;
    fKnee = [4 + hop * 3, 8 - hop * 2];
    fFoot = [5 + hop * 4, 18 - hop * 3];
    bKnee = [-4 - hop * 3, 8 - hop * 2];
    bFoot = [-5 - hop * 4, 18 - hop * 3];
    fElbow = [9, -5];
    fHand = [14, -16];
    bElbow = [-9, -5];
    bHand = [-14, -16];
    expression = 'cheer';
  }

  ctx.translate(0, bobY);
  ctx.scale(squashX, squashY);
  ctx.rotate(leanRad);

  const hipY = -22;
  const torsoTop = -42;
  const shoulderY = -37;

  // Back arm
  drawCapsule(ctx, -4, shoulderY, -4 + bElbow[0], shoulderY + bElbow[1], 6.4, '#1d4ed8');
  drawCapsule(ctx, -4 + bElbow[0], shoulderY + bElbow[1], -4 + bHand[0], shoulderY + bHand[1], 5.8, '#1d4ed8');
  ctx.beginPath();
  ctx.arc(-4 + bHand[0], shoulderY + bHand[1], 3.5, 0, Math.PI * 2);
  ctx.fillStyle = '#e5a476';
  ctx.fill();
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Back leg
  drawCapsule(ctx, -2, hipY, -2 + bKnee[0], hipY + bKnee[1], 7.4, '#1e293b');
  drawCapsule(ctx, -2 + bKnee[0], hipY + bKnee[1], -2 + bFoot[0], hipY + bFoot[1], 6.4, '#1e293b');
  drawSneaker(ctx, -2 + bFoot[0], hipY + bFoot[1] + 1, bFootAngle);

  // Front leg
  drawCapsule(ctx, 2, hipY, 2 + fKnee[0], hipY + fKnee[1], 7.6, '#334155');
  drawCapsule(ctx, 2 + fKnee[0], hipY + fKnee[1], 2 + fFoot[0], hipY + fFoot[1], 6.6, '#334155');
  drawSneaker(ctx, 2 + fFoot[0], hipY + fFoot[1] + 1, fFootAngle);

  // Puffy hood behind neck
  const hoodFlap = Math.sin(elapsed * 14) * speedRatio * 2;
  ctx.beginPath();
  ctx.ellipse(-9 - speedRatio * 2, torsoTop + 3 + hoodFlap, 7.2, 5.2, -0.35, 0, Math.PI * 2);
  ctx.fillStyle = '#1d4ed8';
  ctx.fill();
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 2.2;
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(-8 - speedRatio * 1.5, torsoTop + 2.5 + hoodFlap, 4.5, 3, -0.35, 0, Math.PI * 2);
  ctx.fillStyle = '#60a5fa';
  ctx.fill();

  // Hoodie torso
  const torsoGrad = ctx.createLinearGradient(-10, torsoTop, 11, hipY + 2);
  torsoGrad.addColorStop(0, '#60a5fa');
  torsoGrad.addColorStop(0.45, '#3b82f6');
  torsoGrad.addColorStop(1, '#1d4ed8');
  drawRoundedBox(ctx, -9.5, torsoTop, 20, 22, 8, torsoGrad, OUTLINE, 2.2);

  ctx.fillStyle = '#1e40af';
  ctx.beginPath();
  ctx.roundRect(-8.5, hipY - 3.5, 18, 3.8, 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(147, 197, 253, 0.35)';
  ctx.beginPath();
  ctx.roundRect(1, hipY - 10, 7.5, 5.5, 2.2);
  ctx.fill();

  ctx.strokeStyle = '#f8fafc';
  ctx.lineWidth = 1.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(4.5, torsoTop + 2);
  ctx.lineTo(4.5 + speedRatio * 1.5, torsoTop + 8);
  ctx.moveTo(7.2, torsoTop + 2);
  ctx.lineTo(7.2 + speedRatio * 1.5, torsoTop + 7.2);
  ctx.stroke();

  // Head
  drawChibiHead(ctx, 1.5, torsoTop - 12.5, expression, elapsed, speedRatio);

  // Front arm
  drawCapsule(ctx, 3, shoulderY + 1, 3 + fElbow[0], shoulderY + 1 + fElbow[1], 6.6, '#3b82f6');
  drawCapsule(ctx, 3 + fElbow[0], shoulderY + 1 + fElbow[1], 3 + fHand[0], shoulderY + 1 + fHand[1], 6.0, '#3b82f6');
  ctx.beginPath();
  ctx.arc(3 + fHand[0], shoulderY + 1 + fHand[1], 3.7, 0, Math.PI * 2);
  ctx.fillStyle = '#f0b68a';
  ctx.fill();
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 1.9;
  ctx.stroke();

  ctx.restore();
}
