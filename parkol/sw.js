// Parkol service worker: shows notifications and routes taps back to the app.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const tag = e.notification.tag || (e.notification.data && e.notification.data.tag) || "";
  const action = e.action || "default";
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    if (all.length) {
      const c = all[0];
      try { await c.focus(); } catch (err) {}
      c.postMessage({ type: "notif", tag, action });
    } else {
      await self.clients.openWindow("./?n=" + encodeURIComponent(tag) + "&a=" + encodeURIComponent(action));
    }
  })());
});
