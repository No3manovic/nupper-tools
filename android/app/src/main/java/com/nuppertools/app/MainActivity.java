package com.nuppertools.app;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;
import com.google.firebase.messaging.FirebaseMessaging;
import android.util.Log;

public class MainActivity extends BridgeActivity {

  private String pendingFcmToken = null;

  @Override
  protected void onCreate(Bundle savedInstanceState) {
    super.onCreate(savedInstanceState);

    FirebaseMessaging.getInstance().getToken()
      .addOnCompleteListener(task -> {
        if (!task.isSuccessful()) {
          Log.w("FCM", "Failed to get token", task.getException());
          return;
        }
        String token = task.getResult();
        Log.d("FCM", "✅ FCM Token: " + token);
        pendingFcmToken = token;
        sendTokenToJS(token);
      });
  }

  private void sendTokenToJS(String token) {
    if (getBridge() == null || token == null) return;

    runOnUiThread(() -> {
      try {
        String js = "window.__fcmToken = '" + token + "';" +
                    "if (window.__onFcmToken) window.__onFcmToken('" + token + "');";
        getBridge().getWebView().evaluateJavascript(js, null);
        Log.d("FCM", "✅ Token sent to JS");
      } catch (Exception e) {
        Log.e("FCM", "Error sending token to JS: " + e.getMessage());
      }
    });
  }

  @Override
  public void onResume() {
    super.onResume();
    if (pendingFcmToken != null) {
      sendTokenToJS(pendingFcmToken);
    }
  }
}