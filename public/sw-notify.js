// Tryk på en påmindelse åbner appen.
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil((async () => {
    const open = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (open[0]) return open[0].focus();
    return self.clients.openWindow(self.registration.scope);
  })());
});
