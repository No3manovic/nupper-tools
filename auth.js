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

    // Detect role
    if (isBranchEmail(_user.email)) {
      _role = 'branch';
      _profile = { name: _user.email.split('@')[0], role: 'branch', store_id: null };
      // Load store from profiles
      const { data: prof } = await sb.from('profiles')
        .select('*, stores(name)')
        .eq('id', _user.id)
        .maybeSingle();
      if (prof) _profile = { ..._profile, ...prof, role: 'branch' };
    } else {
      const { data: prof } = await sb.from('profiles')
        .select('*, stores(name)')
        .eq('id', _user.id)
        .maybeSingle();
      _profile = prof;
      _role    = prof?.role || 'employee';
    }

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

  return { init, can, canPage, getUser, getProfile, getRole, getSb, logout };
})();
