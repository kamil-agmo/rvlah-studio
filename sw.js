// Serves the unlocked Studio from this browser's cache; nothing unlocked → back to the lock page.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url), app = new URL("app/", self.registration.scope);
  if (url.origin !== location.origin || !url.href.startsWith(app.href)) return;
  e.respondWith((async () => {
    const hit = await caches.match(url.origin + url.pathname, { ignoreSearch: true });
    if (hit) return hit;
    return e.request.mode === "navigate" ? Response.redirect(self.registration.scope, 302) : new Response("", { status: 404 });
  })());
});
