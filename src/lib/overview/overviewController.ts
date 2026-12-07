export function initOverviewController() {
  // 1. Copy email button
  const copyBtn = document.getElementById('copy-email-btn');
  const emailText = document.getElementById('email-text');
  const emailValue = copyBtn?.getAttribute('data-copy-email');

  if (copyBtn && emailValue) {
    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(emailValue).then(() => {
        if (!emailText) return;
        const originalText = emailText.textContent;
        emailText.textContent = 'COPIED TO CLIPBOARD!';
        emailText.classList.add('text-emerald-700', 'dark:text-emerald-400', 'font-bold');
        window.setTimeout(() => {
          emailText.textContent = originalText;
          emailText.classList.remove('text-emerald-700', 'dark:text-emerald-400', 'font-bold');
        }, 2000);
      });
    });
  }

  // 2. Hero CTA -> Flagship tab switcher
  document.querySelectorAll('[data-tab-trigger="flagship-tab"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const flagshipTabBtn = document.querySelector('[data-tab-target="flagship-tab"]');
      if (flagshipTabBtn instanceof HTMLElement) flagshipTabBtn.click();
    });
  });

  // 3. Direct Consult CTA -> Skills tab + scroll to contact form
  const heroContactBtn = document.getElementById('hero-contact-cta');
  heroContactBtn?.addEventListener('click', () => {
    const skillsTabBtn = document.querySelector('[data-tab-target="skills-tab"]');
    if (skillsTabBtn instanceof HTMLElement) {
      skillsTabBtn.click();
      requestAnimationFrame(() => {
        document.getElementById('contact-form-container')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  });

  // 4. Overview project cards -> Flagship tab + scroll to specific project
  document.querySelectorAll('[data-open-project]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const projectId = btn.getAttribute('data-open-project');
      const flagshipTabBtn = document.querySelector('[data-tab-target="flagship-tab"]');
      if (flagshipTabBtn instanceof HTMLElement) {
        flagshipTabBtn.click();
        if (projectId) {
          requestAnimationFrame(() => {
            document.getElementById(`project-${projectId}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          });
        }
      }
    });
  });
}
