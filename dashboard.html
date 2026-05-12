<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <link rel="icon" type="image/x-icon" href="favicon.ico">
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>NU tools · Dashboard</title>
  <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet" />
  <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js"></script>
  <script src="https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js"></script>
<script src="firebase-init.js"></script>
<script src="updater.js"></script>
  <script src="auth.js"></script>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --bg: #080810; --surface: #0f0f1a; --surface2: #14141f;
      --border: rgba(255,255,255,0.06); --border-hover: rgba(255,255,255,0.12);
      --text: #f0f0f5; --muted: #5a5a7a; --accent: #f7c34f;
      --green: #3dd68c; --yellow: #f7c34f; --red: #FF4444; --blue: #4f8ef7;
      --radius: 16px;
    }
    html, body { background: var(--bg); color: var(--text); font-family: 'DM Sans', sans-serif; min-height: 100vh; overflow-x: hidden; }
    body::before { content: ''; position: fixed; inset: 0; background-image: linear-gradient(rgba(247,195,79,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(247,195,79,0.02) 1px, transparent 1px); background-size: 60px 60px; pointer-events: none; z-index: 0; }
    .glow { position: fixed; width: 700px; height: 700px; border-radius: 50%; background: radial-gradient(circle, rgba(247,195,79,0.05) 0%, transparent 70%); top: -300px; right: -200px; pointer-events: none; z-index: 0; }
    input[type=number]::-webkit-inner-spin-button, input[type=number]::-webkit-outer-spin-button { -webkit-appearance: none; }
    input[type=number] { -moz-appearance: textfield; }

    .app-layout { display: flex; min-height: 100vh; position: relative; z-index: 1; }
    .sidebar { width: 200px; flex-shrink: 0; background: var(--surface); border-right: 1px solid var(--border); display: flex; flex-direction: column; position: fixed; top: 0; left: 0; height: 100vh; z-index: 100; overflow-y: auto; }
    .sidebar-logo { padding: 20px 20px 16px; border-bottom: 1px solid var(--border); display: flex; align-items: center; gap: 10px; }
    .sidebar-logo-text { font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 800; color: var(--accent); }
    .sidebar-user { padding: 14px 16px; border-bottom: 1px solid var(--border); }
    .sidebar-user-name { font-size: 13px; font-weight: 600; color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .sidebar-user-role { margin-top: 4px; display: inline-block; padding: 2px 8px; border-radius: 20px; font-size: 10px; font-weight: 700; letter-spacing: 0.05em; }
    .sidebar-user-store { font-size: 11px; color: var(--muted); margin-top: 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .sidebar-nav { flex: 1; padding: 10px 0; }
    .sidebar-section { font-size: 9px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--muted); padding: 10px 20px 4px; }
    .tab-nav-btn { display: inline-flex; align-items: center; gap: 8px; padding: 10px 16px; font-size: 13px; font-weight: 600; color: var(--muted); border: 1px solid var(--border); background: var(--surface2); cursor: pointer; font-family: 'DM Sans', sans-serif; border-radius: 10px; transition: all 0.15s; white-space: nowrap; }
    .tab-nav-btn:hover { border-color: var(--border-hover); color: var(--text); }
    .tab-nav-btn.active { color: var(--accent); background: rgba(247,195,79,0.08); border-color: rgba(247,195,79,0.35); }
    .tab-nav-btn .tab-icon { font-size: 15px; }
    .sidebar-links { padding: 10px 12px; border-top: 1px solid var(--border); display: flex; flex-direction: column; gap: 4px; }
    .btn-nav { padding: 8px 12px; background: var(--surface2); border: 1px solid var(--border); border-radius: 8px; color: var(--muted); font-size: 12px; cursor: pointer; transition: all 0.2s; font-family: 'DM Sans', sans-serif; text-decoration: none; display: flex; align-items: center; gap: 8px; }
    .btn-nav:hover { border-color: var(--border-hover); color: var(--text); }
    .btn-admin { background: rgba(247,195,79,0.08); border-color: rgba(247,195,79,0.2); color: var(--accent); }
    .btn-admin:hover { background: rgba(247,195,79,0.15); }
    .btn-logout { padding: 8px 12px; background: rgba(255,68,68,0.06); border: 1px solid rgba(255,68,68,0.15); border-radius: 8px; color: #ff6666; font-size: 12px; cursor: pointer; font-family: 'DM Sans', sans-serif; display: flex; align-items: center; gap: 8px; transition: all 0.2s; margin-top: 4px; }
    .btn-logout:hover { background: rgba(255,68,68,0.12); }
    .nav-role { padding: 2px 8px; border-radius: 20px; font-size: 10px; font-weight: 700; }
    .nav-role.admin    { background: rgba(247,195,79,0.1); color: var(--accent); border: 1px solid rgba(247,195,79,0.2); }
    .nav-role.manager  { background: rgba(79,142,247,0.1); color: var(--blue);   border: 1px solid rgba(79,142,247,0.2); }
    .nav-role.employee { background: rgba(61,214,140,0.1); color: var(--green);  border: 1px solid rgba(61,214,140,0.2); }
    .nav-role.leader   { background: rgba(79,142,247,0.1); color: var(--blue);   border: 1px solid rgba(79,142,247,0.2); }
    .nav-role.store    { background: rgba(61,214,140,0.1); color: var(--green);  border: 1px solid rgba(61,214,140,0.2); }

    .main-content { margin-left: 220px; flex: 1; min-width: 0; }
    .page { position: relative; z-index: 1; padding: 24px 24px 80px; }
    .tab-content { display: none; }
    .tab-content.active { display: block; }
    .card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 20px; margin-bottom: 14px; }
    .card-label { font-size: 10px; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: var(--muted); margin-bottom: 16px; }
    .summary-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 14px; }
    .summary-card { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 16px; }
    .summary-card.good { border-color: rgba(61,214,140,0.2); }
    .summary-card.mid  { border-color: rgba(247,195,79,0.2); }
    .summary-card.bad  { border-color: rgba(255,68,68,0.2); }
    .sc-label { font-size: 9px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted); margin-bottom: 6px; }
    .sc-value { font-family: 'Syne', sans-serif; font-size: 22px; font-weight: 800; line-height: 1; }
    .sc-value.good { color: var(--green); } .sc-value.mid { color: var(--yellow); } .sc-value.bad { color: var(--red); }
    .sc-sub { font-size: 11px; color: var(--muted); margin-top: 4px; }
    .category { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); margin-bottom: 14px; overflow: hidden; }
    .category-header { padding: 12px 18px; background: rgba(255,255,255,0.02); border-bottom: 1px solid var(--border); font-size: 10px; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: var(--muted); }
    .category-body { padding: 14px; display: grid; gap: 10px; }
    .three-col { grid-template-columns: 1fr 1fr 1fr; }
    @media (max-width: 768px) { .three-col { grid-template-columns: 1fr 1fr !important; } }
    .product { background: var(--surface2); border: 1px solid var(--border); border-radius: 12px; padding: 14px; }
    .product-label { font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 700; color: var(--accent); margin-bottom: 10px; }
    .product-inputs { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .field { display: flex; flex-direction: column; gap: 5px; }
    label { font-size: 10px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted); white-space: nowrap; display: flex; align-items: center; gap: 4px; }
    input[type="number"], input[type="text"], input[type="date"] { background: var(--bg); border: 1px solid var(--border); border-radius: 10px; color: var(--text); font-family: 'DM Sans', sans-serif; font-size: 15px; padding: 10px 12px; transition: border-color 0.2s, box-shadow 0.2s; width: 100%; }
    input:focus { outline: none; border-color: var(--accent); box-shadow: 0 0 0 3px rgba(247,195,79,0.1); }
    input::placeholder { color: var(--muted); opacity: 0.5; }
    input[type="date"] { appearance: none; -webkit-appearance: none; color-scheme: dark; }
    .product-note { font-size: 10px; color: var(--muted); margin-top: 8px; padding-top: 8px; border-top: 1px solid var(--border); }
    .actions { display: grid; grid-template-columns: 1fr auto; gap: 10px; margin-bottom: 20px; }
    .btn-calc { padding: 14px 20px; background: linear-gradient(135deg, var(--accent), #d4a030); border: none; border-radius: 12px; color: #0a0a0a; font-family: 'Syne', sans-serif; font-size: 15px; font-weight: 700; cursor: pointer; transition: opacity 0.2s, transform 0.15s; }
    .btn-calc:hover { opacity: 0.9; transform: translateY(-2px); }
    .btn-calc:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
    .btn-secondary { padding: 12px 16px; background: var(--surface); border: 1px solid var(--border); border-radius: 12px; color: var(--muted); font-family: 'DM Sans', sans-serif; font-size: 13px; cursor: pointer; transition: all 0.2s; }
    .type-btn { flex:1; padding:10px 8px; background:var(--surface2); border:1px solid var(--border); border-radius:10px; color:var(--muted); font-family:'DM Sans',sans-serif; font-size:14px; font-weight:500; cursor:pointer; transition:all 0.2s; text-align:center; }
    .type-btn.active { background:rgba(247,195,79,0.1); border-color:rgba(247,195,79,0.4); color:var(--accent); font-weight:600; }
    .btn-secondary:hover { border-color: var(--border-hover); color: var(--text); }
    .results-box { display: none; }
    .overall-score { font-family: 'Syne', sans-serif; font-size: 52px; font-weight: 800; line-height: 1; }
    .overall-score.good { color: var(--green); } .overall-score.mid { color: var(--yellow); } .overall-score.bad { color: var(--red); }
    .status-pill { display: inline-flex; align-items: center; gap: 6px; padding: 5px 12px; border-radius: 20px; font-size: 12px; font-weight: 600; margin-top: 8px; }
    .status-pill.good { background: rgba(61,214,140,0.12); color: var(--green); border: 1px solid rgba(61,214,140,0.2); }
    .status-pill.mid  { background: rgba(247,195,79,0.12); color: var(--yellow); border: 1px solid rgba(247,195,79,0.2); }
    .status-pill.bad  { background: rgba(255,68,68,0.12); color: var(--red); border: 1px solid rgba(255,68,68,0.2); }
    .perf-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
    .perf-item { background: var(--surface2); border: 1px solid var(--border); border-radius: 10px; padding: 12px; }
    .perf-item.good { border-color: rgba(61,214,140,0.15); } .perf-item.mid { border-color: rgba(247,195,79,0.15); } .perf-item.bad { border-color: rgba(255,68,68,0.15); }
    .perf-name { font-size: 9px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: var(--muted); margin-bottom: 4px; }
    .perf-pct { font-family: 'Syne', sans-serif; font-size: 18px; font-weight: 800; line-height: 1; }
    .perf-pct.good { color: var(--green); } .perf-pct.mid { color: var(--yellow); } .perf-pct.bad { color: var(--red); }
    .divider { border: none; border-top: 1px solid var(--border); margin: 16px 0; }
    .table-wrap { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; min-width: 400px; }
    th { background: var(--surface2); color: var(--muted); font-size: 9px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; padding: 9px 12px; text-align: left; border-bottom: 1px solid var(--border); }
    td { padding: 10px 12px; border-bottom: 1px solid var(--border); }
    tr:last-child td { border-bottom: none; }
    .badge { display: inline-flex; align-items: center; padding: 2px 8px; border-radius: 20px; font-size: 11px; font-weight: 600; }
    .badge.good { background: rgba(61,214,140,0.12); color: var(--green); } .badge.mid { background: rgba(247,195,79,0.12); color: var(--yellow); } .badge.bad { background: rgba(255,68,68,0.12); color: var(--red); }
    .employee-card { background: var(--surface2); border: 1px solid var(--border); border-radius: 12px; padding: 16px; margin-bottom: 10px; transition: border-color 0.2s; }
    .employee-card.good { border-color: rgba(61,214,140,0.2); } .employee-card.mid { border-color: rgba(247,195,79,0.2); } .employee-card.bad { border-color: rgba(255,68,68,0.2); }
    .ec-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
    .ec-name { font-family: 'Syne', sans-serif; font-size: 15px; font-weight: 700; }
    .ec-score { font-family: 'Syne', sans-serif; font-size: 24px; font-weight: 800; }
    .ec-kpis { display: flex; gap: 12px; flex-wrap: wrap; }
    .ec-kpi { font-size: 11px; color: var(--muted); }
    .ec-kpi span { color: var(--text); font-weight: 600; }
    .history-item { background: var(--surface2); border: 1px solid var(--border); border-radius: 12px; padding: 16px; margin-bottom: 10px; transition: border-color 0.2s; }
    .history-item:hover { border-color: var(--border-hover); }
    .history-item.good { border-color: rgba(61,214,140,0.15); } .history-item.mid { border-color: rgba(247,195,79,0.15); } .history-item.bad { border-color: rgba(255,68,68,0.15); }
    .hi-date { font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700; }
    .hi-score { font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 800; }
    .hi-score.good { color: var(--green); } .hi-score.mid { color: var(--yellow); } .hi-score.bad { color: var(--red); }
    .hi-details { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 6px; }
    .hi-kpi { font-size: 11px; color: var(--muted); }
    .hi-kpi span { color: var(--text); font-weight: 600; }
    .hi-actions { display: flex; gap: 8px; margin-top: 10px; }
    .btn-sm { padding: 6px 12px; border-radius: 8px; font-size: 12px; cursor: pointer; border: 1px solid var(--border); background: var(--surface); color: var(--muted); font-family: 'DM Sans', sans-serif; transition: all 0.2s; }
    .btn-sm:hover { border-color: var(--border-hover); color: var(--text); }
    .btn-sm.danger:hover { border-color: rgba(255,68,68,0.4); color: var(--red); }
    .btn-sm.save { border-color: rgba(61,214,140,0.4); color: var(--green); }
    .btn-sm.save:hover { background: rgba(61,214,140,0.1); }
    .hi-inline-input { background: var(--bg); border: 1px solid var(--accent); border-radius: 8px; color: var(--text); font-family: 'DM Sans', sans-serif; font-size: 13px; padding: 4px 8px; width: 64px; text-align: center; }
    .month-selector { display: flex; align-items: center; gap: 12px; margin-bottom: 20px; }
    .month-selector select { background: var(--surface2); border: 1px solid var(--border); border-radius: 10px; color: var(--text); font-family: 'DM Sans', sans-serif; font-size: 14px; padding: 8px 12px; appearance: none; cursor: pointer; }
    .month-selector select:focus { outline: none; border-color: var(--accent); }
    .target-info { background: rgba(247,195,79,0.05); border: 1px solid rgba(247,195,79,0.15); border-radius: 12px; padding: 14px 16px; margin-bottom: 16px; font-size: 13px; color: var(--muted); line-height: 1.6; }
    .target-info strong { color: var(--accent); }
    .analytics-chart { background: var(--surface2); border: 1px solid var(--border); border-radius: 12px; padding: 20px; margin-bottom: 14px; }
    .chart-title { font-size: 10px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted); margin-bottom: 16px; }
    .toast { position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%) translateY(80px); background: var(--surface2); border: 1px solid var(--border); border-radius: 12px; padding: 12px 20px; font-size: 14px; color: var(--text); transition: transform 0.3s, opacity 0.3s; opacity: 0; z-index: 9999; white-space: nowrap; box-shadow: 0 8px 32px rgba(0,0,0,0.4); }
    .toast.show { transform: translateX(-50%) translateY(0); opacity: 1; }
    .loading { text-align: center; padding: 40px; color: var(--muted); font-size: 14px; }
    .empty { text-align: center; padding: 40px; color: var(--muted); }
    .empty-icon { font-size: 32px; margin-bottom: 12px; }
    .empty p { font-size: 14px; }
    .rpm-main-content { margin-left: 200px !important; }
    @media (max-width: 768px) {
      .rpm-main-content { margin-left: 0 !important; padding-top: 64px; }
      .summary-grid { grid-template-columns: repeat(2, 1fr); }
      .perf-grid { grid-template-columns: repeat(2, 1fr); }
      .category-body { grid-template-columns: 1fr 1fr !important; }
    }
  </style>
  <link rel="manifest" href="manifest.json">
  <meta name="theme-color" content="#080810">
  <meta name="mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
  <meta name="apple-mobile-web-app-title" content="RPM">
  <link rel="apple-touch-icon" href="icon-192.png">
