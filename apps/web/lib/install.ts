/**
 * Installing the site as an app. Browsers that support it fire `beforeinstallprompt` once, maybe
 * before React runs: an inline script keeps the event until the button is ready.
 */
interface InstallPromptEvent extends Event {
  prompt: () => Promise<{ outcome: 'accepted' | 'dismissed' } | undefined>;
}

declare global {
  interface Window {
    qrInstall?: InstallPromptEvent | null;
  }
}

const CHANGED = 'qr-install';

/** Runs in <head>: keeps the event, and the button replaces the browser's own banner. */
export const INSTALL_INIT_SCRIPT = `addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.qrInstall=e;dispatchEvent(new Event('${CHANGED}'))});addEventListener('appinstalled',function(){window.qrInstall=null;dispatchEvent(new Event('${CHANGED}'))});`;

export type InstallWay = 'prompt' | 'ios' | null;

/** How this visitor can install the app; null when it is installed or can't be. */
export function installWay(): InstallWay {
  const ios = navigator as Navigator & { standalone?: boolean };
  if (matchMedia('(display-mode: standalone)').matches || ios.standalone) return null;
  if (window.qrInstall) return 'prompt';
  // iPads say they are Macs, but Macs have no touch screen.
  const apple =
    /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  return apple ? 'ios' : null;
}

export function subscribeInstall(onChange: () => void) {
  window.addEventListener(CHANGED, onChange);
  return () => window.removeEventListener(CHANGED, onChange);
}

/** Opens the browser's install dialog: true when accepted. The event works only once. */
export async function promptInstall() {
  const event = window.qrInstall;
  window.qrInstall = null;
  const choice = await event?.prompt();
  window.dispatchEvent(new Event(CHANGED));
  return choice?.outcome === 'accepted';
}
