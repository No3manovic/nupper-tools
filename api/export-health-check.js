import ExcelJS from 'exceljs';

const MED = { style: 'medium' };
const THN = { style: 'thin' };
const RED_FILL = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFC00000' } };

function font(bold, white) {
  return { name: 'Calibri', size: 11, bold, color: { argb: white ? 'FFFFFFFF' : 'FF000000' } };
}
function align(wrap = false) {
  return { horizontal: 'center', vertical: 'middle', wrapText: wrap };
}
function border(L, R, T, B) {
  const s = x => x ? { style: x } : {};
  return { left: s(L), right: s(R), top: s(T), bottom: s(B) };
}

function sc(cell, { bold = false, white = false, fill = null, L, R, T, B, wrap = false, numFmt } = {}) {
  cell.font      = font(bold, white);
  cell.alignment = align(wrap);
  cell.border    = border(L, R, T, B);
  if (fill)   cell.fill          = fill;
  if (numFmt) cell.numFmt        = numFmt;
}

async function addSheet(wb, sheetName, storeLabel, dateStr, amNids, pmNids) {
  const ws = wb.addWorksheet(sheetName);

  function calc(nids) {
    const tl  = nids.reduce((s, v, i) => s + v * (i + 1), 0);
    const tn  = nids.reduce((s, v) => s + v, 0);
    const mn  = nids.slice(1).reduce((s, v) => s + v, 0);
    const pct = tn > 0 ? mn / tn : 0;
    return { tl, tn, mn, pct };
  }

  const am  = calc(amNids);
  const pm  = calc(pmNids);
  const totTn  = am.tn + pm.tn;
  const totTl  = am.tl + pm.tl;
  const totMn  = am.mn + pm.mn;
  const totPct = totTn > 0 ? totMn / totTn : 0;

  const LINE_HDRS = [1,2,3,4,5,6,7,8,9,10].map(i => `${i} ${i===1?'line':'Lines'} per NID`);
  const STAT_HDRS = ['#Lines','#NID','#Multiple NID','Multiple%'];

  // ── Column widths ──
  ws.getColumn(1).width = 12;
  for (let c = 2; c <= 11; c++) ws.getColumn(c).width = 14;

  // ── ROW 1-2: Store + Date ──
  ws.mergeCells('A1:A2');
  ws.mergeCells('B1:C2');
  const a1 = ws.getCell('A1'); a1.value = 'Store Name'; sc(a1, { bold:true, L:'medium', R:'medium', T:'medium', B:'medium' });
  const b1 = ws.getCell('B1'); b1.value = storeLabel;   sc(b1, { bold:true, L:'medium', R:'medium', T:'medium', B:'medium' });
  const f1 = ws.getCell('F1'); f1.value = 'Date';        sc(f1, { bold:true, L:'medium', R:'thin',   T:'medium', B:'thin'   });
  const g1 = ws.getCell('G1'); g1.value = dateStr;       sc(g1, { bold:true, L:'medium', R:'medium', T:'medium', B:'medium' });
  ws.getCell('A2').border = border('medium','medium', null,'medium');
  ws.getCell('C2').border = border(null,    'medium', null,'medium');

  // ── ROW 4-5: AM Shift ──
  ws.mergeCells('A4:A5');
  ws.getRow(4).height = 40;
  const a4 = ws.getCell('A4'); a4.value = 'AM shift'; sc(a4, { bold:true, L:'medium', R:'thin', T:'medium', B:'thin', wrap:true });
  ws.getCell('A5').border = border('medium','thin',null,'thin');

  LINE_HDRS.forEach((hdr, i) => {
    const col = i + 2;
    const L = col===2  ? 'medium' : 'thin';
    const R = col===11 ? 'medium' : 'thin';
    const ch = ws.getCell(4, col); ch.value = hdr;        sc(ch, { bold:true, L, R, T:'medium', B:'thin', wrap:true });
    const cv = ws.getCell(5, col); cv.value = amNids[i];  sc(cv, { L, R, T:'thin', B:'medium' });
  });

  // ── ROW 7: AM stats header ──
  STAT_HDRS.forEach((hdr, i) => {
    const col = i + 2;
    const L = col===2 ? 'medium' : 'thin';
    const R = col===5 ? 'medium' : 'thin';
    const c = ws.getCell(7, col); c.value = hdr;
    sc(c, { bold:true, white:true, fill:RED_FILL, L, R, T:'medium', B:'thin', wrap:true });
  });

  // ── ROW 8: AM stats values ──
  [[2,am.tl,null],[3,am.tn,null],[4,am.mn,null],[5,am.pct,'0.00%']].forEach(([col,val,fmt]) => {
    const L = col===2 ? 'medium' : 'thin';
    const R = col===5 ? 'medium' : 'thin';
    const c = ws.getCell(8, col); c.value = val;
    sc(c, { L, R, T:'thin', B:'medium', numFmt: fmt });
  });

  // ── ROW 10-11: PM Shift ──
  ws.mergeCells('A10:A11');
  ws.getRow(10).height = 40;
  const a10 = ws.getCell('A10'); a10.value = 'PM shift'; sc(a10, { bold:true, L:'medium', R:'thin', T:'medium', B:'thin', wrap:true });
  ws.getCell('A11').border = border('medium','thin',null,'thin');

  LINE_HDRS.forEach((hdr, i) => {
    const col = i + 2;
    const L = col===2  ? 'medium' : 'thin';
    const R = col===11 ? 'medium' : 'thin';
    const ch = ws.getCell(10, col); ch.value = hdr;       sc(ch, { bold:true, L, R, T:'medium', B:'thin', wrap:true });
    const cv = ws.getCell(11, col); cv.value = pmNids[i]; sc(cv, { L, R, T:'thin', B:'medium' });
  });

  // ── ROW 13: PM stats header ──
  STAT_HDRS.forEach((hdr, i) => {
    const col = i + 2;
    const L = col===2 ? 'medium' : 'thin';
    const R = col===5 ? 'medium' : 'thin';
    const c = ws.getCell(13, col); c.value = hdr;
    sc(c, { bold:true, white:true, fill:RED_FILL, L, R, T:'medium', B:'thin', wrap:true });
  });

  // ── ROW 14: PM stats values ──
  [[2,pm.tl,null],[3,pm.tn,null],[4,pm.mn,null],[5,pm.pct,'0.00%']].forEach(([col,val,fmt]) => {
    const L = col===2 ? 'medium' : 'thin';
    const R = col===5 ? 'medium' : 'thin';
    const c = ws.getCell(14, col); c.value = val;
    sc(c, { L, R, T:'thin', B:'medium', numFmt: fmt });
  });

  // ── ROW 17-18: Total ──
  ws.mergeCells('A17:A18');
  const a17 = ws.getCell('A17'); a17.value = 'Total';
  sc(a17, { bold:true, white:true, fill:RED_FILL, L:'medium', R:'thin', T:'medium', B:'medium', wrap:true });
  ws.getCell('A18').border = border('medium','thin',null,'medium');

  STAT_HDRS.forEach((hdr, i) => {
    const col = i + 2;
    const L = col===2 ? 'medium' : 'thin';
    const R = col===5 ? 'medium' : 'thin';
    const c = ws.getCell(17, col); c.value = hdr;
    sc(c, { bold:true, white:true, fill:RED_FILL, L, R, T:'medium', B:'thin', wrap:true });
  });

  [[2,totTl,null],[3,totTn,null],[4,totMn,null],[5,totPct,'0.00%']].forEach(([col,val,fmt]) => {
    const L = col===2 ? 'medium' : 'thin';
    const R = col===5 ? 'medium' : 'thin';
    const c = ws.getCell(18, col); c.value = val;
    sc(c, { L, R, T:'thin', B:'medium', numFmt: fmt });
  });
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', req.headers.origin || '');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') { res.status(200).end(); return; }
  if (req.method !== 'POST')   { res.status(405).json({ error: 'Method not allowed' }); return; }

  // require a valid Supabase login token
  try {
    const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
    if (!token) { res.status(401).json({ error: 'Login required' }); return; }
    const chk = await fetch('https://sipudzdeouzqjigyoazg.supabase.co/auth/v1/user', {
      headers: { apikey: 'sb_publishable_q14Rq9AoXfNFRsNueJS6Ug_vpyIKTD7', Authorization: 'Bearer ' + token }
    });
    if (!chk.ok) { res.status(401).json({ error: 'Login required' }); return; }
  } catch (e) { res.status(401).json({ error: 'Login required' }); return; }

  try {
    const { sheets, date, shift } = req.body;

    if (!sheets || !sheets.length) { res.status(400).json({ error: 'sheets required' }); return; }
    if (!date)                      { res.status(400).json({ error: 'date required' });   return; }

    const wb = new ExcelJS.Workbook();

    for (const sheet of sheets) {
      const amNids = (sheet.am_nids || Array(10).fill(0)).map(Number);
      const pmNids = (sheet.pm_nids || Array(10).fill(0)).map(Number);
      // Sheet name max 31 chars, no special chars
      const sheetName = (sheet.label || 'Sheet').slice(0, 31).replace(/[\\\/\?\*\[\]]/g, '-');
      await addSheet(wb, sheetName, sheet.label, date, amNids, pmNids);
    }

    const buf      = await wb.xlsx.writeBuffer();
    const shiftTag = shift ? `_${shift}` : '';
    const filename = `Health_Check_${date}${shiftTag}.xlsx`;

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.status(200).send(Buffer.from(buf));

  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
}
