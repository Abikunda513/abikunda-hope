// Old Baho address: remove this old service worker and send the page to Baho's new home.
// It does not touch Baho's own saved files or notifications.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    await self.registration.unregister();
    for (const c of await self.clients.matchAll({ type: "window" })) c.navigate("https://abikunda513.github.io/baho/");
  })());
});
