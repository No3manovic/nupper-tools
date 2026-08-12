from http.server import BaseHTTPRequestHandler
import json, io

import openpyxl
from openpyxl.styles import PatternFill, Font, Alignment, Border, Side
from openpyxl.utils import get_column_letter

# ── Style helpers ──
def mk_font(bold=False, white=False):
    color = "FFFFFFFF" if white else "FF000000"
    return Font(name="Calibri", bold=bold, size=11, color=color)

def mk_fill(hex_rgb):
    return PatternFill("solid", fgColor=hex_rgb)

def mk_align(wrap=False):
    return Alignment(horizontal="center", vertical="center", wrap_text=wrap)

def mk_border(L=None, R=None, T=None, B=None):
    s = lambda t: Side(border_style=t) if t else Side()
    return Border(left=s(L), right=s(R), top=s(T), bottom=s(B))

MED, THN  = "medium", "thin"
RED_FILL  = mk_fill("FFC00000")

def sc(cell, bold=False, white=False, fill=None, L=None, R=None, T=None, B=None, wrap=False, num_fmt=None):
    cell.font      = mk_font(bold=bold, white=white)
    cell.alignment = mk_align(wrap=wrap)
    cell.border    = mk_border(L=L, R=R, T=T, B=B)
    if fill:     cell.fill          = fill
    if num_fmt:  cell.number_format = num_fmt


