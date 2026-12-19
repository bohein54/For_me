/* ───── ကိရိယာများ (ရွှေ၊ အလေးချိန်၊ အလျား၊ ဧရိယာ၊ ဖိနပ်၊ QR) ───── */
(function(){
const $=s=>document.querySelector(s);
const MD=s=>String(s).replace(/\d/g,d=>'၀၁၂၃၄၅၆၇၈၉'[d]);
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1700);}
function mmWords(n,unit,dec){ if(!isFinite(n)||n<=0||n>=1e12) return ''; let [ip,fp='']=n.toFixed(dec).split('.'); fp=fp.replace(/0+$/,''); let v=parseInt(ip,10); const parts=[];
  for(const [u,name] of [[1e7,'ကုဋေ'],[1e5,'သိန်း'],[1e4,'သောင်း'],[1e3,'ထောင်'],[1e2,'ရာ'],[10,'ဆယ်']]){ const c=Math.floor(v/u); if(c>0){parts.push(MD(c)+' '+name); v-=c*u;} }
  if(v>0) parts.push(MD(v)); let s=parts.length?parts.join(' '):'၀'; if(fp) s+=' ဒသမ '+MD(fp); return s+' '+unit; }
const PAGES=[['baht','<svg viewBox="0 0 32 32" fill="none" stroke="#27231d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="16" r="12.5" fill="#8b6bff"/><circle cx="16" cy="16" r="8.6" fill="#fff" fill-opacity=".35" stroke-dasharray="2 3"/><path d="M9.5 13h13l-3.2-3.2M22.5 19h-13l3.2 3.2"/></svg>','ဘတ် ⇄ ကျပ်','ငွေလဲနှုန်း ကိုယ်တိုင်ထည့်တွက်'],['gold','<svg viewBox="0 0 32 32" fill="none" stroke="#27231d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 23l2.6-6.5h8.8L17.5 23z" fill="#ffc53d"/><path d="M14.5 23l2.6-6.5h8.8l2.6 6.5z" fill="#ffd978"/><path d="M9 16.5l2.6-6.5h8.8l2.6 6.5z" fill="#ffb300"/><path d="M12 13.2h4.5M6.5 20h6M18 20h6" stroke-width="1.6" opacity=".55"/><path d="M26 5l.9 2.1L29 8l-2.1.9L26 11l-.9-2.1L23 8l2.1-.9z" fill="#fff" stroke-width="1.4"/></svg>','ရွှေဈေးတွက်','ရွှေချိန်၊ အလျော့၊ လက်ခ'],['goldprofit','<svg viewBox="0 0 32 32" fill="none" stroke="#27231d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="25" height="25" rx="8" fill="#38d48a"/><path d="M8 21l5-5.5 4 3.5 7-8.5"/><path d="M19.5 10.5H24V15"/></svg>','ရွှေအမြတ်','ဝယ်/ရောင်းဈေး ခြားနား'],['weight','<svg viewBox="0 0 32 32" fill="none" stroke="#27231d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 11.5a6 6 0 1112 0" fill="none"/><path d="M6.5 28l1.6-14.5a2 2 0 012-1.8h11.8a2 2 0 012 1.8L25.5 28z" fill="#ff8a4d"/><circle cx="16" cy="19" r="3.6" fill="#fff" fill-opacity=".7"/><path d="M16 19l1.8-2" stroke-width="1.8"/></svg>','အလေးချိန်','kg lb ပိဿာ ကျပ်သား'],['length','<svg viewBox="0 0 32 32" fill="none" stroke="#27231d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(-35 16 16)"><rect x="2" y="10" width="28" height="12" rx="3.5" fill="#5aa9ff"/><path d="M7 10v5M12 10v3.5M17 10v5M22 10v3.5M26.5 10v5" stroke-width="1.8"/></g></svg>','အလျား','m ft မိုင် တောင် လံ'],['area','<svg viewBox="0 0 32 32" fill="none" stroke="#27231d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="7" width="18" height="18" rx="3.5" fill="#3fd0c4"/><path d="M7 7l18 18M25 7L7 25" stroke-width="1.4" opacity=".35"/><path d="M3 10V3h7M22 3h7v7M29 22v7h-7M10 29H3v-7"/></svg>','ဧရိယာ','ဧက ကွက် စတုရန်းပေ'],['shoe','<svg viewBox="0 0 32 32" fill="none" stroke="#27231d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 22.5v-5.2c0-.8.5-1.4 1.2-1.6l3.6-1 3.2 2.8c.5.4 1.1.6 1.7.6h3c1.3 0 2.4.6 3.3 1.5l1.6 1.6c.5.5 1.2.9 2 1l3.2.5c.9.1 1.6.9 1.6 1.8v.3c0 .5-.4 1-1 1H4.5C3.7 25 3 24.3 3 23.5z" fill="#ff6fa3"/><path d="M3 22.5h26M13 16l1.8-2.2M16.5 17.8l1.8-2.2" stroke-width="1.8"/></svg>','ဖိနပ်','EU UK US JP'],['qr','<svg viewBox="0 0 32 32" fill="none" stroke="#27231d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="9" height="9" rx="2.5" fill="#6d84b8"/><rect x="19.5" y="3.5" width="9" height="9" rx="2.5" fill="#6d84b8"/><rect x="3.5" y="19.5" width="9" height="9" rx="2.5" fill="#6d84b8"/><path d="M19.5 19.5h3v3h-3zM25.5 19.5h3M19.5 25.5h3v3M25.5 25.5h3v3" stroke-width="2.2"/></svg>','QR Code','Wi-Fi Link ဖုန်း']];
const root=()=>$('#p-tool');
const nf=(n,d=6)=>{ if(!isFinite(n)) return ''; if(n===0) return '0'; const a=Math.abs(n);
  return a>=1e12||a<1e-6 ? n.toExponential(4) : (+n.toPrecision(10)).toLocaleString('en-US',{maximumFractionDigits:d}); };
const pf=t=>parseFloat(String(t).replace(/[,\s]/g,''))||0;
const ce=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const cleanNum=el=>{ const c=el.value.replace(/[^0-9.]/g,''), [i,...d]=c.split('.'); el.value=(i?Number(i).toLocaleString('en-US'):(d.length?'0':''))+(d.length?'.'+d.join(''):''); };

