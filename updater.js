// =============================================
// NU Tools — Auto Updater
// Include this in every page AFTER supabase.js
// =============================================

const NUUpdater = (() => {
  const SUPABASE_URL = 'https://sipudzdeouzqjigyoazg.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_q14Rq9AoXfNFRsNueJS6Ug_vpyIKTD7';
  const APP_VERSION  = '2026.5.13';

  // APK only
  const isNative = () => !!(window.Capacitor?.isNativePlatform?.());

  // ─── Check for update ───────────────────────────────────────────
  async function check() {
    if (!isNative()) return;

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
      if (latest === APP_VERSION) return;

      showUpdateDialog(latest, apkUrl);
    } catch (e) {
      console.log('Updater: check failed', e);
    }
  }

  // ─── Dialog ─────────────────────────────────────────────────────
  function showUpdateDialog(latest, apkUrl) {
    const old = document.getElementById('nuUpdateOverlay');
    if (old) old.remove();

    const overlay = document.createElement('div');
    overlay.id = 'nuUpdateOverlay';
    overlay.style.cssText = `
      position: fixed; inset: 0; z-index: 99999;
      background: rgba(0,0,0,0.85); backdrop-filter: blur(10px);
      display: flex; align-items: center; justify-content: center;
      padding: 24px; font-family: 'DM Sans', sans-serif;
    `;

    overlay.addEventListener('click', e => e.stopPropagation());

    overlay.innerHTML = `
      <div style="
        background: #0f0f1a;
        border: 1px solid rgba(247,195,79,0.3);
        border-radius: 20px; padding: 28px;
        width: 100%; max-width: 340px;
        box-shadow: 0 24px 64px rgba(0,0,0,0.6);
        animation: nuSlideUp 0.3s ease;
      ">
        <style>
          @keyframes nuSlideUp {
            from { opacity:0; transform:translateY(24px); }
            to   { opacity:1; transform:translateY(0); }
          }
        </style>

        <div style="text-align:center; margin-bottom:20px">
          <div style="font-size:48px; margin-bottom:10px">⚡</div>
          <div style="
            font-family:'Syne',sans-serif; font-size:19px;
            font-weight:800; color:#f7c34f; margin-bottom:6px;
          ">Update Available</div>
          <div style="font-size:13px; color:#5a5a7a; line-height:1.6">
            Version <span style="color:#f0f0f5; font-weight:600">${latest}</span> is ready
          </div>
        </div>

        <!-- Progress (hidden by default) -->
        <div id="nuProgressWrap" style="display:none; margin-bottom:16px">
          <div style="
            height:7px; background:rgba(255,255,255,0.07);
            border-radius:20px; overflow:hidden;
          ">
            <div id="nuProgressBar" style="
              height:100%;
              background: linear-gradient(90deg,#f7c34f,#d4a030);
              border-radius:20px; width:0%;
              transition: width 0.2s ease;
            "></div>
          </div>
          <div id="nuProgressText" style="
            font-size:12px; color:#5a5a7a;
            margin-top:7px; text-align:center;
          ">Preparing...</div>
        </div>

        <!-- Buttons -->
        <div id="nuUpdateBtns" style="display:flex; flex-direction:column; gap:10px">
          <button id="nuUpdateNow" onclick="NUUpdater.doUpdate('${apkUrl}')" style="
            width:100%; padding:14px; border:none; border-radius:12px;
            background: linear-gradient(135deg,#f7c34f,#d4a030);
            color:#0a0a0a; font-family:'Syne',sans-serif;
            font-size:15px; font-weight:700; cursor:pointer;
          ">⬇️ Update Now</button>

          <button id="nuExitBtn" onclick="NUUpdater.exitApp()" style="
            width:100%; padding:12px;
            border: 1px solid rgba(255,255,255,0.08);
            border-radius:12px; background:transparent;
            color:#5a5a7a; font-family:'DM Sans',sans-serif;
            font-size:13px; cursor:pointer;
          ">Exit</button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
  }

  // ─── Exit app ───────────────────────────────────────────────────
  function exitApp() {
    try {
      if (window.Capacitor?.Plugins?.App) {
        window.Capacitor.Plugins.App.exitApp();
      } else {
        navigator.app?.exitApp?.();
      }
    } catch (e) {
      console.log('exitApp failed', e);
    }
  }

  // ─── Download + Install ─────────────────────────────────────────
  async function doUpdate(apkUrl) {
    const btn          = document.getElementById('nuUpdateNow');
    const exitBtn      = document.getElementById('nuExitBtn');
    const progressWrap = document.getElementById('nuProgressWrap');
    const progressBar  = document.getElementById('nuProgressBar');
    const progressText = document.getElementById('nuProgressText');

    btn.disabled          = true;
    btn.textContent       = 'Downloading...';
    exitBtn.disabled      = true;
    exitBtn.style.opacity = '0.4';
    progressWrap.style.display = 'block';

    try {
      // ── 1. تحميل الـ APK مع progress حقيقي ──
      const response = await fetch(apkUrl);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const total  = parseInt(response.headers.get('content-length') || '0');
      const reader = response.body.getReader();
      const chunks = [];
      let received = 0;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        received += value.length;

        if (total > 0) {
          const pct = Math.round((received / total) * 100);
          progressBar.style.width  = pct + '%';
          progressText.textContent = `Downloading... ${pct}%`;
        } else {
          progressText.textContent = `Downloading... ${(received / 1024 / 1024).toFixed(1)} MB`;
        }
      }

      progressBar.style.width  = '100%';
      progressText.textContent = 'Installing...';

      // ── 2. تحويل لـ Base64 ──
      const blob       = new Blob(chunks, { type: 'application/vnd.android.package-archive' });
      const base64Data = await blobToBase64(blob);

      // ── 3. حفظ على الجهاز عبر Filesystem ──
      const { Filesystem } = window.Capacitor.Plugins;
      const fileName = 'nu-tools-update.apk';

      await Filesystem.writeFile({
        path:      fileName,
        data:      base64Data,
        directory: 'EXTERNAL_STORAGE',
        recursive: true,
      });

      const uriResult = await Filesystem.getUri({
        path:      fileName,
        directory: 'EXTERNAL_STORAGE',
      });

      // ── 4. فتح الـ APK للتثبيت ──
      const { Browser } = window.Capacitor.Plugins;
      await Browser.open({ url: uriResult.uri });

      progressText.textContent = 'Done! Follow the install prompt.';

    } catch (e) {
      console.error('Update failed:', e);
      progressBar.style.background = '#FF4444';
      progressText.textContent     = 'Failed — tap Try Again';
      btn.disabled          = false;
      btn.textContent       = '⬇️ Try Again';
      exitBtn.disabled      = false;
      exitBtn.style.opacity = '1';
    }
  }

  // ─── Helper: Blob → Base64 ──────────────────────────────────────
  function blobToBase64(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result.split(',')[1]);
      reader.onerror   = reject;
      reader.readAsDataURL(blob);
    });
  }

  return { check, doUpdate, exitApp };
})();