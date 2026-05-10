importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js');

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', () => self.clients.claim());

firebase.initializeApp({
  apiKey: "AIzaSyBHhPiqAfg9NC1r9VaHbQirJ5U__M51Nqs",
  authDomain: "nupper-tools.firebaseapp.com",
  projectId: "nupper-tools",
  storageBucket: "nupper-tools.firebasestorage.app",
  messagingSenderId: "1035575981653",
  appId: "1:1035575981653:web:d8a302eb1e10dbc11e46dc"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const { title, body, icon } = payload.notification;
  self.registration.showNotification(title, {
    body,
    icon: icon || '/icon-192.png',
    badge: '/icon-192.png',
    vibrate: [200, 100, 200],
    data: payload.data
  });
});