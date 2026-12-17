interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  readonly userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

declare global {
  interface WindowEventMap {
    beforeinstallprompt: BeforeInstallPromptEvent;
  }
}

const installButton = document.querySelector<HTMLButtonElement>('#pwa-install');
let deferredInstallPrompt: BeforeInstallPromptEvent | null = null;

if (installButton) {
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    installButton.hidden = false;
  });

  installButton.addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;

    installButton.disabled = true;
    try {
      await deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      installButton.hidden = true;
    } catch (error) {
      console.error('The PWA installation prompt could not be shown.', error);
      installButton.hidden = true;
    } finally {
      deferredInstallPrompt = null;
      installButton.disabled = false;
    }
  });
}

window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  if (installButton) installButton.hidden = true;
});

function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) {
    console.warn('Service workers are unavailable; offline PWA support is disabled.');
    return;
  }

  void navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch((error: unknown) => {
    console.error('The PWA service worker could not be registered.', error);
  });
}

if (document.readyState === 'complete') registerServiceWorker();
else window.addEventListener('load', registerServiceWorker, { once: true });

export {};
