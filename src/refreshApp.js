function waitForNewWorker() {
  return new Promise((resolve) => {
    const timer = setTimeout(() => resolve(false), 4000);
    navigator.serviceWorker.addEventListener(
      "controllerchange",
      () => {
        clearTimeout(timer);
        resolve(true);
      },
      { once: true },
    );
  });
}

// The home screen copy can stay cached on the phone. A tap looks for a new
// service worker, and if that copy does not take over, clears the cache and
// loads the page from the network.
export async function refreshForUpdates() {
  if ("serviceWorker" in navigator) {
    try {
      const registration = await navigator.serviceWorker.getRegistration();
      if (registration) {
        await registration.update();
        if (registration.installing || registration.waiting) {
          const tookOver = await waitForNewWorker();
          if (tookOver) {
            window.location.reload();
            return;
          }
        }
      }
      const registrations = await navigator.serviceWorker.getRegistrations();
      await Promise.all(registrations.map((item) => item.unregister()));
      if (window.caches) {
        const keys = await caches.keys();
        await Promise.all(keys.map((key) => caches.delete(key)));
      }
    } catch {
      // The navigation below still loads a fresh copy.
    }
  }

  const url = new URL(window.location.href);
  url.searchParams.set("updated", String(Date.now()));
  window.location.replace(url.toString());
}
