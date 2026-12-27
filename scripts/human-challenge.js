(function () {
  const mount = document.getElementById('hcMount');
  if (!mount) return;
  const instruction = mount.dataset.instruction || 'Drag You to Adam, or tap each point.';

  // The circuit is the interaction layer; /api/contact verifies Turnstile.
  const layouts = [[52, 80, 36], [80, 52, 96], [66, 66, 36]];
  let previousLayout = -1;
  let controller;

  function render(announceReset = false) {
    controller?.abort();
    controller = new AbortController();
    const { signal } = controller;
    const options = layouts.map((_, i) => i).filter(i => i !== previousLayout);
    previousLayout = options[Math.floor(Math.random() * options.length)];
    const [sy, ey, bend] = layouts[previousLayout];
    const route = `M64 ${sy} H120 L148 ${bend} H252 L280 ${ey} H336`;
    let armed = false;
    let solved = false;
    let pointer = null;
    let dragged = false;
    let suppressClick = false;
    mount.dataset.solved = '';
    mount.innerHTML = `
      <section class="make-contact" data-state="idle" aria-labelledby="mc-title">
        <header class="mc-head">
          <div><p class="mc-kicker">Human connection</p><h3 id="mc-title">Make contact<span aria-hidden="true">.</span></h3></div>
          <button id="hcRefresh" class="mc-reset" type="button" aria-label="Reset connection" title="Reset connection"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M20 7v5h-5M19.5 12a7.5 7.5 0 1 0-2.2 5.3"/></svg></button>
        </header>
        <div class="mc-board" role="group" aria-label="Connect your point to Adam" aria-describedby="hcStatus">
          <svg class="mc-circuit" viewBox="0 0 400 132" preserveAspectRatio="none" fill="none" aria-hidden="true">
            <path class="mc-spur" d="M0 ${sy} H64 M336 ${ey} H400 M24 114 H90 L108 96 M294 20 H360 L380 40"/>
            <path class="mc-track" d="${route}" pathLength="100"/>
            <path class="mc-gap" d="M194 ${bend + 5} l5 -10 m4 10 l5 -10"/>
            <path class="mc-wire" d="${route}"/>
            <path class="mc-connected-line" d="${route}"/>
            <path class="mc-pulse" d="${route}" pathLength="1"/>
          </svg>
          <button class="mc-point mc-you" type="button" style="--point-x:16%;--point-y:${sy / 132 * 100}%" aria-label="Your point. Select to start the connection." aria-pressed="false"><span class="mc-point-ring" aria-hidden="true"><span></span></span><span class="mc-point-label">You</span></button>
          <button class="mc-point mc-adam" type="button" style="--point-x:84%;--point-y:${ey / 132 * 100}%" aria-label="Adam’s point. Select after your point to connect." aria-pressed="false"><span class="mc-point-ring" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 20 20" fill="none"><path d="m5 10 3.5 3.5L15 7" stroke="currentColor" stroke-width="1.6"/></svg><span></span></span><span class="mc-point-label">Adam</span></button>
        </div>
        <footer class="mc-foot"><span class="mc-indicator" aria-hidden="true"></span><p id="hcStatus" role="status" aria-live="polite" aria-atomic="true"></p><span class="mc-state" aria-hidden="true">Open circuit</span></footer>
      </section>`;

    const panel = mount.querySelector('.make-contact');
    const board = mount.querySelector('.mc-board');
    const start = mount.querySelector('.mc-you');
    const end = mount.querySelector('.mc-adam');
    const wire = mount.querySelector('.mc-wire');
    const status = mount.querySelector('#hcStatus');
    status.textContent = instruction;
    const stateLabel = mount.querySelector('.mc-state');

    function setArmed(value) {
      if (solved) return;
      armed = value;
      panel.dataset.state = value ? 'armed' : 'idle';
      start.setAttribute('aria-pressed', String(value));
      status.textContent = value ? 'Select Adam to connect. Esc cancels.' : instruction;
      stateLabel.textContent = value ? 'Connecting' : 'Open circuit';
      wire.setAttribute('d', `M64 ${sy} H120`);
    }

    function solve() {
      if (solved) return;
      solved = true;
      armed = false;
      mount.dataset.solved = '1';
      panel.dataset.state = 'solved';
      mount.querySelector('#mc-title').textContent = 'Connection made.';
      status.textContent = 'Hello, human. Ready to send.';
      stateLabel.textContent = 'Connected';
      for (const point of [start, end]) point.setAttribute('aria-pressed', 'true');
      start.setAttribute('aria-label', 'Your point. Connected to Adam.');
      end.setAttribute('aria-label', 'Adam’s point. Connection made.');
      window.dispatchEvent(new Event('human:solved'));
    }

    start.addEventListener('click', event => {
      // Cancelled touch drags may not emit a click. Never swallow the next
      // keyboard activation (detail=0) when changing input methods.
      if (!suppressClick || event.detail === 0) setArmed(!armed);
      suppressClick = false;
    }, { signal });
    end.addEventListener('click', () => {
      if (solved) return;
      if (armed) solve();
      else status.textContent = 'Tap You first, then Adam to connect.';
    }, { signal });
    panel.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !solved) {
        setArmed(false);
        start.focus();
      }
      if (event.key === 'ArrowRight' && armed && event.target === start) {
        event.preventDefault();
        end.focus();
      }
    }, { signal });

    function nearEnd(event) {
      const target = end.getBoundingClientRect();
      return Math.hypot(event.clientX - (target.left + target.width / 2), event.clientY - (target.top + target.height / 2)) < 34;
    }
    start.addEventListener('pointerdown', event => {
      if (solved || !event.isPrimary || event.button !== 0) return;
      suppressClick = false;
      dragged = false;
      pointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
      start.setPointerCapture(event.pointerId);
    }, { signal });
    start.addEventListener('pointermove', event => {
      if (!pointer || event.pointerId !== pointer.id) return;
      if (!dragged && Math.hypot(event.clientX - pointer.x, event.clientY - pointer.y) < 5) return;
      dragged = true;
      if (!armed) setArmed(true);
      panel.dataset.state = 'dragging';
      status.textContent = 'Release on Adam to connect.';
      const rect = board.getBoundingClientRect();
      const x = Math.max(64, Math.min(400, (event.clientX - rect.left) / rect.width * 400));
      const y = Math.max(0, Math.min(132, (event.clientY - rect.top) / rect.height * 132));
      wire.setAttribute('d', `M64 ${sy} H${Math.min(x, 120)} L${x} ${y}`);
      panel.classList.toggle('mc-in-range', nearEnd(event));
    }, { signal });

    function finishPointer(event, cancelled = false) {
      if (!pointer || event.pointerId !== pointer.id) return;
      const didDrag = dragged;
      pointer = null;
      if (start.hasPointerCapture(event.pointerId)) start.releasePointerCapture(event.pointerId);
      if (didDrag) {
        suppressClick = true;
        if (!cancelled && nearEnd(event)) solve();
        else setArmed(false);
      }
      panel.classList.remove('mc-in-range');
    }
    start.addEventListener('pointerup', event => finishPointer(event), { signal });
    start.addEventListener('pointercancel', event => finishPointer(event, true), { signal });
    start.addEventListener('lostpointercapture', event => finishPointer(event, true), { signal });
    mount.querySelector('#hcRefresh').addEventListener('click', () => render(true), { signal });

    if (announceReset) {
      window.dispatchEvent(new Event('human:reset'));
      mount.querySelector('#hcRefresh').focus({ preventScroll: true });
      status.textContent = 'Reset. Tap You, then Adam.';
    }
  }

  window.humanChallenge = { reset: () => render(true) };
  render();
})();
