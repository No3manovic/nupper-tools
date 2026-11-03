/* commission.js — منطق الحساب المشترك (زي شيت Normal View)
   بيتحمّل في dashboard.html و calculator.html */

/* ── الأوزان ──
   Acquisition 70% · Terminal 10% · ADSL 16% · Connectivity 4%  = 100%
   EP اتشالت من الحسبة (وزنها 0) — المفاتيح متسابة عشان أي صفحة بتقراها متضربش */
const W={acq:0.70,ep_lines:0,ep_acc:0,term:0.10,adsl:0.16,conn:0.04};

/* ── Final Commission (نفس IFS اللي في الشيت) ── */
function adjustOverall(x){
  if(x<0.70) return 0;
  if(x<1.00) return x;
  if(x<1.20) return x+0.05;
  if(x<1.50) return x+0.10;
  if(x<1.85) return x+0.15;   // الشيت 185% مش 180%
  if(x<2.00) return 2.00;
  return x;
}

/* ── المحرك الأساسي: نفس منطق الشيت بالظبط ──
   s,t = {flex_hi,flex_low,cash,ep_lines,ep_acc,term,adsl,conn}
   day = اليوم الحالي، monthDays = عدد أيام الشهر
   RE = (VS / day) * monthDays   — من غير أي cap                */
function sheetCalc(s,t,day,monthDays){
  const n=v=>parseFloat(v)||0;
  const f=(day>0&&monthDays>0)?monthDays/day:1;
  const vs=(a,b)=>n(b)===0?0:n(a)/n(b);
  const re=(a,b)=>n(b)===0?0:vs(a,b)*f;

  const acq_s=n(s.flex_hi)+n(s.flex_low)+n(s.cash);
  const acq_t=n(t.flex_hi)+n(t.flex_low)+n(t.cash);

  const r={factor:f,acq_s,acq_t};
  ['flex_hi','flex_low','cash','ep_lines','ep_acc','term','adsl','conn'].forEach(k=>{
    r['vs_'+k]=vs(s[k],t[k]);
    r['re_'+k]=re(s[k],t[k]);
  });
  r.vs_acq=vs(acq_s,acq_t);
  r.re_acq=re(acq_s,acq_t);

  /* Acquisition 70%:
     - Flex Hi RE >= 100%  → الـ Acquisition يتحسب كله (حتى لو over، مثلاً 75%)
     - Flex Hi RE <  100%  → أقصى حاجة 70% (Acquisition RE مقفول على 100%)
     - Acquisition RE < 100% → بيتحسب زي ما هو في الحالتين             */
  r.voiceCapped=r.re_acq>=1&&r.re_flex_hi<1;
  r.voice=r.voiceCapped?1:r.re_acq;

  r.c_acq=r.voice*W.acq;
  r.c_ep_lines=0;                   // EP اتشالت من الحسبة
  r.c_ep_acc=0;
  r.c_term=r.re_term*W.term;
  r.c_adsl=r.re_adsl*W.adsl;
  r.c_conn=r.re_conn*W.conn;

  r.raw=r.c_acq+r.c_term+r.c_adsl+r.c_conn;
  r.overall=adjustOverall(r.raw);
  r.W=W;
  return r;
}

/* ── للإدخال اليومي/التحليلات/الهيستوري (التارجت يومي فمفيش projection) ── */
function calcCommission(d){
  const s={},t={};
  const map={flex_hi:'flex_hi',flex_low:'flex_low',cash:'cash',ep_lines:'ep_lines',ep_acc:'ep_accounts',term:'term',adsl:'adsl',conn:'conn'};
  Object.keys(map).forEach(k=>{
    s[k]=d[k+'_sales']??d[map[k]+'_sales']??0;
    t[k]=d[k+'_target']??d[map[k]+'_target']??0;
  });
  return sheetCalc(s,t,1,1);
}

function gcls(n){return n>=1?'good':n>=0.9?'mid':'bad';}
function pct(n,d=1){return(n*100).toFixed(d)+'%';}