</head>
<body>
<div class="glow"></div>
<div class="app-layout">
  <div class="main-content rpm-main-content">
    <div class="page">
      <div id="tabsNav" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px;"></div>
      <div id="mainPage"><div class="loading">Loading...</div></div>
    </div>
  </div>
</div>
<div class="toast" id="toast"></div>

<script>
let currentUser = null, userProfile = null, monthlyTargets = {}, analyticsChart = null;
let sb = null;

async function init() {
  const auth = await RPMAuth.init('dashboard');
  if (!auth) return;
  sb = auth.sb;
  currentUser = auth.user;
  userProfile = auth.profile;
  const role = auth.role;
  const perms = auth.perms;
  RPMAuth.buildSidebar('dashboard');
  buildUI(role, perms);
}

function buildUI(role, perms) {
  const isManager  = role === 'manager' || role === 'admin' || role === 'leader';
  const isEmployee = role === 'employee';
  const canStoreData = perms?.features?.view_store_data !== false;
  const canAdjust    = perms?.features?.manage_adjustments !== false;
  const canAnalytics = perms?.features?.view_analytics !== false;
  const canTargets   = perms?.features?.manage_targets !== false;
  document.getElementById('tabsNav').innerHTML = `
    ${isEmployee ? '<button class="tab-nav-btn active" onclick="switchTab(\'entry\',this)"><span class="tab-icon">📝</span> Daily Entry</button>' : ''}
    ${isManager && canStoreData ? '<button class="tab-nav-btn active" onclick="switchTab(\'storedata\',this)"><span class="tab-icon">📋</span> Store Data</button>' : ''}
    ${isManager && canAdjust ? '<button class="tab-nav-btn" onclick="switchTab(\'adjustment\',this)"><span class="tab-icon">📈</span> Achievement</button>' : ''}
    ${canAnalytics ? '<button class="tab-nav-btn" onclick="switchTab(\'analytics\',this)"><span class="tab-icon">📊</span> Analytics</button>' : ''}
    ${isEmployee ? '<button class="tab-nav-btn" onclick="switchTab(\'history\',this)"><span class="tab-icon">📅</span> History</button>' : ''}
    ${canTargets ? '<button class="tab-nav-btn" onclick="switchTab(\'targets\',this)"><span class="tab-icon">🎯</span> Targets</button>' : ''}
    <button class="tab-nav-btn" onclick="switchTab(\'calc\',this)"><span class="tab-icon">⚡</span> Calculator</button>
  `;
  document.getElementById('mainPage').innerHTML =
    (isEmployee ? buildEntryTab() : '') +
    (isManager ? buildStoreDataTab() : '') +
    (isManager ? buildAdjustmentTab() : '') +
    buildAnalyticsTab() +
    (isEmployee ? buildHistoryTab() : '') +
    buildTargetsTab() +
    buildCalcTab();

  populateMonthSelectors();
  const today = new Date(), pad = n => String(n).padStart(2,'0');
  const entryDateEl = document.getElementById('entryDate');
  if (entryDateEl) entryDateEl.value = `${today.getFullYear()}-${pad(today.getMonth()+1)}-${pad(today.getDate())}`;
  const calcDateEl = document.getElementById('calc_date');
  if(calcDateEl) calcDateEl.value = `${today.getFullYear()}-${pad(today.getMonth()+1)}-${pad(today.getDate())}`;
  loadTargets();
  if(isEmployee) { loadHistory(); }
  loadAnalytics();
  if (isManager) {
    loadStoreOverview(); loadStoreData(); loadAdjustment();
    document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
    const storeTab = document.getElementById('tab-storedata');
    if (storeTab) storeTab.classList.add('active');
  } else {
    loadEntryForDate();
  }
}

function buildEntryTab() { return `<div class="tab-content active" id="tab-entry">
  <div class="card" style="margin-bottom:14px"><div class="card-label">Entry Date</div>
    <div style="display:grid;grid-template-columns:1fr auto;gap:10px;align-items:end">
      <div class="field"><label>Date</label><input type="date" id="entryDate"></div>
      <button class="btn-secondary" onclick="loadEntryForDate()">Load</button>
    </div></div>
  <div class="category"><div class="category-header">📞 Voice & Consumer Voice</div>
    <div class="category-body" style="grid-template-columns:1fr 1fr;">
      <div class="product"><div class="product-label">Voice</div><div class="product-inputs">
        <div class="field"><label>Target 🔒</label><input type="number" id="e_voice_t" placeholder="—" readonly style="opacity:0.65;cursor:default"></div>
        <div class="field"><label>Sales</label><input type="number" id="e_voice_s" placeholder="0"></div>
      </div></div>
      <div class="product"><div class="product-label">Consumer Voice</div><div class="product-inputs">
        <div class="field"><label>Target 🔒</label><input type="number" id="e_cv_t" placeholder="—" readonly style="opacity:0.65;cursor:default"></div>
        <div class="field"><label>Sales</label><input type="number" id="e_cv_s" placeholder="0"></div>
      </div><div class="product-note">Based on Voice achievement</div></div>
    </div></div>
  <div class="category"><div class="category-header">⭐ EP</div>
    <div class="category-body three-col">
      <div class="product"><div class="product-label">EP Points</div><div class="product-inputs">
        <div class="field"><label>Target 🔒</label><input type="number" id="e_eppts_t" placeholder="—" readonly style="opacity:0.65;cursor:default"></div>
        <div class="field"><label>Sales</label><input type="number" id="e_eppts_s" placeholder="0"></div>
      </div></div>
      <div class="product"><div class="product-label">EP Lines</div><div class="product-inputs">
        <div class="field"><label>Target 🔒</label><input type="number" id="e_epln_t" placeholder="—" readonly style="opacity:0.65;cursor:default"></div>
        <div class="field"><label>Sales</label><input type="number" id="e_epln_s" placeholder="0"></div>
      </div></div>
      <div class="product"><div class="product-label">EP Gate</div><div class="product-inputs">
        <div class="field"><label>Target 🔒</label><input type="number" id="e_epgt_t" placeholder="—" readonly style="opacity:0.65;cursor:default"></div>
        <div class="field"><label>Sales</label><input type="number" id="e_epgt_s" placeholder="0"></div>
      </div></div>
    </div></div>
  <div class="category"><div class="category-header">📱 Terminals</div>
    <div class="category-body" style="grid-template-columns:1fr 1fr;">
      <div class="product"><div class="product-label">Terminals</div><div class="product-inputs">
        <div class="field"><label>Target 🔒</label><input type="number" id="e_term_t" placeholder="—" readonly style="opacity:0.65;cursor:default"></div>
        <div class="field"><label>Sales</label><input type="number" id="e_term_s" placeholder="0"></div>
      </div></div>
    </div></div>
  <div class="category"><div class="category-header">🌐 ADSL & Connectivity</div>
    <div class="category-body" style="grid-template-columns:1fr 1fr;">
      <div class="product"><div class="product-label">ADSL</div><div class="product-inputs">
        <div class="field"><label>Target 🔒</label><input type="number" id="e_adsl_t" placeholder="—" readonly style="opacity:0.65;cursor:default"></div>
        <div class="field"><label>Sales</label><input type="number" id="e_adsl_s" placeholder="0"></div>
      </div></div>
      <div class="product"><div class="product-label">Connectivity</div><div class="product-inputs">
        <div class="field"><label>Target 🔒</label><input type="number" id="e_conn_t" placeholder="—" readonly style="opacity:0.65;cursor:default"></div>
        <div class="field"><label>Sales</label><input type="number" id="e_conn_s" placeholder="0"></div>
      </div></div>
    </div></div>
  <div class="actions">
    <button class="btn-calc" id="saveBtn" onclick="saveEntry()">💾 Save Entry</button>
    <button class="btn-secondary" onclick="clearEntryForm()">Clear</button>
  </div>
  <div class="results-box" id="entryResults"><div class="card">
    <div style="display:flex;align-items:flex-start;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:16px">
      <div><div class="overall-score" id="r_overall">—</div>
        <div style="font-size:12px;color:var(--muted);margin-top:4px">Commission Achievement</div>
        <span class="status-pill" id="r_pill"></span></div>
      <div style="text-align:right"><div style="font-size:10px;color:var(--muted);margin-bottom:4px">DATE</div>
        <div style="font-family:'Syne',sans-serif;font-size:16px;font-weight:700" id="r_date">—</div></div>
    </div>
    <hr class="divider">
    <div class="card-label" style="margin-bottom:12px">KPI Achievement</div>
    <div class="perf-grid" id="r_perfGrid"></div>
    <hr class="divider">
    <div class="card-label" style="margin-bottom:12px">Commission Breakdown</div>
    <div class="table-wrap"><table>
      <thead><tr><th>Product</th><th>Weight</th><th>Achievement</th><th>Contribution</th><th>Impact</th></tr></thead>
      <tbody id="r_tableBody"></tbody><tfoot id="r_tableFoot"></tfoot>
    </table></div>
  </div></div>
</div>`; }

function buildStoreTab() { return `<div class="tab-content" id="tab-store">
  <div class="month-selector"><select id="storeMonth" onchange="loadStoreOverview()"></select></div>
  <div id="storeOverviewContent"><div class="loading">Loading store data...</div></div>
</div>`; }

function buildAnalyticsTab() {
  const isManager = userProfile?.role === 'admin' || userProfile?.role === 'manager' || userProfile?.role === 'leader';
  const viewSelector = isManager ? `
    <div style="display:flex;gap:6px;margin-bottom:14px;flex-wrap:wrap">
      <button class="type-btn active" id="ana-btn-all"      onclick="setAnalyticsView('all',this)">🏢 All Stores</button>
      <button class="type-btn"        id="ana-btn-store"    onclick="setAnalyticsView('store',this)">🏪 By Store</button>
      <button class="type-btn"        id="ana-btn-employee" onclick="setAnalyticsView('employee',this)">👤 By Employee</button>
    </div>
    <div id="anaSubSelector" style="margin-bottom:14px;display:none">
      <select id="anaSubSelect" onchange="loadAnalytics()" style="background:var(--surface2);border:1px solid var(--border);border-radius:10px;color:var(--text);font-family:'DM Sans',sans-serif;font-size:14px;padding:10px 14px;width:100%;appearance:none">
        <option value="">Select...</option>
      </select>
    </div>` : '';
  return `<div class="tab-content" id="tab-analytics">
  <div class="month-selector"><div class="month-picker" id="picker_analyticsMonth">
      <button class="month-picker-btn" onclick="changeMonth('analyticsMonth', -1)">&#8249;</button>
      <span class="month-picker-label" id="label_analyticsMonth"></span>
      <button class="month-picker-btn" onclick="changeMonth('analyticsMonth', 1)">&#8250;</button>
    </div>
    <input type="month" id="analyticsMonth" style="display:none!important;position:fixed;width:0;height:0;opacity:0" onchange="loadAnalytics(); updatePickerLabel('analyticsMonth')">
  </div>
  ${viewSelector}
  <div id="analyticsContent"><div class="loading">Loading...</div></div>
</div>`;
}

function buildHistoryTab() { return `<div class="tab-content" id="tab-history">
  <div class="month-selector"><select id="historyMonth" onchange="loadHistory()"></select></div>
  <div id="historyContent"><div class="loading">Loading...</div></div>
</div>`; }

function buildTargetsTab() {
  const isAdmin = userProfile?.role === 'admin';
  const storeSelector = isAdmin ? `
    <select id="targetStoreSelector" onchange="loadTargets()" style="background:var(--surface2);border:1px solid var(--border);border-radius:10px;color:var(--text);font-family:'DM Sans',sans-serif;font-size:14px;padding:8px 14px;min-width:200px;appearance:none;cursor:pointer">
      <option value="">— Select Store —</option>
    </select>` : '';
  return `<div class="tab-content" id="tab-targets">
  <div class="target-info"><strong>Monthly Targets</strong> — Set once per month. Used as default in daily entries.</div>
  <div class="month-selector" style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
    <div class="month-picker" id="picker_targetMonth">
      <button class="month-picker-btn" onclick="changeMonth('targetMonth', -1)">&#8249;</button>
      <span class="month-picker-label" id="label_targetMonth">—</span>
      <button class="month-picker-btn" onclick="changeMonth('targetMonth', 1)">&#8250;</button>
    </div>
    <input type="month" id="targetMonth" style="display:none!important;position:fixed;width:0;height:0;opacity:0" onchange="loadTargets(); updatePickerLabel('targetMonth')">
    ${storeSelector}
  </div>
  <div id="targetsFormContent">
    <div class="category"><div class="category-header">📞 Voice & Consumer Voice</div>
      <div class="category-body" style="grid-template-columns:1fr 1fr;">
        <div class="product"><div class="product-label">Voice</div><div class="field"><label>Monthly Target</label><input type="number" id="t_voice" placeholder="0"></div></div>
        <div class="product"><div class="product-label">Consumer Voice</div><div class="field"><label>Monthly Target</label><input type="number" id="t_cv" placeholder="0"></div></div>
      </div></div>
    <div class="category"><div class="category-header">⭐ EP</div>
      <div class="category-body three-col">
        <div class="product"><div class="product-label">EP Points</div><div class="field"><label>Monthly Target</label><input type="number" id="t_eppts" placeholder="0"></div></div>
        <div class="product"><div class="product-label">EP Lines</div><div class="field"><label>Monthly Target</label><input type="number" id="t_epln" placeholder="0"></div></div>
        <div class="product"><div class="product-label">EP Gate</div><div class="field"><label>Monthly Target</label><input type="number" id="t_epgt" placeholder="0"></div></div>
      </div></div>
    <div class="category"><div class="category-header">📱 Terminals</div>
      <div class="category-body" style="grid-template-columns:1fr 1fr;">
        <div class="product"><div class="product-label">Terminals</div><div class="field"><label>Monthly Target</label><input type="number" id="t_term" placeholder="0"></div></div>
      </div></div>
    <div class="category"><div class="category-header">🌐 ADSL & Connectivity</div>
      <div class="category-body" style="grid-template-columns:1fr 1fr;">
        <div class="product"><div class="product-label">ADSL</div><div class="field"><label>Monthly Target</label><input type="number" id="t_adsl" placeholder="0"></div></div>
        <div class="product"><div class="product-label">Connectivity</div><div class="field"><label>Monthly Target</label><input type="number" id="t_conn" placeholder="0"></div></div>
      </div></div>
    <button class="btn-calc" style="width:100%" onclick="saveTargets()">💾 Save Targets</button>
  </div>
</div>`; }

function buildStoreDataTab() {
  const isAdmin = userProfile?.role === 'admin';
  const storeSelector = isAdmin ? `
    <select id="storeSelector" onchange="loadStoreData()" style="background:var(--surface2);border:1px solid var(--border);border-radius:10px;color:var(--text);font-family:'DM Sans',sans-serif;font-size:14px;padding:8px 14px;min-width:180px;appearance:none;cursor:pointer">
      <option value="__all__" selected>🏢 All Stores</option>
    </select>` : '';
  return `<div class="tab-content" id="tab-storedata">
  <div class="month-selector" style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
    <div class="month-picker" id="picker_storeDataMonth">
      <button class="month-picker-btn" onclick="changeMonth('storeDataMonth', -1)">&#8249;</button>
      <span class="month-picker-label" id="label_storeDataMonth"></span>
      <button class="month-picker-btn" onclick="changeMonth('storeDataMonth', 1)">&#8250;</button>
    </div>
    <input type="month" id="storeDataMonth" style="display:none!important;position:fixed;width:0;height:0;opacity:0" onchange="loadStoreData(); updatePickerLabel('storeDataMonth')">
    ${storeSelector}
  </div>
  <div id="storeDataContent"><div class="loading">Loading...</div></div>
</div>`; }

function buildAdjustmentTab() {
  return `<div class="tab-content" id="tab-adjustment">
  <div class="month-selector" style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
    <div class="month-picker" id="picker_adjMonth">
      <button class="month-picker-btn" onclick="changeMonth('adjMonth', -1)">&#8249;</button>
      <span class="month-picker-label" id="label_adjMonth"></span>
      <button class="month-picker-btn" onclick="changeMonth('adjMonth', 1)">&#8250;</button>
    </div>
    <input type="month" id="adjMonth" style="display:none!important;position:fixed;width:0;height:0;opacity:0" onchange="loadAdjustment(); updatePickerLabel('adjMonth')">
    <select id="adjStoreSelector" onchange="loadAdjustment()" style="min-width:180px">
      <option value="__all__">🏢 All Stores</option>
    </select>
  </div>
  <div id="adjContent"><div class="loading">Loading...</div></div>
</div>`; }

