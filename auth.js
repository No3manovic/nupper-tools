// =============================================
// NU tools — Shared Auth Module
// Include this in every page AFTER supabase.js
// Usage: await RPMAuth.init('dashboard')
// =============================================

const RPMAuth = (() => {
  const SUPABASE_URL = 'https://sipudzdeouzqjigyoazg.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_q14Rq9AoXfNFRsNueJS6Ug_vpyIKTD7';
  const { createClient } = supabase;
  const sb = createClient(SUPABASE_URL, SUPABASE_KEY);

  let _user    = null;
  let _profile = null;
  let _role    = null;
  let _perms   = {};

  const GUEST_EMAIL = 'test@first.com';

  // Pages that are only for these roles. Enforced inside init() itself, before the page
  // renders anything — role_permissions alone is not enough because it fails open when a
  // page has no row in the table.
  const ROLE_LOCKED_PAGES = {
    pricetags: ['leader', 'manager', 'admin'],
  };

  function isGuest() {
    return _user?.email === GUEST_EMAIL;
  }

  // Detect branch account (email ends with @vodafone-nu.com)
  function isBranchEmail(email) {
    return email?.toLowerCase().endsWith('@vodafone-nu.com');
  }

  // Load permissions from DB for this role
  async function loadPermissions(role) {
    const { data } = await sb.from('role_permissions')
      .select('page, feature, allowed')
      .eq('role', role);

    const perms = { pages: {}, features: {} };
    (data || []).forEach(p => {
      if (p.page    && !p.feature) perms.pages[p.page]       = p.allowed;
      if (!p.page   &&  p.feature) perms.features[p.feature] = p.allowed;
    });
    return perms;
  }

  // Main init — call at top of every page
  // pageName: 'dashboard' | 'calculator' | 'form' | 'reports' | 'submissions' | 'admin' | 'numbers' | 'about'
  async function init(pageName) {
    const { data: { session } } = await sb.auth.getSession();

    // Not logged in → redirect to login
    if (!session?.user) {
      window.location.href = 'index.html';
      return null;
    }

    _user = session.user;

    // Load profile
    const { data: prof } = await sb.from('profiles')
      .select('*, stores(name)')
      .eq('id', _user.id)
      .maybeSingle();
    _profile = prof;
    _role    = prof?.role || (isBranchEmail(_user.email) ? 'store' : 'employee');

    // Load permissions
    _perms = await loadPermissions(_role);

    // Role-locked page: not allowed → out, no matter what role_permissions says.
    // The shared guest demo account is refused too, even though its role is manager.
    const lockedRoles = ROLE_LOCKED_PAGES[pageName];
    if (lockedRoles && (!lockedRoles.includes(_role) || isGuest())) {
      window.location.href = _role === 'branch' ? 'form.html' : 'dashboard.html';
      return null;
    }

    // Check page access
    if (pageName && _perms.pages[pageName] === false) {
      // No access → redirect to appropriate page
      const fallback = _role === 'branch' ? 'form.html' : 'dashboard.html';
      window.location.href = fallback;
      return null;
    }

    // Init push notifications
    if (typeof initPushNotifications === 'function') {
      initPushNotifications(_user.id, sb);
    }

    // TEST: app download banner, shown only to one account. Thin bar fixed at the bottom, can be closed.
    try {
      if ((_user.email || '').toLowerCase() === 'no3manovic@gmail.com' && !sessionStorage.getItem('nuAppBannerClosed') && !document.getElementById('nuAppBanner')) {
        const APK_URL = 'https://sipudzdeouzqjigyoazg.supabase.co/storage/v1/object/public/app_updates/NU%20tools_2026.12.3.1.apk';
        const bar = document.createElement('div');
        bar.id = 'nuAppBanner';
        bar.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:150;display:flex;align-items:center;background:#f7c34f;color:#111;font:700 12px sans-serif;height:30px;line-height:30px';
        const a = document.createElement('a');
        a.href = APK_URL;
        a.textContent = '\ud83d\udcf2 Download the NU Tools app: log your sales faster, right from your phone.';
        a.style.cssText = 'flex:1;min-width:0;padding:0 10px;color:#111;text-decoration:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:center';
        const x = document.createElement('button');
        x.textContent = '\u2715';
        x.setAttribute('aria-label', 'Close');
        x.style.cssText = 'border:none;background:none;color:#111;font:700 14px sans-serif;width:34px;height:30px;cursor:pointer';
        x.onclick = () => { bar.remove(); document.body.style.paddingBottom = ''; try { sessionStorage.setItem('nuAppBannerClosed', '1'); } catch (e) {} };
        bar.appendChild(a); bar.appendChild(x);
        document.body.appendChild(bar);
        document.body.style.paddingBottom = '30px';
      }
    } catch (e) {}
    return { user: _user, profile: _profile, role: _role, perms: _perms, sb, isGuest: isGuest() };
  }

  // Check if current user can access a feature
  function can(feature) {
    return _perms.features?.[feature] === true;
  }

  // Check if current user can access a page
  function canPage(page) {
    return _perms.pages?.[page] !== false;
  }

  // Get current user info
  function getUser()    { return _user; }
  function getProfile() { return _profile; }
  function getRole()    { return _role; }
  function getSb()      { return sb; }
  function getIsGuest() { return isGuest(); }

  // Logout
  async function logout() {
    await sb.auth.signOut();
    window.location.href = 'index.html';
  }

  // Build & inject sidebar into any page
  function buildSidebar(activePage) {
    const style = document.createElement('style');
    style.textContent = `
      /* ── SIDEBAR BASE ── */
      .rpm-sidebar {
        width: 200px; flex-shrink: 0; background: #0f0f1a;
        border-right: 1px solid rgba(255,255,255,0.06);
        display: flex; flex-direction: column;
        position: fixed; top: 0; left: 0; height: 100vh;
        z-index: 200; overflow-y: auto;
        transition: transform 0.25s ease;
      }
      .rpm-sidebar-logo { padding: 20px 20px 16px; border-bottom: 1px solid rgba(255,255,255,0.06); display: flex; align-items: center; gap: 10px; }
      .rpm-sidebar-logo-text { font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 800; color: #f7c34f; }
      .rpm-sidebar-user { padding: 14px 16px; border-bottom: 1px solid rgba(255,255,255,0.06); }
      .rpm-sidebar-user-name { font-size: 13px; font-weight: 600; color: #f0f0f5; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .rpm-sidebar-user-store { font-size: 11px; color: #5a5a7a; margin-top: 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .rpm-nav-section { font-size: 9px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #5a5a7a; padding: 10px 20px 4px; }
      .rpm-nav-btn { display: flex; align-items: center; gap: 10px; width: 100%; padding: 10px 20px; font-size: 13px; font-weight: 500; color: #5a5a7a; border: none; background: none; cursor: pointer; font-family: 'DM Sans', sans-serif; border-left: 2px solid transparent; transition: all 0.15s; text-align: left; text-decoration: none; }
      .rpm-nav-btn:hover { background: #14141f; color: #f0f0f5; }
      .rpm-nav-btn.active { color: #f7c34f !important; background: rgba(247,195,79,0.06); border-left-color: #f7c34f; }
      .rpm-nav-btn .nav-icon { font-size: 16px; width: 22px; text-align: center; flex-shrink: 0; }
      .rpm-sidebar-links { padding: 10px 12px; border-top: 1px solid rgba(255,255,255,0.06); display: flex; flex-direction: column; gap: 4px; }
      .rpm-btn-nav { padding: 8px 12px; background: #14141f; border: 1px solid rgba(255,255,255,0.06); border-radius: 8px; color: #5a5a7a; font-size: 12px; cursor: pointer; transition: all 0.2s; font-family: 'DM Sans', sans-serif; text-decoration: none; display: flex; align-items: center; gap: 8px; }
      .rpm-btn-nav:hover { border-color: rgba(255,255,255,0.12); color: #f0f0f5; }
      .rpm-btn-nav.rpm-admin { background: rgba(247,195,79,0.08); border-color: rgba(247,195,79,0.2); color: #f7c34f; }
      .rpm-btn-nav.rpm-admin:hover { background: rgba(247,195,79,0.15); }
      .rpm-btn-logout { padding: 8px 12px; background: rgba(255,68,68,0.06); border: 1px solid rgba(255,68,68,0.15); border-radius: 8px; color: #ff6666; font-size: 12px; cursor: pointer; font-family: 'DM Sans', sans-serif; display: flex; align-items: center; gap: 8px; transition: all 0.2s; margin-top: 4px; width: 100%; }
      .rpm-btn-logout:hover { background: rgba(255,68,68,0.12); }
      .rpm-role-badge { padding: 2px 8px; border-radius: 20px; font-size: 10px; font-weight: 700; }
      .rpm-role-admin    { background: rgba(247,195,79,0.1); color: #f7c34f; border: 1px solid rgba(247,195,79,0.2); }
      .rpm-role-manager  { background: rgba(79,142,247,0.1); color: #4f8ef7; border: 1px solid rgba(79,142,247,0.2); }
      .rpm-role-employee { background: rgba(61,214,140,0.1); color: #3dd68c; border: 1px solid rgba(61,214,140,0.2); }
      .rpm-role-leader   { background: rgba(79,142,247,0.1); color: #4f8ef7; border: 1px solid rgba(79,142,247,0.2); }
      .rpm-role-store    { background: rgba(61,214,140,0.1); color: #3dd68c; border: 1px solid rgba(61,214,140,0.2); }

      /* ── MAIN CONTENT ── */
      .rpm-main-content { margin-left: 200px !important; }

      /* ── HAMBURGER (hidden on desktop) ── */
      .rpm-hamburger {
        display: none; position: fixed; top: 12px; left: 12px; z-index: 300;
        width: 40px; height: 40px; background: #0f0f1a;
        border: 1px solid rgba(255,255,255,0.1); border-radius: 10px;
        align-items: center; justify-content: center; cursor: pointer;
        flex-direction: column; gap: 5px; padding: 10px;
        box-shadow: 0 4px 16px rgba(0,0,0,0.4);
      }
      .rpm-hamburger span {
        display: block; width: 18px; height: 2px;
        background: #f7c34f; border-radius: 2px;
        transition: all 0.2s;
      }

      /* ── OVERLAY (mobile) ── */
      .rpm-overlay {
        display: none; position: fixed; inset: 0;
        background: rgba(0,0,0,0.6); z-index: 199;
        backdrop-filter: blur(2px);
      }
      .rpm-overlay.open { display: block; }

      /* ── MOBILE TOPBAR ── */
      .rpm-mobile-topbar {
        display: none; position: fixed; top: 0; left: 0; right: 0;
        height: 56px; background: #0f0f1a;
        border-bottom: 1px solid rgba(255,255,255,0.06);
        align-items: center; padding: 0 16px 0 60px;
        z-index: 150; gap: 10px;
      }
      .rpm-mobile-topbar-title {
        font-family: 'Syne', sans-serif; font-size: 16px; font-weight: 800; color: #f7c34f;
      }
      .rpm-mobile-topbar-user {
        margin-left: auto; font-size: 12px; color: #5a5a7a;
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 120px;
      }

      /* ── RESPONSIVE ── */
      @media (max-width: 768px) {
        .rpm-sidebar {
          transform: translateX(-100%);
          width: 240px;
          box-shadow: 4px 0 24px rgba(0,0,0,0.5);
        }
        .rpm-sidebar.open { transform: translateX(0); }
        .rpm-hamburger { display: flex; }
        .rpm-mobile-topbar { display: flex; }
        .rpm-main-content {
          margin-left: 0 !important;
          padding-top: 56px;
        }
        /* Make tables scrollable on mobile */
        .table-wrap, [style*="overflow-x:auto"] { overflow-x: auto; -webkit-overflow-scrolling: touch; }
        /* Stack grids on mobile */
        .summary-grid, .perf-grid, .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
        .store-grid { grid-template-columns: 1fr 1fr !important; }
        /* Bigger touch targets */
        .rpm-nav-btn { padding: 14px 20px; }
      }
      @media (max-width: 420px) {
        .summary-grid, .perf-grid, .stats-grid { grid-template-columns: 1fr 1fr !important; }
      }
    `;
    document.head.appendChild(style);

    const role       = _role || 'employee';
    const name       = _user?.email?.split('@')[0] || _profile?.name || '—';
    const store      = _profile?.stores?.name || '';
    const roleLabel  = role === 'employee' ? 'Agent' : role === 'branch' ? 'Branch' : role.charAt(0).toUpperCase() + role.slice(1);

    const isApp = window.matchMedia('(display-mode: standalone)').matches ||
                  navigator.standalone === true ||
                  document.referrer.includes('android-app://') ||
                  window.Capacitor?.isNativePlatform?.() === true;

    const allLinks = [
      { href: 'dashboard.html',   icon: '📊', label: 'Dashboard',   page: 'dashboard' },
      { href: 'calculator.html',  icon: '⚡', label: 'Calculator',  page: 'calculator' },
      { href: 'form.html',        icon: '📋', label: 'Form',        page: 'form' },
      { href: 'reports.html',     icon: '📑', label: 'Reports',     page: 'reports' },
      { href: 'submissions.html', icon: '🗂',  label: 'Submissions', page: 'submissions' },

            // ⏸️ Numbers مخفي مؤقتاً — شيل التعليق عشان يرجع
      // (['admin','manager','leader'].includes(_role)
      //   ? { href: 'admin.html?tab=numbers', icon: '📱', label: 'Numbers', page: 'numbers' }
      //   : { href: 'numbers.html',           icon: '📱', label: 'Numbers', page: 'numbers' }
      // ),
      { href: 'money.html', icon: '💵', label: 'Money Calc', page: 'money' },
      ...(['leader', 'manager', 'admin'].includes(_role) && !isGuest()
        ? [{ href: 'price-tags.html', icon: '🏷️', label: 'Price Tags', page: 'pricetags' }]
        : []),
      { href: 'draw.html',  icon: '🎯', label: 'Draw',       page: 'draw'  },
      { href: 'targets.html', icon: '🏹', label: 'Targets', page: 'targets' },
      { href: 'community.html', icon: '👥', label: 'Community', page: 'community' },
      { href: 'About.html', icon: 'ℹ️', label: 'About', page: 'about' },
      ...((_role === 'admin') ? [{ href: 'analytics.html', icon: '📈', label: 'Analytics', page: 'analytics' }] : []),
    ].filter(l => _perms.pages?.[l.page] !== false);

    const navHTML = allLinks.map(l =>
      `<a href="${l.href}" class="rpm-nav-btn${activePage === l.page ? ' active' : ''}" onclick="rpmCloseSidebar()">
        <span class="nav-icon">${l.icon}</span><span>${l.label}</span>
      </a>`
    ).join('');

    const adminBtn = (_role === 'admin')
      ? `<a href="admin.html" class="rpm-btn-nav rpm-admin" onclick="rpmCloseSidebar()"><span>⚙️</span><span>Admin</span></a>` : '';

    // Hamburger button
    const hamburger = document.createElement('button');
    hamburger.className = 'rpm-hamburger';
    hamburger.setAttribute('aria-label', 'Open menu');
    hamburger.innerHTML = `<span></span><span></span><span></span>`;
    hamburger.onclick = rpmToggleSidebar;
    document.body.appendChild(hamburger);

    // Overlay
    const overlay = document.createElement('div');
    overlay.className = 'rpm-overlay';
    overlay.id = 'rpmOverlay';
    overlay.onclick = rpmCloseSidebar;
    document.body.appendChild(overlay);

    // Mobile topbar
    const topbar = document.createElement('div');
    topbar.className = 'rpm-mobile-topbar';
    topbar.innerHTML = `
      <div class="rpm-mobile-topbar-title">⚡ RPM</div>
      <div class="rpm-mobile-topbar-user">${name}</div>
    `;
    document.body.appendChild(topbar);

    // Sidebar
    const sidebar = document.createElement('aside');
    sidebar.className = 'rpm-sidebar';
    sidebar.id = 'rpmSidebar';
    sidebar.innerHTML = `
      <div class="rpm-sidebar-logo">
        <div class="rpm-sidebar-logo-text">⚡ RPM</div>
      </div>
      <div class="rpm-sidebar-user" onclick="if(typeof switchTab==='function'){switchTab('profile',null);}else{window.location.href='dashboard.html#profile';}" style="cursor:pointer;text-align:center;padding:16px 12px;">
        <div style="width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,#f7c34f,#c9922a);display:flex;align-items:center;justify-content:center;font-family:'Syne',sans-serif;font-size:20px;font-weight:800;color:#0a0a0a;margin:0 auto 8px;overflow:hidden;border:2px solid rgba(247,195,79,0.3)" id="sidebarAvatarEl">
          ${_profile?.avatar_url ? `<img src="${_profile.avatar_url}" style="width:100%;height:100%;object-fit:cover" onerror="this.style.display='none'">` : `<img src="${_profile?.gender === 'F' ? 'https://sipudzdeouzqjigyoazg.supabase.co/storage/v1/object/public/avatars/F.png' : 'https://sipudzdeouzqjigyoazg.supabase.co/storage/v1/object/public/avatars/M.png'}" style="width:100%;height:100%;object-fit:cover">`}
        </div>
        <div class="rpm-sidebar-user-name" style="text-align:center">${_profile?.name || name}</div>
        <span class="rpm-role-badge rpm-role-${role}" style="margin-top:4px;display:inline-block">${roleLabel}</span>
      </div>
      <nav style="flex:1;padding:10px 0;overflow-y:auto;">
        <div class="rpm-nav-section">Menu</div>
        ${navHTML}
      </nav>
      <div class="rpm-sidebar-links">
        ${adminBtn}
        <button class="rpm-btn-logout" onclick="RPMAuth.logout()"><span>🚪</span><span>Logout</span></button>
      </div>
    `;

document.body.insertBefore(sidebar, document.body.firstChild);

    // Guest banner
    if (isGuest()) {
      const banner = document.createElement('div');
      banner.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:9999;background:rgba(247,195,79,0.12);border-bottom:1px solid rgba(247,195,79,0.25);padding:7px;text-align:center;font-size:12px;font-weight:600;color:#f7c34f;font-family:\'DM Sans\',sans-serif;';
      banner.textContent = '👀 Guest Mode — view only, changes won\'t be saved';
      document.body.insertBefore(banner, document.body.firstChild);
    }

    // Community unread badge
    (async () => {
      try {
        const { data: { session } } = await sb.auth.getSession();
        if (!session?.user) return;
        const { data } = await sb.from('messages').select('id').eq('receiver_id', session.user.id).eq('read', false);
        const count = data?.length || 0;
        if (count > 0) {
          const link = document.querySelector('.rpm-nav-btn[href="community.html"]');
          if (link) {
            const badge = document.createElement('span');
            badge.style.cssText = 'background:#FF4444;color:#fff;font-size:9px;font-weight:700;border-radius:10px;padding:1px 5px;margin-left:auto';
            badge.textContent = count > 99 ? '99+' : count;
            link.appendChild(badge);
          }
        }
      } catch(_) {}
    })();

    // Push main content to the right (desktop only)
    const main = document.querySelector('.page, .main, #mainApp');
    if (main) main.classList.add('rpm-main-content');
  }

  return { init, can, canPage, getUser, getProfile, getRole, getSb, logout, buildSidebar };
})();

