// Firebase Push Notifications Init
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBHhPiqAfg9NC1r9VaHbQirJ5U__M51Nqs",
  authDomain: "nupper-tools.firebaseapp.com",
  projectId: "nupper-tools",
  storageBucket: "nupper-tools.firebasestorage.app",
  messagingSenderId: "1035575981653",
  appId: "1:1035575981653:web:d8a302eb1e10dbc11e46dc"
};

const VAPID_KEY = "BKIjMCVOVvYKoR-st5gb61yZJeLMpR8BY083LSwUE-g4-LQ0Q5X_S1saHRkhdQ2oSRctJ74BmRawnJrn2rNnOsA";

// Initialize Firebase
firebase.initializeApp(FIREBASE_CONFIG);
const messaging = firebase.messaging();

// ← Native Android (Capacitor)
async function initMobilePush(userId, supabaseClient) {
  try {
    const { FirebaseMessaging } = window.CapacitorFirebaseMessaging || {};
    if (!FirebaseMessaging) {
      console.log('Not native platform, skipping mobile push');
      return;
    }

    await FirebaseMessaging.requestPermissions();

    const { token } = await FirebaseMessaging.getToken();
    if (!token) return;

    console.log('FCM Native Token:', token);

    await supabaseClient.from('fcm_tokens')
      .delete()
      .eq('user_id', userId)
      .eq('platform', 'android');

    await supabaseClient.from('fcm_tokens')
      .insert({ user_id: userId, token, platform: 'android' });

    FirebaseMessaging.addListener('notificationReceived', (notification) => {
      console.log('Mobile notification received:', notification);
    });

    FirebaseMessaging.addListener('notificationActionPerformed', (action) => {
      console.log('Notification tapped:', action);
    });

  } catch (err) {
    console.error('Mobile push error:', err);
  }
}

// ← Web Push (Browser/WebView)
async function initWebPush(userId, supabaseClient) {
  try {
    const permission = await Notification.requestPermission();
    if (permission !== 'granted') return;

    const registration = await navigator.serviceWorker.register('/firebase-messaging-sw.js', {
      scope: '/'
    });
    await navigator.serviceWorker.ready;

    const token = await messaging.getToken({ 
      vapidKey: VAPID_KEY, 
      serviceWorkerRegistration: registration 
    });
    if (!token) return;

    console.log('FCM Web Token:', token);

    await supabaseClient.from('fcm_tokens')
      .delete()
      .eq('user_id', userId)
      .eq('platform', 'web');

    await supabaseClient.from('fcm_tokens')
      .insert({ user_id: userId, token, platform: 'web' });

    messaging.onMessage((payload) => {
      const { title, body } = payload.notification;
      navigator.serviceWorker.ready.then(registration => {
        registration.showNotification(title, {
          body,
          icon: '/icon-192.png',
          badge: '/icon-192.png',
          vibrate: [200, 100, 200]
        });
      });
    });

  } catch (err) {
    console.error('Web push error:', err);
  }
}

// ← الدالة الرئيسية — بتختار تلقائياً
async function initPushNotifications(userId, supabaseClient) {
  const isNative = window.Capacitor && window.Capacitor.isNativePlatform();
  
  if (isNative) {
    await initMobilePush(userId, supabaseClient);
  } else {
    await initWebPush(userId, supabaseClient);
  }
}