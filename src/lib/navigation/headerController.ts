import { SITE_URL, SLUG_TO_TAB, TAB_META, TAB_TO_SLUG } from '../../data/siteMeta';

const DESKTOP_ACTIVE_CLASS =
  'tab-btn px-2.5 py-1.5 rounded-md font-semibold transition-colors text-[var(--accent-text)] bg-[var(--accent-soft)] border border-[var(--accent-border)] cursor-pointer whitespace-nowrap text-xs';
const DESKTOP_INACTIVE_CLASS =
  'tab-btn px-2.5 py-1.5 rounded-md font-medium transition-colors text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)] border border-transparent cursor-pointer whitespace-nowrap text-xs';

const MOBILE_ACTIVE_CLASS =
  'mobile-tab-btn shrink-0 px-3 py-1.5 text-center rounded-md font-semibold transition-colors text-[var(--accent-text)] bg-[var(--accent-soft)] border border-[var(--accent-border)] cursor-pointer text-xs whitespace-nowrap';
const MOBILE_INACTIVE_CLASS =
  'mobile-tab-btn shrink-0 px-3 py-1.5 text-center rounded-md font-medium transition-colors text-[var(--text-secondary)] hover:bg-[var(--bg-card-hover)] hover:text-[var(--text-primary)] border border-transparent cursor-pointer text-xs whitespace-nowrap';

function initThemeToggle() {
  const darkIcon = document.getElementById('theme-toggle-dark-icon');
  const lightIcon = document.getElementById('theme-toggle-light-icon');
  const toggleBtn = document.getElementById('theme-toggle');
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');

  const applyTheme = (isDark: boolean, persist: boolean) => {
    document.documentElement.classList.toggle('dark', isDark);
    lightIcon?.classList.toggle('hidden', !isDark);
    darkIcon?.classList.toggle('hidden', isDark);
    themeColorMeta?.setAttribute('content', isDark ? '#111317' : '#fafafa');
    if (persist) {
      try {
        localStorage.setItem('color-theme', isDark ? 'dark' : 'light');
      } catch {
        // Ignore storage restrictions
      }
    }
  };

  let initialDark = false;
  try {
    const stored = localStorage.getItem('color-theme');
    initialDark = stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  } catch {
    initialDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  }
  applyTheme(initialDark, false);

  toggleBtn?.addEventListener('click', () => {
    applyTheme(!document.documentElement.classList.contains('dark'), true);
  });
}

function initTabNavigation() {
  const desktopTabBtns = document.querySelectorAll<HTMLElement>('.tab-btn');
  const mobileTabBtns = document.querySelectorAll<HTMLElement>('.mobile-tab-btn');
  const allTabBtns = document.querySelectorAll<HTMLElement>('.tab-btn, .mobile-tab-btn');
  const tabContents = document.querySelectorAll<HTMLElement>('.tab-content');

  function activateTab(targetId: string, updateUrl = true, pushState = true) {
    if (!targetId || !document.getElementById(targetId)) return;

    desktopTabBtns.forEach((btn) => {
      const isTarget = btn.getAttribute('data-tab-target') === targetId;
      btn.className = isTarget ? DESKTOP_ACTIVE_CLASS : DESKTOP_INACTIVE_CLASS;
      if (isTarget) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });

    mobileTabBtns.forEach((btn) => {
      const isTarget = btn.getAttribute('data-tab-target') === targetId;
      btn.className = isTarget ? MOBILE_ACTIVE_CLASS : MOBILE_INACTIVE_CLASS;
      if (isTarget) {
        btn.setAttribute('aria-current', 'page');
        btn.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'auto' });
      } else {
        btn.removeAttribute('aria-current');
      }
    });

    tabContents.forEach((content) => {
      const isTarget = content.id === targetId;
      content.classList.toggle('hidden', !isTarget);
      content.classList.toggle('animate-fadeIn', isTarget);
    });

    const meta = TAB_META[targetId] || TAB_META['overview-tab'];
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);

    const slug = TAB_TO_SLUG[targetId] ?? '';
    const newPath = slug ? `/${slug}/` : '/';
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', `${SITE_URL}${newPath}`);

    if (updateUrl) {
      const currentPath = window.location.pathname.replace(/\/$/, '') || '/';
      const targetCleanPath = newPath.replace(/\/$/, '') || '/';
      if (currentPath !== targetCleanPath || window.location.hash) {
        if (pushState) history.pushState({ targetId }, '', newPath);
        else history.replaceState({ targetId }, '', newPath);
        window.dispatchEvent(
          new CustomEvent('portfolio:tabchange', {
            detail: { path: newPath, title: meta.title },
          })
        );
      }
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  allTabBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      const targetId = btn.getAttribute('data-tab-target');
      if (targetId && document.getElementById(targetId)) {
        e.preventDefault();
        activateTab(targetId, true, true);
      }
    });
  });

  window.addEventListener('popstate', (e) => {
    if (e.state?.targetId) {
      activateTab(e.state.targetId, false);
      return;
    }
    const cleanPath = window.location.pathname.replace(/^\/|\/$/g, '');
    activateTab(SLUG_TO_TAB[cleanPath] || 'overview-tab', false);
  });

  window.addEventListener('load', () => {
    if (window.location.hash) {
      const rawHash = window.location.hash.replace('#', '');
      const mappedTab = SLUG_TO_TAB[rawHash] || `${rawHash}-tab`;
      if (document.getElementById(mappedTab)) {
        activateTab(mappedTab, true, false);
        return;
      }
    }
    const cleanPath = window.location.pathname.replace(/^\/|\/$/g, '');
    if (cleanPath && SLUG_TO_TAB[cleanPath]) {
      const targetId = SLUG_TO_TAB[cleanPath];
      if (document.getElementById(targetId)) {
        activateTab(targetId, false);
      }
    }
  });
}

export function initHeaderController() {
  initThemeToggle();
  initTabNavigation();
}