async function getAdjustment(storeId, month) {
  const { data } = await sb.from('store_adjustments').select('*').eq('store_id', storeId).eq('month', month).maybeSingle();
  return data || {};
}

async function loadAllStoresSummary(month, startDate, endDate, container) {
  container.innerHTML = '<div class="loading">Loading all stores...</div>';
  const pad = n => String(n).padStart(2,'0');
  const [year, mon] = month.split('-');
  const monthDays = new Date(parseInt(year), parseInt(mon), 0).getDate();
  const realEnd = `${year}-${pad(parseInt(mon))}-${pad(monthDays)}`;
  const [storesRes, reportsRes, adjsRes] = await Promise.all([
    sb.from('stores').select('id, name').order('name').then(r => r.data || []),
    sb.from('daily_sales_reports').select('*').eq('shift','final_day').gte('date',startDate).lte('date',realEnd).then(r => r.data || []),
    sb.from('store_adjustments').select('*').eq('month',month).then(r => r.data || []),
  ]);
  const adjBadge = (v, a) => a ? `<span style="font-size:10px;color:${a>0?'var(--green)':'var(--red)'}"> (${a>0?'+':''}${a})</span>` : '';
  const rows = storesRes.map(store => {
    const rpts = reportsRes.filter(r => r.store_name === store.name);
    let t = {cv_sales:0,voice_sales:0,adsl:0,connectivity:0,ep_gas:0,terminal:0,vmt:0,red:0,mnp:0};
    rpts.forEach(r => { Object.keys(t).forEach(k => { t[k] += r[k]||0; }); });
    const adj = adjsRes.find(a => a.store_id === store.id) || {};
    const actual = {
      cv_sales:    t.cv_sales    + (adj.cv_adj||0),
      voice_sales: t.voice_sales + (adj.voice_adj||0),
      adsl:        t.adsl        + (adj.adsl_adj||0),
      connectivity:t.connectivity+ (adj.connectivity_adj||0),
      ep_gas:      t.ep_gas      + (adj.ep_adj||0),
      terminal:    t.terminal    + (adj.terminal_adj||0),
    };
    return `<tr>
      <td style="font-weight:700">${store.name}</td>
      <td>${actual.cv_sales}${adjBadge(t.cv_sales, adj.cv_adj||0)}</td>
      <td>${actual.voice_sales}${adjBadge(t.voice_sales, adj.voice_adj||0)}</td>
      <td>${actual.adsl}${adjBadge(t.adsl, adj.adsl_adj||0)}</td>
      <td>${actual.connectivity}${adjBadge(t.connectivity, adj.connectivity_adj||0)}</td>
      <td>${actual.ep_gas}${adjBadge(t.ep_gas, adj.ep_adj||0)}</td>
      <td>${actual.terminal}${adjBadge(t.terminal, adj.terminal_adj||0)}</td>
      <td>${t.vmt}</td><td>${t.red}</td><td>${t.mnp}</td>
    </tr>`;
  }).join('');
  let totals = {cv_sales:0,voice_sales:0,adsl:0,connectivity:0,ep_gas:0,terminal:0,vmt:0,red:0,mnp:0};
  reportsRes.forEach(r => { Object.keys(totals).forEach(k => { totals[k] += r[k]||0; }); });
  adjsRes.forEach(a => {
    totals.cv_sales    += a.cv_adj||0; totals.voice_sales += a.voice_adj||0;
    totals.adsl        += a.adsl_adj||0; totals.connectivity+= a.connectivity_adj||0;
    totals.ep_gas      += a.ep_adj||0; totals.terminal    += a.terminal_adj||0;
  });
  container.innerHTML = `<div class="card"><div class="card-label" style="margin-bottom:14px">🏢 All Stores Summary — ${month}</div>
    <div class="table-wrap"><table style="width:100%">
      <thead><tr style="text-align:center"><th>Store</th><th>CV Sales</th><th>Voice Sales</th><th>ADSL</th><th>Connectivity</th><th>EP GAs</th><th>Terminal</th><th>VMT</th><th>RED</th><th>MNP</th></tr></thead>
      <tbody>${rows}</tbody>
      <tfoot><tr style="background:var(--surface)"><td style="font-weight:800">Total</td>${Object.values(totals).map(v=>`<td style="font-weight:800;color:var(--accent)">${v}</td>`).join('')}</tr></tfoot>
    </table></div></div>`;
}

async function loadStoreData() {
  const sel = document.getElementById('storeDataMonth'); if(!sel) return;
  const month = sel.value, [year,mon] = month.split('-');
  const startDate = `${year}-${mon.padStart(2,'0')}-01`;
  const endDate   = `${year}-${mon.padStart(2,'0')}-31`;
  const container = document.getElementById('storeDataContent');
  const isAdmin = userProfile?.role === 'admin';
  let storeName = '', storeId = null;
  if (isAdmin) {
    const storeSel = document.getElementById('storeSelector');
    if (storeSel && storeSel.options.length === 1) {
      const { data: stores } = await sb.from('stores').select('id, name').order('name');
      (stores || []).forEach(s => {
        const opt = document.createElement('option');
        opt.value = s.name; opt.textContent = s.name;
        if (s.id === userProfile?.store_id) opt.selected = true;
        storeSel.appendChild(opt);
      });
    }
    const selectedStore = storeSel?.value || '';
    if (!selectedStore) { container.innerHTML = `<div class="empty"><div class="empty-icon">🏪</div><p>Select a store to view data.</p></div>`; return; }
    if (selectedStore === '__all__') { await loadAllStoresSummary(month, startDate, endDate, container); return; }
    storeName = selectedStore;
    const { data: sd } = await sb.from('stores').select('id').eq('name', selectedStore).single();
    storeId = sd?.id;
  } else {
    if(!userProfile?.store_id){ container.innerHTML=`<div class="empty"><div class="empty-icon">🏪</div><p>No store assigned.</p></div>`; return; }
    const { data: storeData } = await sb.from('stores').select('name').eq('id', userProfile.store_id).single();
    storeName = storeData?.name || '—'; storeId = userProfile.store_id;
  }
  const [reports, adj] = await Promise.all([
    sb.from('daily_sales_reports').select('*').eq('store_name', storeName).eq('shift', 'final_day').gte('date', startDate).lte('date', endDate).order('date', {ascending:true}).then(r => r.data),
    getAdjustment(storeId, month)
  ]);
  if(!reports || reports.length === 0){ container.innerHTML = `<div class="empty"><div class="empty-icon">📭</div><p>No Final Day reports for this month yet.</p></div>`; return; }
  let t = {cv_sales:0,cv_target:0,voice_sales:0,voice_target:0,adsl:0,connectivity:0,ep_gas:0,terminal:0,vmt:0,red:0,mnp:0,cr_sum:0,cr_count:0};
  reports.forEach(r => {
    t.cv_sales+=r.cv_sales||0; t.cv_target+=r.cv_target||0; t.voice_sales+=r.voice_sales||0; t.voice_target+=r.voice_target||0;
    t.adsl+=r.adsl||0; t.connectivity+=r.connectivity||0; t.ep_gas+=r.ep_gas||0; t.terminal+=r.terminal||0;
    t.vmt+=r.vmt||0; t.red+=r.red||0; t.mnp+=r.mnp||0;
    if(r.cr_pct){ t.cr_sum += r.cr_pct; t.cr_count++; }
  });
  const actual = {
    cv_sales:t.cv_sales+(adj.cv_adj||0), voice_sales:t.voice_sales+(adj.voice_adj||0),
    adsl:t.adsl+(adj.adsl_adj||0), connectivity:t.connectivity+(adj.connectivity_adj||0),
    ep_gas:t.ep_gas+(adj.ep_adj||0), terminal:t.terminal+(adj.terminal_adj||0),
    vmt:t.vmt+(adj.vmt_adj||0), red:t.red+(adj.red_adj||0), mnp:t.mnp+(adj.mnp_adj||0),
  };
  const avg_cr = t.cr_count > 0 ? (t.cr_sum/t.cr_count).toFixed(1)+'%' : '—';
  const hasAdj = Object.values(adj).some(v => typeof v === 'number' && v !== 0);
  const adjBadge = (orig, adjVal) => { if(!adjVal) return ''; const sign = adjVal > 0 ? '+' : ''; return `<span style="font-size:10px;color:${adjVal>0?'var(--green)':'var(--red)'};margin-left:4px">(${sign}${adjVal})</span>`; };
  container.innerHTML = `<div class="card" style="margin-bottom:14px">
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;flex-wrap:wrap;gap:8px">
      <div class="card-label" style="margin-bottom:0">📋 ${storeName} — ${reports.length} days</div>
      ${hasAdj ? `<span style="font-size:11px;padding:3px 10px;background:rgba(247,195,79,0.1);border:1px solid rgba(247,195,79,0.2);border-radius:20px;color:var(--accent)">⚖️ Adjustment applied</span>` : ''}
    </div>
    <div class="table-wrap"><table>
      <thead><tr><th>Date</th><th>CV</th><th>Voice</th><th>ADSL</th><th>Connectivity</th><th>EP</th><th>Terminal</th><th>VMT</th><th>RED</th><th>MNP</th><th>CR%</th></tr></thead>
      <tbody>${reports.map(r=>`<tr><td style="font-weight:600">${r.date}</td><td>${r.cv_sales||0}</td><td>${r.voice_sales||0}</td><td>${r.adsl||0}</td><td>${r.connectivity||0}</td><td>${r.ep_gas||0}</td><td>${r.terminal||0}</td><td>${r.vmt||0}</td><td>${r.red||0}</td><td>${r.mnp||0}</td><td>${r.cr_pct?r.cr_pct+'%':'—'}</td></tr>`).join('')}</tbody>
      <tfoot><tr>
        <td style="font-weight:700">Actual Total</td>
        <td style="font-weight:700;color:var(--accent)">${actual.cv_sales}${adjBadge(t.cv_sales, adj.cv_adj||0)}</td>
        <td style="font-weight:700;color:var(--accent)">${actual.voice_sales}${adjBadge(t.voice_sales, adj.voice_adj||0)}</td>
        <td style="font-weight:700">${actual.adsl}${adjBadge(t.adsl, adj.adsl_adj||0)}</td>
        <td style="font-weight:700">${actual.connectivity}${adjBadge(t.connectivity, adj.connectivity_adj||0)}</td>
        <td style="font-weight:700">${actual.ep_gas}${adjBadge(t.ep_gas, adj.ep_adj||0)}</td>
        <td style="font-weight:700">${actual.terminal}${adjBadge(t.terminal, adj.terminal_adj||0)}</td>
        <td style="font-weight:700">${actual.vmt}${adjBadge(t.vmt, adj.vmt_adj||0)}</td>
        <td style="font-weight:700">${actual.red}${adjBadge(t.red, adj.red_adj||0)}</td>
        <td style="font-weight:700">${actual.mnp}${adjBadge(t.mnp, adj.mnp_adj||0)}</td>
        <td style="font-weight:700">${avg_cr}</td>
      </tr></tfoot>
    </table></div></div>`;
}

function selectStoreFromTable(storeId) {
  const storeSel = document.getElementById('adjStoreSelector');
  if (storeSel) { storeSel.value = storeId; loadAdjustment(); }
}

