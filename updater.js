// =============================================
// NU Tools — Auto Updater
// Include this in every page AFTER supabase.js
// =============================================

const NUUpdater = (() => {
  const SUPABASE_URL = 'https://sipudzdeouzqjigyoazg.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_q14Rq9AoXfNFRsNueJS6Ug_vpyIKTD7';
  const APP_VERSION  = '2026.5.12';

  // Check if running as native app
  const isNative = () =>
    window.matchMedia('(display-mode: standalone)').matches ||
    navigator.standalone === true ||
    document.referrer.includes('android-app://') ||
    !!(window.Capacitor?.isNativePlatform?.());

  async function check() {
    if (!isNative()) return; // بس في الـ APK

    try {
      const res = await fetch(
        `${SUPABASE_URL}/rest/v1/app_config?key=in.(latest_version,apk_url)&select=key,value`,
        { headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` } }
      );
      const data = await res.json();
      const cfg  = {};
      (data || []).forEach(r => { cfg[r.key] = r.value; });

      const latest = cfg['latest_version'];
      const apkUrl = cfg['apk_url'];

      if (!latest || !apkUrl) return;
      if (latest === APP_VERSION) return; // نفس الـ version

      showUpdateDialog(latest, apkUrl);
    } catch (e) {
      console.log('Updater: check failed', e);
    }
  }

  function showUpdateDialog(latest, apkUrl) {
    // إزالة أي dialog قديم
    const old = document.getElementById('nuUpdateOverlay');
    if (old) old.remove();

    const overlay = document.createElement('div');
    overlay.id = 'nuUpdateOverlay';
    overlay.style.cssText = `
      position: fixed; inset: 0; z-index: 99998;
      background: rgba(0,0,0,0.75); backdrop-filter: blur(8px);
      display: flex; align-items: center; justify-content: center;
      padding: 24px; font-family: 'DM Sans', sans-serif;
    `;

    overlay.innerHTML = `
      <div style="
        background: #0f0f1a; border: 1px solid rgba(247,195,79,0.3);
        border-radius: 20px; padding: 28px; width: 100%; max-width: 340px;
        box-shadow: 0 24px 64px rgba(0,0,0,0.6);
        animation: nuSlideUp 0.3s ease;
      ">
        <style>
          @keyframes nuSlideUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
          @keyframes nuProgress { from { width: 0%; } to { width: 100%; } }
        </style>

        <div style="text-align:center;margin-bottom:20px">
          <div style="font-size:44px;margin-bottom:12px">⚡</div>
          <div style="font-family:'Syne',sans-serif;font-size:18px;font-weight:800;color:#f7c34f;margin-bottom:6px">
            Update Available
          </div>
          <div style="font-size:13px;color:#5a5a7a;line-height:1.6">
            Version <span style="color:#f0f0f5;font-weight:600">${latest}</span> is now available
          </div>
        </div>

        <!-- Progress bar (مخفي في البداية) -->
        <div id="nuProgressWrap" style="display:none;margin-bottom:16px">
          <div style="height:6px;background:rgba(255,255,255,0.06);border-radius:20px;overflow:hidden">
            <div id="nuProgressBar" style="height:100%;background:linear-gradient(90deg,#f7c34f,#d4a030);border-radius:20px;width:0%;transition:width 0.3s ease"></div>
          </div>
          <div id="nuProgressText" style="font-size:11px;color:#5a5a7a;margin-top:6px;text-align:center">Downloading...</div>
        </div>

        <div id="nuUpdateBtns" style="display:flex;flex-direction:column;gap:10px">
          <button id="nuUpdateNow" onclick="NUUpdater.doUpdate('${apkUrl}')" style="
            width:100%;padding:13px;border:none;border-radius:12px;
            background:linear-gradient(135deg,#f7c34f,#d4a030);
            color:#0a0a0a;font-family:'Syne',sans-serif;font-size:15px;font-weight:700;
            cursor:pointer;transition:opacity 0.2s;
          ">⬇️ Update Now</button>
          <button onclick="document.getElementById('nuUpdateOverlay').remove()" style="
            width:100%;padding:11px;border:1px solid rgba(255,255,255,0.08);border-radius:12px;
            background:transparent;color:#5a5a7a;font-family:'DM Sans',sans-serif;font-size:13px;
            cursor:pointer;
          ">Later</button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
  }

  async function doUpdate(apkUrl) {
    const btn          = document.getElementById('nuUpdateNow');
    const btns         = document.getElementById('nuUpdateBtns');
    const progressWrap = document.getElementById('nuProgressWrap');
    const progressBar  = document.getElementById('nuProgressBar');
    const progressText = document.getElementById('nuProgressText');

    btn.disabled = true;
    btn.textContent = 'Preparing...';
    progressWrap.style.display = 'block';

    try {
      // تحميل الـ APK
      const response = await fetch(apkUrl);
      const total    = parseInt(response.headers.get('content-length') || '0');
      const reader   = response.body.getReader();
      const chunks   = [];
      let received   = 0;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        received += value.length;
        if (total > 0) {
          const pct = Math.round((received / total) * 100);
          progressBar.style.width = pct + '%';
          progressText.textContent = `Downloading... ${pct}%`;
        } else {
          progressText.textContent = `Downloading... ${Math.round(received / 1024)} KB`;
        }
      }

      progressBar.style.width = '100%';
      progressText.textContent = 'Download complete — Installing...';

      // تحويل لـ Blob وفتحه
      const blob    = new Blob(chunks, { type: 'application/vnd.android.package-archive' });
      const blobUrl = URL.createObjectURL(blob);

      // فتح الـ APK للتثبيت
      if (window.Capacitor?.Plugins?.Browser) {
        await window.Capacitor.Plugins.Browser.open({ url: blobUrl });
      } else {
        const a = document.createElement('a');
        a.href     = blobUrl;
        a.download = 'update.apk';
        a.click();
      }

    } catch (e) {
      progressText.textContent = 'Something went wrong — Please try again';
      progressBar.style.background = '#FF4444';
      btn.disabled    = false;
      btn.textContent = '⬇️ Try Again';
      console.error('Update failed:', e);
    }
  }

  return { check, doUpdate };
})();