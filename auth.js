// =============================================
// Realtime RPM — Shared Auth Module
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
  // pageName: 'dashboard' | 'form' | 'reports' | 'submissions' | 'admin'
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

    // Check page access
    if (pageName && _perms.pages[pageName] === false) {
      // No access → redirect to appropriate page
      const fallback = _role === 'branch' ? 'form.html' : 'dashboard.html';
      window.location.href = fallback;
      return null;
    }

    return { user: _user, profile: _profile, role: _role, perms: _perms, sb };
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

    const allLinks = [
      { href: 'dashboard.html',   icon: '📊', label: 'Dashboard',   page: 'dashboard' },
      { href: 'form.html',        icon: '📋', label: 'Form',        page: 'form' },
      { href: 'reports.html',     icon: '📑', label: 'Reports',     page: 'reports' },
      { href: 'submissions.html', icon: '🗂',  label: 'Submissions', page: 'submissions' },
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
      <div class="rpm-sidebar-user">
        <div class="rpm-sidebar-user-name">${name}</div>
        <span class="rpm-role-badge rpm-role-${role}">${roleLabel}</span>
        ${store ? `<div class="rpm-sidebar-user-store">· ${store}</div>` : ''}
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

    // Push main content to the right (desktop only)
    const main = document.querySelector('.page, .main, #mainApp');
    if (main) main.classList.add('rpm-main-content');
  }

  // Attach responsive mobile behavior to an existing .sidebar element in the page
  // Call this from pages that have their own hardcoded sidebar HTML
  function initResponsiveSidebar() {
    const sidebar = document.querySelector('.sidebar');
    if (!sidebar) return;

    // Inject mobile styles if not already present
    if (!document.getElementById('rpm-mobile-styles')) {
      const style = document.createElement('style');
      style.id = 'rpm-mobile-styles';
      style.textContent = `
        @media (max-width: 768px) {
          .sidebar {
            transform: translateX(-100%);
            transition: transform 0.25s ease !important;
            z-index: 200 !important;
            box-shadow: 4px 0 24px rgba(0,0,0,0.5);
          }
          .sidebar.open { transform: translateX(0) !important; }
          .rpm-hamburger { display: flex !important; }
          .rpm-mobile-topbar { display: flex !important; }
          .main-content, .main-content { margin-left: 0 !important; padding-top: 56px; }
          .table-wrap { overflow-x: auto; -webkit-overflow-scrolling: touch; }
          .summary-grid, .perf-grid, .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .store-grid { grid-template-columns: 1fr 1fr !important; }
          .rpm-nav-btn, .tab-nav-btn { padding: 14px 20px !important; }
        }
        @media (max-width: 420px) {
          .summary-grid, .perf-grid, .stats-grid { grid-template-columns: 1fr 1fr !important; }
        }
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
          background: #f7c34f; border-radius: 2px; transition: all 0.2s;
        }
        .rpm-overlay {
          display: none; position: fixed; inset: 0;
          background: rgba(0,0,0,0.6); z-index: 199;
          backdrop-filter: blur(2px);
        }
        .rpm-overlay.open { display: block; }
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
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 140px;
        }
      `;
      document.head.appendChild(style);
    }

    // Add id if missing so rpmToggleSidebar can find it
    if (!sidebar.id) sidebar.id = 'rpmSidebar';
    else if (sidebar.id !== 'rpmSidebar') sidebar.id = 'rpmSidebar';

    // Hamburger button
    if (!document.querySelector('.rpm-hamburger')) {
      const hamburger = document.createElement('button');
      hamburger.className = 'rpm-hamburger';
      hamburger.setAttribute('aria-label', 'Open menu');
      hamburger.innerHTML = `<span></span><span></span><span></span>`;
      hamburger.onclick = rpmToggleSidebar;
      document.body.appendChild(hamburger);
    }

    // Overlay
    if (!document.getElementById('rpmOverlay')) {
      const overlay = document.createElement('div');
      overlay.className = 'rpm-overlay';
      overlay.id = 'rpmOverlay';
      overlay.onclick = rpmCloseSidebar;
      document.body.appendChild(overlay);
    }

    // Mobile topbar
    if (!document.querySelector('.rpm-mobile-topbar')) {
      const name = _user?.email?.split('@')[0] || _profile?.name || '—';
      const topbar = document.createElement('div');
      topbar.className = 'rpm-mobile-topbar';
      topbar.innerHTML = `
        <div class="rpm-mobile-topbar-title">⚡ RPM</div>
        <div class="rpm-mobile-topbar-user">${name}</div>
      `;
      document.body.appendChild(topbar);
    }

    // Close sidebar when any nav link inside it is clicked
    sidebar.querySelectorAll('a, button:not(.btn-logout)').forEach(el => {
      el.addEventListener('click', () => {
        // Only close on mobile
        if (window.innerWidth <= 768) rpmCloseSidebar();
      });
    });
  }

  return { init, can, canPage, getUser, getProfile, getRole, getSb, logout, buildSidebar, initResponsiveSidebar };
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