// Global sidebar helpers (called from onclick in HTML)
function rpmToggleSidebar() {
  const s = document.getElementById('rpmSidebar');
  const o = document.getElementById('rpmOverlay');
  if (!s) return;
  const isOpen = s.classList.contains('open');
  s.classList.toggle('open', !isOpen);
  if (o) o.classList.toggle('open', !isOpen);
}
function rpmCloseSidebar() {
  const s = document.getElementById('rpmSidebar');
  const o = document.getElementById('rpmOverlay');
  if (s) s.classList.remove('open');
  if (o) o.classList.remove('open');
}

// ── OFFLINE SCREEN ──
(function() {
  const style = document.createElement('style');
  style.textContent = `
    .rpm-offline-screen {
      display: none;
      position: fixed; inset: 0; z-index: 99999;
      background: #080810;
      align-items: center; justify-content: center;
      flex-direction: column; gap: 0;
      font-family: 'DM Sans', sans-serif;
    }
    .rpm-offline-screen.show { display: flex; }
    .rpm-offline-icon {
      font-size: 64px; margin-bottom: 24px;
      animation: rpm-float 3s ease-in-out infinite;
    }
    @keyframes rpm-float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-12px); }
    }
    .rpm-offline-title {
      font-family: 'Syne', sans-serif;
      font-size: 26px; font-weight: 800;
      color: #f0f0f5; margin-bottom: 10px; text-align: center;
    }
    .rpm-offline-sub {
      font-size: 14px; color: #5a5a7a;
      text-align: center; margin-bottom: 32px;
      max-width: 260px; line-height: 1.6;
    }
    .rpm-offline-btn {
      padding: 14px 32px;
      background: linear-gradient(135deg, #f7c34f, #d4a030);
      border: none; border-radius: 14px;
      color: #0a0a0a; font-family: 'Syne', sans-serif;
      font-size: 15px; font-weight: 700;
      cursor: pointer; transition: opacity 0.2s, transform 0.15s;
    }
    .rpm-offline-btn:hover { opacity: 0.9; transform: translateY(-2px); }
    .rpm-offline-dots {
      display: flex; gap: 8px; margin-bottom: 32px;
    }
    .rpm-offline-dot {
      width: 8px; height: 8px; border-radius: 50%;
      background: #f7c34f; opacity: 0.3;
      animation: rpm-pulse 1.4s ease-in-out infinite;
    }
    .rpm-offline-dot:nth-child(2) { animation-delay: 0.2s; }
    .rpm-offline-dot:nth-child(3) { animation-delay: 0.4s; }
    @keyframes rpm-pulse {
      0%, 100% { opacity: 0.3; transform: scale(1); }
      50% { opacity: 1; transform: scale(1.3); }
    }
    .rpm-offline-glow {
      position: absolute; width: 300px; height: 300px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(247,195,79,0.06) 0%, transparent 70%);
      top: 50%; left: 50%; transform: translate(-50%, -50%);
      pointer-events: none;
    }
  `;
  document.head.appendChild(style);

  const screen = document.createElement('div');
  screen.className = 'rpm-offline-screen';
  screen.id = 'rpmOfflineScreen';
  screen.innerHTML = `
    <div class="rpm-offline-glow"></div>
    <div class="rpm-offline-icon">📡</div>
    <div class="rpm-offline-title">No Connection</div>
    <div class="rpm-offline-sub">You need an internet connection to use NU tools.</div>
    <div class="rpm-offline-dots">
      <div class="rpm-offline-dot"></div>
      <div class="rpm-offline-dot"></div>
      <div class="rpm-offline-dot"></div>
    </div>
    <button class="rpm-offline-btn" onclick="rpmRetryConnection()">⚡ Try Again</button>
  `;

  function show() { screen.classList.add('show'); }
  function hide() { screen.classList.remove('show'); }

  function check() {
    if (!navigator.onLine) { show(); } else { hide(); }
  }

  window.rpmRetryConnection = function() {
    const btn = screen.querySelector('.rpm-offline-btn');
    btn.textContent = 'Checking...';
    btn.disabled = true;
    setTimeout(() => {
      if (navigator.onLine) {
        hide();
        window.location.reload();
      } else {
        btn.textContent = '⚡ Try Again';
        btn.disabled = false;
        screen.querySelector('.rpm-offline-icon').style.animation = 'none';
        setTimeout(() => { screen.querySelector('.rpm-offline-icon').style.animation = ''; }, 100);
      }
    }, 1500);
  };

  window.addEventListener('online',  hide);
  window.addEventListener('offline', show);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      document.body.appendChild(screen);
      check();
    });
  } else {
    document.body.appendChild(screen);
    check();
  }
})();
