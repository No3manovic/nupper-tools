// =============================================
// NU Tools — Auto Updater
// Include this in every page AFTER supabase.js
// =============================================

const NUUpdater = (() => {
  const SUPABASE_URL = 'https://sipudzdeouzqjigyoazg.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_q14Rq9AoXfNFRsNueJS6Ug_vpyIKTD7';
  const APP_VERSION  = '2026.5.13';

  const isNative = () => !!(window.Capacitor?.isNativePlatform?.());

  // ─── Check ──────────────────────────────────────────────────────
  async function check() {
    if (!isNative()) return;
    try {
      const res = await fetch(
        `${SUPABASE_URL}/rest/v1/app_config?key=in.(latest_version,apk_url)&select=key,value`,
        { headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` } }
      );
      const data = await res.json();
      const cfg = {};
      (data || []).forEach(r => { cfg[r.key] = r.value; });
      if (!cfg.latest_version || !cfg.apk_url) return;
      if (cfg.latest_version === APP_VERSION) return;
      showUpdateDialog(cfg.latest_version, cfg.apk_url);
    } catch(e) {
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
      position:fixed;inset:0;z-index:99999;
      background:rgba(0,0,0,0.9);backdrop-filter:blur(10px);
      display:flex;align-items:center;justify-content:center;
      padding:24px;font-family:'DM Sans',sans-serif;
    `;
    overlay.addEventListener('click', e => e.stopPropagation());

    overlay.innerHTML = `
      <div style="
        background:#0f0f1a;border:1px solid rgba(247,195,79,0.3);
        border-radius:20px;padding:28px;width:100%;max-width:340px;
        box-shadow:0 24px 64px rgba(0,0,0,0.6);animation:nuSlideUp 0.3s ease;
      ">
        <style>
          @keyframes nuSlideUp {
            from{opacity:0;transform:translateY(24px)}
            to{opacity:1;transform:translateY(0)}
          }
        </style>
        <div style="text-align:center;margin-bottom:20px">
          <div style="font-size:48px;margin-bottom:10px">⚡</div>
          <div style="font-family:'Syne',sans-serif;font-size:19px;font-weight:800;color:#f7c34f;margin-bottom:6px">
            Update Available
          </div>
          <div style="font-size:13px;color:#5a5a7a;line-height:1.6">
            Version <span style="color:#f0f0f5;font-weight:600">${latest}</span> is ready
          </div>
        </div>

        <div id="nuUpdateBtns" style="display:flex;flex-direction:column;gap:10px">
          <button id="nuUpdateNow" onclick="NUUpdater.doUpdate('${apkUrl}')" style="
            width:100%;padding:14px;border:none;border-radius:12px;
            background:linear-gradient(135deg,#f7c34f,#d4a030);
            color:#0a0a0a;font-family:'Syne',sans-serif;
            font-size:15px;font-weight:700;cursor:pointer;
          ">⬇️ Update Now</button>

          <button onclick="NUUpdater.exitApp()" style="
            width:100%;padding:12px;
            border:1px solid rgba(255,255,255,0.08);border-radius:12px;
            background:transparent;color:#5a5a7a;
            font-family:'DM Sans',sans-serif;font-size:13px;cursor:pointer;
          ">Exit</button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
  }

  // ─── Exit ────────────────────────────────────────────────────────
  function exitApp() {
    try {
      if (window.Capacitor?.Plugins?.App) {
        window.Capacitor.Plugins.App.exitApp();
      } else if (navigator.app?.exitApp) {
        navigator.app.exitApp();
      } else {
        // fallback — اقفل الـ WebView
        window.location.href = 'about:blank';
        setTimeout(() => window.close(), 300);
      }
    } catch(e) {
      window.location.href = 'about:blank';
    }
  }

  // ─── Download & Install ──────────────────────────────────────────
  async function doUpdate(apkUrl) {
    const btn = document.getElementById('nuUpdateNow');
    btn.disabled = true;
    btn.textContent = 'Opening...';

    try {
      // الأبسط والأضمن — افتح الـ URL في المتصفح الخارجي
      // Android هيتعرف على الـ APK ويعمل تحميل وتثبيت تلقائي
      if (window.Capacitor?.Plugins?.Browser) {
        await window.Capacitor.Plugins.Browser.open({ url: apkUrl });
      } else {
        window.open(apkUrl, '_system');
      }
      btn.textContent = '✅ Check your browser';
    } catch(e) {
      console.error('Update failed:', e);
      btn.disabled = false;
      btn.textContent = '⬇️ Try Again';
    }
  }

  return { check, doUpdate, exitApp };
})();