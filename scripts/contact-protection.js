(function () {
  const form = document.getElementById('contactForm');
  if (!form) return;
  let scriptReady;
  let widget;
  let container;
  let cancelPending;
  let generation = 0;
  const unavailable = 'The security check could not load. Please try again or email mail@adamj.link.';
  const cancelled = () => new DOMException('Connection reset', 'AbortError');

  function loadScript() {
    if (window.turnstile) return Promise.resolve();
    if (scriptReady) return scriptReady;
    scriptReady = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      const timer = setTimeout(() => fail(), 20000);
      function fail() {
        clearTimeout(timer);
        script.remove();
        scriptReady = undefined;
        reject(new Error(unavailable));
      }
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.onload = () => { clearTimeout(timer); window.turnstile ? resolve() : fail(); };
      script.onerror = fail;
      document.head.appendChild(script);
    });
    return scriptReady;
  }

  function reset() {
    generation++;
    cancelPending?.(cancelled());
    cancelPending = undefined;
    try { if (widget !== undefined) window.turnstile?.remove(widget); }
    catch { /* Still remove the host and revoke the pending attempt. */ }
    widget = undefined;
    container?.remove();
    container = undefined;
  }

  async function getToken(onStatus = () => {}) {
    reset();
    const current = generation;
    let response, config;
    try {
      response = await fetch('/api/contact-config', { cache: 'no-store', signal: AbortSignal.timeout(10000) });
      config = await response.json();
    } catch { throw generation !== current ? cancelled() : new Error(unavailable); }
    if (!response.ok || typeof config?.sitekey !== 'string' || !config.sitekey) throw new Error(config?.error || unavailable);
    if (generation !== current) throw cancelled();
    await loadScript();
    if (generation !== current) throw cancelled();
    container = document.createElement('div');
    container.className = 'contact-security';
    container.setAttribute('aria-label', 'Additional security check');
    const insertionPoint = form.querySelector('.contact-submit-row') || form.querySelector('button[type="submit"]');
    insertionPoint.before(container);

    return new Promise((resolve, reject) => {
      let settled = false;
      const timer = setTimeout(() => finish(new Error('The security check timed out. Please try sending again.')), 120000);
      function finish(error, token) {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        cancelPending = undefined;
        error ? reject(error) : resolve(token);
      }
      cancelPending = error => finish(error);
      try {
        widget = window.turnstile.render(container, {
          sitekey: config.sitekey, action: 'contact', execution: 'execute', appearance: 'interaction-only',
          theme: document.documentElement.classList.contains('dark') ? 'dark' : 'light',
          size: form.clientWidth < 340 ? 'compact' : 'flexible', 'response-field': false, retry: 'never',
          'refresh-expired': 'never', 'refresh-timeout': 'never',
          callback: token => typeof token === 'string' && token ? finish(null, token) : finish(new Error(unavailable)),
          'error-callback': () => { finish(new Error(unavailable)); return true; },
          'expired-callback': () => finish(new Error('The security check expired. Please try sending again.')),
          'timeout-callback': () => finish(new Error('The security check timed out. Please try sending again.')),
          'before-interactive-callback': () => {
            if (generation !== current) return;
            container.classList.add('is-interactive');
            onStatus('Please complete the additional security check.');
          }
        });
        window.turnstile.execute(widget);
      } catch { finish(new Error(unavailable)); }
    });
  }
  window.contactProtection = { getToken, reset };
})();