async function loadAllStoresAchievement(month, startDate, endDate, container) {
  container.innerHTML = '<div class="loading">Loading all stores...</div>';
  const today = new Date();
  const [year, mon] = month.split('-');
  const monthDays = new Date(parseInt(year), parseInt(mon), 0).getDate();
  const isCurrentMonth = today.getFullYear() == parseInt(year) && today.getMonth()+1 == parseInt(mon);
  const dayOfMonth = isCurrentMonth ? today.getDate() : monthDays;
  const daysLeft = Math.max(1, monthDays - dayOfMonth);
  const dayRatio = dayOfMonth / monthDays;
  const pad = n => String(n).padStart(2,'0');
  const realEndDate = `${year}-${pad(parseInt(mon))}-${pad(monthDays)}`;
  const [storesRes, reportsRes, adjsRes, tgtsRes] = await Promise.all([
    sb.from('stores').select('id, name').order('name').then(r => r.data || []),
    sb.from('daily_sales_reports').select('*').eq('shift','final_day').gte('date',startDate).lte('date',realEndDate).then(r => r.data || []),
    sb.from('store_adjustments').select('*').eq('month',month).then(r => r.data || []),
    sb.from('monthly_targets').select('*').eq('month',month).then(r => r.data || []),
  ]);
  const cap = v => Math.min(v, 9.999);
  const achF = (s,t) => t === 0 ? 0 : s / t;
  const pct = (n, d=1) => (n*100).toFixed(d) + '%';
  const gcls = n => n >= 1 ? 'pct-good' : n >= 0.9 ? 'pct-mid' : 'pct-bad';
  const rows = storesRes.map(store => {
    const rpts = reportsRes.filter(r => r.store_name === store.name);
    let s = {cv:0,voice:0,ep:0,epln:0,epgt:0,term:0,adsl:0,conn:0};
    rpts.forEach(r => { s.cv+=r.cv_sales||0; s.voice+=r.voice_sales||0; s.ep+=r.ep_gas||0; s.epln+=r.ep_lines||0; s.epgt+=r.ep_accounts||0; s.term+=r.terminal||0; s.adsl+=r.adsl||0; s.conn+=r.connectivity||0; });
    const adj = adjsRes.find(a => a.store_id === store.id) || {};
    s.cv+=adj.cv_adj||0; s.voice+=adj.voice_adj||0; s.ep+=adj.ep_adj||0; s.epln+=adj.epln_adj||0; s.epgt+=adj.epgt_adj||0; s.term+=adj.terminal_adj||0; s.adsl+=adj.adsl_adj||0; s.conn+=adj.connectivity_adj||0;
    const tgt = tgtsRes.find(t => t.store_id === store.id) || {};
    const T = { cv:tgt.cv_target||0, voice:tgt.voice_target||0, ep:tgt.eppts_target||0, epln:tgt.epln_target||0, epgt:tgt.epgt_target||0, term:tgt.term_target||0, adsl:tgt.adsl_target||0, conn:tgt.conn_target||0 };
    const dr = (t, sold) => t > 0 ? Math.max(0, Math.ceil((t - sold) / daysLeft)) : '—';
    const vs_voice=achF(s.voice,T.voice), vs_cv_raw=achF(s.cv,T.cv);
    const cv_factor=vs_voice>=0.9?1:vs_voice>=0.5?0.75:0;
    const vs_epln=achF(s.epln,T.epln), vs_epgt=achF(s.epgt,T.epgt);
    const epln_factor=vs_epln>=0.9?1:vs_epln>=0.5?0.75:0;
    const ep_factor=T.epgt>0&&vs_epgt<1?epln_factor*vs_epgt:epln_factor;
    const vs_term=achF(s.term,T.term), vs_adsl=achF(s.adsl,T.adsl), vs_conn=achF(s.conn,T.conn);
    const re_cv=cap(achF(s.cv,T.cv)/(dayRatio||1)), re_voice=cap(vs_voice/(dayRatio||1));
    const re_ep=cap(achF(s.ep,T.ep)/(dayRatio||1)), re_epln=cap(achF(s.epln,T.epln)/(dayRatio||1));
    const re_epgt=cap(achF(s.epgt,T.epgt)/(dayRatio||1)), re_term=cap(vs_term/(dayRatio||1));
    const re_adsl=cap(vs_adsl/(dayRatio||1)), re_conn=cap(vs_conn/(dayRatio||1));
    const re_cv_f=re_voice>=0.9?1:re_voice>=0.5?0.75:0;
    const re_epln_f=(T.epln>0?cap(achF(s.epln,T.epln)/(dayRatio||1)):0)>=0.9?1:(T.epln>0?cap(achF(s.epln,T.epln)/(dayRatio||1)):0)>=0.5?0.75:0;
    const re_epgt_v=T.epgt>0?cap(achF(s.epgt,T.epgt)/(dayRatio||1)):1;
    const re_ep_f=T.epgt>0&&re_epgt_v<1?re_epln_f*re_epgt_v:re_epln_f;
    const consumer_box=re_cv*re_cv_f*0.60, ep_box=re_ep*re_ep_f*0.10, term_box=re_term*0.10, adsl_box=re_adsl*0.16, conn_box=re_conn*0.04;
    const total_proj=consumer_box+ep_box+term_box+adsl_box+conn_box;
    const totCls=total_proj>=1?'pct-good':total_proj>=0.9?'pct-mid':'pct-bad';
    const cc=v=>v>=1?'g':v>=0.9?'y':'r';
    const sp=(s,t)=>t>0?`<span class="${cc(s/t)}">${pct(s/t,0)}</span>`:'<span style="color:var(--muted)">—</span>';
    const rsp=v=>`<span class="${cc(v)}">${pct(v,0)}</span>`;
    const bsp=(box,w)=>`<span class="${cc(box/w)}" style="font-size:13px">${pct(box,1)}</span>`;
    const cv_re_adj=re_cv*re_cv_f, ep_re_adj=re_ep*re_ep_f;
    return `<tr data-store="${store.id}">
      <td class="store-col" onclick="selectStoreFromTable('${store.id}')" title="Click for details">${store.name}</td>
      <td>${T.voice||'—'}</td><td>${s.voice}</td><td>${sp(s.voice,T.voice)}</td><td>${rsp(re_voice)}</td><td>${dr(T.voice,s.voice)}</td>
      <td>${T.cv||'—'}</td><td>${s.cv}</td><td>${sp(s.cv,T.cv)}</td><td>${rsp(cv_re_adj)}</td><td>${dr(T.cv,s.cv)}</td>
      <td class="box-td">${bsp(consumer_box,0.6)}</td>
      <td>${T.ep||'—'}</td><td>${s.ep}</td><td>${sp(s.ep,T.ep)}</td><td>${rsp(ep_re_adj)}</td><td>${dr(T.ep,s.ep)}</td>
      <td>${T.epln||'—'}</td><td>${s.epln}</td><td>${sp(s.epln,T.epln)}</td><td>${rsp(re_epln)}</td><td>${dr(T.epln,s.epln)}</td>
      <td class="box-td">${bsp(ep_box,0.1)}</td>
      <td>${T.term||'—'}</td><td>${s.term}</td><td>${sp(s.term,T.term)}</td><td>${rsp(re_term)}</td><td>${dr(T.term,s.term)}</td>
      <td class="box-td">${bsp(term_box,0.1)}</td>
      <td>${T.adsl||'—'}</td><td>${s.adsl}</td><td>${sp(s.adsl,T.adsl)}</td><td>${rsp(re_adsl)}</td><td>${dr(T.adsl,s.adsl)}</td>
      <td class="box-td">${bsp(adsl_box,0.16)}</td>
      <td>${T.conn||'—'}</td><td>${s.conn}</td><td>${sp(s.conn,T.conn)}</td><td>${rsp(re_conn)}</td><td>${dr(T.conn,s.conn)}</td>
      <td class="box-td">${bsp(conn_box,0.04)}</td>
      <td class="total-td"><span class="${totCls}" style="font-weight:800;font-size:14px">${pct(total_proj,1)}</span></td>
    </tr>`;
  });
  container.innerHTML = `
    <style>
      .ach-wrap{overflow-x:auto;margin:0 -16px}.ach-table{width:100%;border-collapse:collapse;font-size:12px}
      .ach-table th{background:#1a3a6e;color:#fff;padding:7px 8px;text-align:center;border:1px solid rgba(255,255,255,0.1);font-size:10px;font-weight:700;white-space:nowrap}
      .ach-table th.gh{background:#0f2a5e;font-size:11px}.ach-table th.gh-box{background:rgba(30,60,120,0.9);font-size:11px;border-left:2px solid rgba(247,195,79,0.3)!important}
      .ach-table th.gh-total{background:rgba(20,80,50,0.9);font-size:12px}.ach-table th.store-th{text-align:left;min-width:130px}
      .ach-table td{padding:7px 9px;text-align:center;border:1px solid rgba(255,255,255,0.06);background:var(--surface2);font-size:12px}
      .ach-table td.store-col{text-align:center;font-weight:700;background:var(--surface);white-space:nowrap;cursor:pointer;font-size:13px}
      .ach-table td.store-col:hover{color:var(--accent)}.ach-table tr:hover td{background:rgba(255,255,255,0.025)}
      .g{color:var(--green);font-weight:700}.y{color:var(--yellow);font-weight:700}.r{color:var(--red);font-weight:700}
      .box-td{background:rgba(247,195,79,0.06)!important;border-left:2px solid rgba(247,195,79,0.2)!important;font-weight:800!important}
      .total-td{background:rgba(61,214,140,0.08)!important;border-left:2px solid rgba(61,214,140,0.3)!important;font-size:13px!important}
    </style>
    <div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);overflow:hidden;margin-bottom:14px">
      <div style="padding:14px 20px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;border-bottom:1px solid var(--border)">
        <div class="card-label" style="margin-bottom:0">📈 All Stores Achievement — ${month}</div>
        <span style="font-size:11px;color:var(--muted)">Day ${dayOfMonth}/${monthDays} · ${daysLeft} days left</span>
      </div>
      <div class="ach-wrap" style="margin:0">
        <table class="ach-table" id="allStoresTable">
          <thead>
            <tr>
              <th class="store-th" rowspan="2">Store</th>
              <th class="gh" colspan="5">📞 Voice / MI Point</th><th class="gh" colspan="5">🗣️ Consumer Voice (CV)</th>
              <th class="gh-box" rowspan="2">Consumer<br>Box%</th>
              <th class="gh" colspan="5">⭐ EP Points</th><th class="gh" colspan="5">📋 EP GAs</th>
              <th class="gh-box" rowspan="2">EP<br>Box%</th>
              <th class="gh" colspan="5">📱 Terminal</th><th class="gh-box" rowspan="2">Terminal<br>%</th>
              <th class="gh" colspan="5">🌐 ADSL</th><th class="gh-box" rowspan="2">ADSL<br>%</th>
              <th class="gh" colspan="5">🔗 Connectivity</th><th class="gh-box" rowspan="2">Connectivity<br>%</th>
              <th class="gh-total" rowspan="2">📊 Overall<br>Commission</th>
            </tr>
            <tr>
              <th>Target</th><th>Sales</th><th>MTD%</th><th>RE%</th><th>Daily Req</th>
              <th>Target</th><th>Sales</th><th>MTD%</th><th>RE%</th><th>Daily Req</th>
              <th>Target</th><th>Sales</th><th>MTD%</th><th>RE%</th><th>Daily Req</th>
              <th>Target</th><th>Sales</th><th>MTD%</th><th>RE%</th><th>Daily Req</th>
              <th>Target</th><th>Sales</th><th>MTD%</th><th>RE%</th><th>Daily Req</th>
              <th>Target</th><th>Sales</th><th>MTD%</th><th>RE%</th><th>Daily Req</th>
              <th>Target</th><th>Sales</th><th>MTD%</th><th>RE%</th><th>Daily Req</th>
            </tr>
          </thead>
          <tbody id="allStoresTbody">${rows.join('')}</tbody>
        </table>
      </div>
    </div>`;
}

let adjEditMode = false, adjCurrentData = {};

async function loadAdjustment() {
  const sel = document.getElementById('adjMonth'); if(!sel) return;
  const month = sel.value;
  const container = document.getElementById('adjContent');
  adjEditMode = false;
  const storeSel = document.getElementById('adjStoreSelector');
  if (storeSel && storeSel.options.length === 1) {
    const { data: stores } = await sb.from('stores').select('id, name').order('name');
    (stores || []).forEach(s => {
      const opt = document.createElement('option');
      opt.value = s.id; opt.textContent = s.name;
      if (s.id === userProfile?.store_id) opt.selected = true;
      storeSel.appendChild(opt);
    });
  }
  const storeId = storeSel?.value || '__all__';
  const [year, mon] = month.split('-');
  const startDate = `${year}-${mon.padStart(2,'0')}-01`;
  const endDate   = `${year}-${mon.padStart(2,'0')}-31`;
  if (storeId === '__all__') { await loadAllStoresAchievement(month, startDate, endDate, container); return; }
  const { data: storeInfo } = await sb.from('stores').select('name').eq('id', storeId).single();
  const storeName = storeInfo?.name || '';
  const [reportsRes, adjRes, tgtRes] = await Promise.all([
    sb.from('daily_sales_reports').select('*').eq('store_name', storeName).eq('shift','final_day').gte('date',startDate).lte('date',endDate).then(r=>r.data||[]),
    sb.from('store_adjustments').select('*').eq('store_id',storeId).eq('month',month).maybeSingle().then(r=>r.data||{}),
    sb.from('monthly_targets').select('*').eq('store_id',storeId).eq('month',month).order('created_at',{ascending:false}).limit(1).then(r=>r.data?.[0]||{})
  ]);
  let sales = {cv:0,voice:0,adsl:0,conn:0,ep:0,epln:0,epgt:0,term:0};
  reportsRes.forEach(r => { sales.cv+=r.cv_sales||0; sales.voice+=r.voice_sales||0; sales.adsl+=r.adsl||0; sales.conn+=r.connectivity||0; sales.ep+=r.ep_gas||0; sales.epln+=r.ep_lines||0; sales.epgt+=r.ep_accounts||0; sales.term+=r.terminal||0; });
  adjCurrentData = { month, adj: adjRes, sales, tgt: tgtRes };
  renderAdjustmentTable(false);
}

function renderAdjustmentTable(editMode) {
  adjEditMode = editMode;
  const { month, adj, sales, tgt } = adjCurrentData;
  const container = document.getElementById('adjContent');
  const pctF=(n,d=1)=>(n*100).toFixed(d)+'%';
  const achF=(s,t)=>t>0?s/t:0;
  const gcls=n=>n>=1?'var(--green)':n>=0.9?'var(--yellow)':'var(--red)';
  const cap=v=>Math.min(v,9.999);
  const today=new Date();
  const [year,mon]=month.split('-');
  const monthDays=new Date(parseInt(year),parseInt(mon),0).getDate();
  const isCurrentMonth=today.getFullYear()==parseInt(year)&&today.getMonth()+1==parseInt(mon);
  const dayOfMonth=isCurrentMonth?today.getDate():monthDays;
  const daysLeft=Math.max(1,monthDays-dayOfMonth);
  const dayRatio=dayOfMonth/monthDays;
  const S={cv:(sales.cv||0)+(adj.cv_adj||0),voice:(sales.voice||0)+(adj.voice_adj||0),ep:(sales.ep||0)+(adj.ep_adj||0),epln:(sales.epln||0)+(adj.epln_adj||0),epgt:(sales.epgt||0)+(adj.epgt_adj||0),term:(sales.term||0)+(adj.terminal_adj||0),adsl:(sales.adsl||0)+(adj.adsl_adj||0),conn:(sales.conn||0)+(adj.connectivity_adj||0)};
  const T={cv:tgt.cv_target||0,voice:tgt.voice_target||0,ep:tgt.eppts_target||0,epln:tgt.epln_target||0,epgt:tgt.epgt_target||0,term:tgt.term_target||0,adsl:tgt.adsl_target||0,conn:tgt.conn_target||0};
  const vs_voice=achF(S.voice,T.voice),vs_cv=achF(S.cv,T.cv),vs_ep=achF(S.ep,T.ep),vs_epln=achF(S.epln,T.epln),vs_epgt=achF(S.epgt,T.epgt),vs_term=achF(S.term,T.term),vs_adsl=achF(S.adsl,T.adsl),vs_conn=achF(S.conn,T.conn);
  const re_voice=cap(vs_voice/(dayRatio||1)),re_cv=cap(vs_cv/(dayRatio||1)),re_ep=cap(vs_ep/(dayRatio||1)),re_epln=cap(vs_epln/(dayRatio||1)),re_epgt=cap(vs_epgt/(dayRatio||1)),re_term=cap(vs_term/(dayRatio||1)),re_adsl=cap(vs_adsl/(dayRatio||1)),re_conn=cap(vs_conn/(dayRatio||1));
  const cv_factor_vs=vs_voice>=0.9?1:vs_voice>=0.5?0.75:0,cv_factor_re=re_voice>=0.9?1:re_voice>=0.5?0.75:0;
  const cv_factor_lbl=cv_factor_re===1?'100% counted':cv_factor_re===0.75?'75% counted':'Not counted';
  const epln_f_vs=vs_epln>=0.9?1:vs_epln>=0.5?0.75:0,epln_f_re=re_epln>=0.9?1:re_epln>=0.5?0.75:0;
  const ep_f_vs=T.epgt>0&&vs_epgt<1?epln_f_vs*vs_epgt:epln_f_vs,ep_f_re=T.epgt>0&&re_epgt<1?epln_f_re*re_epgt:epln_f_re;
  const ep_factor_lbl=ep_f_re===1?'100% counted':ep_f_re>0?(ep_f_re*100).toFixed(0)+'% counted':'Not counted';
  const consumer_box=re_cv*cv_factor_re*0.60,ep_box=re_ep*ep_f_re*0.10,term_box=re_term*0.10,adsl_box=re_adsl*0.16,conn_box=re_conn*0.04,total_proj=consumer_box+ep_box+term_box+adsl_box+conn_box;
  const vs_cv_adj=vs_cv*cv_factor_vs,vs_ep_adj=vs_ep*ep_f_vs;
  const vs_commission=cap(vs_cv_adj)*0.60+cap(vs_ep_adj)*0.10+cap(vs_term)*0.10+cap(vs_adsl)*0.16+cap(vs_conn)*0.04;
  const dr=(t,s)=>t>0?Math.max(0,Math.ceil((t-s)/daysLeft)):'—';
  const salesInp=(key,saleVal)=>editMode?`<input type="number" id="salesinp_${key}" value="${saleVal||0}" style="background:var(--bg);border:1px solid var(--accent);border-radius:8px;color:var(--text);font-family:'DM Sans',sans-serif;font-size:13px;padding:5px 8px;width:80px;text-align:center">`:`<span style="font-family:'Syne',sans-serif;font-weight:700">${saleVal}</span>`;
  const boxCls=v=>v>=0.9?'var(--green)':v>=0.6?'var(--yellow)':'var(--red)';
  const boxes=`<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px;margin-bottom:16px">
    <div style="background:var(--surface2);border:1px solid rgba(247,195,79,0.2);border-radius:12px;padding:14px"><div style="font-size:9px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:var(--muted);margin-bottom:8px">🗣️ Consumer Box</div><div style="font-size:10px;color:var(--muted);margin-bottom:4px">Voice RE: <span style="color:${gcls(re_voice)};font-weight:600">${pctF(re_voice)}</span> <span style="font-size:9px">(${cv_factor_lbl})</span></div><div style="font-size:10px;color:var(--muted);margin-bottom:8px">CV RE: <span style="color:${gcls(re_cv)};font-weight:600">${pctF(re_cv)}</span></div><div style="font-family:'Syne',sans-serif;font-size:22px;font-weight:800;color:${boxCls(consumer_box/0.6)}">${pctF(consumer_box,1)}</div><div style="font-size:10px;color:var(--muted);margin-top:4px">of 60%</div></div>
    <div style="background:var(--surface2);border:1px solid rgba(247,195,79,0.2);border-radius:12px;padding:14px"><div style="font-size:9px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:var(--muted);margin-bottom:8px">⭐ EP Box</div><div style="font-size:10px;color:var(--muted);margin-bottom:4px">EP RE: <span style="color:${gcls(re_ep)};font-weight:600">${pctF(re_ep)}</span></div><div style="font-size:10px;color:var(--muted);margin-bottom:8px"><span style="font-size:9px">${ep_factor_lbl}</span></div><div style="font-family:'Syne',sans-serif;font-size:22px;font-weight:800;color:${boxCls(ep_box/0.1)}">${pctF(ep_box,1)}</div><div style="font-size:10px;color:var(--muted);margin-top:4px">of 10%</div></div>
    <div style="background:var(--surface2);border:1px solid rgba(247,195,79,0.2);border-radius:12px;padding:14px"><div style="font-size:9px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:var(--muted);margin-bottom:8px">📱 Terminal</div><div style="font-size:10px;color:var(--muted);margin-bottom:8px">RE: <span style="color:${gcls(re_term)};font-weight:600">${pctF(re_term)}</span></div><div style="font-family:'Syne',sans-serif;font-size:22px;font-weight:800;color:${boxCls(term_box/0.1)}">${pctF(term_box,1)}</div><div style="font-size:10px;color:var(--muted);margin-top:4px">of 10%</div></div>
    <div style="background:var(--surface2);border:1px solid rgba(247,195,79,0.2);border-radius:12px;padding:14px"><div style="font-size:9px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:var(--muted);margin-bottom:8px">🌐 ADSL</div><div style="font-size:10px;color:var(--muted);margin-bottom:8px">RE: <span style="color:${gcls(re_adsl)};font-weight:600">${pctF(re_adsl)}</span></div><div style="font-family:'Syne',sans-serif;font-size:22px;font-weight:800;color:${boxCls(adsl_box/0.16)}">${pctF(adsl_box,1)}</div><div style="font-size:10px;color:var(--muted);margin-top:4px">of 16%</div></div>
    <div style="background:var(--surface2);border:1px solid rgba(247,195,79,0.2);border-radius:12px;padding:14px"><div style="font-size:9px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:var(--muted);margin-bottom:8px">🔗 Connectivity</div><div style="font-size:10px;color:var(--muted);margin-bottom:8px">RE: <span style="color:${gcls(re_conn)};font-weight:600">${pctF(re_conn)}</span></div><div style="font-family:'Syne',sans-serif;font-size:22px;font-weight:800;color:${boxCls(conn_box/0.04)}">${pctF(conn_box,1)}</div><div style="font-size:10px;color:var(--muted);margin-top:4px">of 4%</div></div>
    <div style="background:var(--surface2);border:1px solid ${total_proj>=1?'rgba(61,214,140,0.3)':total_proj>=0.9?'rgba(247,195,79,0.3)':'rgba(255,68,68,0.2)'};border-radius:12px;padding:14px"><div style="font-size:9px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:var(--muted);margin-bottom:8px">📊 Total Projection</div><div style="font-size:10px;color:var(--muted);margin-bottom:8px">VS: <span style="color:${gcls(vs_commission)};font-weight:600">${pctF(vs_commission,1)}</span></div><div style="font-family:'Syne',sans-serif;font-size:26px;font-weight:800;color:${gcls(total_proj)}">${pctF(total_proj,1)}</div><div style="font-size:10px;color:var(--muted);margin-top:4px">Projected Commission</div></div>
  </div>`;
  const tableRows=[
    {icon:'📞',label:'Voice Points',key:'voice',adjKey:'voice_adj',tgtKey:'voice_target',vs:vs_voice,re:re_voice,w:null},
    {icon:'🗣️',label:'Consumer Voice',key:'cv',adjKey:'cv_adj',tgtKey:'cv_target',vs:vs_cv,re:re_cv,w:0.60,note:cv_factor_lbl},
    {icon:'⭐',label:'EP Points',key:'ep',adjKey:'ep_adj',tgtKey:'eppts_target',vs:vs_ep,re:re_ep,w:0.10},
    {icon:'📋',label:'EP GAs',key:'epln',adjKey:'epln_adj',tgtKey:'epln_target',vs:vs_epln,re:re_epln,w:null,note:ep_factor_lbl},
    {icon:'🚪',label:'EP Gate',key:'epgt',adjKey:'epgt_adj',tgtKey:'epgt_target',vs:vs_epgt,re:re_epgt,w:null},
    {icon:'📱',label:'Terminal',key:'term',adjKey:'terminal_adj',tgtKey:'term_target',vs:vs_term,re:re_term,w:0.10},
    {icon:'🌐',label:'ADSL',key:'adsl',adjKey:'adsl_adj',tgtKey:'adsl_target',vs:vs_adsl,re:re_adsl,w:0.16},
    {icon:'🔗',label:'Connectivity',key:'conn',adjKey:'connectivity_adj',tgtKey:'conn_target',vs:vs_conn,re:re_conn,w:0.04},
  ].map(k=>{
    const sale=sales[k.key]||0,adjVal=adj[k.adjKey]||0,actual=sale+adjVal,target=tgt[k.tgtKey]||0;
    return `<tr><td style="font-weight:600">${k.icon} ${k.label}${k.note?`<div style="font-size:10px;color:var(--muted);font-weight:400">${k.note}</div>`:''}</td><td style="color:var(--muted)">${target||'—'}</td><td>${salesInp(k.key,actual)}</td>${!editMode?`<td><span style="color:${adjVal>0?'var(--green)':adjVal<0?'var(--red)':'var(--muted)'};font-weight:600">${adjVal>0?'+':''}${adjVal||0}</span></td>`:''}<td><span style="font-weight:700;color:${gcls(k.vs)}">${target>0?pctF(k.vs):'—'}</span></td><td><span style="font-weight:700;color:${gcls(k.re)}">${target>0?pctF(k.re):'—'}</span></td><td style="color:var(--muted);font-size:12px">${k.w?(k.w*100).toFixed(0)+'%':'—'}</td><td style="font-size:11px;color:var(--muted)">${k.w&&target>0?`<span style="color:${gcls(k.re*k.w/k.w)};font-weight:600">${pctF(k.re*(k.w||0),2)}</span>`:'—'}</td></tr>`;
  }).join('');
  const actions=editMode?`<div style="display:flex;gap:10px;margin-top:14px"><button class="btn-calc" style="flex:1" onclick="saveAdjustment()">💾 Save</button><button class="btn-secondary" onclick="renderAdjustmentTable(false)">✕ Cancel</button></div><div class="card" style="margin-top:14px"><div class="card-label" style="margin-bottom:8px">📝 Notes</div><textarea id="adj_notes" style="background:var(--bg);border:1px solid var(--border);border-radius:10px;color:var(--text);font-family:'DM Sans',sans-serif;font-size:14px;padding:10px 12px;width:100%;min-height:70px;resize:vertical" placeholder="Optional notes...">${adj?.notes||''}</textarea></div>`:`<div style="margin-top:14px;text-align:right"><button class="btn-calc" onclick="renderAdjustmentTable(true)">✏️ Edit Sales</button></div>`;
  container.innerHTML=`<div class="card" style="margin-bottom:14px"><div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px"><div class="card-label" style="margin-bottom:0">📈 Achievement — ${month}</div><span style="font-size:11px;color:var(--muted)">Day ${dayOfMonth}/${monthDays} · ${daysLeft} days left</span></div>${boxes}</div><div class="card"><div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px"><div class="card-label" style="margin-bottom:0">📋 KPI Breakdown</div>${adj?.updated_at?`<span style="font-size:11px;color:var(--muted)">Adj: ${new Date(adj.updated_at).toLocaleDateString()}</span>`:''}</div><div class="table-wrap"><table><thead><tr><th>KPI</th><th>Target</th><th>${editMode?'✏️ Edit Sales':'Sales'}</th>${!editMode?'<th>Adj</th>':''}<th>VS%</th><th>RE%</th><th>Weight</th><th>Projection</th></tr></thead><tbody>${tableRows}</tbody></table></div>${actions}</div>`;
}

