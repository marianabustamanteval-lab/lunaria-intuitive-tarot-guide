/** Preview hosts must never control the app through a service worker. */
export function canRegisterPwa(
  hostname: string,
  production: boolean,
  framed: boolean,
  search: string,
) {
  const host = hostname.toLowerCase();
  const previewLabel = /^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/;
  const platformDomain = /\.(?:lovable\.app|gpt-eng\.com|gptengineer\.run)$/;
  const blocked =
    (platformDomain.test(host) &&
      (previewLabel.test(host.split(".")[0] ?? "") || /^project--.+-dev\./.test(host))) ||
    /(^|\.)(?:lovableproject\.com|lovableproject-dev\.com|beta\.lovable\.dev)$/.test(host);
  return production && !framed && !blocked && new URLSearchParams(search).get("sw") !== "off";
}

export async function registerPwa() {
  if (!("serviceWorker" in navigator)) return;
  if (
    !canRegisterPwa(
      location.hostname,
      import.meta.env.PROD,
      window.self !== window.top,
      location.search,
    )
  ) {
    const registrations = await navigator.serviceWorker.getRegistrations();
    await Promise.all(
      registrations
        .filter((r) =>
          [r.active, r.waiting, r.installing].some(
            (w) => w && new URL(w.scriptURL).pathname === "/sw.js",
          ),
        )
        .map((r) => r.unregister()),
    );
    return;
  }
  const registration = await navigator.serviceWorker.register("/sw.js");
  await registration.update().catch(() => undefined);
  // Only cache public navigation; never persist account data or streamed replies.
  if (location.pathname === "/") {
    try {
      const cache = await caches.open(`workbox-runtime-${registration.scope}`);
      if (!(await cache.match(location.pathname))) await cache.add(location.pathname);
    } catch {
      /* Offline first visit cannot seed a navigation. */
    }
  }
}
