import { BEST_SCORE_STORAGE_KEY } from '../config/constants';
import { SKILL_MAP } from '../config/skills';
import type { GameHudState, RunSummary, SkillDefinition } from '../core/types';
import { DhakaRunnerEngine } from '../engine';

export function mountNotFoundGame(): () => void {
  const canvas = document.getElementById('game404-canvas') as HTMLCanvasElement | null;
  if (!canvas) return () => {};

  const heartsContainer = document.getElementById('game404-hearts');
  const heartNodes = heartsContainer ? Array.from(heartsContainer.querySelectorAll('.heart-icon')) : [];
  const hudSkills = document.getElementById('game404-hud-skills');
  const hudScore = document.getElementById('game404-hud-score');
  const speedPill = document.getElementById('game404-speed-pill');
  const hudSpeed = document.getElementById('game404-hud-speed');
  const muteBtn = document.getElementById('game404-mute-btn');
  const iconSoundOn = document.getElementById('game404-icon-sound-on');
  const iconSoundOff = document.getElementById('game404-icon-sound-off');

  const startOverlay = document.getElementById('game404-start-overlay');
  const startBtn = document.getElementById('game404-start-btn');
  const endOverlay = document.getElementById('game404-end-overlay');
  const endBadge = document.getElementById('game404-end-badge');
  const endTitle = document.getElementById('game404-end-title');
  const endSubtitle = document.getElementById('game404-end-subtitle');
  const retryBtn = document.getElementById('game404-retry-btn');

  const toastEl = document.getElementById('game404-toast');
  const toastDot = document.getElementById('game404-toast-dot');
  const toastTitle = document.getElementById('game404-toast-title');
  const toastTagline = document.getElementById('game404-toast-tagline');

  const summaryCard = document.getElementById('game404-summary-card');
  const summaryTotal = document.getElementById('game404-summary-total');
  const bestBadge = document.getElementById('game404-best-badge');
  const breakSkills = document.getElementById('game404-break-skills');
  const breakGate = document.getElementById('game404-break-gate');
  const breakLives = document.getElementById('game404-break-lives');
  const collectedList = document.getElementById('game404-collected-list');

  let currentPhase: GameHudState['phase'] = 'idle';
  let toastTimer: number | null = null;

  function syncMuteUi(muted: boolean) {
    iconSoundOn?.classList.toggle('hidden', muted);
    iconSoundOff?.classList.toggle('hidden', !muted);
    muteBtn?.setAttribute('aria-pressed', muted ? 'true' : 'false');
  }

  function showToast(skill: SkillDefinition) {
    if (!toastEl || !toastTitle || !toastTagline || !toastDot) return;
    toastDot.style.backgroundColor = skill.color;
    toastTitle.textContent = skill.unlockTitle;
    toastTagline.textContent = skill.tagline;

    toastEl.classList.remove('opacity-0', 'translate-y-3');
    toastEl.classList.add('opacity-100', 'translate-y-0');

    if (toastTimer !== null) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove('opacity-100', 'translate-y-0');
      toastEl.classList.add('opacity-0', 'translate-y-3');
    }, 2100);
  }

  function renderHud(hud: GameHudState) {
    currentPhase = hud.phase;
    heartNodes.forEach((node, idx) => {
      node.classList.toggle('heart-lost', idx >= hud.lives);
    });
    if (hudSkills) {
      hudSkills.textContent = `${hud.skillsCount} ${hud.skillsCount === 1 ? 'Skill' : 'Skills'}`;
    }
    if (hudScore) {
      hudScore.textContent = hud.score.toLocaleString('en-US');
    }
    if (speedPill && hudSpeed) {
      const showSpeed = hud.phase === 'playing';
      speedPill.classList.toggle('hidden', !showSpeed);
      speedPill.classList.toggle('flex', showSpeed);
      hudSpeed.textContent = `${hud.speedMultiplier.toFixed(1)}x`;
    }
  }

  function renderRunEnd(summary: RunSummary) {
    if (endOverlay && endBadge && endTitle && endSubtitle) {
      endOverlay.classList.remove('hidden');
      if (summary.won) {
        endBadge.textContent = 'Finish Gate Reached!';
        endBadge.className =
          'inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30';
        endTitle.textContent = 'Awesome Run!';
        endSubtitle.textContent = `You crossed the Finish Gate with ${summary.skillsCount} ${summary.skillsCount === 1 ? 'skill' : 'skills'} and scored ${summary.totalScore.toLocaleString('en-US')} points!`;
      } else {
        endBadge.textContent = `Run Ended · ${summary.progressPercent}%`;
        endBadge.className =
          'inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-mono font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30';
        endTitle.textContent = 'Oops, you tripped!';
        endSubtitle.textContent = `You caught ${summary.skillsCount} ${summary.skillsCount === 1 ? 'skill' : 'skills'} and scored ${summary.totalScore.toLocaleString('en-US')} points.`;
      }
    }

    let best = summary.totalScore;
    try {
      const prev = Number(localStorage.getItem(BEST_SCORE_STORAGE_KEY) || '0');
      best = Math.max(prev, summary.totalScore);
      localStorage.setItem(BEST_SCORE_STORAGE_KEY, String(best));
    } catch {
      // Ignore storage errors
    }

    summaryCard?.classList.remove('hidden');
    if (summaryTotal) summaryTotal.textContent = summary.totalScore.toLocaleString('en-US');
    if (bestBadge) {
      bestBadge.classList.remove('hidden');
      bestBadge.textContent =
        summary.totalScore >= best && summary.totalScore > 0
          ? `New Best: ${best.toLocaleString('en-US')}`
          : `Personal Best: ${best.toLocaleString('en-US')}`;
    }
    if (breakSkills) breakSkills.textContent = `+${summary.skillPoints.toLocaleString('en-US')}`;
    if (breakGate) breakGate.textContent = `+${summary.gateBonus.toLocaleString('en-US')}`;
    if (breakLives) breakLives.textContent = `+${summary.lifeBonus.toLocaleString('en-US')}`;

    if (collectedList) {
      collectedList.innerHTML = '';
      if (summary.collectedIds.length === 0) {
        const empty = document.createElement('span');
        empty.className = 'text-xs font-mono text-[var(--text-muted)]';
        empty.textContent = 'No skills caught yet. Try jumping for the floating icons!';
        collectedList.appendChild(empty);
      } else {
        const counts = new Map<string, number>();
        for (const id of summary.collectedIds) {
          counts.set(id, (counts.get(id) ?? 0) + 1);
        }
        for (const [id, count] of counts.entries()) {
          const def = SKILL_MAP[id as keyof typeof SKILL_MAP];
          if (!def) continue;
          const chip = document.createElement('span');
          chip.className =
            'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono font-semibold border border-[var(--border-color)] bg-[var(--bg-main)] text-[var(--text-primary)]';
          const dot = document.createElement('span');
          dot.className = 'w-2 h-2 rounded-full shrink-0';
          dot.style.backgroundColor = def.color;
          const label = document.createElement('span');
          label.textContent = count > 1 ? `${def.label} ×${count}` : def.label;
          chip.appendChild(dot);
          chip.appendChild(label);
          collectedList.appendChild(chip);
        }
      }
    }
  }

  const engine = new DhakaRunnerEngine(canvas, {
    onHudChange: renderHud,
    onSkillCollected: (skill) => showToast(skill),
    onRunEnd: renderRunEnd,
  });

  syncMuteUi(engine.audio.isMuted());

  function beginGame() {
    startOverlay?.classList.add('hidden');
    endOverlay?.classList.add('hidden');
    engine.startRun();
  }

  const onStartClick = (e: Event) => {
    e.stopPropagation();
    beginGame();
  };
  const onMuteClick = (e: Event) => {
    e.stopPropagation();
    syncMuteUi(engine.audio.toggleMute());
  };
  const onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if (currentPhase === 'playing') engine.triggerJump();
    else if (currentPhase === 'idle') beginGame();
  };
  const onKeyDown = (e: KeyboardEvent) => {
    const target = e.target as HTMLElement | null;
    if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
      return;
    }
    if (e.code === 'Space' || e.code === 'ArrowUp') {
      e.preventDefault();
      if (e.repeat) return;
      if (currentPhase === 'playing') engine.triggerJump();
      else beginGame();
    }
  };

  startBtn?.addEventListener('click', onStartClick);
  retryBtn?.addEventListener('click', onStartClick);
  muteBtn?.addEventListener('click', onMuteClick);
  canvas.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('keydown', onKeyDown, { passive: false });

  return () => {
    if (toastTimer !== null) window.clearTimeout(toastTimer);
    startBtn?.removeEventListener('click', onStartClick);
    retryBtn?.removeEventListener('click', onStartClick);
    muteBtn?.removeEventListener('click', onMuteClick);
    canvas.removeEventListener('pointerdown', onPointerDown);
    window.removeEventListener('keydown', onKeyDown);
    engine.destroy();
  };
}