async function saveAdjustment() {
  const { month, sales } = adjCurrentData;
  const g = id => parseFloat(document.getElementById(id)?.value) || 0;
  const adj = { store_id:document.getElementById('adjStoreSelector')?.value||userProfile.store_id, user_id:currentUser.id, month, cv_adj:g('salesinp_cv')-(sales.cv||0), voice_adj:g('salesinp_voice')-(sales.voice||0), adsl_adj:g('salesinp_adsl')-(sales.adsl||0), connectivity_adj:g('salesinp_conn')-(sales.conn||0), ep_adj:g('salesinp_ep')-(sales.ep||0), epln_adj:g('salesinp_epln')-(sales.epln||0), epgt_adj:g('salesinp_epgt')-(sales.epgt||0), terminal_adj:g('salesinp_term')-(sales.term||0), notes:document.getElementById('adj_notes')?.value||'', updated_at:new Date().toISOString() };
  const { error } = await sb.from('store_adjustments').upsert(adj, { onConflict: 'store_id,month' });
  if(error) return showToast('❌ ' + error.message);
  showToast('✓ Saved!'); await loadAdjustment();
}

function buildCalcTab() { return `<div class="tab-content" id="tab-calc">
  <div class="card" style="margin-bottom:14px">
    <div class="card-label">Info</div>
    <div style="display:grid;grid-template-columns:2fr 1fr;gap:12px">
      <div class="field"><label id="calcNameLabel">Name</label><input type="text" id="calc_name" placeholder="Name"></div>
      <div class="field"><label>Date</label><input type="date" id="calc_date"></div>
    </div>
  </div>
  <div class="category"><div class="category-header">📞 Voice & Consumer Voice</div>
    <div class="category-body" style="grid-template-columns:1fr 1fr;">
      <div class="product"><div class="product-label">Voice</div><div class="product-inputs">
        <div class="field"><label>Target</label><input type="number" id="calc_voice_t" placeholder="0"></div>
        <div class="field"><label>Sales</label><input type="number" id="calc_voice_s" placeholder="0"></div>
      </div></div>
      <div class="product"><div class="product-label">Consumer Voice</div><div class="product-inputs">
        <div class="field"><label>Target</label><input type="number" id="calc_cv_t" placeholder="0"></div>
        <div class="field"><label>Sales</label><input type="number" id="calc_cv_s" placeholder="0"></div>
      </div><div class="product-note">&lt;50% Voice → 0% · 50-89% → 75% · ≥90% → 100%</div></div>
    </div></div>
  <div class="category"><div class="category-header">⭐ EP</div>
    <div class="category-body three-col" id="calcEpBody">
      <div class="product"><div class="product-label">EP Points</div><div class="product-inputs">
        <div class="field"><label>Target</label><input type="number" id="calc_eppts_t" placeholder="0"></div>
        <div class="field"><label>Sales</label><input type="number" id="calc_eppts_s" placeholder="0"></div>
      </div></div>
      <div class="product"><div class="product-label">EP Lines</div><div class="product-inputs">
        <div class="field"><label>Target</label><input type="number" id="calc_epln_t" placeholder="0"></div>
        <div class="field"><label>Sales</label><input type="number" id="calc_epln_s" placeholder="0"></div>
      </div></div>
      <div class="product" id="calcEpGate"><div class="product-label">EP Gate</div><div class="product-inputs">
        <div class="field"><label>Target</label><input type="number" id="calc_epgt_t" placeholder="0"></div>
        <div class="field"><label>Sales</label><input type="number" id="calc_epgt_s" placeholder="0"></div>
      </div></div>
    </div></div>
  <div class="category"><div class="category-header">📱 Terminals</div>
    <div class="category-body" style="grid-template-columns:1fr 1fr;">
      <div class="product"><div class="product-label">Terminals</div><div class="product-inputs">
        <div class="field"><label>Target</label><input type="number" id="calc_term_t" placeholder="0"></div>
        <div class="field"><label>Sales</label><input type="number" id="calc_term_s" placeholder="0"></div>
      </div></div>
    </div></div>
  <div class="category"><div class="category-header">🌐 ADSL & Connectivity</div>
    <div class="category-body" style="grid-template-columns:1fr 1fr;">
      <div class="product"><div class="product-label">ADSL</div><div class="product-inputs">
        <div class="field"><label>Target</label><input type="number" id="calc_adsl_t" placeholder="0"></div>
        <div class="field"><label>Sales</label><input type="number" id="calc_adsl_s" placeholder="0"></div>
      </div></div>
      <div class="product"><div class="product-label">Connectivity</div><div class="product-inputs">
        <div class="field"><label>Target</label><input type="number" id="calc_conn_t" placeholder="0"></div>
        <div class="field"><label>Sales</label><input type="number" id="calc_conn_s" placeholder="0"></div>
      </div></div>
    </div></div>
  <div style="display:grid;grid-template-columns:1fr auto;gap:10px;margin-bottom:20px">
    <button class="btn-calc" onclick="runCalc()">⚡ Calculate Commission</button>
    <button class="btn-secondary" onclick="clearCalc()">Clear</button>
  </div>
  <div id="calcResults" style="display:none"></div>
</div>`; }

let calcType = 'store';
function calcSetType(t) {
  calcType = t;
  const gate = document.getElementById('calcEpGate');
  const body = document.getElementById('calcEpBody');
  if(gate) gate.style.display = t==='agent'?'none':'';
  if(body) body.style.gridTemplateColumns = t==='agent'?'1fr 1fr':'1fr 1fr 1fr';
}

function clearCalc() {
  ['calc_name','calc_voice_t','calc_voice_s','calc_cv_t','calc_cv_s','calc_eppts_t','calc_eppts_s','calc_epln_t','calc_epln_s','calc_epgt_t','calc_epgt_s','calc_term_t','calc_term_s','calc_adsl_t','calc_adsl_s','calc_conn_t','calc_conn_s'].forEach(id => { const el=document.getElementById(id); if(el) el.value=''; });
  const r = document.getElementById('calcResults'); if(r) r.style.display='none';
}

async function loadCalcData() {
  const role = userProfile?.role || 'employee';
  const isEmployee = role === 'employee';
  calcType = isEmployee ? 'agent' : 'store';
  const gate = document.getElementById('calcEpGate');
  const body = document.getElementById('calcEpBody');
  if(gate) gate.style.display = calcType==='agent'?'none':'';
  if(body) body.style.gridTemplateColumns = calcType==='agent'?'1fr 1fr':'1fr 1fr 1fr';

  const nl = document.getElementById('calcNameLabel');
  const ni = document.getElementById('calc_name');
  if(nl) nl.textContent = isEmployee ? 'Agent Name' : 'Store Name';
  if(ni) ni.placeholder = isEmployee ? 'Agent name' : 'Store name';

  const today = new Date();
  const yesterday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1);
  const pad = n => String(n).padStart(2,'0');
  const yStr = `${yesterday.getFullYear()}-${pad(yesterday.getMonth()+1)}-${pad(yesterday.getDate())}`;
  const month = `${yesterday.getFullYear()}-${pad(yesterday.getMonth()+1)}`;
  const startDate = `${yesterday.getFullYear()}-${pad(yesterday.getMonth()+1)}-01`;
  const calcDateEl = document.getElementById('calc_date');
  if (calcDateEl) calcDateEl.value = yStr;

  // ── Load targets ──
  // Employee: بياخد target بتاعه هو بس (store_id = null)
  // Manager/Leader: بياخد target الستور
  let tgt = null;
  if (isEmployee) {
    const { data: byUser } = await sb.from('monthly_targets').select('*')
      .eq('user_id', currentUser.id).eq('month', month).is('store_id', null).maybeSingle();
    tgt = byUser || null;
  } else {
    const { data: byUser } = await sb.from('monthly_targets').select('*')
      .eq('user_id', currentUser.id).eq('month', month).maybeSingle();
    if (byUser) { tgt = byUser; }
    else if (userProfile?.store_id) {
      const { data: byStore } = await sb.from('monthly_targets').select('*')
        .eq('store_id', userProfile.store_id).eq('month', month)
        .order('created_at', {ascending:false}).limit(1);
      tgt = byStore?.[0] || null;
    }
  }

  let totals = {voice:0, cv:0, eppts:0, epln:0, epgt:0, term:0, adsl:0, conn:0};

  if (isEmployee) {
    const { data: entries } = await sb.from('daily_entries')
      .select('voice_sales,cv_sales,eppts_sales,epln_sales,epgt_sales,term_sales,adsl_sales,conn_sales')
      .eq('user_id', currentUser.id).gte('date', startDate).lte('date', yStr);
    if (entries) entries.forEach(e => {
      totals.voice += parseFloat(e.voice_sales)||0; totals.cv += parseFloat(e.cv_sales)||0;
      totals.eppts += parseFloat(e.eppts_sales)||0; totals.epln += parseFloat(e.epln_sales)||0;
      totals.epgt += parseFloat(e.epgt_sales)||0; totals.term += parseFloat(e.term_sales)||0;
      totals.adsl += parseFloat(e.adsl_sales)||0; totals.conn += parseFloat(e.conn_sales)||0;
    });
  } else {
    const { data: storeInfo } = await sb.from('stores').select('name').eq('id', userProfile.store_id).single();
    const storeName = storeInfo?.name;
    if (storeName) {
      const [reports, adj] = await Promise.all([
        sb.from('daily_sales_reports').select('*').eq('store_name', storeName).eq('shift','final_day').gte('date', startDate).lte('date', yStr).then(r => r.data || []),
        getAdjustment(userProfile.store_id, month)
      ]);
      reports.forEach(r => {
        totals.cv+=parseFloat(r.cv_sales)||0; totals.voice+=parseFloat(r.voice_sales)||0;
        totals.adsl+=parseFloat(r.adsl)||0; totals.conn+=parseFloat(r.connectivity)||0;
        totals.eppts+=parseFloat(r.ep_gas)||0; totals.term+=parseFloat(r.terminal)||0;
      });
      totals.cv+=adj.cv_adj||0; totals.voice+=adj.voice_adj||0; totals.adsl+=adj.adsl_adj||0;
      totals.conn+=adj.connectivity_adj||0; totals.eppts+=adj.ep_adj||0; totals.term+=adj.terminal_adj||0;
    }
  }

  // Fill sales inputs
  const salesMap = {voice:'calc_voice_s',cv:'calc_cv_s',eppts:'calc_eppts_s',epln:'calc_epln_s',epgt:'calc_epgt_s',term:'calc_term_s',adsl:'calc_adsl_s',conn:'calc_conn_s'};
  Object.entries(salesMap).forEach(([k,id]) => { const el=document.getElementById(id); if(el) el.value = totals[k] || ''; });

  // Fill targets — خانات مش readonly
  if (tgt) {
    const tgtMap = {voice_target:'calc_voice_t',cv_target:'calc_cv_t',eppts_target:'calc_eppts_t',epln_target:'calc_epln_t',epgt_target:'calc_epgt_t',term_target:'calc_term_t',adsl_target:'calc_adsl_t',conn_target:'calc_conn_t'};
    Object.entries(tgtMap).forEach(([key,id]) => { const el=document.getElementById(id); if(el && tgt[key]) el.value = tgt[key]; });
  }

  // Set name
  const nameEl = document.getElementById('calc_name');
  if(nameEl && !nameEl.value) {
    nameEl.value = userProfile?.name || currentUser?.email?.split('@')[0] || '';
  }

  runCalc();
}

