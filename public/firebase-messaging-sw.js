/**
 * Firebase Cloud Messaging service worker (Admin portal background push).
 */
"use strict";

importScripts("https://www.gstatic.com/firebasejs/12.18.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/12.18.0/firebase-messaging-compat.js");

function notifyClientsReady() {
  self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clients) => {
    clients.forEach((client) => client.postMessage({ type: "FCM_SW_READY" }));
  });
}

function showBackgroundNotification(payload) {
  const title = payload.notification?.title ?? payload.data?.title ?? "GURWIX Admin";
  const options = {
    body: payload.notification?.body ?? payload.data?.body,
    icon: payload.notification?.icon ?? "/next.svg",
    data: payload.data,
  };
  return self.registration.showNotification(title, options);
}

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const data = event.notification?.data || {};
  const path =
    (typeof data.actionUrl === "string" && data.actionUrl) ||
    (typeof data.url === "string" && data.url) ||
    "/notifications";
  const targetUrl = path.startsWith("http")
    ? path
    : `${self.location.origin}${path.startsWith("/") ? path : `/${path}`}`;
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ("focus" in client) {
          client.focus();
          if ("navigate" in client) client.navigate(targetUrl);
          return;
        }
      }
      if (self.clients.openWindow) return self.clients.openWindow(targetUrl);
    }),
  );
});

self.addEventListener("pushsubscriptionchange", () => {
  self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clients) => {
    clients.forEach((client) => client.postMessage({ type: "FCM_TOKEN_REFRESH" }));
  });
});

fetch(`${self.location.origin}/api/firebase/web-config`)
  .then((res) => (res.ok ? res.json() : null))
  .then((config) => {
    if (!config?.apiKey || !config.messagingSenderId) return null;
    if (!firebase.apps.length) firebase.initializeApp(config);
    const messaging = firebase.messaging();
    messaging.onBackgroundMessage((payload) => {
      if (payload.notification) return;
      return showBackgroundNotification(payload);
    });
    return messaging;
  })
  .catch(() => undefined)
  .finally(() => notifyClientsReady());