def build_excel(store_label, date_str, am_nids, pm_nids):
    wb = openpyxl.Workbook()
    ws = wb.active
    ws.title = "Multiple %"

    def calc(nids):
        tl  = sum(v*(i+1) for i,v in enumerate(nids))
        tn  = sum(nids)
        mn  = sum(nids[1:])
        pct = mn/tn if tn else 0
        return tl, tn, mn, pct

    am_tl, am_tn, am_mn, am_pct = calc(am_nids)
    pm_tl, pm_tn, pm_mn, pm_pct = calc(pm_nids)
    tot_tn  = am_tn + pm_tn
    tot_tl  = am_tl + pm_tl
    tot_mn  = am_mn + pm_mn
    tot_pct = tot_mn / tot_tn if tot_tn else 0

    LINE_HDRS = [f"{i} {'line' if i==1 else 'Lines'} per NID" for i in range(1, 11)]
    STAT_HDRS = ["#Lines", "#NID", "#Multiple NID", "Multiple%"]

    # ── ROW 1-2 ──
    ws.merge_cells("A1:A2"); ws.merge_cells("B1:C2")
    ws["A1"] = "Store Name"; sc(ws["A1"], bold=True, L=MED, R=MED, T=MED, B=MED)
    ws["B1"] = store_label;  sc(ws["B1"], bold=True, L=MED, R=MED, T=MED, B=MED)
    ws["F1"] = "Date";       sc(ws["F1"], bold=True, L=MED, R=THN, T=MED, B=THN)
    ws["G1"] = date_str;     sc(ws["G1"], bold=True, L=MED, R=MED, T=MED, B=MED)
    ws["A2"].border = mk_border(L=MED, R=MED, B=MED)
    ws["C2"].border = mk_border(R=MED, B=MED)

    # ── ROW 4-5: AM ──
    ws.merge_cells("A4:A5")
    ws["A4"] = "AM shift"; sc(ws["A4"], bold=True, L=MED, R=THN, T=MED, B=THN, wrap=True)
    ws["A5"].border = mk_border(L=MED, R=THN, B=THN)
    for i, hdr in enumerate(LINE_HDRS, 2):
        col = get_column_letter(i)
        L_b = MED if i==2 else THN; R_b = MED if i==11 else THN
        c = ws[f"{col}4"]; c.value = hdr; sc(c, bold=True, L=L_b, R=R_b, T=MED, B=THN, wrap=True)
        c = ws[f"{col}5"]; c.value = am_nids[i-2]; sc(c, L=L_b, R=R_b, T=THN, B=MED)

    # ── ROW 7: AM stats header ──
    for i, hdr in enumerate(STAT_HDRS, 2):
        col = get_column_letter(i)
        L_b = MED if i==2 else THN; R_b = MED if i==5 else THN
        c = ws[f"{col}7"]; c.value = hdr
        sc(c, bold=True, white=True, fill=RED_FILL, L=L_b, R=R_b, T=MED, B=THN, wrap=True)

    # ── ROW 8: AM stats values ──
    for col_i, val, fmt in [(2,am_tl,None),(3,am_tn,None),(4,am_mn,None),(5,am_pct,"0.00%")]:
        col = get_column_letter(col_i)
        L_b = MED if col_i==2 else THN; R_b = MED if col_i==5 else THN
        c = ws[f"{col}8"]; c.value = val; sc(c, L=L_b, R=R_b, T=THN, B=MED, num_fmt=fmt)

    # ── ROW 10-11: PM ──
    ws.merge_cells("A10:A11")
    ws["A10"] = "PM shift"; sc(ws["A10"], bold=True, L=MED, R=THN, T=MED, B=THN, wrap=True)
    ws["A11"].border = mk_border(L=MED, R=THN, B=THN)
    for i, hdr in enumerate(LINE_HDRS, 2):
        col = get_column_letter(i)
        L_b = MED if i==2 else THN; R_b = MED if i==11 else THN
        c = ws[f"{col}10"]; c.value = hdr; sc(c, bold=True, L=L_b, R=R_b, T=MED, B=THN, wrap=True)
        c = ws[f"{col}11"]; c.value = pm_nids[i-2]; sc(c, L=L_b, R=R_b, T=THN, B=MED)

    # ── ROW 13: PM stats header ──
    for i, hdr in enumerate(STAT_HDRS, 2):
        col = get_column_letter(i)
        L_b = MED if i==2 else THN; R_b = MED if i==5 else THN
        c = ws[f"{col}13"]; c.value = hdr
        sc(c, bold=True, white=True, fill=RED_FILL, L=L_b, R=R_b, T=MED, B=THN, wrap=True)

    # ── ROW 14: PM stats values ──
    for col_i, val, fmt in [(2,pm_tl,None),(3,pm_tn,None),(4,pm_mn,None),(5,pm_pct,"0.00%")]:
        col = get_column_letter(col_i)
        L_b = MED if col_i==2 else THN; R_b = MED if col_i==5 else THN
        c = ws[f"{col}14"]; c.value = val; sc(c, L=L_b, R=R_b, T=THN, B=MED, num_fmt=fmt)

    # ── ROW 17-18: Total ──
    ws.merge_cells("A17:A18")
    ws["A17"] = "Total"; sc(ws["A17"], bold=True, white=True, fill=RED_FILL, L=MED, R=THN, T=MED, B=MED, wrap=True)
    ws["A18"].border = mk_border(L=MED, R=THN, B=MED)
    for i, hdr in enumerate(STAT_HDRS, 2):
        col = get_column_letter(i)
        L_b = MED if i==2 else THN; R_b = MED if i==5 else THN
        c = ws[f"{col}17"]; c.value = hdr
        sc(c, bold=True, white=True, fill=RED_FILL, L=L_b, R=R_b, T=MED, B=THN, wrap=True)
    for col_i, val, fmt in [(2,tot_tl,None),(3,tot_tn,None),(4,tot_mn,None),(5,tot_pct,"0.00%")]:
        col = get_column_letter(col_i)
        L_b = MED if col_i==2 else THN; R_b = MED if col_i==5 else THN
        c = ws[f"{col}18"]; c.value = val; sc(c, L=L_b, R=R_b, T=THN, B=MED, num_fmt=fmt)

    # ── Column widths + row heights ──
    ws.column_dimensions["A"].width = 12
    for col in ["B","C","D","E","F","G","H","I","J","K"]:
        ws.column_dimensions[col].width = 14
    ws.row_dimensions[4].height  = 40
    ws.row_dimensions[10].height = 40

    buf = io.BytesIO()
    wb.save(buf)
    buf.seek(0)
    return buf.read()


