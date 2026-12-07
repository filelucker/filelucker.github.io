import { createRng } from './rng';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
  gravity: number;
  ring?: boolean;
  confetti?: boolean;
  angle?: number;
  vAngle?: number;
}

interface SpeedStreak {
  x: number;
  y: number;
  len: number;
  speed: number;
  alpha: number;
}

const CONFETTI_COLORS = ['#fde047', '#34d399', '#38bdf8', '#fb7185', '#c084fc', '#fb923c'];

export class ParticleSystem {
  private particles: Particle[] = [];
  private speedStreaks: SpeedStreak[] = [];

  constructor() {
    const rng = createRng(77331);
    for (let i = 0; i < 16; i++) {
      this.speedStreaks.push({
        x: rng() * 1000,
        y: 45 + rng() * 290,
        len: 42 + rng() * 78,
        speed: 1.2 + rng() * 0.8,
        alpha: 0.14 + rng() * 0.22,
      });
    }
  }

  clear() {
    this.particles = [];
  }

  spawnDust(x: number, y: number, count: number, speedRatio: number) {
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: x + (Math.random() - 0.5) * 10,
        y: y - Math.random() * 4,
        vx: -55 - Math.random() * 85 - speedRatio * 90,
        vy: -18 - Math.random() * 42,
        size: 2.4 + Math.random() * 2.2,
        color: '#94a3b8',
        life: 0.26 + Math.random() * 0.16,
        maxLife: 0.42,
        gravity: 140,
      });
    }
  }

  spawnDoubleJumpBurst(x: number, y: number) {
    this.particles.push({
      x,
      y: y - 12,
      vx: 0,
      vy: 0,
      size: 10,
      color: '#f8fafc',
      life: 0.28,
      maxLife: 0.28,
      gravity: 0,
      ring: true,
    });
    for (let i = 0; i < 10; i++) {
      const ang = (i / 10) * Math.PI * 2;
      this.particles.push({
        x,
        y: y - 18,
        vx: Math.cos(ang) * 120,
        vy: Math.sin(ang) * 78,
        size: 3.2,
        color: i % 2 === 0 ? '#ffffff' : '#93c5fd',
        life: 0.3,
        maxLife: 0.3,
        gravity: 220,
      });
    }
  }

  spawnSplash(x: number, y: number) {
    for (let i = 0; i < 12; i++) {
      this.particles.push({
        x: x + (Math.random() - 0.5) * 18,
        y,
        vx: -80 + Math.random() * 160,
        vy: -95 - Math.random() * 135,
        size: 2.5 + Math.random() * 1.8,
        color: i % 2 === 0 ? '#60a5fa' : '#bae6fd',
        life: 0.36 + Math.random() * 0.16,
        maxLife: 0.52,
        gravity: 560,
      });
    }
  }

  spawnBurst(x: number, y: number, color: string, count: number) {
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2 + Math.random() * 0.3;
      const spd = 70 + Math.random() * 115;
      this.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 35,
        size: 2.6 + Math.random() * 2.2,
        color: i % 3 === 0 ? '#ffffff' : color,
        life: 0.42 + Math.random() * 0.18,
        maxLife: 0.6,
        gravity: 250,
      });
    }
  }

  spawnConfetti(x: number, y: number, count: number) {
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: x + (Math.random() - 0.5) * 70,
        y: y + (Math.random() - 0.5) * 20,
        vx: (Math.random() - 0.5) * 270,
        vy: -145 - Math.random() * 200,
        size: 5 + Math.random() * 3.5,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        life: 1.2 + Math.random() * 0.75,
        maxLife: 1.95,
        gravity: 340,
        confetti: true,
        angle: Math.random() * Math.PI * 2,
        vAngle: (Math.random() - 0.5) * 10,
      });
    }
  }

  update(dt: number, isPlaying: boolean, speed: number, speedRatio: number, viewW: number) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
        continue;
      }
      if (p.ring) {
        p.size += dt * 105;
      } else {
        p.vy += p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.confetti && p.angle !== undefined && p.vAngle !== undefined) {
          p.angle += p.vAngle * dt;
        }
      }
    }

    if (isPlaying && speedRatio > 0.18) {
      for (const s of this.speedStreaks) {
        s.x -= speed * s.speed * 1.45 * dt;
        if (s.x + s.len < -20) {
          s.x = viewW + 40 + Math.random() * 240;
          s.y = 40 + Math.random() * 290;
        }
      }
    }
  }

  renderParticles(ctx: CanvasRenderingContext2D) {
    for (const p of this.particles) {
      const alpha = Math.max(0, p.life / p.maxLife);
      ctx.globalAlpha = alpha;
      if (p.ring) {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, p.size, p.size * 0.45, 0, 0, Math.PI * 2);
        ctx.stroke();
      } else if (p.confetti) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle ?? 0);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.roundRect(-p.size / 2, -p.size * 0.3, p.size, p.size * 0.6, 1.5);
        ctx.fill();
        ctx.restore();
      } else {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }

  renderSpeedStreaks(ctx: CanvasRenderingContext2D, isPlaying: boolean, speedRatio: number) {
    if (!isPlaying || speedRatio < 0.2) return;
    const intensity = (speedRatio - 0.2) / 0.8;
    ctx.save();
    ctx.lineCap = 'round';
    for (const s of this.speedStreaks) {
      const grad = ctx.createLinearGradient(s.x, s.y, s.x + s.len, s.y);
      grad.addColorStop(0, `rgba(224, 242, 254, ${(s.alpha * intensity).toFixed(3)})`);
      grad.addColorStop(1, 'rgba(224, 242, 254, 0)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(s.x + s.len, s.y);
      ctx.stroke();
    }
    ctx.restore();
  }
}
