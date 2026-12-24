/* NEHORAI Service Worker for Mobile & Browser AI Chat Notifications */
self.addEventListener('install', (event) => {
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(self.clients.claim());
});

self.addEventListener('message', (event) => {
    const data = event.data || {};
    if (data.type === 'SHOW_CHAT_NOTIFICATION') {
        const title = data.title || 'Nehorai Chatbot wants to chat with you';
        const options = {
            body: data.body || 'Hey! Nehorai AI on nehorr.com is ready to chat with you about NEHO tokenomics, burnt liquidity & live market stats. Tap to start!',
            icon: '/f2.png',
            badge: '/f2.png',
            tag: data.tag || 'nehorai-chat-nudge',
            renotify: true,
            vibrate: [160, 80, 160],
            data: { url: data.url || '/?openChat=1' }
        };
        event.waitUntil(self.registration.showNotification(title, options));
    }
});

self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    const targetUrl = (event.notification.data && event.notification.data.url)
        ? event.notification.data.url
        : '/?openChat=1';

    event.waitUntil(
        self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
            for (const client of clientList) {
                if ('focus' in client) {
                    client.postMessage({ type: 'OPEN_NEHORAI_CHAT' });
                    return client.focus();
                }
            }
            if (self.clients.openWindow) {
                return self.clients.openWindow(targetUrl);
            }
        })
    );
});