class handler(BaseHTTPRequestHandler):

    def do_OPTIONS(self):
        self.send_response(200)
        self._cors()
        self.end_headers()

    def do_POST(self):
        try:
            length = int(self.headers.get("Content-Length", 0))
            body   = json.loads(self.rfile.read(length)) if length else {}

            # Frontend sends aggregated nids directly
            store_label = body.get("store_label", "")
            date_str    = body.get("date", "")
            am_nids     = body.get("am_nids", [0]*10)
            pm_nids     = body.get("pm_nids", [0]*10)
            shift       = body.get("shift", "")

            if not store_label:
                self._error(400, "store_label required"); return
            if not date_str:
                self._error(400, "date required"); return

            # If only one shift requested, zero out the other
            if shift == "AM": pm_nids = [0]*10
            if shift == "PM": am_nids = [0]*10

            xlsx_bytes = build_excel(store_label, date_str, am_nids, pm_nids)

            shift_tag = f"_{shift}" if shift else ""
            filename  = f"Health_Check_{date_str}{shift_tag}.xlsx"

            self.send_response(200)
            self._cors()
            self.send_header("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
            self.send_header("Content-Disposition", f'attachment; filename="{filename}"')
            self.send_header("Content-Length", str(len(xlsx_bytes)))
            self.end_headers()
            self.wfile.write(xlsx_bytes)

        except Exception as e:
            self._error(500, str(e))

    def _cors(self):
        self.send_header("Access-Control-Allow-Origin",  "*")
        self.send_header("Access-Control-Allow-Methods", "POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")

    def _error(self, code, msg):
        body = json.dumps({"error": msg}).encode()
        self.send_response(code)
        self._cors()
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


# ── Style helpers ──
FONT_NAME = "Calibri"

def mk_font(bold=False, white=False, sz=11):
    color = "FFFFFFFF" if white else "FF000000"
    return Font(name=FONT_NAME, bold=bold, size=sz, color=color)

def mk_fill(hex_rgb):
    return PatternFill("solid", fgColor=hex_rgb)

def mk_align(wrap=False):
    return Alignment(horizontal="center", vertical="center", wrap_text=wrap)

def mk_border(L=None, R=None, T=None, B=None):
    s = lambda t: Side(border_style=t) if t else Side()
    return Border(left=s(L), right=s(R), top=s(T), bottom=s(B))

MED, THN = "medium", "thin"
RED_FILL  = mk_fill("FFC00000")

def style_cell(cell, bold=False, white=False, fill=None,
               L=None, R=None, T=None, B=None, wrap=False, num_fmt=None):
    cell.font      = mk_font(bold=bold, white=white)
    cell.alignment = mk_align(wrap=wrap)
    cell.border    = mk_border(L=L, R=R, T=T, B=B)
    if fill:
        cell.fill = fill
    if num_fmt:
        cell.number_format = num_fmt


def build_excel(stores, date_str, shift_filter, reports):
    """Build the Excel workbook and return bytes."""
    wb = openpyxl.Workbook()
    ws = wb.active
    ws.title = "Multiple %"

    # ── Aggregate NIDs per shift ──
    def aggregate(shift):
        nids = [0] * 10
        for r in reports:
            if r["shift"] == shift:
                for i in range(1, 11):
                    nids[i-1] += r.get(f"nid_{i}", 0) or 0
        return nids

    shifts = [shift_filter] if shift_filter else ["AM", "PM"]
    am_nids = aggregate("AM") if "AM" in shifts else [0]*10
    pm_nids = aggregate("PM") if "PM" in shifts else [0]*10

    def calc(nids):
        tl  = sum(v*(i+1) for i,v in enumerate(nids))
        tn  = sum(nids)
        mn  = sum(nids[1:])
        pct = mn/tn if tn else 0
        return tl, tn, mn, pct

    am_tl, am_tn, am_mn, am_pct = calc(am_nids)
    pm_tl, pm_tn, pm_mn, pm_pct = calc(pm_nids)
    tot_tn  = am_tn  + pm_tn
    tot_tl  = am_tl  + pm_tl
    tot_mn  = am_mn  + pm_mn
    tot_pct = tot_mn / tot_tn if tot_tn else 0

    store_label  = ", ".join(stores)
    LINE_HDRS    = [f"{i} {'line' if i==1 else 'Lines'} per NID" for i in range(1, 11)]
    STAT_HDRS    = ["#Lines", "#NID", "#Multiple NID", "Multiple%"]

    # ── ROW 1-2: Store Name + Date (merged) ──
    ws.merge_cells("A1:A2")
    ws.merge_cells("B1:C2")

    ws["A1"] = "Store Name"
    style_cell(ws["A1"], bold=True, L=MED, R=MED, T=MED, B=MED)

    ws["B1"] = store_label
    style_cell(ws["B1"], bold=True, L=MED, R=MED, T=MED, B=MED)

    ws["F1"] = "Date"
    style_cell(ws["F1"], bold=True, L=MED, R=THN, T=MED, B=THN)

    ws["G1"] = date_str
    style_cell(ws["G1"], bold=True, L=MED, R=MED, T=MED, B=MED)

    # border on merged remainder cells
    ws["A2"].border = mk_border(L=MED, R=MED, B=MED)
    ws["C2"].border = mk_border(R=MED, B=MED)

    # ── ROW 4-5: AM Shift ──
    ws.merge_cells("A4:A5")
    ws["A4"] = "AM shift"
    style_cell(ws["A4"], bold=True, L=MED, R=THN, T=MED, B=THN, wrap=True)
    ws["A5"].border = mk_border(L=MED, R=THN, B=THN)

    for i, hdr in enumerate(LINE_HDRS, start=2):  # col B=2 .. K=11
        col = get_column_letter(i)
        L_b = MED if i == 2 else THN
        R_b = MED if i == 11 else THN
        # header row 4
        c = ws[f"{col}4"]
        c.value = hdr
        style_cell(c, bold=True, L=L_b, R=R_b, T=MED, B=THN, wrap=True)
        # NID values row 5
        c2 = ws[f"{col}5"]
        c2.value = am_nids[i-2]
        style_cell(c2, L=L_b, R=R_b, T=THN, B=MED)

    # ── ROW 7: AM stats headers (red) ──
    for i, hdr in enumerate(STAT_HDRS, start=2):  # B..E
        col = get_column_letter(i)
        L_b = MED if i == 2 else THN
        R_b = MED if i == 5 else THN
        c = ws[f"{col}7"]
        c.value = hdr
        style_cell(c, bold=True, white=True, fill=RED_FILL, L=L_b, R=R_b, T=MED, B=THN, wrap=True)

    # ── ROW 8: AM stats values ──
    for col_i, val, fmt in [
        (2, am_tl, None), (3, am_tn, None), (4, am_mn, None), (5, am_pct, "0.00%")
    ]:
        col = get_column_letter(col_i)
        L_b = MED if col_i == 2 else THN
        R_b = MED if col_i == 5 else THN
        c = ws[f"{col}8"]
        c.value = val
        style_cell(c, L=L_b, R=R_b, T=THN, B=MED, num_fmt=fmt)

    # ── ROW 10-11: PM Shift ──
    ws.merge_cells("A10:A11")
    ws["A10"] = "PM shift"
    style_cell(ws["A10"], bold=True, L=MED, R=THN, T=MED, B=THN, wrap=True)
    ws["A11"].border = mk_border(L=MED, R=THN, B=THN)

    for i, hdr in enumerate(LINE_HDRS, start=2):
        col = get_column_letter(i)
        L_b = MED if i == 2 else THN
        R_b = MED if i == 11 else THN
        c = ws[f"{col}10"]
        c.value = hdr
        style_cell(c, bold=True, L=L_b, R=R_b, T=MED, B=THN, wrap=True)
        c2 = ws[f"{col}11"]
        c2.value = pm_nids[i-2]
        style_cell(c2, L=L_b, R=R_b, T=THN, B=MED)

    # ── ROW 13: PM stats headers ──
    for i, hdr in enumerate(STAT_HDRS, start=2):
        col = get_column_letter(i)
        L_b = MED if i == 2 else THN
        R_b = MED if i == 5 else THN
        c = ws[f"{col}13"]
        c.value = hdr
        style_cell(c, bold=True, white=True, fill=RED_FILL, L=L_b, R=R_b, T=MED, B=THN, wrap=True)

    # ── ROW 14: PM stats values ──
    for col_i, val, fmt in [
        (2, pm_tl, None), (3, pm_tn, None), (4, pm_mn, None), (5, pm_pct, "0.00%")
    ]:
        col = get_column_letter(col_i)
        L_b = MED if col_i == 2 else THN
        R_b = MED if col_i == 5 else THN
        c = ws[f"{col}14"]
        c.value = val
        style_cell(c, L=L_b, R=R_b, T=THN, B=MED, num_fmt=fmt)

    # ── ROW 17-18: Total ──
    ws.merge_cells("A17:A18")
    ws["A17"] = "Total"
    style_cell(ws["A17"], bold=True, white=True, fill=RED_FILL, L=MED, R=THN, T=MED, B=MED, wrap=True)
    ws["A18"].border = mk_border(L=MED, R=THN, B=MED)

    for i, hdr in enumerate(STAT_HDRS, start=2):
        col = get_column_letter(i)
        L_b = MED if i == 2 else THN
        R_b = MED if i == 5 else THN
        c = ws[f"{col}17"]
        c.value = hdr
        style_cell(c, bold=True, white=True, fill=RED_FILL, L=L_b, R=R_b, T=MED, B=THN, wrap=True)

    for col_i, val, fmt in [
        (2, tot_tl, None), (3, tot_tn, None), (4, tot_mn, None), (5, tot_pct, "0.00%")
    ]:
        col = get_column_letter(col_i)
        L_b = MED if col_i == 2 else THN
        R_b = MED if col_i == 5 else THN
        c = ws[f"{col}18"]
        c.value = val
        style_cell(c, L=L_b, R=R_b, T=THN, B=MED, num_fmt=fmt)

    # ── Column widths + row heights ──
    ws.column_dimensions["A"].width = 12
    for col in ["B","C","D","E","F","G","H","I","J","K"]:
        ws.column_dimensions[col].width = 14
    ws.row_dimensions[1].height  = 20
    ws.row_dimensions[4].height  = 40
    ws.row_dimensions[10].height = 40
    ws.row_dimensions[17].height = 20

    buf = io.BytesIO()
    wb.save(buf)
    buf.seek(0)
    return buf.read()


class handler(BaseHTTPRequestHandler):

    def do_OPTIONS(self):
        self.send_response(200)
        self._cors()
        self.end_headers()

    def do_POST(self):
        length  = int(self.headers.get("Content-Length", 0))
        body    = json.loads(self.rfile.read(length)) if length else {}

        stores       = body.get("stores", [])
        date_str     = body.get("date", str(dt_date.today()))
        shift_filter = body.get("shift", "")   # "" = both

        if not stores:
            self._error(400, "stores required")
            return

        # ── Fetch from Supabase ──
        if create_client is None:
            self._error(500, "supabase-py not installed")
            return

        try:
            sb = create_client(SUPABASE_URL, SUPABASE_KEY)
            q  = sb.table(TABLE).select("*").eq("date", date_str).in_("store", stores)
            if shift_filter:
                q = q.eq("shift", shift_filter)
            res     = q.execute()
            reports = res.data or []
        except Exception as e:
            self._error(500, str(e))
            return

        if not reports:
            self._error(404, "No reports found for the selected stores/date/shift")
            return

        try:
            xlsx_bytes = build_excel(stores, date_str, shift_filter, reports)
        except Exception as e:
            self._error(500, f"Excel build error: {e}")
            return

        shift_tag  = f"_{shift_filter}" if shift_filter else ""
        filename   = f"Health_Check_{date_str}{shift_tag}.xlsx"

        self.send_response(200)
        self._cors()
        self.send_header("Content-Type",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
        self.send_header("Content-Disposition", f'attachment; filename="{filename}"')
        self.send_header("Content-Length", str(len(xlsx_bytes)))
        self.end_headers()
        self.wfile.write(xlsx_bytes)

    def _cors(self):
        self.send_header("Access-Control-Allow-Origin",  "*")
        self.send_header("Access-Control-Allow-Methods", "POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")

    def _error(self, code, msg):
        body = json.dumps({"error": msg}).encode()
        self.send_response(code)
        self._cors()
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)