/* ───── router ───── */
let cur='home';
function drawHome(){ $('#home').innerHTML=PAGES.map(([k,i,n,s])=>`<button class="hc" data-k="${k}"><i>${i}</i><b>${n}</b><small>${s}</small></button>`).join(''); }
function go(k,push){
  cur=k; if(push!==false) history.pushState(null,'','#'+(k==='home'?'':k));
  const home=k==='home';
  $('#home').classList.toggle('hide',!home); $('#hero').classList.toggle('hide',!home); root().classList.toggle('hide',home); $('#back').classList.toggle('hide',home);
  $('#ttl').textContent=home?'ယူနစ်ပြောင်း':PAGES.find(p=>p[0]===k)[2];
  document.body.dataset.t=k;
  const pg=PAGES.find(p=>p[0]===k), bn=$('#banner'); bn.classList.toggle('hide',home);
  if(!home) bn.innerHTML=`<i>${pg[1]}</i><div><b>${pg[2]}</b><small>${pg[3]}</small></div>`;
  window.scrollTo(0,0);
  if(!home) VIEWS[k]();
}
$('#home').addEventListener('click',e=>{const b=e.target.closest('.hc'); if(b) go(b.dataset.k);});
$('#back').addEventListener('click',()=>go('home'));

const UN = {'ကုဋေ':1e7,'သိန်း':1e5,'သောင်း':1e4,'ထောင်':1e3,'ရာ':100,'ဆယ်':10,'သန်း':1e6};
const num = x => parseFloat(String(x).replace(/,/g,''));
function kyatAmt(t){
  let m = t.match(/(\d[\d,.]*)?\s*(သိန်း|သောင်း|သန်း|ထောင်)/);
  if(m) return (m[1]?num(m[1]):1)*UN[m[2]];
  m = t.match(/(\d[\d,]*)\s*(?:Ks|MMK|ကျပ်)/i);
  return m ? num(m[1]) : 0;
}
function bahtAmt(t){ const m = t.match(/(\d[\d,.]*)\s*(?:B\b|฿|THB|ဘတ်)/i); return m ? num(m[1]) : 0; }
function parsePost(t){
  const out = {}, bl = t.split(/Buy\s*(THB|MMK|USD)/i);
  const head = (bl[0]||'').split('\n').map(x=>x.replace(/[^\p{L}\p{N}\s().&'-]/gu,'').trim()).find(x=>/\p{L}/u.test(x)&&!/^\d/.test(x));
  if(head) out.name = head.replace(/\s+/g,' ').slice(0,40);
  for(let i=1;i<bl.length;i+=2){
    const kind = bl[i].toUpperCase(), body = (bl[i+1]||'').split(/Buy\s/i)[0], pt = body.split(/-\s*>|→|=>/);
    if(pt.length<2) continue;
    if(kind==='THB'){ const b=bahtAmt(pt[0]), k=kyatAmt(pt[1]); if(b>0&&k>0) out.sell = b*1e5/k; }
    else if(kind==='MMK'){ const k=kyatAmt(pt[0]), b=bahtAmt(pt[1]); if(b>0&&k>0) out.buy = b*1e5/k; }
    else { const k=kyatAmt(pt[1]); if(k>0) out.usd = k; }
  }
  return out;
}

/* ───── ယူနစ်ဇယားများ ───── */
const CATS={
 weight:{name:'အလေးချိန်',def:'kg',units:[
  ['mg','မီလီဂရမ်',0.001],['g','ဂရမ်',1],['kg','ကီလိုဂရမ်',1000],['t','တန် (metric)',1e6],
  ['oz','အောင်စ',28.349523125],['lb','ပေါင်',453.59237],
  ['viss','ပိဿာ',1632.9325],['tical','ကျပ်သား',16.329325],['pe','ပဲ',16.329325/16]],
  note:'၁ ပိဿာ = ၁၀၀ ကျပ်သား = ၁.၆၃၂၉၃၂၅ ကီလိုဂရမ်။ ရွှေချိန်အတွက် "ရွှေ" tab ကို သုံးပါ။'},
 length:{name:'အလျား',def:'m',units:[
  ['mm','မီလီမီတာ',0.001],['cm','စင်တီမီတာ',0.01],['m','မီတာ',1],['km','ကီလိုမီတာ',1000],
  ['in','လက်မ',0.0254],['ft','ပေ',0.3048],['yd','ကိုက်',0.9144],['mi','မိုင်',1609.344],
  ['furlong','ဖာလုံ',201.168],['maik','မိုက် (၆ လက်မ)',0.1524],['twa','ထွာ (၉ လက်မ)',0.2286],['taung','တောင် (၁၈ လက်မ)',0.4572],['lan','လံ (၆ ပေ)',1.8288]],
  note:'၁ တောင် = ၂ ထွာ = ၃ မိုက် = ၁၈ လက်မ၊ ၁ လံ = ၄ တောင် = ၆ ပေ၊ ၁ မိုင် = ၈ ဖာလုံ'},
 area:{name:'ဧရိယာ',def:'acre',units:[
  ['m2','စတုရန်းမီတာ',1],['cm2','စတုရန်းစင်တီမီတာ',1e-4],['km2','စတုရန်းကီလိုမီတာ',1e6],['ha','ဟက်တာ',1e4],
  ['ft2','စတုရန်းပေ',0.09290304],['in2','စတုရန်းလက်မ',6.4516e-4],['yd2','စတုရန်းကိုက်',0.83612736],
  ['acre','ဧက',4046.8564224],['mi2','စတုရန်းမိုင်',2589988.110336],['kwet','ကွက် (၆၀×၄၀ ပေ)',222.967296]],
  note:'ကွက် = ၆၀ × ၄၀ ပေ = ၂၄၀၀ စတုရန်းပေ၊ ၁ ဧက = ၄၃,၅၆၀ စတုရန်းပေ'}
};
const G={get tab(){return cur==='goldprofit'?'profit':'calc';},def:'b',mode:'kpy',w:{k:'',p:'',y:'',g:''},a:{p:'',y:'',g:''},price:'',fee:'',buy:'',sell:''};
const GD={a:{g:16.329325,y:120,t:'၁ ကျပ်သား = ၁၆.၃၂၉၃၂၅ g = ၁၆ ပဲ = ၁၂၀ ရွေး'},b:{g:16.606,y:128,t:'၁ ကျပ်သား = ၁၆.၆၀၆ g = ၁၆ ပဲ = ၁၂၈ ရွေး'}};
const kyatOf=(o,D)=> G.mode==='kpy' ? pf(o.k||0)+pf(o.p)/16+pf(o.y)/D.y : pf(o.g)/D.g;
function kpyText(ky,D){ let k=Math.floor(ky+1e-9), r=(ky-k)*16, p=Math.floor(r+1e-9), y=(r-p)*(D.y/16); return `${k} ကျပ် ${p} ပဲ ${+y.toFixed(2)} ရွေး`; }
const money=n=>Math.round(n).toLocaleString('en-US');
function gBind(){
  const r=root();
  r.addEventListener('click',e=>{ if(cur!=='gold'&&cur!=='goldprofit') return;
    const d=e.target.closest('[data-d]'),m=e.target.closest('[data-m]');
    if(d){G.def=d.dataset.d;viewGold();} else if(m){ // ပြောင်းလဲ mode ဆိုရင် ရှိပြီးသား တန်ဖိုးကို လုံးဝမပြောင်း
      const D=GD[G.def]; const ky=kyatOf(G.w,D); const a=G.mode==='kpy'?pf(G.a.p)/16+pf(G.a.y)/D.y:pf(G.a.g)/D.g;
      G.mode=m.dataset.m;
      if(G.mode==='g'){ G.w.g=ky?String(+(ky*D.g).toFixed(6)):''; G.a.g=a?String(+(a*D.g).toFixed(6)):''; }
      else { const f=(x)=>{ let k=Math.floor(x+1e-9), q=(x-k)*16, p=Math.floor(q+1e-9), y=(q-p)*(D.y/16); return [k?String(k):'',p?String(p):'',y?String(+y.toFixed(2)):'']; };
        const W=f(ky); G.w.k=W[0];G.w.p=W[1];G.w.y=W[2]; const A=f(a); G.a.p=String(Math.floor(a*16+1e-9)||'')||''; G.a.y=A[2]; if(a){ const p=Math.floor(a*16+1e-9); G.a.p=p?String(p):''; } }
      viewGold(); }
  });
  r.addEventListener('input',e=>{ if(cur!=='gold'&&cur!=='goldprofit') return; const id=e.target.id; if(!id) return;
    if(['gpr','gfee','gbuy','gsell'].includes(id)){ cleanNum(e.target); }
    const v=e.target.value;
    ({gk:()=>G.w.k=v,gp:()=>G.w.p=v,gy:()=>G.w.y=v,gg:()=>G.w.g=v,ap:()=>G.a.p=v,ay:()=>G.a.y=v,ag:()=>G.a.g=v,gpr:()=>G.price=v,gfee:()=>G.fee=v,gbuy:()=>G.buy=v,gsell:()=>G.sell=v}[id]||(()=>0))();
    gCalc(); });
}

const SHOE={mm:''};
const STEPS=['စာရွက်တစ်ရွက်ကို နံရံနဲ့ကပ်ပြီး ကြမ်းပြင်ပေါ် ချပါ။','ခြေဖနောင့်ကို နံရံကပ်ပြီး စာရွက်ပေါ် ခြေထောက်တင်ပါ။','အရှည်ဆုံး ခြေချောင်းဖျား ရှေ့မှာ ခဲတံနဲ့ မှတ်ပါ။','နံရံကနေ မှတ်ထားတဲ့ အမှတ်အထိ မီလီမီတာနဲ့ တိုင်းပြီး အောက်မှာ ရိုက်ထည့်ပါ။'];
function shoeRows(mm){
  if(!(mm>=150&&mm<=400)) return null; const L=mm/10, last=L+1.5, uk=3*(last/2.54)-25, r=x=>Math.round(x*2)/2;
  return [['Mondo (ခြေအလျား)',mm+' mm'],['JP / KR (cm)',+L.toFixed(1)],['US ကျား',r(uk+1)],['US မ',r(uk+2.5)],['UK',r(uk)],['EU (ခန့်)',r(last*1.5)]];
}
/* ───── QR ───── */
const Q={type:'web',web:'',text:'',ssid:'',pw:'',sec:'WPA',mail:'',sub:'',tel:'',pat:'classy',eye:'squircle',col:'#14171f',bg:'white',size:512,logo:null};
const SW=['#14171f','#e5391f','#1d9bf0','#5b6cff','#b66be6','#17a564','#f08a2b'];
function qData(){
  switch(Q.type){
    case 'web': { const u=Q.web.trim(); return !u?'':(/^[a-z][a-z0-9+.-]*:/i.test(u)?u:'https://'+u); }
    case 'text': return Q.text;
    case 'wifi': { if(!Q.ssid) return ''; const e=s=>s.replace(/([\\;,:"])/g,'\\$1'); return `WIFI:T:${Q.sec==='nopass'?'nopass':Q.sec};S:${e(Q.ssid)};P:${e(Q.pw)};;`; }
    case 'mail': return Q.mail?`mailto:${Q.mail.trim()}${Q.sub?'?subject='+encodeURIComponent(Q.sub):''}`:'';
    case 'tel': return Q.tel?`tel:${Q.tel.replace(/[^\d+]/g,'')}`:'';
  }
}
function rr(x,y,w,h,rad){ const m=Math.min(w,h)/2; const [a,b,c,d]=rad.map(v=>Math.min(v,m)); const f=n=>+n.toFixed(3);
  return `M${f(x+a)} ${f(y)}H${f(x+w-b)}${b?`A${f(b)} ${f(b)} 0 0 1 ${f(x+w)} ${f(y+b)}`:''}V${f(y+h-c)}${c?`A${f(c)} ${f(c)} 0 0 1 ${f(x+w-c)} ${f(y+h)}`:''}H${f(x+d)}${d?`A${f(d)} ${f(d)} 0 0 1 ${f(x)} ${f(y+h-d)}`:''}V${f(y+a)}${a?`A${f(a)} ${f(a)} 0 0 1 ${f(x+a)} ${f(y)}`:''}Z`; }
function qrPath(d){
  const q=new QRCodeLib(-1,Q.logo?2:0); q.addData(unescape(encodeURIComponent(d))); q.make();
  const n=q.getModuleCount(), m=2, T=n+m*2, eyeAt=(r,c)=>(r<7&&c<7)||(r<7&&c>=n-7)||(r>=n-7&&c<7);
  let p=''; const dark=(r,c)=>r>=0&&c>=0&&r<n&&c<n&&q.isDark(r,c);
  for(let r=0;r<n;r++)for(let c=0;c<n;c++){ if(!dark(r,c)||eyeAt(r,c)) continue; const x=c+m,y=r+m;
    if(Q.pat==='square') p+=rr(x,y,1,1,[0,0,0,0]);
    else if(Q.pat==='dots') p+=rr(x+.08,y+.08,.84,.84,[.42,.42,.42,.42]);
    else if(Q.pat==='rounded') p+=rr(x,y,1,1,[.32,.32,.32,.32]);
    else p+=rr(x,y,1,1,[.5,0,.5,0]); }
  const eyes=[[0,0],[0,n-7],[n-7,0]], R={circle:[3.5,1.5],squircle:[2,1],square:[0,0]}[Q.eye];
  eyes.forEach(([r,c])=>{ const x=c+m,y=r+m, o=R[0], i=R[1];
    // အပြင်ကွင်း (evenodd) + အတွင်းအချက်
    p+=rr(x,y,7,7,[o,o,o,o])+rr(x+1,y+1,5,5,[Math.max(o-1,0),Math.max(o-1,0),Math.max(o-1,0),Math.max(o-1,0)]).replace(/^M/,'M')+rr(x+2,y+2,3,3,[i+.5,i+.5,i+.5,i+.5]); });
  return {p,T};
}
function qSvg(d,px){ const {p,T}=qrPath(d); let lg='';
  if(Q.logo){ const s=T*.22, o=(T-s)/2; lg=`<rect x="${o-.4}" y="${o-.4}" width="${s+.8}" height="${s+.8}" rx="1.2" fill="#fff"/><image href="${Q.logo}" x="${o}" y="${o}" width="${s}" height="${s}" preserveAspectRatio="xMidYMid meet"/>`; }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${T} ${T}" width="${px}" height="${px}">${Q.bg==='white'?`<rect width="${T}" height="${T}" fill="#fff"/>`:''}<path d="${p}" fill="${Q.col}" fill-rule="evenodd"/>${lg}</svg>`; }
function qCanvas(d,px){ return new Promise(res=>{ const svg=qSvg(d,px), img=new Image(); img.onload=()=>{ const c=document.createElement('canvas'); c.width=c.height=px; c.getContext('2d').drawImage(img,0,0,px,px); res(c); }; img.onerror=()=>res(null);
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg); }); }
function dl(b,n){ const a=document.createElement('a'); a.href=URL.createObjectURL(b); a.download=n; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),2000); }

/* ═════════ ဘုံ ကိရိယာများ ═════════ */
function tween(el,to,f){ const from=el._v||0; el._v=to; cancelAnimationFrame(el._r);
  if(from===to||matchMedia('(prefers-reduced-motion:reduce)').matches){ el.textContent=f(to); return; }
  const t0=performance.now(); const st=n=>{ const k=Math.min(1,(n-t0)/260), e=1-Math.pow(1-k,3); el.textContent=f(from+(to-from)*e); if(k<1) el._r=requestAnimationFrame(st); }; el._r=requestAnimationFrame(st); }
const copyTxt=async(t,msg)=>{ try{ await navigator.clipboard.writeText(t); toast(msg||'ကူးပြီးပါပြီ'); }catch(e){ toast('ကူးမရပါ'); } };
const fit=(el,max,min)=>{ let s=max; el.style.fontSize=s+'px'; while(el.scrollWidth>el.clientWidth && s>min){ s--; el.style.fontSize=s+'px'; } };

/* ═════════ ဘတ် ⇄ ကျပ် ═════════ */
const B={rate:155,baht:'',kyat:'',act:'baht',edit:false,sell:0,buy:0};
try{ const r=parseFloat(localStorage.getItem('uk_rate')); if(r>0) B.rate=r; }catch(e){}
const saveRate=()=>{ try{localStorage.setItem('uk_rate',B.rate);}catch(e){} };
const fmtRaw=s=>{ if(!s) return '0'; const [i,d]=s.split('.'); return Number(i||0).toLocaleString('en-US')+(d!==undefined?'.'+d:''); };
function viewBaht(){
  root().innerHTML=`<div class="bx">
   <button class="ratebar" id="brt"><span>⚙</span><b id="brtx"></b><em>ပြင်မည်</em></button>
   <div class="brp hide" id="brp">
     <div class="g2"><label class="qf">၁ ဘတ် = (ကျပ်)<input class="qi" id="brate" inputmode="decimal"></label><label class="qf">၁ သိန်း = (ဘတ်)<input class="qi" id="blak" inputmode="decimal"></label></div>
     <textarea class="qi" id="bpaste" rows="3" placeholder="ဆိုင်ပို့စ်ကို ဒီမှာ paste လုပ်ပြီး ဈေးဖတ်နိုင်ပါတယ် (Buy THB 645 B -> 1သိန်း Ks …)"></textarea>
     <div class="chs" id="bchips"></div>
   </div>
   <div class="booth">
    <div class="pn" data-f="baht"><div class="pt"><i>🇹🇭</i><span>ထိုင်းဘတ်</span></div><div class="big" id="bbig"></div></div>
    <button class="swp" id="bswp" aria-label="ဘက်ပြောင်း"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4v16M7 20l-4-4M7 20l4-4M17 20V4M17 4l-4 4M17 4l4 4"/></svg></button>
    <div class="pn" data-f="kyat"><div class="pt"><i>🇲🇲</i><span>မြန်မာကျပ်</span></div><div class="big" id="kbig"></div><div class="bwords" id="bwd"></div></div>
   </div>
   <div class="kp" id="kp">${['7','8','9','⌫','4','5','6','C','1','2','3','000','0','.','📋','↗'].map(k=>`<button data-k="${k}" class="${'⌫C'.includes(k)?'op':k==='↗'?'go':k==='📋'?'op':''}">${k==='📋'?'ကူး':k==='↗'?'မျှဝေ':k}</button>`).join('')}</div>
  </div>`;
  bDraw();
}
function bVals(){ const a=pf(B[B.act]); return B.act==='baht'?{baht:a,kyat:a*B.rate}:{kyat:a,baht:a/B.rate}; }
function bDraw(){
  const v=bVals(), d=x=>nf(Math.round(x*100)/100,2);
  const bb=$('#bbig'), kb=$('#kbig'); if(!bb) return;
  bb.textContent=B.act==='baht'?fmtRaw(B.baht):d(v.baht); kb.textContent=B.act==='kyat'?fmtRaw(B.kyat):d(v.kyat);
  document.querySelectorAll('.booth .pn').forEach(p=>p.classList.toggle('act',p.dataset.f===B.act));
  fit(bb,44,20); fit(kb,44,20);
  $('#bwd').textContent=v.kyat>=1?mmWords(Math.round(v.kyat),'ကျပ်',0):'';
  $('#brtx').textContent=`၁ ဘတ် = ${nf(B.rate,2)} ကျပ် · ၁ သိန်း = ${nf(1e5/B.rate,2)} ဘတ်`;
}
function bRateInputs(skip){ if(skip!=='brate') $('#brate').value=nf(B.rate,4); if(skip!=='blak') $('#blak').value=nf(1e5/B.rate,2); }
function bKey(k){
  if(k==='📋'){ const v=bVals(); copyTxt(`${nf(v.baht,2)} ဘတ် = ${nf(Math.round(v.kyat),0)} ကျပ်`); return; }
  if(k==='↗'){ const v=bVals(); if(!v.baht){ toast('ပမာဏ ထည့်ပါ'); return; } const t=`${nf(Math.round(v.baht*100)/100,2)} ဘတ် = ${nf(Math.round(v.kyat),0)} ကျပ်\n(၁ ဘတ် = ${nf(B.rate,2)} ကျပ်)`;
    if(navigator.share) navigator.share({text:t}).catch(()=>{}); else copyTxt(t); return; }
  let s=B[B.act];
  if(k==='C') s=''; else if(k==='⌫') s=s.slice(0,-1);
  else if(k==='.'){ if(!s.includes('.')) s=(s||'0')+'.'; }
  else if(k==='000'){ if(s&&s!=='0') s+='000'; }
  else s=(s==='0'?'':s)+k;
  if(s.replace('.','').length>13) return;
  if(s.includes('.')&&s.split('.')[1].length>2) return;
  B[B.act]=s; bDraw();
}
function bBind(){
  const r=root();
  r.addEventListener('click',e=>{ if(cur!=='baht') return;
    const k=e.target.closest('#kp button'); if(k){ bKey(k.dataset.k); return; }
    if(e.target.closest('#brt')){ B.edit=!B.edit; $('#brp').classList.toggle('hide',!B.edit); if(B.edit) bRateInputs(); return; }
    if(e.target.closest('#bswp')){ const v=bVals(); const to=B.act==='baht'?'kyat':'baht'; B[to]=String(+(Math.round(v[to]*100)/100).toFixed(2)); B.act=to; bDraw(); return; }
    const pn=e.target.closest('.pn'); if(pn&&pn.dataset.f!==B.act){ const v=bVals(); const to=pn.dataset.f; B[to]=String(+(Math.round(v[to]*100)/100).toFixed(2)); if(B[to]==='0') B[to]=''; B.act=to; bDraw(); return; }
    const c=e.target.closest('#bchips button'); if(c){ B.rate=+c.dataset.r; saveRate(); bRateInputs(); bDraw(); toast('ဈေး ထည့်ပြီး'); } });
  r.addEventListener('input',e=>{ if(cur!=='baht') return; const id=e.target.id;
    if(id==='brate'){ const x=pf(e.target.value); if(x>0){ B.rate=x; saveRate(); bRateInputs('brate'); bDraw(); } }
    else if(id==='blak'){ const x=pf(e.target.value); if(x>0){ B.rate=1e5/x; saveRate(); bRateInputs('blak'); bDraw(); } }
    else if(id==='bpaste'){ const p=parsePost(e.target.value); const ch=[]; if(p.sell) ch.push(['ဘတ်ရောင်း',p.sell]); if(p.buy) ch.push(['ဘတ်ဝယ်',p.buy]);
      $('#bchips').innerHTML=ch.map(([n,x])=>`<button class="ch" data-r="${1e5/x}">${n} · ၁ သိန်း = ${nf(x,2)} ဘတ် → ${nf(1e5/x,2)} ကျပ်</button>`).join('')||(e.target.value?'<small class="hintl">ဈေးမတွေ့ပါ</small>':''); } });
  document.addEventListener('keydown',e=>{ if(cur!=='baht'||e.target.matches('input,textarea')) return;
    if(/^[0-9.]$/.test(e.key)) bKey(e.key); else if(e.key==='Backspace') bKey('⌫'); });
}

/* ═════════ အလေးချိန် / အလျား / ဧရိယာ ═════════ */
const SHORT={viss:'ပိဿာ',tical:'ကျပ်သား',pe:'ပဲ',maik:'မိုက်',twa:'ထွာ',taung:'တောင်',lan:'လံ',kwet:'ကွက်',acre:'ဧက',m2:'m²',cm2:'cm²',km2:'km²',ft2:'ft²',in2:'in²',yd2:'yd²',mi2:'mi²',t:'ton',furlong:'furlong'};
const lab=id=>SHORT[id]||id;
const REFS={
 weight:[[0.5,'ဆန်စေ့ ၁၀ စေ့'],[60,'ကြက်ဥ ၁ လုံး'],[190,'ဖုန်း ၁ လုံး'],[1000,'ရေ ၁ လီတာ'],[7000,'ဘောလုံး ၁၀၀၀၀... (ကလေး ၁ ယောက်)'],[65000,'လူကြီး ၁ ယောက်'],[110000,'ဆိုင်ကယ် ၁ စီး'],[1.5e6,'ကား ၁ စီး'],[5e6,'ဆင် ၁ ကောင်']],
 length:[[0.02,'ဒင်္ဂါးပြား ၁ ပြား'],[0.15,'ဖုန်း ၁ လုံး အလျား'],[0.297,'A4 စာရွက် အလျား'],[1.7,'လူကြီး အရပ်'],[12,'ဘတ်စ်ကား ၁ စီး'],[105,'ဘောလုံးကွင်း အလျား'],[8848,'ဧဝရက်တောင်']],
 area:[[2,'တံခါးပေါက် ၁ ပေါက်'],[12,'အိပ်ခန်း ၁ ခန်း'],[222.97,'ကွက် ၁ ကွက်'],[261,'တင်းနစ်ကွင်း'],[4046.86,'၁ ဧက'],[7140,'ဘောလုံးကွင်း']]};
REFS.weight[4]=[7000,'ကလေးငယ် ၁ ယောက်'];
const vals={};
function viewConv(k){ return ()=>{
  const C=CATS[k], v=vals[k]||(vals[k]={num:'1',key:C.def});
  root().innerHTML=`<div class="hero2"><div class="hl">ပမာဏ ရိုက်ပြီး ယူနစ် ရွေးပါ</div><input id="cin" inputmode="decimal" autocomplete="off" value="${ce(v.num)}">
    <div class="rail" id="rail">${C.units.map(u=>`<button class="pill${u[0]===v.key?' on':''}" data-u="${u[0]}">${lab(u[0])}</button>`).join('')}</div></div>
   <div class="cmpl" id="ccmp"></div><div class="grid2" id="ctiles"></div><p class="tnote">${C.note}</p>`;
  cDraw(k);
};}
function cDraw(k){
  const C=CATS[k], v=vals[k], f0=C.units.find(u=>u[0]===v.key)[2], base=pf(v.num)*f0;
  $('#ctiles').innerHTML=C.units.filter(u=>u[0]!==v.key).map(([id,n,f])=>{ const t=nf(base/f,4); return `<button class="tile" data-u="${id}" data-v="${ce(t)}"><small>${lab(id)}</small><b style="font-size:${t.length>13?15:t.length>10?18:22}px">${t}</b><span>${n}</span></button>`; }).join('');
  const refs=REFS[k]; let msg='';
  if(base>0){ let best=refs[0],bd=1e9; refs.forEach(r=>{ const d=Math.abs(Math.log(base/r[0])); if(d<bd){bd=d;best=r;} }); msg=`✨ ≈ ${nf(base/best[0],2)} × ${best[1]}`; }
  $('#ccmp').textContent=msg;
}
function cBind(){
  const r=root();
  r.addEventListener('input',e=>{ if(!['weight','length','area'].includes(cur)||e.target.id!=='cin') return; const v=vals[cur];
    const c=e.target.value.replace(/[^0-9.]/g,''); e.target.value=c; v.num=c; cDraw(cur); });
  r.addEventListener('click',e=>{ if(!['weight','length','area'].includes(cur)) return; const v=vals[cur];
    const p=e.target.closest('.pill'); if(p){ v.key=p.dataset.u; document.querySelectorAll('.pill').forEach(x=>x.classList.toggle('on',x===p)); cDraw(cur); return; }
    const t=e.target.closest('.tile'); if(t){ v.key=t.dataset.u; v.num=t.dataset.v.replace(/,/g,''); $('#cin').value=v.num; document.querySelectorAll('.pill').forEach(x=>x.classList.toggle('on',x.dataset.u===v.key)); const on=$('.pill.on'); if(on) on.scrollIntoView({inline:'center',block:'nearest'}); cDraw(cur); copyTxt(t.dataset.v+' '+lab(t.dataset.u),'ကူးပြီး · '+t.dataset.v); } });
}

/* ═════════ ရွှေ ═════════ */
function viewGold(){
  const prof=cur==='goldprofit', D=GD[G.def];
  const st=(id,val,l)=>`<div class="stp"><small>${l}</small><div><button data-sd="-1" data-s="${id}" aria-label="လျှော့">−</button><input id="${id}" inputmode="decimal" autocomplete="off" placeholder="0" value="${ce(val)}"><button data-sd="1" data-s="${id}" aria-label="တိုး">+</button></div></div>`;
  const wIn=G.mode==='kpy'?`<div class="stps s3">${st('gk',G.w.k,'ကျပ်')}${st('gp',G.w.p,'ပဲ')}${st('gy',G.w.y,'ရွေး')}</div>`:`<div class="stps">${st('gg',G.w.g,'ဂရမ်')}</div>`;
  const aIn=G.mode==='kpy'?`<div class="stps s2">${st('ap',G.a.p,'ပဲ')}${st('ay',G.a.y,'ရွေး')}</div>`:`<div class="stps">${st('ag',G.a.g,'ဂရမ်')}</div>`;
  const mf=(id,l,v,ph)=>`<label class="mf"><small>${l}</small><input id="${id}" inputmode="decimal" autocomplete="off" placeholder="${ph}" value="${ce(v)}"><span>ကျပ်</span></label>`;
  const hero=prof
   ?`<div class="tick" id="gtick"><div class="tk1"><span id="garr">–</span><small>အမြတ် / အရှုံး</small></div><div class="rv" id="gr">0</div><div class="gpc" id="gpct"></div><div class="rw" id="gw"></div><div class="gbars"><div><i id="gb1"></i><small>ဝယ်</small></div><div><i id="gb2"></i><small>ရောင်း</small></div></div><div class="rd" id="gd"></div></div>`
   :`<div class="ingot"><div class="shine"></div><small>စုစုပေါင်း ကျသင့်ငွေ</small><div class="rv" id="gr">0</div><div class="rw" id="gw"></div><div class="rd" id="gd"></div></div>`;
  root().innerHTML=hero+`<div class="tc"><div class="chs sm">${Object.entries(GD).map(([k,d])=>`<button class="ch${k===G.def?' on':''}" data-d="${k}">${k==='a'?'၁၂၀ ရွေး (၁၆.၃၂၉ g)':'၁၂၈ ရွေး (၁၆.၆၀၆ g)'}</button>`).join('')}</div>
    <div class="seg"><button data-m="kpy" class="${G.mode==='kpy'?'on':''}">ကျပ်ပဲရွေး</button><button data-m="g" class="${G.mode==='g'?'on':''}">ဂရမ်</button></div>
    <div class="ql">ရွှေချိန်</div>${wIn}
    ${prof?mf('gbuy','ဝယ်ဈေး (၁ ကျပ်သား)',G.buy,'0')+mf('gsell','ရောင်းဈေး (၁ ကျပ်သား)',G.sell,'0')
         :mf('gpr','ရွှေဈေး (၁ ကျပ်သား)',G.price,'0')+`<div class="ql">အလျော့</div>${aIn}`+mf('gfee','လက်ခ',G.fee,'0')}</div>
   <p class="tnote">${D.t}။ ${prof?'':'အလျော့ကို ရွှေချိန်နဲ့ ပေါင်းပြီး ဈေးနဲ့မြှောက်ပါတယ်။ '}ဆိုင်အလိုက် တွက်ပုံ ကွာနိုင်လို့ ကိုးကားရန်သာ။</p>`;
  gCalc();
}
function gCalc(){
  const D=GD[G.def], prof=cur==='goldprofit', w=kyatOf(G.w,D); let out,det='';
  if(!prof){ const a=G.mode==='kpy'?pf(G.a.p)/16+pf(G.a.y)/D.y:pf(G.a.g)/D.g, price=pf(G.price), fee=pf(G.fee), base=(w+a)*price; out=base+fee;
    det=`ရွှေချိန် ${kpyText(w,D)} (${nf(w*D.g,3)} g)`+(a?`<br>အလျော့ ${kpyText(a,D)}`:'')+`<br>ရွှေတန်ဖိုး ${money(base)}${fee?` + လက်ခ ${money(fee)}`:''}`; }
  else { const bu=pf(G.buy), se=pf(G.sell); out=w*(se-bu); det=`ရွှေချိန် ${kpyText(w,D)} (${nf(w*D.g,3)} g)<br>ကျပ်သားတစ်ခုမှာ ${money(se-bu)} ကွာ · ဝယ်စရိတ် ${money(w*bu)}`;
    const el=$('#gtick'); if(el){ el.className='tick'+(out>0?' up':out<0?' down':''); $('#garr').textContent=out>0?'▲':out<0?'▼':'–'; $('#gpct').textContent=bu>0&&se>0?`${out>=0?'+':'−'}${Math.abs((se-bu)/bu*100).toFixed(2)}%`:'';
      const mx=Math.max(bu,se,1); $('#gb1').style.width=(bu/mx*100)+'%'; $('#gb2').style.width=(se/mx*100)+'%'; } }
  const el=$('#gr'); if(!el) return;
  tween(el,out,x=>(x<-0.5?'−':'')+money(Math.abs(x)));
  $('#gw').textContent=Math.abs(out)>=1&&Math.abs(out)<1e12?mmWords(Math.abs(Math.round(out)),'ကျပ်',0):'';
  $('#gd').innerHTML=det;
}
function gBind2(){
  root().addEventListener('click',e=>{ if(cur!=='gold'&&cur!=='goldprofit') return; const b=e.target.closest('[data-sd]'); if(!b) return;
    const i=$('#'+b.dataset.s); i.value=String(Math.max(0,Math.round((pf(i.value)+ +b.dataset.sd)*100)/100)||''); i.dispatchEvent(new Event('input',{bubbles:true})); });
}

/* ═════════ ဖိနပ် ═════════ */
function viewShoe(){
  root().innerHTML=`<div class="foot"><svg viewBox="0 0 120 220" class="fsvg"><defs><linearGradient id="fg" x1="0" x2="1"><stop offset="0" stop-color="#ff8fb7"/><stop offset="1" stop-color="#ff5c93"/></linearGradient></defs>
    <path d="M60 8c20 0 31 22 30 52-1 24-6 40-5 60 1 26 6 40 0 62-4 20-19 30-33 30s-27-10-29-30c-2-22 4-36 5-62 1-20-7-36-6-60C23 30 40 8 60 8z" fill="url(#fg)" stroke="#27231d" stroke-width="3"/>
    <g fill="#fff" stroke="#27231d" stroke-width="2.2"><ellipse cx="36" cy="30" rx="7" ry="9"/><ellipse cx="51" cy="19" rx="6" ry="8"/><ellipse cx="65" cy="17" rx="5.5" ry="7.5"/><ellipse cx="78" cy="22" rx="5" ry="7"/><ellipse cx="88" cy="33" rx="4.5" ry="6"/></g>
    <path d="M12 8v204M6 8h12M6 212h12" stroke="#27231d" stroke-width="2.2" fill="none"/></svg>
    <div class="fread"><small>ခြေအလျား</small><div class="fmm"><input id="smm" inputmode="numeric" value="${ce(SHOE.mm)}" placeholder="265"><span>mm</span></div>
    <input type="range" id="ssl" min="215" max="320" step="1" value="${pf(SHOE.mm)||265}"><div class="fsc"><span>215</span><span>320</span></div></div></div>
   <div class="eubig"><small>EU</small><b id="seu">–</b></div>
   <div class="tags" id="srows"></div>
   <ol class="steps">${STEPS.map(s=>`<li>${s}</li>`).join('')}</ol>
   <button class="btn sun wide" id="scopy">အရွယ်အစား အားလုံး ကူးမည်</button>
   <p class="tnote">ခန့်မှန်းတန်ဖိုးသာ ဖြစ်ပါတယ်။ အမှတ်တံဆိပ်အလိုက် ကွာနိုင်လို့ ဝယ်မီ အဲဒီ brand ရဲ့ ဇယားကို စစ်ပါ။</p>`;
  sDraw();
}
function sDraw(){ const mm=pf(SHOE.mm), rows=shoeRows(mm);
  $('#seu').textContent=rows?rows[5][1]:'–';
  $('#srows').innerHTML=(rows||[['Mondo','—'],['JP / KR','—'],['US ကျား','—'],['US မ','—'],['UK','—']]).slice(0,5).map(([a,b])=>`<div class="tg"><small>${a.replace(' (ခြေအလျား)','').replace(' (cm)','')}</small><b>${b}</b></div>`).join('');
  $('#scopy').disabled=!rows; }
function sBind2(){
  root().addEventListener('input',e=>{ if(cur!=='shoe') return;
    if(e.target.id==='smm'){ SHOE.mm=e.target.value.replace(/[^0-9]/g,''); e.target.value=SHOE.mm; const n=pf(SHOE.mm); if(n>=215&&n<=320) $('#ssl').value=n; sDraw(); }
    if(e.target.id==='ssl'){ SHOE.mm=e.target.value; $('#smm').value=SHOE.mm; sDraw(); } });
  root().addEventListener('click',e=>{ if(cur==='shoe'&&e.target.id==='scopy'){ const rows=shoeRows(pf(SHOE.mm)); if(rows) copyTxt(rows.map(r=>r[0]+': '+r[1]).join('\n')); } });
}

/* ═════════ QR ═════════ */
const TH={ pat:{classy:[.5,0,.5,0],rounded:[.32,.32,.32,.32],dots:[.5,.5,.5,.5],square:[0,0,0,0]}, eye:{squircle:[2,1],circle:[3.5,1.5],square:[0,0]} };
function thumb(k,v){
  if(k==='pat'){ const r=TH.pat[v]; let p=''; [[1,1],[8,1],[1,8],[8,8]].forEach(([x,y],i)=>{ p+=rr(x+(v==='dots'?.5:0),y+(v==='dots'?.5:0),v==='dots'?6:6.5,v==='dots'?6:6.5,r.map(q=>q*7)); }); return `<svg viewBox="0 0 16 16"><path d="${p}" fill="currentColor"/></svg>`; }
  const R=TH.eye[v]; return `<svg viewBox="0 0 16 16"><path fill-rule="evenodd" d="${rr(1,1,14,14,Array(4).fill(R[0]*2))}${rr(4,4,8,8,Array(4).fill(Math.max(R[0]*2-2,0)))}${rr(6,6,4,4,Array(4).fill(R[1]*2))}" fill="currentColor"/></svg>`;
}
function viewQR(){
  const T=[['web','Website'],['text','စာ'],['wifi','Wi-Fi'],['mail','Email'],['tel','ဖုန်း']];
  const L=(l,i)=>`<label class="qf">${l}${i}</label>`;
  const forms={web:L('Website လိပ်စာ',`<input class="qi" id="qweb" value="${ce(Q.web)}" placeholder="example.com">`),
   text:L('စာ',`<textarea class="qi" id="qtext" rows="3">${ce(Q.text)}</textarea>`),
   wifi:L('Wi-Fi နာမည်',`<input class="qi" id="qssid" value="${ce(Q.ssid)}">`)+`<div class="g2">${L('Password',`<input class="qi" id="qpw" value="${ce(Q.pw)}">`)}${L('လုံခြုံမှု',`<select class="qi" id="qsec"><option${Q.sec==='WPA'?' selected':''}>WPA</option><option${Q.sec==='WEP'?' selected':''}>WEP</option><option value="nopass"${Q.sec==='nopass'?' selected':''}>မရှိ</option></select>`)}</div>`,
   mail:L('Email လိပ်စာ',`<input class="qi" id="qmail" value="${ce(Q.mail)}" inputmode="email">`)+L('ခေါင်းစဉ်',`<input class="qi" id="qsub" value="${ce(Q.sub)}">`),
   tel:L('ဖုန်းနံပါတ်',`<input class="qi" id="qtel" value="${ce(Q.tel)}" inputmode="tel" placeholder="+66…">`)};
  const chips=(k,arr)=>`<div class="chs">${arr.map(([v,l])=>`<button class="ch${Q[k]===v?' on':''}" data-k="${k}" data-v="${v}">${l}</button>`).join('')}</div>`;
  const th=(k,arr)=>`<div class="ths">${arr.map(v=>`<button class="th2${Q[k]===v?' on':''}" data-k="${k}" data-v="${v}" aria-label="${v}">${thumb(k,v)}<small>${v}</small></button>`).join('')}</div>`;
  root().innerHTML=`<div class="qhero"><div class="qglow" style="--qc:${Q.col}"></div><div id="qslot" class="qslot"></div></div>
   <div class="qacts"><button class="btn sun" data-x="png">PNG သိမ်း</button><button class="btn" data-x="svg">SVG</button><button class="btn" data-x="webp">WebP</button><button class="btn" data-x="copy">ပုံကူး</button></div>
   <div class="tc"><div class="chs types">${T.map(([k,n])=>`<button class="ch${Q.type===k?' on':''}" data-k="type" data-v="${k}">${n}</button>`).join('')}</div><div id="qform">${forms[Q.type]}</div></div>
   <div class="tc"><div class="ql">အစက်ပုံစံ</div>${th('pat',['classy','rounded','dots','square'])}
    <div class="ql">ထောင့်ကွက်</div>${th('eye',['squircle','circle','square'])}
    <div class="ql">အရောင်</div><div class="sws">${SW.map(c=>`<button class="sw${c===Q.col?' on':''}" data-c="${c}" style="background:${c}" aria-label="${c}"></button>`).join('')}<input class="qi hex" id="qhex" value="${Q.col}" maxlength="7"></div>
    <div class="ql">နောက်ခံ</div>${chips('bg',[['white','အဖြူ'],['none','ကြည်လင်']])}
    <div class="ql">အလယ် logo</div><div class="chs"><label class="ch chf">📁 ပုံရွေးမည်<input type="file" id="qlogo" accept="image/*" hidden></label>${Q.logo?'<button class="ch" id="qlogoX">ဖယ်မည်</button>':''}</div>
    <div class="ql">ထုတ်မည့်အရွယ်</div>${chips('size',[[512,'512'],[1024,'1024'],[2048,'2048']])}</div>`;
  qDraw();
}
function qDraw(){ const d=qData(), slot=$('#qslot'); if(!slot) return;
  const acts=document.querySelector('.qacts'); if(acts) acts.style.display=d?'':'none';
  const g=document.querySelector('.qglow'); if(g) g.style.setProperty('--qc',Q.col);
  if(!d){ slot.innerHTML='<div class="qe">အောက်မှာ ရိုက်ထည့်ပါ<br>QR ချက်ချင်းပေါ်ပါမယ်</div>'; return; }
  try{ slot.innerHTML=`<div class="qchk${Q.bg==='none'?' tp':''}">${qSvg(d,260)}</div>`; }catch(e){ slot.innerHTML='<div class="qe">စာရှည်လွန်းနေပါတယ်</div>'; if(acts) acts.style.display='none'; }
}
function qBind(){
  const r=root();
  r.addEventListener('click',async e=>{ if(cur!=='qr') return;
    const ch=e.target.closest('[data-k][data-v]'), sw=e.target.closest('.sw'), x=e.target.closest('[data-x]');
    if(ch){ Q[ch.dataset.k]=ch.dataset.k==='size'?+ch.dataset.v:ch.dataset.v; viewQR(); }
    else if(sw){ Q.col=sw.dataset.c; viewQR(); }
    else if(e.target.id==='qlogoX'){ Q.logo=null; viewQR(); }
    else if(x){ const d=qData(); if(!d) return; const k=x.dataset.x;
      if(k==='svg'){ dl(new Blob([qSvg(d,Q.size)],{type:'image/svg+xml'}),'qrcode.svg'); return; }
      const c=await qCanvas(d,Q.size); if(!c){ toast('မထုတ်နိုင်ပါ'); return; }
      if(k==='copy'){ c.toBlob(async b=>{ try{ await navigator.clipboard.write([new ClipboardItem({'image/png':b})]); toast('ကူးပြီးပါပြီ'); }catch(_){ toast('ကူးမရပါ၊ PNG သိမ်းပါ'); } }); }
      else c.toBlob(b=>dl(b,'qrcode.'+k),'image/'+k,.95); } });
  r.addEventListener('input',e=>{ if(cur!=='qr') return; const i=e.target.id, v=e.target.value;
    const m={qweb:'web',qtext:'text',qssid:'ssid',qpw:'pw',qmail:'mail',qsub:'sub',qtel:'tel'}[i];
    if(m){ Q[m]=v; qDraw(); } else if(i==='qhex'&&/^#[0-9a-f]{6}$/i.test(v)){ Q.col=v; qDraw(); document.querySelectorAll('.sw').forEach(s=>s.classList.toggle('on',s.dataset.c===v)); } });
  r.addEventListener('change',e=>{ if(cur!=='qr') return;
    if(e.target.id==='qsec'){ Q.sec=e.target.value; qDraw(); }
    if(e.target.id==='qlogo'&&e.target.files[0]){ const f=new FileReader(); f.onload=()=>{ Q.logo=f.result; viewQR(); }; f.readAsDataURL(e.target.files[0]); } });
}

const VIEWS={baht:viewBaht,gold:viewGold,goldprofit:viewGold,weight:viewConv('weight'),length:viewConv('length'),area:viewConv('area'),shoe:viewShoe,qr:viewQR};
gBind(); gBind2(); sBind2(); qBind(); bBind(); cBind(); drawHome();
function fromHash(){ const k=location.hash.slice(1); go(PAGES.some(p=>p[0]===k)?k:'home',false); }
window.addEventListener('popstate',fromHash);
fromHash();
})();
