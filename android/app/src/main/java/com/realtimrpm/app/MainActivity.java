package com.realtimrpm.app;

import com.getcapacitor.BridgeActivity;
import com.getcapacitor.community.firebase.messaging.FirebaseMessaging;

public class MainActivity extends BridgeActivity {
  @Override
  public void onCreate(android.os.Bundle savedInstanceState) {
    registerPlugin(FirebaseMessaging.class);
    super.onCreate(savedInstanceState);
  }
}