// =============================================
// Nupper Tools — Firebase Push Notifications
// =============================================

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBHhPiqAfg9NC1r9VaHbQirJ5U__M51Nqs",
  authDomain: "nupper-tools.firebaseapp.com",
  projectId: "nupper-tools",
  storageBucket: "nupper-tools.firebasestorage.app",
  messagingSenderId: "1035575981653",
  appId: "1:1035575981653:web:d8a302eb1e10dbc11e46dc"
};

const VAPID_KEY = "BKIjMCVOVvYKoR-st5gb61yZJeLMpR8BY083LSwUE-g4-LQ0Q5X_S1saHRkhdQ2oSRctJ74BmRawnJrn2rNnOsA";

// Initialize Firebase Web SDK
let _messaging = null;
try {
  if (typeof firebase !== 'undefined' && !firebase.apps.length) {
    firebase.initializeApp(FIREBASE_CONFIG);
  }
  if (typeof firebase !== 'undefined') {
    _messaging = firebase.messaging();
  }
} catch (e) {
  console.log('Firebase Web SDK init skipped:', e.message);
}

// ─────────────────────────────────────────
// Native Android (Capacitor)
// ─────────────────────────────────────────
async function initMobilePush(userId, supabaseClient) {
  try {
    const CapFirebase = window.Capacitor?.Plugins?.FirebaseMessaging 
                 || window.CapacitorFirebaseMessaging?.FirebaseMessaging;
    if (!CapFirebase) {
      console.warn('⚠️ CapacitorFirebaseMessaging not found');
      return false;
    }

    // Listeners أولاً
    CapFirebase.addListener('notificationReceived', (n) => {
      console.log('🔔 Foreground notification:', n);
    });
    CapFirebase.addListener('notificationActionPerformed', (a) => {
      console.log('👆 Notification tapped:', a);
    });

    // طلب الـ permission
    const permResult = await CapFirebase.requestPermissions();
    console.log('🔐 Permission:', permResult);

    if (permResult?.receive !== 'granted') {
      console.warn('⚠️ Push permission not granted');
      return false;
    }

    // جيب الـ token — من الـ Java أو مباشرة
    let token = window.__fcmToken;
    if (!token) {
      const result = await CapFirebase.getToken({ vapidKey: VAPID_KEY });
      token = result?.token;
    }

    if (!token) {
      console.warn('⚠️ No FCM token');
      return false;
    }

    console.log('✅ FCM Native Token:', token);

    // حفظ في Supabase
    await supabaseClient.from('fcm_tokens').delete()
      .eq('user_id', userId).eq('platform', 'android');

    const { error } = await supabaseClient.from('fcm_tokens')
      .insert({ user_id: userId, token, platform: 'android' });

    if (error) {
      console.error('❌ Supabase error:', error);
      return false;
    }

    console.log('✅ Android token saved to Supabase!');
    return true;

  } catch (err) {
    console.error('❌ Mobile push error:', err);
    return false;
  }
}

// ─────────────────────────────────────────
// Web Push (Browser)
// ─────────────────────────────────────────
async function initWebPush(userId, supabaseClient) {
  try {
    if (!('Notification' in window)) return;

    const permission = await Notification.requestPermission();
    if (permission !== 'granted') return;

    if (!_messaging) return;

    const registration = await navigator.serviceWorker.register('/firebase-messaging-sw.js', { scope: '/' });
    await navigator.serviceWorker.ready;

    const token = await _messaging.getToken({
      vapidKey: VAPID_KEY,
      serviceWorkerRegistration: registration
    });

    if (!token) return;

    console.log('✅ FCM Web Token:', token);

    await supabaseClient.from('fcm_tokens').delete()
      .eq('user_id', userId).eq('platform', 'web');

    await supabaseClient.from('fcm_tokens')
      .insert({ user_id: userId, token, platform: 'web' });

    console.log('✅ Web token saved to Supabase');

    _messaging.onMessage((payload) => {
      const { title, body } = payload.notification || {};
      if (!title) return;
      navigator.serviceWorker.ready.then(reg => {
        reg.showNotification(title, {
          body, icon: '/icon-192.png', badge: '/icon-192.png', vibrate: [200, 100, 200]
        });
      });
    });

  } catch (err) {
    console.error('❌ Web push error:', err);
  }
}

// ─────────────────────────────────────────
// الدالة الرئيسية — تجرب Native أولاً
// ─────────────────────────────────────────
async function initPushNotifications(userId, supabaseClient) {
  // تحقق من Capacitor Native
  const isNative = window.Capacitor && window.Capacitor.isNativePlatform();
  // تحقق من وجود CapacitorFirebaseMessaging حتى لو isNativePlatform false
  const hasCapFirebase = !!(window.CapacitorFirebaseMessaging?.FirebaseMessaging);

  console.log('📱 isNative:', isNative, '| hasCapFirebase:', hasCapFirebase);

  if (isNative || hasCapFirebase) {
    console.log('📱 Trying Native Android push...');
    const success = await initMobilePush(userId, supabaseClient);
    if (success) return;
    console.log('⚠️ Native failed, falling back to Web...');
  }

  console.log('🌐 Using Web push...');
  await initWebPush(userId, supabaseClient);
}