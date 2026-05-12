// =============================================
// NU tools — Shared Auth Module (Mofidied for Avatars)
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
  async function init(pageName) {
    const { data: { session } } = await sb.auth.getSession();

    if (!session?.user) {
      window.location.href = 'index.html';
      return null;
    }

    _user = session.user;

    // Load profile (Updated to include avatar_url and name)
    const { data: prof } = await sb.from('profiles')
      .select('*, stores(name)')
      .eq('id', _user.id)
      .maybeSingle();
    
    _profile = prof;
    _role    = prof?.role || (isBranchEmail(_user.email) ? 'store' : 'employee');
    _perms   = await loadPermissions(_role);

    if (pageName && _perms.pages[pageName] === false) {
      const fallback = _role === 'branch' ? 'form.html' : 'dashboard.html';
      window.location.href = fallback;
      return null;
    }

    if (typeof initPushNotifications === 'function') {
      initPushNotifications(_user.id, sb);
    }

    return { user: _user, profile: _profile, role: _role, perms: _perms, sb };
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
      
      /* ── AVATAR STYLING ── */
      .rpm-sidebar-user { padding: 20px 16px; border-bottom: 1px solid rgba(255,255,255,0.06); display: flex; flex-direction: column; align-items: flex-start; }
      .rpm-avatar-container { 
        width: 48px; height: 48px; border-radius: 50%; 
        background: #14141f; border: 2px solid #f7c34f; 
        display: flex; align-items: center; justify-content: center; 
        overflow: hidden; margin-bottom: 12px; cursor: pointer;
      }
      .rpm-avatar-container img { width: 100%; height: 100%; object-fit: cover; }
      .rpm-avatar-letter { font-family: 'Syne', sans-serif; font-weight: 800; color: #f7c34f; font-size: 18px; }
      
      .rpm-sidebar-user-name { font-size: 13px; font-weight: 600; color: #f0f0f5; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; width: 100%; }
      .rpm-sidebar-user-store { font-size: 11px; color: #5a5a7a; margin-top: 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; width: 100%; }
      .rpm-nav-section { font-size: 9px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #5a5a7a; padding: 10px 20px 4px; }
      .rpm-nav-btn { display: flex; align-items: center; gap: 10px; width: 100%; padding: 10px 20px; font-size: 13px; font-weight: 500; color: #5a5a7a; border: none; background: none; cursor: pointer; font-family: 'DM Sans', sans-serif; border-left: 2px solid transparent; transition: all 0.15s; text-align: left; text-decoration: none; }
      .rpm-nav-btn:hover { background: #14141f; color: #f0f0f5; }
      .rpm-nav-btn.active { color: #f7c34f !important; background: rgba(247,195,79,0.06); border-left-color: #f7c34f; }
      .rpm-nav-btn .nav-icon { font-size: 16px; width: 22px; text-align: center; flex-shrink: 0; }
      .rpm-sidebar-links { padding: 10px 12px; border-top: 1px solid rgba(255,255,255,0.06); display: flex; flex-direction: column; gap: 4px; margin-top: auto; }
      .rpm-btn-nav { padding: 8px 12px; background: #14141f; border: 1px solid rgba(255,255,255,0.06); border-radius: 8px; color: #5a5a7a; font-size: 12px; cursor: pointer; transition: all 0.2s; font-family: 'DM Sans', sans-serif; text-decoration: none; display: flex; align-items: center; gap: 8px; }
      .rpm-btn-nav:hover { border-color: rgba(255,255,255,0.12); color: #f0f0f5; }
      .rpm-btn-nav.rpm-admin { background: rgba(247,195,79,0.08); border-color: rgba(247,195,79,0.2); color: #f7c34f; }
      .rpm-btn-logout { padding: 8px 12px; background: rgba(255,68,68,0.06); border: 1px solid rgba(255,68,68,0.15); border-radius: 8px; color: #ff6666; font-size: 12px; cursor: pointer; display: flex; align-items: center; gap: 8px; margin-top: 4px; width: 100%; }
      
      .rpm-role-badge { padding: 2px 8px; border-radius: 20px; font-size: 10px; font-weight: 700; margin-top: 4px; display: inline-block; }
      .rpm-role-admin    { background: rgba(247,195,79,0.1); color: #f7c34f; border: 1px solid rgba(247,195,79,0.2); }
      .rpm-role-manager  { background: rgba(79,142,247,0.1); color: #4f8ef7; border: 1px solid rgba(79,142,247,0.2); }
      .rpm-role-employee { background: rgba(61,214,140,0.1); color: #3dd68c; border: 1px solid rgba(61,214,140,0.2); }
      
      .rpm-main-content { margin-left: 200px !important; }

      @media (max-width: 768px) {
        .rpm-sidebar { transform: translateX(-100%); width: 240px; }
        .rpm-sidebar.open { transform: translateX(0); }
        .rpm-main-content { margin-left: 0 !important; padding-top: 56px; }
      }
    `;
    document.head.appendChild(style);

    const role       = _role || 'employee';
    const displayName= _profile?.name || _user?.email?.split('@')[0] || 'User';
    const avatarUrl  = _profile?.avatar_url;
    const storeName  = _profile?.stores?.name || '';
    const roleLabel  = role === 'employee' ? 'Agent' : role.charAt(0).toUpperCase() + role.slice(1);

    // Build Avatar HTML
    const avatarHTML = avatarUrl 
      ? `<img src="${avatarUrl}" alt="Avatar">` 
      : `<span class="rpm-avatar-letter">${displayName.charAt(0).toUpperCase()}</span>`;

    const allLinks = [
      { href: 'dashboard.html',   icon: '📊', label: 'Dashboard',   page: 'dashboard' },
      { href: 'form.html',        icon: '📋', label: 'Form',        page: 'form' },
      { href: 'reports.html',     icon: '📑', label: 'Reports',     page: 'reports' },
      { href: 'submissions.html', icon: '🗂',  label: 'Submissions', page: 'submissions' },
      { href: 'numbers.html',     icon: '📱', label: 'Numbers',     page: 'numbers' },
      { href: 'money.html',       icon: '💵', label: 'Money Calc',  page: 'money' },
      { href: 'About.html',       icon: 'ℹ️', label: 'About',       page: 'about' },
    ].filter(l => _perms.pages?.[l.page] !== false);

    const navHTML = allLinks.map(l =>
      `<a href="${l.href}" class="rpm-nav-btn${activePage === l.page ? ' active' : ''}" onclick="rpmCloseSidebar()">
        <span class="nav-icon">${l.icon}</span><span>${l.label}</span>
      </a>`
    ).join('');

    const adminBtn = (_role === 'admin')
      ? `<a href="admin.html" class="rpm-btn-nav rpm-admin"><span>⚙️</span><span>Admin</span></a>` : '';

    const sidebar = document.createElement('aside');
    sidebar.className = 'rpm-sidebar';
    sidebar.id = 'rpmSidebar';
    sidebar.innerHTML = `
      <div class="rpm-sidebar-logo">
        <div class="rpm-sidebar-logo-text">⚡ RPM</div>
      </div>
      <div class="rpm-sidebar-user">
        <div class="rpm-avatar-container" onclick="window.location.href='dashboard.html?tab=profile'">
          ${avatarHTML}
        </div>
        <div class="rpm-sidebar-user-name">${displayName}</div>
        <span class="rpm-role-badge rpm-role-${role}">${roleLabel}</span>
        ${storeName ? `<div class="rpm-sidebar-user-store">· ${storeName}</div>` : ''}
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
    const main = document.querySelector('.page, .main, #mainApp');
    if (main) main.classList.add('rpm-main-content');
  }

  return { init, buildSidebar, logout, getSb, getUser, getProfile };
})();

// Global Helpers
function rpmToggleSidebar() {
  const s = document.getElementById('rpmSidebar');
  if (s) s.classList.toggle('open');
}
function rpmCloseSidebar() {
  const s = document.getElementById('rpmSidebar');
  if (s) s.classList.remove('open');
}
