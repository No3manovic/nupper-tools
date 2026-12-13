/* price-table.js — read a printed price list from one photo.
 *
 * Two passes:
 *   1. layout: one OCR pass over the whole page with word boxes on. It only has
 *      to find the column x ranges (Article / Description / QTY / Price) and the
 *      row y lines — not to read the small print.
 *   2. cells: every row's description and price cell is cropped out of the
 *      full-resolution photo, enlarged, and read on its own. Print that the
 *      whole-page pass turns into noise reads cleanly at 2x-4x.
 *
 * The caller supplies an `env`:
 *   env.ocr(image, {psm, whitelist}) -> {words:[{t,c,x0,y0,x1,y1}], text}
 *   env.crop(box, scale)             -> image for the recogniser (box is in
 *                                       full-resolution photo pixels)
 *   env.imgW, env.imgH               -> full-resolution photo size
 */
(function (root) {
  'use strict';

  var AR_DIGITS = {
    '\u0660': '0', '\u0661': '1', '\u0662': '2', '\u0663': '3', '\u0664': '4',
    '\u0665': '5', '\u0666': '6', '\u0667': '7', '\u0668': '8', '\u0669': '9',
    '\u06F0': '0', '\u06F1': '1', '\u06F2': '2', '\u06F3': '3', '\u06F4': '4',
    '\u06F5': '5', '\u06F6': '6', '\u06F7': '7', '\u06F8': '8', '\u06F9': '9'
  };

  function toAsciiDigits(s) {
    return String(s || '').replace(/[\u0660-\u0669\u06F0-\u06F9]/g, function (c) { return AR_DIGITS[c] || c; });
  }
  function digitsOnly(s) { return String(s || '').replace(/[^0-9]/g, ''); }
  function isNumeric(t) { return /^[0-9][0-9.,\s]*$/.test(t) && /[0-9]/.test(t); }
  function median(a) {
    if (!a.length) return 0;
    var b = a.slice().sort(function (x, y) { return x - y; });
    return b[Math.floor(b.length / 2)];
  }
  // least squares x = a + b*y over (y, x) pairs, so a tilted photo still maps
  // each row to its own column position
  function fitX(pairs) {
    if (!pairs.length) return null;
    if (pairs.length < 3) return function () { return pairs[0].x; };
    var n = pairs.length, sy = 0, sx = 0, syy = 0, sxy = 0;
    pairs.forEach(function (p) { sy += p.y; sx += p.x; syy += p.y * p.y; sxy += p.y * p.x; });
    var den = n * syy - sy * sy;
    if (!den) return function () { return sx / n; };
    var b = (n * sxy - sy * sx) / den;
    var a = (sx - b * sy) / n;
    return function (y) { return a + b * y; };
  }

  function cleanText(t) {
    t = toAsciiDigits(t).replace(/\s+/g, ' ').trim();
    t = t.replace(/^[|[\]{}<>'",;:._~`^*+=!?\u00b7\u2022\u2013\u2014\s]+/, '');
    t = t.replace(/[|[\]{}<>'",;:._~`^*+=!?\u00b7\u2022\u2013\u2014\s]+$/, '');
    return t.replace(/\s{2,}/g, ' ').trim();
  }
  function cleanWords(words) {
    var out = [];
    (words || []).forEach(function (w) {
      var t = cleanText(w.t);
      if (!t || !/[A-Za-z0-9\u0600-\u06FF]/.test(t)) return;
      out.push({ t: t, c: w.c || 0, x0: w.x0, x1: w.x1, y0: w.y0, y1: w.y1,
                 xc: (w.x0 + w.x1) / 2, yc: (w.y0 + w.y1) / 2 });
    });
    return out;
  }

  // ---- pass 1: columns + row lines from word boxes ----
  function buildLayout(words, imgW) {
    var ws = cleanWords(words);
    if (!ws.length) return null;
    var pad = Math.max(4, imgW * 0.006);
    // the three numeric columns live in fixed horizontal thirds of the page;
    // stray numbers elsewhere (dates, page numbers) must not define a column
    var art = [], price = [], qty = [];
    ws.forEach(function (w) {
      if (!isNumeric(w.t)) return;
      var d = digitsOnly(w.t).length;
      if (d >= 7 && d <= 12 && w.xc < imgW * 0.45) art.push(w);
      else if (d >= 3 && d <= 6 && w.xc > imgW * 0.55) price.push(w);
      else if (d <= 2 && w.xc > imgW * 0.5 && w.xc < imgW * 0.95) qty.push(w);
    });
    // drop tokens that sit far from the column the rest of the page agrees on
    // (numbers printed elsewhere on the sheet, or the neighbouring page)
    function tighten(list, span, key) {
      if (list.length < 4) return list;
      var m = median(list.map(function (w) { return w[key]; }));
      var keep = list.filter(function (w) { return Math.abs(w[key] - m) < imgW * span; });
      return keep.length >= 3 ? keep : list;
    }
    art = tighten(art, 0.10, 'x1');
    price = tighten(price, 0.10, 'x0');
    qty = tighten(qty, 0.08, 'x0');

    var artX1 = art.length ? Math.max.apply(null, art.map(function (w) { return w.x1; })) : 0;
    var priceX0 = price.length ? median(price.map(function (w) { return w.x0; })) : imgW * 0.85;
    var priceX1 = price.length ? median(price.map(function (w) { return w.x1; })) : imgW * 0.95;
    var qtyX0 = qty.length ? median(qty.map(function (w) { return w.x0; })) : priceX0 - imgW * 0.09;

    var cols = {
      artRight: art.length >= 3 ? artX1 + pad * 2 : 0,
      qtyLeft: qtyX0 - pad * 2,                       // description ends here
      priceLeft: priceX0 - pad * 1.5,                 // price column starts here
      priceRight: Math.min(imgW, priceX1 + pad * 2)
    };
    if (cols.priceRight - cols.priceLeft < imgW * 0.03) cols.priceRight = Math.min(imgW, cols.priceLeft + imgW * 0.08);

    // row lines: cluster numeric tokens' y centres (every item row has a QTY
    // and a price), then keep one line per row pitch.
    var marks = art.concat(qty).concat(price).sort(function (a, b) { return a.yc - b.yc; });
    var lines = [];
    marks.forEach(function (w) {
      var last = lines[lines.length - 1];
      if (!last || w.yc - last.yc > 8) lines.push({ yc: w.yc, n: 1 });
      else { last.yc = (last.yc * last.n + w.yc) / (last.n + 1); last.n++; }
    });
    if (lines.length < 2) return null;
    var pitches = [];
    for (var i = 1; i < lines.length; i++) pitches.push(lines[i].yc - lines[i - 1].yc);
    var pitch = median(pitches.filter(function (p) { return p > 4; }));
    if (!pitch) return null;
    var rows = [];
    lines.forEach(function (l) {
      var last = rows[rows.length - 1];
      if (!last || l.yc - last.yc > pitch * 0.55) rows.push({ yc: l.yc });
      else last.yc = (last.yc + l.yc) / 2;
    });

    if (art.length >= 3) {
      var artY = art.map(function (w) { return w.yc; });
      var allY = marks.map(function (w) { return w.yc; });
      var yTop = Math.min.apply(null, artY) - pitch * 0.6;
      var yBot = Math.max.apply(null, allY) + pitch * 0.6;
      rows = rows.filter(function (r) { return r.yc >= yTop && r.yc <= yBot; });
    }

    // attach the words of each row (description words fix the row's real centre
    // and the horizontal extent of its text)
    rows.forEach(function (r) { r.words = []; });
    ws.forEach(function (w) {
      var bi = -1, bd = Infinity;
      rows.forEach(function (r, i) { var d = Math.abs(w.yc - r.yc); if (d < bd) { bd = d; bi = i; } });
      if (bi >= 0 && bd <= pitch * 0.55) rows[bi].words.push(w);
    });
    rows.forEach(function (r) {
      var desc = r.words.filter(function (w) { return w.xc > cols.artRight && w.xc < cols.qtyLeft; });
      if (desc.length) {
        r.yc = median(desc.map(function (w) { return w.yc; }));
        r.nameX0 = Math.min.apply(null, desc.map(function (w) { return w.x0; }));
        r.nameX1 = Math.max.apply(null, desc.map(function (w) { return w.x1; }));
      }
    });

    var fits = {
      priceLeft: fitX(price.map(function (w) { return { y: w.yc, x: w.x0 - pad * 1.5 }; })),
      priceRight: fitX(price.map(function (w) { return { y: w.yc, x: w.x1 + pad * 2 }; })),
      artRight: fitX(art.map(function (w) { return { y: w.yc, x: w.x1 + pad * 2 }; }))
    };

    return { cols: cols, rows: rows, pitch: pitch, words: ws, fits: fits,
             hasArticle: art.length >= 3, hasPrice: price.length >= 3 };
  }

  // ---- pass 2: read every cell on its own ----
  async function readTable(env, layout, opts) {
    opts = opts || {};
    var cols = layout.cols, pitch = layout.pitch, H = env.imgH, W = env.imgW;
    var band = pitch * 0.46;
    var out = [];
    var onRow = opts.onRow || function () {};

    for (var i = 0; i < layout.rows.length; i++) {
      var row = layout.rows[i];
      var prev = layout.rows[i - 1], next = layout.rows[i + 1];
      var up = prev ? (row.yc - prev.yc) / 2 : band;
      var dn = next ? (next.yc - row.yc) / 2 : band;
      var bandUp = Math.min(band, Math.max(pitch * 0.3, up * 0.92));
      var bandDn = Math.min(band, Math.max(pitch * 0.3, dn * 0.92));
      var y0 = Math.max(0, Math.round(row.yc - bandUp));
      var y1 = Math.min(H, Math.round(row.yc + bandDn));

      var rowArtRight = layout.fits && layout.fits.artRight ? layout.fits.artRight(row.yc) : cols.artRight;
      var rowQtyLeft = cols.qtyLeft;
      var rowPriceLeft = layout.fits && layout.fits.priceLeft ? layout.fits.priceLeft(row.yc) : cols.priceLeft;
      var rowPriceRight = layout.fits && layout.fits.priceRight ? layout.fits.priceRight(row.yc) : cols.priceRight;
      rowPriceLeft = Math.max(cols.artRight, rowPriceLeft);
      rowPriceRight = Math.min(W, Math.max(rowPriceLeft + W * 0.03, rowPriceRight));

      var nx0 = Math.round(Math.max(rowArtRight, row.nameX0 != null ? row.nameX0 - pitch * 0.3 : rowArtRight));
      var nx1 = Math.round(Math.min(rowQtyLeft, row.nameX1 != null ? row.nameX1 + pitch * 0.5 : rowQtyLeft));
      if (nx1 - nx0 < 30) { nx0 = Math.round(rowArtRight); nx1 = Math.round(rowQtyLeft); }

      var name = '', price = '', nameConf = 0;
      try {
        var nres = await env.ocr(env.crop({ x0: nx0, y0: y0, x1: nx1, y1: y1 }, 2), { psm: '7' });
        name = cleanText((nres && nres.text) || '');
        nameConf = (nres && nres.confidence) || 0;
      } catch (e) {}
      try {
        var pres = await env.ocr(env.crop({ x0: Math.round(rowPriceLeft), y0: y0, x1: Math.round(rowPriceRight), y1: y1 }, 4),
                                 { psm: '7', whitelist: '0123456789.,' });
        price = digitsOnly((pres && pres.text) || '');
      } catch (e) {}
      if (price.length < 3 || price.length > 7) price = "";
      // fall back to the whole-page read for this row when the cell came back empty
      if (!price) {
        var pw = row.words.filter(function (w) { return isNumeric(w.t) && w.xc >= rowPriceLeft - pitch && w.xc <= rowPriceRight + pitch; });
        if (pw.length) price = digitsOnly(pw[pw.length - 1].t);
      }
      if (!name) {
        var dw = row.words.filter(function (w) { return w.xc > rowArtRight && w.xc < rowQtyLeft; })
                          .sort(function (a, b) { return a.x0 - b.x0; });
        name = dw.map(function (w) { return w.t; }).join(' ');
      }
      out.push({ y: row.yc, name: name, price: price, nameConf: nameConf });
      onRow(i, out.length, layout.rows.length);
    }
    return out;
  }

  // rows that are a printed header or a total line, not a product
  var SKIP = /^(?:total|totals|grand\s*total|\u0627\u0644\u0627\u062c\u0645\u0627\u0644\u064a|\u0627\u062c\u0645\u0627\u0644\u064a|\u0627\u0644\u0645\u062c\u0645\u0648\u0639|\u0645\u062c\u0645\u0648\u0639)$/i;
  function isSkippable(item) {
    var n = cleanText(item.name);
    if (!n) return true;
    if (SKIP.test(n)) return true;
    if (/^(?:article|discription|description|qty|price|display)$/i.test(n)) return true;
    return false;
  }

  root.PriceTable = {
    buildLayout: buildLayout,
    readTable: readTable,
    isSkippable: isSkippable,
    cleanText: cleanText,
    toAsciiDigits: toAsciiDigits
  };
})(typeof window !== 'undefined' ? window : globalThis);
