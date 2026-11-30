// Rummi Duo moved to https://elsjespers.github.io/rummiduo/. This replaces the old offline
// worker of /TimeAura/rummikub/ and removes itself, so phones stop showing the old version.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(
  self.registration.unregister().then(() => self.clients.matchAll({ type: "window" }))
    .then(cs => cs.forEach(c => c.navigate("https://elsjespers.github.io/rummiduo/")))
));