function runCalc() {
  const g=id=>parseFloat(document.getElementById(id)&&document.getElementById(id).value)||0;
  const name=(document.getElementById('calc_name')&&document.getElementById('calc_name').value)||'--';
  const dateVal=(document.getElementById('calc_date')&&document.getElementById('calc_date').value)||'';
  const parts=dateVal?dateVal.split('-'):[];
  const monthDays=parts.length===3?new Date(parseInt(parts[0]),parseInt(parts[1]),0).getDate():30;
  const currentDay=parts.length===3?parseInt(parts[2]):monthDays;
  const dayRatio=currentDay>0?monthDays/currentDay:1;
  const cap=v=>Math.min(v,9.999), achF=(s,t)=>t===0?0:s/t;
  const voice_t=g('calc_voice_t'),voice_s=g('calc_voice_s'),cv_t=g('calc_cv_t'),cv_s=g('calc_cv_s');
  const eppts_t=g('calc_eppts_t'),eppts_s=g('calc_eppts_s'),epln_t=g('calc_epln_t'),epln_s=g('calc_epln_s');
  const epgt_t=g('calc_epgt_t'),epgt_s=g('calc_epgt_s'),term_t=g('calc_term_t'),term_s=g('calc_term_s');
  const adsl_t=g('calc_adsl_t'),adsl_s=g('calc_adsl_s'),conn_t=g('calc_conn_t'),conn_s=g('calc_conn_s');
  const vs_voice=achF(voice_s,voice_t),vs_cv_raw=achF(cv_s,cv_t),vs_eppts=achF(eppts_s,eppts_t),vs_epln=achF(epln_s,epln_t),vs_epgt=achF(epgt_s,epgt_t),vs_term=achF(term_s,term_t),vs_adsl=achF(adsl_s,adsl_t),vs_conn=achF(conn_s,conn_t);
  const re_voice=cap(vs_voice*dayRatio),re_cv_raw=cap(vs_cv_raw*dayRatio),re_eppts=cap(vs_eppts*dayRatio),re_epln=cap(vs_epln*dayRatio),re_epgt=cap(vs_epgt*dayRatio),re_term=cap(vs_term*dayRatio),re_adsl=cap(vs_adsl*dayRatio),re_conn=cap(vs_conn*dayRatio);
  const cv_factor=vs_voice>=0.9?1:vs_voice>=0.5?0.75:0,vs_cv_adj=vs_cv_raw*cv_factor;
  const re_cv_factor=re_voice>=0.9?1:re_voice>=0.5?0.75:0,re_cv_adj=cap(re_cv_raw*re_cv_factor);
  const epln_factor=vs_epln>=0.9?1:vs_epln>=0.5?0.75:0;
  let ep_factor=epln_factor;
  if(calcType==='store'&&epgt_t>0&&vs_epgt<1) ep_factor=epln_factor*vs_epgt;
  const vs_ep_adj=vs_eppts*ep_factor;
  const re_epln_f=re_epln>=0.9?1:re_epln>=0.5?0.75:0;
  let re_ep_f=re_epln_f;
  if(calcType==='store'&&epgt_t>0&&re_epgt<1) re_ep_f=re_epln_f*re_epgt;
  const re_ep_adj=cap(re_eppts*re_ep_f);
  const W={cv:0.60,ep:0.10,term:0.10,adsl:0.16,conn:0.04};
  const contrib_cv=re_cv_adj*W.cv,contrib_ep=re_ep_adj*W.ep,contrib_term=re_term*W.term,contrib_adsl=re_adsl*W.adsl,contrib_conn=re_conn*W.conn;
  const overall=contrib_cv+contrib_ep+contrib_term+contrib_adsl+contrib_conn;
  const perfItems=[
    {name:'Voice',icon:'📞',vs:vs_voice,re:re_voice,note:vs_voice>=0.9?'Voice ≥90%':vs_voice>=0.5?'Voice 50-89%':'Voice <50%'},
    {name:'Consumer Voice',icon:'🗣️',vs:vs_cv_raw,re:re_cv_raw,note:cv_factor===1?'100% counted':cv_factor===0.75?'75% counted':'Not counted'},
    {name:'EP Points',icon:'⭐',vs:vs_eppts,re:re_eppts,note:''},
    {name:'EP Lines',icon:'📋',vs:vs_epln,re:re_epln,note:epln_factor===1?'100% counted':epln_factor===0.75?'75% counted':'Not counted'},
    ...(calcType==='store'?[{name:'EP Gate',icon:'🚪',vs:vs_epgt,re:re_epgt,note:''}]:[]),
    {name:'Terminals',icon:'📱',vs:vs_term,re:re_term,note:''},
    {name:'ADSL',icon:'🌐',vs:vs_adsl,re:re_adsl,note:''},
    {name:'Connectivity',icon:'🔗',vs:vs_conn,re:re_conn,note:''},
  ];
  const rows=[{name:'🗣️ Consumer Voice',w:W.cv,vs:vs_cv_adj,re:re_cv_adj,c:contrib_cv},{name:'⭐ EP',w:W.ep,vs:vs_ep_adj,re:re_ep_adj,c:contrib_ep},{name:'📱 Terminals',w:W.term,vs:vs_term,re:re_term,c:contrib_term},{name:'🌐 ADSL',w:W.adsl,vs:vs_adsl,re:re_adsl,c:contrib_adsl},{name:'🔗 Connectivity',w:W.conn,vs:vs_conn,re:re_conn,c:contrib_conn}];
  const tc=overall>=1?'var(--green)':overall>=0.9?'var(--yellow)':'var(--red)';
  const container=document.getElementById('calcResults');
  container.style.display='block';
  container.innerHTML=`<div class="card"><div style="display:flex;align-items:flex-start;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:16px"><div><div class="overall-score ${gcls(overall)}">${pct(overall,2)}</div><div style="font-size:12px;color:var(--muted);margin-top:4px">Overall Commission Achievement (Projected)</div><span class="status-pill ${gcls(overall)}" style="margin-top:8px;display:inline-flex">${overall>=1?'✓ On Target':overall>=0.9?'◎ Almost There':'✗ Below Target'}</span></div><div style="text-align:right"><div style="font-size:10px;color:var(--muted);margin-bottom:4px">${calcType==='agent'?'AGENT':'STORE'}</div><div style="font-family:'Syne',sans-serif;font-size:18px;font-weight:700">${name}</div>${dateVal?`<div style="font-size:12px;color:var(--muted);margin-top:4px">${dateVal}</div>`:''}</div></div><hr class="divider"><div class="card-label" style="margin-bottom:12px">Product Achievement</div><div class="perf-grid">${perfItems.map(p=>`<div class="perf-item ${gcls(p.vs)}"><div class="perf-name">${p.icon} ${p.name}</div><div class="perf-pct ${gcls(p.vs)}">${pct(p.vs)}</div><div style="display:flex;gap:8px;margin-top:5px"><div style="font-size:10px;color:var(--muted)">VS <span style="font-weight:700;color:var(--text)">${pct(p.vs)}</span></div><div style="font-size:10px;color:var(--muted)">RE <span style="font-weight:700;color:var(--text)">${pct(p.re)}</span></div></div>${p.note?`<div style="font-size:9px;color:var(--muted);margin-top:3px">${p.note}</div>`:''}</div>`).join('')}</div><hr class="divider"><div class="card-label" style="margin-bottom:12px">Commission Breakdown</div><div class="table-wrap"><table><thead><tr><th>Product</th><th>Weight</th><th>VS</th><th>RE</th><th>Contribution</th><th>Impact</th></tr></thead><tbody>${rows.map(r=>{const imp=r.c-r.w;return`<tr><td>${r.name}</td><td style="color:var(--muted)">${pct(r.w,0)}</td><td><span class="badge ${gcls(r.vs)}">${pct(r.vs)}</span></td><td><span class="badge ${gcls(r.re)}">${pct(r.re)}</span></td><td style="font-weight:600">${pct(r.c)}</td><td><span class="badge ${imp>=0?'good':'bad'}">${imp>=0?'+':''}${pct(imp)}</span></td></tr>`;}).join('')}</tbody><tfoot><tr><td colspan="2" style="color:var(--muted);font-size:9px;text-transform:uppercase;letter-spacing:0.1em">Total</td><td colspan="2"></td><td colspan="2" style="color:${tc};font-family:'Syne',sans-serif;font-size:15px;font-weight:800">${pct(overall,2)}</td></tr></tfoot></table></div></div>`;
  container.scrollIntoView({behavior:'smooth',block:'start'});
}

function updatePickerLabel(id) {
  const el=document.getElementById(id), lbl=document.getElementById('label_'+id);
  if(!el||!lbl||!el.value) return;
  const [y,m]=el.value.split('-');
  lbl.textContent=new Date(parseInt(y),parseInt(m)-1,1).toLocaleString('en',{month:'long',year:'numeric'});
}

function changeMonth(id, delta) {
  const el=document.getElementById(id); if(!el||!el.value) return;
  const [y,m]=el.value.split('-').map(Number);
  const d=new Date(y,m-1+delta,1);
  el.value=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
  updatePickerLabel(id); el.dispatchEvent(new Event('change'));
}

