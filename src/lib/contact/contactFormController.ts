const STORAGE_KEY_LAST = 'portfolio_contact_last_ts';
const STORAGE_KEY_COUNT = 'portfolio_contact_count';
const MIN_SUBMIT_SECONDS = 2.5;
const COOLDOWN_MS = 60_000;
const DAILY_LIMIT = 5;

const SENDING_SPINNER_HTML = `
  <svg class="animate-spin w-4 h-4 mr-2" viewBox="0 0 24 24" fill="none">
    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
  <span>SENDING MESSAGE...</span>
`;

type StatusKind = 'success' | 'error' | 'warning';

export function initContactFormController() {
  const directForm = document.getElementById('direct-contact-form') as HTMLFormElement | null;
  const directStatus = document.getElementById('direct-status-msg');
  const directSubmitBtn = document.getElementById('direct-submit-btn');
  const honeyField = document.getElementById('direct-honey') as HTMLInputElement | null;
  const messageInput = document.getElementById('direct-message') as HTMLTextAreaElement | null;
  const charCounter = document.getElementById('char-counter');

  if (!directForm || !directStatus || !directSubmitBtn || !messageInput) return;

  const formRenderTime = Date.now();

  messageInput.addEventListener('input', () => {
    if (charCounter) charCounter.textContent = `${messageInput.value.length} / 3000`;
  });

  const showStatus = (type: StatusKind, html: string) => {
    directStatus.className = 'p-4 rounded-xl text-xs font-bold border font-mono transition-colors';
    if (type === 'success') {
      directStatus.classList.add('bg-emerald-500/15', 'text-emerald-800', 'dark:text-emerald-300', 'border-emerald-500/40');
    } else if (type === 'warning') {
      directStatus.classList.add('bg-amber-500/15', 'text-amber-800', 'dark:text-amber-300', 'border-amber-500/40');
    } else {
      directStatus.classList.add('bg-red-500/15', 'text-red-800', 'dark:text-red-300', 'border-red-500/40');
    }
    directStatus.innerHTML = html;
    directStatus.classList.remove('hidden');
  };

  directForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // 1. Anti-bot honeypot check
    if (honeyField && honeyField.value.trim() !== '') {
      showStatus('success', '✓ Message received.');
      directForm.reset();
      return;
    }

    // 2. Anti-bot minimum fill-time check
    if ((Date.now() - formRenderTime) / 1000 < MIN_SUBMIT_SECONDS) {
      showStatus('warning', '⚠ Submission received unusually fast. Please review your message and submit again.');
      return;
    }

    // 3. Client-side rate limit (1 per 60s, max 5/day)
    const now = Date.now();
    let lastSent = 0;
    try {
      lastSent = Number(localStorage.getItem(STORAGE_KEY_LAST) || 0);
    } catch {
      lastSent = 0;
    }
    const cooldownRemaining = Math.ceil((COOLDOWN_MS - (now - lastSent)) / 1000);
    if (now - lastSent < COOLDOWN_MS && cooldownRemaining > 0) {
      showStatus(
        'warning',
        `⚠ Rate limit active. Please wait ${cooldownRemaining}s before sending another message, or reach out on <a href="https://wa.me/8801721915013" class="underline font-bold" target="_blank" rel="noopener noreferrer">WhatsApp</a>.`
      );
      return;
    }

    const todayStr = new Date().toISOString().slice(0, 10);
    let countData = { date: '', count: 0 };
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY_COUNT) || '{"date":"","count":0}');
      if (parsed && typeof parsed.date === 'string' && typeof parsed.count === 'number') {
        countData = parsed;
      }
    } catch {
      countData = { date: '', count: 0 };
    }
    if (countData.date === todayStr && countData.count >= DAILY_LIMIT) {
      showStatus(
        'warning',
        '⚠ Daily inquiry limit reached. Please contact directly via email (<a href="mailto:contact@moniruz.dev" class="underline font-bold">contact@moniruz.dev</a>) or <a href="https://wa.me/8801721915013" class="underline font-bold" target="_blank" rel="noopener noreferrer">WhatsApp</a>.'
      );
      return;
    }

    // 4. Field extraction & validation
    const nameInput = document.getElementById('direct-name') as HTMLInputElement | null;
    const emailInput = document.getElementById('direct-email') as HTMLInputElement | null;
    const topicInput = document.getElementById('direct-topic') as HTMLSelectElement | null;

    const name = nameInput?.value.trim() ?? '';
    const email = emailInput?.value.trim() ?? '';
    const scope = topicInput?.value ?? 'General Technical Inquiry';
    const message = messageInput.value.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showStatus('error', '⚠ Please provide a valid email address.');
      return;
    }
    if (message.length < 15) {
      showStatus('error', '⚠ Please provide at least 15 characters in your message to help understand your requirements.');
      return;
    }

    // 5. Submit with loading state
    directSubmitBtn.setAttribute('disabled', 'true');
    const originalBtnContent = directSubmitBtn.innerHTML;
    directSubmitBtn.innerHTML = SENDING_SPINNER_HTML;

    try {
      const response = await fetch('https://formsubmit.co/ajax/contact@moniruz.dev', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name,
          email,
          engagement_scope: scope,
          message,
          _subject: `[Portfolio Inquiry] ${scope} - ${name}`,
          _template: 'table',
          _captcha: 'false',
        }),
      });
      const result = await response.json();

      if (response.ok && (result.success === 'true' || result.success === true)) {
        showStatus('success', '✓ Message sent to Md Moniruzzaman! You will receive a response within 24 hours.');
        try {
          localStorage.setItem(STORAGE_KEY_LAST, String(Date.now()));
          const newCount = (countData.date === todayStr ? countData.count : 0) + 1;
          localStorage.setItem(STORAGE_KEY_COUNT, JSON.stringify({ date: todayStr, count: newCount }));
        } catch {
          // Ignore storage restrictions
        }
        directForm.reset();
        if (charCounter) charCounter.textContent = '0 / 3000';
      } else {
        throw new Error(result.message || 'Dispatch service temporarily unavailable.');
      }
    } catch {
      const mailtoUrl = `mailto:contact@moniruz.dev?subject=${encodeURIComponent('[Inquiry] ' + scope)}&body=${encodeURIComponent('From: ' + name + ' (' + email + ')\n\n' + message)}`;
      showStatus(
        'error',
        `⚠ Network dispatch timeout. Please <a href="${mailtoUrl}" class="underline font-bold text-red-900 dark:text-white">send via your email client directly</a> or message via <a href="https://wa.me/8801721915013" class="underline font-bold text-red-900 dark:text-white" target="_blank" rel="noopener noreferrer">WhatsApp (+8801721915013)</a>.`
      );
    } finally {
      directSubmitBtn.removeAttribute('disabled');
      directSubmitBtn.innerHTML = originalBtnContent;
    }
  });
}
