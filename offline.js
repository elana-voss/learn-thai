// Keeps the whole app on the device, so that it works without a connection. sw.js does the work; Workbox writes it (npm run offline).
const Offline = (() => {
  const SW = navigator.serviceWorker, TEXT = {
    saving: () => T('Saving the app on this device …'),
    ready: () => T('Saved. The app now works offline.'),
    stopped: () => T('Not fully saved. It goes on next time.')
  };
  let state = '';
  const line = () => state ? `<p id="offline" role="status">${TEXT[state]()}</p>` : '';
  const say = now => { state = now; const p = document.querySelector('#offline'); if (p) p.textContent = TEXT[now](); else document.querySelector('.low+.intro')?.insertAdjacentHTML('beforeend', line()); };
  let touched = false; for (const e of ['pointerdown', 'keydown']) addEventListener(e, () => touched = true, { once: true, capture: true });
  const change = to => to.postMessage({ type: 'SKIP_WAITING' });
  async function start() {
    const old = await SW.getRegistration();
    // A newer version was saved since the last visit: change to it now, before anything was tapped, never during a lesson.
    if (old?.waiting && document.querySelector('.list')) return change(old.waiting);
    const first = !old?.active, now = await SW.register('sw.js'), work = now.installing;
    // Later versions are saved without a word. If the list is still there untouched, the app changes at once, otherwise at the next start.
    if (!first) {
      const take = () => { if (now.waiting && !touched && !document.hidden && document.querySelector('.list')) change(now.waiting); }, watch = () => now.installing?.addEventListener('statechange', take);
      now.addEventListener('updatefound', watch); watch(); take(); // it may be found later, be on its way or be there already
      return;
    }
    if (!work) return;
    say('saving');
    work.addEventListener('statechange', () => {
      if (work.state === 'activated') { say('ready'); navigator.storage?.persist?.(); } // asks the browser not to clear the app and the progress by itself
      if (work.state === 'redundant') say('stopped');
    });
  }
  // The new version has taken over, here or in another tab: the old page would look for its sounds in the new files.
  if (SW?.controller) SW.addEventListener('controllerchange', () => { document.body.inert = true; location.reload(); }); // no tap in between
  if (SW) addEventListener('load', () => start().catch(() => {})); // no secure address, or a browser that does not allow it: the app works online only
  return { line };
})();