function populateMonthSelectors() {
  const now=new Date(), val=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}`;
  ['analyticsMonth','historyMonth','targetMonth','storeMonth','storeDataMonth','adjMonth'].forEach(id => {
    const el=document.getElementById(id);
    if(el){ el.value=val; updatePickerLabel(id); }
  });
}

function switchTab(name, btn) {
  document.querySelectorAll('.tab-content').forEach(t=>t.classList.remove('active'));
  document.querySelectorAll('.tab-nav-btn').forEach(t=>t.classList.remove('active'));
  document.getElementById('tab-'+name).classList.add('active');
  if(btn) btn.classList.add('active');
  if(name==='history') loadHistory();
  if(name==='analytics') loadAnalytics();
  if(name==='targets') loadTargets();
  if(name==='storedata') loadStoreData();
  if(name==='adjustment') loadAdjustment();
  if(name==='calc') loadCalcData();
}

async function loadTargets() {
  const sel=document.getElementById('targetMonth'); if(!sel) return;
  const month=sel.value;
  const isAdmin=userProfile?.role==='admin';
  const isEmployee=userProfile?.role==='employee';

  if(isAdmin) {
    const storeSel=document.getElementById('targetStoreSelector');
    if(storeSel&&storeSel.options.length===1){
      const {data:stores}=await sb.from('stores').select('id, name').order('name');
      (stores||[]).forEach(s=>{const opt=document.createElement('option');opt.value=s.id;opt.textContent=s.name;storeSel.appendChild(opt);});
    }
    const storeId=storeSel?.value;
    if(!storeId){['t_voice','t_cv','t_eppts','t_epln','t_epgt','t_term','t_adsl','t_conn'].forEach(id=>{const el=document.getElementById(id);if(el)el.value='';});return;}
    const {data}=await sb.from('monthly_targets').select('*').eq('store_id',storeId).eq('month',month).order('created_at',{ascending:false}).limit(1);
    const tgt=data?.[0]||null; monthlyTargets=tgt||{};
    const map={t_voice:'voice_target',t_cv:'cv_target',t_eppts:'eppts_target',t_epln:'epln_target',t_epgt:'epgt_target',t_term:'term_target',t_adsl:'adsl_target',t_conn:'conn_target'};
    Object.entries(map).forEach(([id,key])=>{const el=document.getElementById(id);if(el)el.value=tgt?.[key]||'';});
    return;
  }

  // Employee: بياخد target بتاعه هو بس (store_id = null)
  let data=null;
  if(isEmployee){
    const {data:byUser}=await sb.from('monthly_targets').select('*').eq('user_id',currentUser.id).eq('month',month).is('store_id',null).maybeSingle();
    data=byUser||null;
  } else {
    const {data:byUser}=await sb.from('monthly_targets').select('*').eq('user_id',currentUser.id).eq('month',month).maybeSingle();
    if(byUser){data=byUser;}
    else if(userProfile?.store_id){
      const {data:byStore}=await sb.from('monthly_targets').select('*').eq('store_id',userProfile.store_id).eq('month',month).order('created_at',{ascending:false}).limit(1);
      data=byStore?.[0]||null;
    }
  }

  monthlyTargets=data||{};
  const map={t_voice:'voice_target',t_cv:'cv_target',t_eppts:'eppts_target',t_epln:'epln_target',t_epgt:'epgt_target',t_term:'term_target',t_adsl:'adsl_target',t_conn:'conn_target'};
  Object.entries(map).forEach(([id,key])=>{const el=document.getElementById(id);if(el)el.value=data?.[key]||'';});
  await fillEntryTargets();
}

async function saveTargets() {
  const month=document.getElementById('targetMonth').value;
  const g=id=>parseFloat(document.getElementById(id)?.value)||0;
  const isAdmin=userProfile?.role==='admin';
  const isEmployee=userProfile?.role==='employee';

  if(isAdmin){
    const storeSel=document.getElementById('targetStoreSelector');
    const storeId=storeSel?.value||null;
    if(!storeId) return showToast('⚠️ Please select a store first');
    const targets={user_id:currentUser.id,month,store_id:storeId,voice_target:g('t_voice'),cv_target:g('t_cv'),eppts_target:g('t_eppts'),epln_target:g('t_epln'),epgt_target:g('t_epgt'),term_target:g('t_term'),adsl_target:g('t_adsl'),conn_target:g('t_conn')};
    const {error}=await sb.from('monthly_targets').upsert(targets,{onConflict:'store_id,month'});
    if(error) return showToast('❌ '+error.message);
    monthlyTargets=targets; showToast('✓ Targets saved!'); return;
  }

  // Employee: بيحفظ بـ user_id بس، store_id = null
  // Manager/Leader: بيحفظ بـ store_id
  const targets = {
    user_id: currentUser.id,
    month,
    store_id: isEmployee ? null : (userProfile?.store_id || null),
    voice_target:g('t_voice'), cv_target:g('t_cv'),
    eppts_target:g('t_eppts'), epln_target:g('t_epln'), epgt_target:g('t_epgt'),
    term_target:g('t_term'), adsl_target:g('t_adsl'), conn_target:g('t_conn')
  };
let error;
  if (isEmployee) {
    const { data: existing } = await sb.from('monthly_targets')
      .select('id').eq('user_id', currentUser.id).eq('month', month).is('store_id', null).maybeSingle();
    if (existing) {
      const { error: e } = await sb.from('monthly_targets').update(targets).eq('id', existing.id);
      error = e;
    } else {
      const { error: e } = await sb.from('monthly_targets').insert(targets);
      error = e;
    }
  } else {
    const { error: e } = await sb.from('monthly_targets').upsert(targets, { onConflict: 'store_id,month' });
    error = e;
  }
  if(error) return showToast('❌ '+error.message);
  monthlyTargets=targets; await fillEntryTargets(); showToast('✓ Targets saved!');
}
async function fillEntryTargets() {
  if(!monthlyTargets||!Object.keys(monthlyTargets).length) return;
  const dateEl=document.getElementById('entryDate');
  const dateVal=dateEl?dateEl.value:''; if(!dateVal) return;
  const [year,mon,day]=dateVal.split('-').map(Number);
  const monthDays=new Date(year,mon,0).getDate();
  const daysLeft=Math.max(1,monthDays-day+1);
  const pad=n=>String(n).padStart(2,'0');
  const startDate=`${year}-${pad(mon)}-01`;
  let totals={voice:0,cv:0,eppts:0,epln:0,epgt:0,term:0,adsl:0,conn:0};
  if(day>1){
    const yesterday=new Date(year,mon-1,day-1);
    const yStr=`${yesterday.getFullYear()}-${pad(yesterday.getMonth()+1)}-${pad(yesterday.getDate())}`;
    const {data}=await sb.from('daily_entries').select('voice_sales,cv_sales,eppts_sales,epln_sales,epgt_sales,term_sales,adsl_sales,conn_sales').eq('user_id',currentUser.id).gte('date',startDate).lte('date',yStr);
    if(data) data.forEach(e=>{totals.voice+=parseFloat(e.voice_sales)||0;totals.cv+=parseFloat(e.cv_sales)||0;totals.eppts+=parseFloat(e.eppts_sales)||0;totals.epln+=parseFloat(e.epln_sales)||0;totals.epgt+=parseFloat(e.epgt_sales)||0;totals.term+=parseFloat(e.term_sales)||0;totals.adsl+=parseFloat(e.adsl_sales)||0;totals.conn+=parseFloat(e.conn_sales)||0;});
  }
  const tMap={voice:'voice_target',cv:'cv_target',eppts:'eppts_target',epln:'epln_target',epgt:'epgt_target',term:'term_target',adsl:'adsl_target',conn:'conn_target'};
  ['voice','cv','eppts','epln','epgt','term','adsl','conn'].forEach(k=>{
    const el=document.getElementById(`e_${k}_t`); if(!el) return;
    const target=parseFloat(monthlyTargets[tMap[k]])||0;
    if(!target){el.value='';return;}
    const remaining=target-totals[k];
    if(remaining<=0){el.value=0;return;}
    el.value=Math.max(1,Math.ceil(remaining/daysLeft));
  });
}

async function loadEntryForDate() {
  const dateEl=document.getElementById('entryDate'); if(!dateEl) return;
  const date=dateEl.value; if(!date) return;
  const {data}=await sb.from('daily_entries').select('*').eq('user_id',currentUser.id).eq('date',date).single();
  if(data){
    ['voice','cv','eppts','epln','epgt','term','adsl','conn'].forEach(k=>{
      const s=document.getElementById('e_'+k+'_s'),t=document.getElementById('e_'+k+'_t');
      if(s) s.value=data[k+'_sales']||''; if(t) t.value=data[k+'_target']||'';
    });
    calculateAndShow(data);
  } else { clearEntryForm(); await fillEntryTargets(); }
}

async function saveEntry() {
  const date=document.getElementById('entryDate').value;
  if(!date) return showToast('⚠️ Please select a date');
  const btn=document.getElementById('saveBtn'); btn.disabled=true; btn.textContent='Saving...';
  const g=id=>parseFloat(document.getElementById(id)?.value)||0;
  const entry={user_id:currentUser.id,date,voice_sales:g('e_voice_s'),voice_target:g('e_voice_t'),cv_sales:g('e_cv_s'),cv_target:g('e_cv_t'),eppts_sales:g('e_eppts_s'),eppts_target:g('e_eppts_t'),epln_sales:g('e_epln_s'),epln_target:g('e_epln_t'),epgt_sales:g('e_epgt_s'),epgt_target:g('e_epgt_t'),term_sales:g('e_term_s'),term_target:g('e_term_t'),adsl_sales:g('e_adsl_s'),adsl_target:g('e_adsl_t'),conn_sales:g('e_conn_s'),conn_target:g('e_conn_t')};
  const {error}=await sb.from('daily_entries').upsert(entry,{onConflict:'user_id,date'});
  btn.disabled=false; btn.textContent='💾 Save Entry';
  if(error) return showToast('❌ '+error.message);
  showToast('✓ Entry saved!'); calculateAndShow(entry);
}

function clearEntryForm() {
  ['e_voice_s','e_cv_s','e_eppts_s','e_epln_s','e_epgt_s','e_term_s','e_adsl_s','e_conn_s'].forEach(id=>{const el=document.getElementById(id);if(el)el.value='';});
  const r=document.getElementById('entryResults'); if(r) r.style.display='none';
}

function calcCommission(d) {
  const ach=(s,t)=>t===0?0:s/t, cap=v=>Math.min(v,9.999);
  const vs_voice=ach(d.voice_sales,d.voice_target),vs_cv=ach(d.cv_sales,d.cv_target),vs_eppts=ach(d.eppts_sales,d.eppts_target),vs_epln=ach(d.epln_sales,d.epln_target),vs_epgt=ach(d.epgt_sales,d.epgt_target),vs_term=ach(d.term_sales,d.term_target),vs_adsl=ach(d.adsl_sales,d.adsl_target),vs_conn=ach(d.conn_sales,d.conn_target);
  const cv_factor=vs_voice>=0.9?1:vs_voice>=0.5?0.75:0,vs_cv_adj=vs_cv*cv_factor;
  const epln_factor=vs_epln>=0.9?1:vs_epln>=0.5?0.75:0;
  let ep_factor=epln_factor;
  if(d.epgt_target>0&&vs_epgt<1) ep_factor=epln_factor*vs_epgt;
  const vs_ep_adj=vs_eppts*ep_factor;
  const W={cv:0.60,ep:0.10,term:0.10,adsl:0.16,conn:0.04};
  const contrib_cv=cap(vs_cv_adj)*W.cv,contrib_ep=cap(vs_ep_adj)*W.ep,contrib_term=cap(vs_term)*W.term,contrib_adsl=cap(vs_adsl)*W.adsl,contrib_conn=cap(vs_conn)*W.conn;
  const overall=contrib_cv+contrib_ep+contrib_term+contrib_adsl+contrib_conn;
  return {overall,vs_voice,vs_cv,vs_cv_adj,vs_eppts,vs_epln,vs_epgt,vs_ep_adj,vs_term,vs_adsl,vs_conn,contrib_cv,contrib_ep,contrib_term,contrib_adsl,contrib_conn,W};
}

function gcls(n){return n>=1?'good':n>=0.9?'mid':'bad';}
function pct(n,d=1){return(n*100).toFixed(d)+'%';}

function calculateAndShow(data) {
  const r=calcCommission(data),box=document.getElementById('entryResults'); if(!box) return;
  box.style.display='block';
  document.getElementById('r_overall').textContent=pct(r.overall,2);
  document.getElementById('r_overall').className='overall-score '+gcls(r.overall);
  const pill=document.getElementById('r_pill');
  pill.className='status-pill '+gcls(r.overall);
  pill.textContent=r.overall>=1?'✓ On Target':r.overall>=0.9?'◎ Almost There':'✗ Below Target';
  document.getElementById('r_date').textContent=data.date;
  document.getElementById('r_perfGrid').innerHTML=[{name:'Voice',icon:'📞',vs:r.vs_voice},{name:'Cons. Voice',icon:'🗣️',vs:r.vs_cv},{name:'EP Points',icon:'⭐',vs:r.vs_eppts},{name:'EP Lines',icon:'📋',vs:r.vs_epln},{name:'EP Gate',icon:'🚪',vs:r.vs_epgt},{name:'Terminals',icon:'📱',vs:r.vs_term},{name:'ADSL',icon:'🌐',vs:r.vs_adsl},{name:'Connectivity',icon:'🔗',vs:r.vs_conn}].map(p=>`<div class="perf-item ${gcls(p.vs)}"><div class="perf-name">${p.icon} ${p.name}</div><div class="perf-pct ${gcls(p.vs)}">${pct(p.vs)}</div></div>`).join('');
  const rows=[{name:'🗣️ Consumer Voice',w:r.W.cv,vs:r.vs_cv_adj,c:r.contrib_cv},{name:'⭐ EP',w:r.W.ep,vs:r.vs_ep_adj,c:r.contrib_ep},{name:'📱 Terminals',w:r.W.term,vs:r.vs_term,c:r.contrib_term},{name:'🌐 ADSL',w:r.W.adsl,vs:r.vs_adsl,c:r.contrib_adsl},{name:'🔗 Connectivity',w:r.W.conn,vs:r.vs_conn,c:r.contrib_conn}];
  document.getElementById('r_tableBody').innerHTML=rows.map(row=>{const imp=row.c-row.w;return`<tr><td>${row.name}</td><td style="color:var(--muted)">${pct(row.w,0)}</td><td><span class="badge ${gcls(row.vs)}">${pct(row.vs)}</span></td><td style="font-weight:600">${pct(row.c)}</td><td><span class="badge ${imp>=0?'good':'bad'}">${imp>=0?'+':''}${pct(imp)}</span></td></tr>`;}).join('');
  const tc=r.overall>=1?'var(--green)':r.overall>=0.9?'var(--yellow)':'var(--red)';
  document.getElementById('r_tableFoot').innerHTML=`<tr><td colspan="3" style="color:var(--muted);font-size:9px;text-transform:uppercase;letter-spacing:0.1em">Total</td><td colspan="2" style="color:${tc};font-family:'Syne',sans-serif;font-size:15px;font-weight:800">${pct(r.overall,2)}</td></tr>`;
}

async function loadStoreOverview() {
  const sel=document.getElementById('storeMonth'); if(!sel) return;
  const month=sel.value,[year,mon]=month.split('-');
  if(!userProfile?.store_id){document.getElementById('storeOverviewContent').innerHTML=`<div class="empty"><div class="empty-icon">🏪</div><p>You are not assigned to a store yet.</p></div>`;return;}
  const {data:employees}=await sb.from('profiles').select('id,name,role').eq('store_id',userProfile.store_id);
  const agentOnly=(employees||[]).filter(e=>e.role==='employee');
  if(!agentOnly||agentOnly.length===0){document.getElementById('storeOverviewContent').innerHTML=`<div class="empty"><div class="empty-icon">👥</div><p>No agents in your store yet.</p></div>`;return;}
  const {data:entries}=await sb.from('daily_entries').select('*').in('user_id',agentOnly.map(e=>e.id)).gte('date',`${year}-${mon}-01`).lte('date',`${year}-${mon}-31`);
  const byUser={};
  agentOnly.forEach(e=>{byUser[e.id]={name:e.name,entries:[]};});
  (entries||[]).forEach(e=>{if(byUser[e.user_id])byUser[e.user_id].entries.push(e);});
  let storeTotals={voice_sales:0,voice_target:0,cv_sales:0,cv_target:0,eppts_sales:0,eppts_target:0,epln_sales:0,epln_target:0,epgt_sales:0,epgt_target:0,term_sales:0,term_target:0,adsl_sales:0,adsl_target:0,conn_sales:0,conn_target:0};
  (entries||[]).forEach(e=>{Object.keys(storeTotals).forEach(k=>{storeTotals[k]+=parseFloat(e[k])||0;});});
  const storeResult=calcCommission(storeTotals);
  const summaries=Object.entries(byUser).map(([uid,d])=>{
    if(!d.entries.length) return{name:d.name,overall:0,entries:0,vs_voice:0,vs_adsl:0,vs_term:0,vs_eppts:0};
    let t={voice_sales:0,voice_target:0,cv_sales:0,cv_target:0,eppts_sales:0,eppts_target:0,epln_sales:0,epln_target:0,epgt_sales:0,epgt_target:0,term_sales:0,term_target:0,adsl_sales:0,adsl_target:0,conn_sales:0,conn_target:0};
    d.entries.forEach(e=>{Object.keys(t).forEach(k=>{t[k]+=parseFloat(e[k])||0;});});
    const res=calcCommission(t);
    return{name:d.name,overall:res.overall,entries:d.entries.length,vs_voice:res.vs_voice,vs_adsl:res.vs_adsl,vs_term:res.vs_term,vs_eppts:res.vs_eppts};
  }).sort((a,b)=>b.overall-a.overall);
  document.getElementById('storeOverviewContent').innerHTML=`
    <div class="summary-grid">
      <div class="summary-card ${gcls(storeResult.overall)}"><div class="sc-label">Store Commission</div><div class="sc-value ${gcls(storeResult.overall)}">${pct(storeResult.overall,1)}</div><div class="sc-sub">Overall</div></div>
      <div class="summary-card"><div class="sc-label">Employees</div><div class="sc-value" style="color:var(--text)">${employees.length}</div><div class="sc-sub">In your store</div></div>
      <div class="summary-card good"><div class="sc-label">Best Performer</div><div class="sc-value good" style="font-size:15px;line-height:1.4">${summaries[0]?.name||'—'}</div><div class="sc-sub">${pct(summaries[0]?.overall||0,1)}</div></div>
      <div class="summary-card"><div class="sc-label">Total Entries</div><div class="sc-value" style="color:var(--text)">${(entries||[]).length}</div><div class="sc-sub">This month</div></div>
    </div>
    ${summaries.map(u=>`<div class="employee-card ${gcls(u.overall)}"><div class="ec-top"><div class="ec-name">${u.name}</div><div class="ec-score ${gcls(u.overall)}">${pct(u.overall,1)}</div></div><div class="ec-kpis"><div class="ec-kpi">Voice <span>${pct(u.vs_voice)}</span></div><div class="ec-kpi">EP <span>${pct(u.vs_eppts)}</span></div><div class="ec-kpi">ADSL <span>${pct(u.vs_adsl)}</span></div><div class="ec-kpi">Terminals <span>${pct(u.vs_term)}</span></div><div class="ec-kpi" style="margin-left:auto">${u.entries} entries</div></div></div>`).join('')}`;
}

// ── History with inline edit ──
async function loadHistory() {
  const sel=document.getElementById('historyMonth'); if(!sel) return;
  const [year,mon]=sel.value.split('-');
  const {data}=await sb.from('daily_entries').select('*').eq('user_id',currentUser.id).gte('date',`${year}-${mon}-01`).lte('date',`${year}-${mon}-31`).order('date',{ascending:false});
  const container=document.getElementById('historyContent');
  if(!data||!data.length){container.innerHTML=`<div class="empty"><div class="empty-icon">📭</div><p>No entries for this month yet.</p></div>`;return;}
  container.innerHTML=data.map(entry=>{
    const r=calcCommission(entry),cls=gcls(r.overall);
    const kpis=[
      {key:'voice',label:'Voice',sales:entry.voice_sales,target:entry.voice_target},
      {key:'cv',label:'CV',sales:entry.cv_sales,target:entry.cv_target},
      {key:'eppts',label:'EP Pts',sales:entry.eppts_sales,target:entry.eppts_target},
      {key:'epln',label:'EP Lines',sales:entry.epln_sales,target:entry.epln_target},
      {key:'epgt',label:'EP Gate',sales:entry.epgt_sales,target:entry.epgt_target},
      {key:'term',label:'Terminals',sales:entry.term_sales,target:entry.term_target},
      {key:'adsl',label:'ADSL',sales:entry.adsl_sales,target:entry.adsl_target},
      {key:'conn',label:'Conn',sales:entry.conn_sales,target:entry.conn_target},
    ];
    return`<div class="history-item ${cls}" id="hi-${entry.id}">
      <div style="width:100%">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
          <div class="hi-date">${entry.date}</div>
          <div class="hi-score ${cls}">${pct(r.overall,1)}</div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px" id="hi-kpis-${entry.id}">
          ${kpis.map(k=>`
            <div style="background:var(--bg);border:1px solid var(--border);border-radius:8px;padding:8px">
              <div style="font-size:9px;color:var(--muted);font-weight:600;letter-spacing:0.08em;text-transform:uppercase;margin-bottom:6px">${k.label}</div>
              <input type="number" id="hi-${entry.id}-${k.key}" value="${k.sales||0}"
                style="background:transparent;border:none;border-bottom:1px solid var(--border);color:var(--text);font-family:'Syne',sans-serif;font-size:15px;font-weight:700;width:100%;padding:2px 0;outline:none;"
                onfocus="this.style.borderBottomColor='var(--accent)'"
                onblur="this.style.borderBottomColor='var(--border)'"
                onchange="previewHistoryScore('${entry.id}')">
              <div style="font-size:10px;color:var(--muted);margin-top:4px">/ ${k.target||0}</div>
            </div>`).join('')}
        </div>
        <div class="hi-actions">
          <button class="btn-sm save" onclick="saveHistoryEntry('${entry.id}', ${JSON.stringify(entry).replace(/"/g,'&quot;')})">💾 Save</button>
          <button class="btn-sm danger" onclick="deleteEntry('${entry.id}')">Delete</button>
        </div>
      </div>
    </div>`;
  }).join('');
}

function previewHistoryScore(entryId) {
  const g = key => parseFloat(document.getElementById(`hi-${entryId}-${key}`)?.value) || 0;
  const preview = calcCommission({
    voice_sales:g('voice'), voice_target:parseFloat(document.querySelector(`#hi-${entryId}-voice`)?.closest('[id^="hi-"]')?.querySelector('[style*="10px"]')?.textContent?.replace('/',''))||0,
    cv_sales:g('cv'), cv_target:0, eppts_sales:g('eppts'), eppts_target:0,
    epln_sales:g('epln'), epln_target:0, epgt_sales:g('epgt'), epgt_target:0,
    term_sales:g('term'), term_target:0, adsl_sales:g('adsl'), adsl_target:0,
    conn_sales:g('conn'), conn_target:0,
  });
  const scoreEl = document.querySelector(`#hi-${entryId} .hi-score`);
  if(scoreEl) { scoreEl.textContent = pct(preview.overall,1); scoreEl.className = 'hi-score '+gcls(preview.overall); }
}

