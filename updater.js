// =============================================
// NU Tools — Auto Updater
// Include this in every page AFTER supabase.js
// =============================================

const NUUpdater = (() => {
  const SUPABASE_URL = 'https://sipudzdeouzqjigyoazg.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_q14Rq9AoXfNFRsNueJS6Ug_vpyIKTD7';
  const APP_VERSION  = '2026.5.14';

  const isNative = () => !!(window.Capacitor?.isNativePlatform?.());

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

  function showUpdateDialog(latest, apkUrl) {
    // only allow plain https links, escape for HTML/JS contexts
    if (!/^https:\/\/[^\s'"<>\\]+$/.test(String(apkUrl))) return;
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

        <div style="
          background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);
          border-radius:12px;padding:14px;margin-bottom:14px;
        ">
          <div style="font-size:10px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#5a5a7a;margin-bottom:8px">
            Download Link
          </div>
          <div style="
            font-size:11px;color:#f0f0f5;word-break:break-all;
            background:#080810;border-radius:8px;padding:10px 12px;
            border:1px solid rgba(255,255,255,0.06);line-height:1.5;
            max-height:60px;overflow:hidden;
          ">${apkUrl}</div>

          <button onclick="NUUpdater.copyLink('${apkUrl}')" style="
            width:100%;margin-top:10px;padding:11px;
            border:1px solid rgba(247,195,79,0.3);border-radius:10px;
            background:rgba(247,195,79,0.08);color:#f7c34f;
            font-family:'DM Sans',sans-serif;font-size:13px;font-weight:600;
            cursor:pointer;
          " id="nuCopyBtn">📋 Copy Link</button>

          <div style="font-size:11px;color:#5a5a7a;text-align:center;margin-top:10px;line-height:1.6">
            Open your browser · Paste the link · Download the APK · Open it to install
          </div>
        </div>

        <button onclick="NUUpdater.exitApp()" style="
          width:100%;padding:12px;
          border:1px solid rgba(255,255,255,0.08);border-radius:12px;
          background:transparent;color:#5a5a7a;
          font-family:'DM Sans',sans-serif;font-size:13px;cursor:pointer;
        ">Exit</button>
      </div>
    `;

    document.body.appendChild(overlay);
  }

  function copyLink(url) {
    const btn = document.getElementById('nuCopyBtn');
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(url).then(() => {
        btn.textContent = '✅ Copied!';
        setTimeout(() => { btn.textContent = '📋 Copy Link'; }, 2500);
      }).catch(() => fallbackCopy(url, btn));
    } else {
      fallbackCopy(url, btn);
    }
  }

  function fallbackCopy(url, btn) {
    const ta = document.createElement('textarea');
    ta.value = url;
    ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
    document.body.appendChild(ta);
    ta.focus(); ta.select();
    try {
      document.execCommand('copy');
      btn.textContent = '✅ Copied!';
      setTimeout(() => { btn.textContent = '📋 Copy Link'; }, 2500);
    } catch(e) {
      btn.textContent = '❌ Copy failed';
      setTimeout(() => { btn.textContent = '📋 Copy Link'; }, 2500);
    }
    document.body.removeChild(ta);
  }

  function exitApp() {
    try {
      if (window.Capacitor?.Plugins?.App) {
        window.Capacitor.Plugins.App.exitApp();
      } else if (navigator.app?.exitApp) {
        navigator.app.exitApp();
      } else {
        window.location.href = 'about:blank';
        setTimeout(() => window.close(), 300);
      }
    } catch(e) {
      window.location.href = 'about:blank';
    }
  }

  // kept for backwards compatibility
  function doUpdate(apkUrl) {
    copyLink(apkUrl);
  }

  return { check, doUpdate, copyLink, exitApp };
})();