async function saveHistoryEntry(entryId, originalEntry) {
  const g = key => parseFloat(document.getElementById(`hi-${entryId}-${key}`)?.value) || 0;
  const updated = {
    ...originalEntry,
    voice_sales:g('voice'), cv_sales:g('cv'), eppts_sales:g('eppts'),
    epln_sales:g('epln'), epgt_sales:g('epgt'), term_sales:g('term'),
    adsl_sales:g('adsl'), conn_sales:g('conn'),
  };
  const {error} = await sb.from('daily_entries').update({
    voice_sales:updated.voice_sales, cv_sales:updated.cv_sales, eppts_sales:updated.eppts_sales,
    epln_sales:updated.epln_sales, epgt_sales:updated.epgt_sales, term_sales:updated.term_sales,
    adsl_sales:updated.adsl_sales, conn_sales:updated.conn_sales,
  }).eq('id', entryId);
  if(error) return showToast('❌ '+error.message);
  showToast('✓ Entry updated!');
  // Update score display
  const r = calcCommission(updated);
  const item = document.getElementById(`hi-${entryId}`);
  if(item) {
    item.className = `history-item ${gcls(r.overall)}`;
    const scoreEl = item.querySelector('.hi-score');
    if(scoreEl) { scoreEl.textContent = pct(r.overall,1); scoreEl.className = 'hi-score '+gcls(r.overall); }
  }
}

async function deleteEntry(id) {
  if(!confirm('Delete this entry?')) return;
  const {error}=await sb.from('daily_entries').delete().eq('id',id);
  if(error) return showToast('❌ '+error.message);
  showToast('✓ Deleted'); loadHistory();
}

let analyticsView = 'personal';

function setAnalyticsView(view, btn) {
  analyticsView=view;
  document.querySelectorAll('[id^="ana-btn-"]').forEach(b=>b.classList.remove('active'));
  if(btn) btn.classList.add('active');
  const subSel=document.getElementById('anaSubSelector'), subSelect=document.getElementById('anaSubSelect');
  if(!subSel||!subSelect){loadAnalytics();return;}
  if(view==='store'){
    subSel.style.display='block'; subSelect.innerHTML='<option value="">Select store...</option>';
    sb.from('stores').select('id,name').order('name').then(({data})=>{(data||[]).forEach(s=>{const o=document.createElement('option');o.value=s.id;o.textContent=s.name;subSelect.appendChild(o);});});
  } else if(view==='employee'){
    subSel.style.display='block'; subSelect.innerHTML='<option value="">Select employee...</option>';
    sb.from('profiles').select('id,name').eq('role','employee').order('name').then(({data})=>{(data||[]).forEach(u=>{const o=document.createElement('option');o.value=u.id;o.textContent=u.name||u.id.slice(0,8);subSelect.appendChild(o);});});
  } else { subSel.style.display='none'; loadAnalytics(); }
}

async function loadAnalytics() {
  const sel=document.getElementById('analyticsMonth'); if(!sel) return;
  const month=sel.value,[year,mon]=month.split('-');
  const container=document.getElementById('analyticsContent');
  const isManager=userProfile?.role==='admin'||userProfile?.role==='manager'||userProfile?.role==='leader';
  let query=sb.from('daily_entries').select('*').gte('date',`${year}-${mon}-01`).lte('date',`${year}-${mon}-31`).order('date',{ascending:true});
  if(!isManager){query=query.eq('user_id',currentUser.id);}
  else if(analyticsView==='all'){}
  else if(analyticsView==='store'){
    const storeId=document.getElementById('anaSubSelect')?.value;
    if(!storeId){container.innerHTML=`<div class="empty"><div class="empty-icon">🏪</div><p>Select a store.</p></div>`;return;}
    const {data:storeUsers}=await sb.from('profiles').select('id').eq('store_id',storeId);
    const userIds=(storeUsers||[]).map(u=>u.id);
    if(!userIds.length){container.innerHTML=`<div class="empty"><div class="empty-icon">👥</div><p>No employees in this store.</p></div>`;return;}
    query=query.in('user_id',userIds);
  } else if(analyticsView==='employee'){
    const empId=document.getElementById('anaSubSelect')?.value;
    if(!empId){container.innerHTML=`<div class="empty"><div class="empty-icon">👤</div><p>Select an employee.</p></div>`;return;}
    query=query.eq('user_id',empId);
  } else {
    if(userProfile?.store_id){const {data:storeUsers}=await sb.from('profiles').select('id').eq('store_id',userProfile.store_id);const userIds=(storeUsers||[]).map(u=>u.id);if(userIds.length) query=query.in('user_id',userIds);}
  }
  const {data}=await query;
  if(!data||!data.length){container.innerHTML=`<div class="empty"><div class="empty-icon">📊</div><p>No data for this month yet.</p></div>`;return;}
  let totals={voice_sales:0,voice_target:0,cv_sales:0,cv_target:0,eppts_sales:0,eppts_target:0,epln_sales:0,epln_target:0,epgt_sales:0,epgt_target:0,term_sales:0,term_target:0,adsl_sales:0,adsl_target:0,conn_sales:0,conn_target:0};
  data.forEach(e=>{Object.keys(totals).forEach(k=>{totals[k]+=parseFloat(e[k])||0;});});
  let tgt=null;
  if(!isManager||analyticsView==='personal'){
    const {data:t}=await sb.from('monthly_targets').select('*').eq('user_id',currentUser.id).eq('month',month).is('store_id',null).maybeSingle();
    tgt=t;
  } else if(userProfile?.store_id){
    const {data:t}=await sb.from('monthly_targets').select('*').eq('store_id',userProfile.store_id).eq('month',month).order('created_at',{ascending:false}).limit(1);
    tgt=t?.[0]||null;
  }
  const T={voice:tgt?.voice_target||totals.voice_target,cv:tgt?.cv_target||totals.cv_target,eppts:tgt?.eppts_target||totals.eppts_target,epln:tgt?.epln_target||totals.epln_target,epgt:tgt?.epgt_target||totals.epgt_target,term:tgt?.term_target||totals.term_target,adsl:tgt?.adsl_target||totals.adsl_target,conn:tgt?.conn_target||totals.conn_target};
  const today=new Date(),monthDays=new Date(parseInt(year),parseInt(mon),0).getDate();
  const isCurrentMonth=(today.getFullYear()==parseInt(year)&&today.getMonth()+1==parseInt(mon));
  const dayOfMonth=isCurrentMonth?today.getDate():monthDays,daysLeft=isCurrentMonth?monthDays-dayOfMonth:0,paceRatio=dayOfMonth/monthDays;
  const S={voice:totals.voice_sales,cv:totals.cv_sales,eppts:totals.eppts_sales,epln:totals.epln_sales,epgt:totals.epgt_sales,term:totals.term_sales,adsl:totals.adsl_sales,conn:totals.conn_sales};
  const commData={voice_sales:S.voice,voice_target:T.voice,cv_sales:S.cv,cv_target:T.cv,eppts_sales:S.eppts,eppts_target:T.eppts,epln_sales:S.epln,epln_target:T.epln,epgt_sales:S.epgt,epgt_target:T.epgt,term_sales:S.term,term_target:T.term,adsl_sales:S.adsl,adsl_target:T.adsl,conn_sales:S.conn,conn_target:T.conn};
  const monthResult=calcCommission(commData);
  const scores=data.map(e=>calcCommission(e).overall*100),bestScore=Math.max(...scores),bestDay=data[scores.indexOf(bestScore)].date;
  const kpis=[{icon:'📞',name:'Voice',s:S.voice,t:T.voice},{icon:'🗣️',name:'Cons. Voice',s:S.cv,t:T.cv},{icon:'⭐',name:'EP Points',s:S.eppts,t:T.eppts},{icon:'📋',name:'EP Lines',s:S.epln,t:T.epln},{icon:'🚪',name:'EP Gate',s:S.epgt,t:T.epgt},{icon:'📱',name:'Terminals',s:S.term,t:T.term},{icon:'🌐',name:'ADSL',s:S.adsl,t:T.adsl},{icon:'🔗',name:'Connectivity',s:S.conn,t:T.conn}].map(k=>{const ach=k.t>0?k.s/k.t:0,rem=Math.max(0,k.t-k.s),pace=k.t>0?(k.s/(k.t*paceRatio)):0,paceStatus=pace>=1?'good':pace>=0.85?'mid':'bad';return{...k,ach,rem,pace,paceStatus};});
  container.innerHTML=`
    <div class="summary-grid">
      <div class="summary-card ${gcls(monthResult.overall)}"><div class="sc-label">Month Commission</div><div class="sc-value ${gcls(monthResult.overall)}">${pct(monthResult.overall,1)}</div><div class="sc-sub">Overall achievement</div></div>
      <div class="summary-card"><div class="sc-label">Days Recorded</div><div class="sc-value" style="color:var(--text)">${data.length}</div><div class="sc-sub">${daysLeft>0?daysLeft+' days left':isCurrentMonth?'Today is last day':'Month ended'}</div></div>
      <div class="summary-card good"><div class="sc-label">Best Day</div><div class="sc-value good">${bestScore.toFixed(1)}%</div><div class="sc-sub">${bestDay}</div></div>
      <div class="summary-card ${gcls(monthResult.overall)}"><div class="sc-label">Needed to hit 100%</div><div class="sc-value ${monthResult.overall>=1?'good':'bad'}">${monthResult.overall>=1?'✓ Done':pct(1-monthResult.overall,1)}</div><div class="sc-sub">Commission gap</div></div>
    </div>
    <div class="card"><div class="card-label" style="margin-bottom:14px">📊 Monthly KPI Breakdown</div><div class="table-wrap"><table><thead><tr><th>KPI</th><th>Sales</th><th>Target</th><th>Achievement</th><th>Remaining</th><th>Pace</th></tr></thead><tbody>${kpis.map(k=>`<tr><td style="font-weight:600">${k.icon} ${k.name}</td><td style="font-family:'Syne',sans-serif;font-weight:700;color:var(--text)">${k.s.toFixed(0)}</td><td style="color:var(--muted)">${k.t.toFixed(0)||'—'}</td><td><span class="badge ${gcls(k.ach)}">${pct(k.ach)}</span></td><td style="color:${k.rem>0?'var(--red)':'var(--green)'};font-weight:600">${k.rem>0?k.rem.toFixed(0)+' left':'✓ Done'}</td><td><span class="badge ${k.paceStatus}">${k.t>0?pct(k.pace):'—'}</span></td></tr>`).join('')}</tbody></table></div></div>
    <div class="card"><div class="card-label" style="margin-bottom:14px">💰 Commission Breakdown</div>
      <div style="display:flex;align-items:flex-end;gap:20px;margin-bottom:16px;flex-wrap:wrap"><div><div style="font-size:11px;color:var(--muted);margin-bottom:4px">TOTAL COMMISSION</div><div style="font-family:'Syne',sans-serif;font-size:42px;font-weight:800" class="${gcls(monthResult.overall)}">${pct(monthResult.overall,2)}</div></div><span class="status-pill ${gcls(monthResult.overall)}">${monthResult.overall>=1?'✓ On Target':monthResult.overall>=0.9?'◎ Almost There':'✗ Below Target'}</span></div>
      <div class="table-wrap"><table><thead><tr><th>Product</th><th>Weight</th><th>Achievement</th><th>Contribution</th><th>Impact</th></tr></thead><tbody>${[{name:'🗣️ Consumer Voice',w:monthResult.W.cv,vs:monthResult.vs_cv_adj,c:monthResult.contrib_cv},{name:'⭐ EP',w:monthResult.W.ep,vs:monthResult.vs_ep_adj,c:monthResult.contrib_ep},{name:'📱 Terminals',w:monthResult.W.term,vs:monthResult.vs_term,c:monthResult.contrib_term},{name:'🌐 ADSL',w:monthResult.W.adsl,vs:monthResult.vs_adsl,c:monthResult.contrib_adsl},{name:'🔗 Connectivity',w:monthResult.W.conn,vs:monthResult.vs_conn,c:monthResult.contrib_conn}].map(r=>{const imp=r.c-r.w;return`<tr><td>${r.name}</td><td style="color:var(--muted)">${pct(r.w,0)}</td><td><span class="badge ${gcls(r.vs)}">${pct(r.vs)}</span></td><td style="font-weight:600">${pct(r.c)}</td><td><span class="badge ${imp>=0?'good':'bad'}">${imp>=0?'+':''}${pct(imp)}</span></td></tr>`;}).join('')}</tbody><tfoot><tr><td colspan="3" style="color:var(--muted);font-size:9px;text-transform:uppercase;letter-spacing:0.1em">Total</td><td colspan="2" style="font-family:'Syne',sans-serif;font-size:15px;font-weight:800;color:${monthResult.overall>=1?'var(--green)':monthResult.overall>=0.9?'var(--yellow)':'var(--red)'}">${pct(monthResult.overall,2)}</td></tr></tfoot></table></div></div>
    <div class="analytics-chart"><div class="chart-title">Daily Commission Score</div><canvas id="dailyChart" height="80"></canvas></div>`;
  if(analyticsChart) analyticsChart.destroy();
  analyticsChart=new Chart(document.getElementById('dailyChart').getContext('2d'),{type:'line',data:{labels:data.map(e=>e.date.slice(5)),datasets:[{data:scores,borderColor:'#f7c34f',backgroundColor:'rgba(247,195,79,0.08)',fill:true,tension:0.4,pointBackgroundColor:scores.map(s=>s>=100?'#3dd68c':s>=90?'#f7c34f':'#FF4444'),pointRadius:4,borderWidth:2}]},options:{responsive:true,plugins:{legend:{display:false},tooltip:{callbacks:{label:ctx=>` ${ctx.raw.toFixed(1)}%`}}},scales:{x:{grid:{color:'rgba(255,255,255,0.04)'},ticks:{color:'#5a5a7a',font:{size:11}}},y:{grid:{color:'rgba(255,255,255,0.04)'},ticks:{color:'#5a5a7a',font:{size:11},callback:v=>v+'%'},min:0}}}});
}

function showToast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2500);}
init();
</script>
<script>
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => { navigator.serviceWorker.register('service-worker.js'); });
  }
</script>
<script>
  window.addEventListener('load', () => NUUpdater.check());
</script>
</body>
</html>