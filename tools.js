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
const vals={};
function viewConv(k){ return ()=>{
  const C=CATS[k], v=vals[k]||(vals[k]={base:null,key:C.def});
  if(v.base===null) v.base=1*C.units.find(x=>x[0]===C.def)[2];
  root().innerHTML=`<div class="tc"><div class="th"><h2>${C.name}</h2><small>ရိုက်လိုတဲ့ အတန်းမှာ ရိုက်ပါ</small></div>`+
   C.units.map(([u,n,f])=>`<div class="ur${u===v.key?' on':''}"><label for="u_${u}">${n}<small>${u}</small></label><input id="u_${u}" data-u="${u}" data-f="${f}" inputmode="decimal" autocomplete="off" value="${nf(v.base/f)}"></div>`).join('')+`</div><p class="tnote">${C.note}</p>`;
  root().oninput=e=>{ const i=e.target.closest('.ur input'); if(!i) return;
    v.base=(parseFloat(i.value.replace(/[^0-9.\-]/g,''))||0)*parseFloat(i.dataset.f); v.key=i.dataset.u;
    root().querySelectorAll('.ur').forEach(r=>{const o=r.querySelector('input'); r.classList.toggle('on',o===i); if(o!==i) o.value=nf(v.base/parseFloat(o.dataset.f));}); };
  root().onfocusin=e=>{ if(e.target.matches('.ur input')) e.target.select(); };
  root().onclick=root().onchange=null;
};}

/* ───── ရွှေ ───── */
const G={get tab(){return cur==='goldprofit'?'profit':'calc';},def:'b',mode:'kpy',w:{k:'',p:'',y:'',g:''},a:{p:'',y:'',g:''},price:'',fee:'',buy:'',sell:''};
const GD={a:{g:16.329325,y:120,t:'၁ ကျပ်သား = ၁၆.၃၂၉၃၂၅ g = ၁၆ ပဲ = ၁၂၀ ရွေး'},b:{g:16.606,y:128,t:'၁ ကျပ်သား = ၁၆.၆၀၆ g = ၁၆ ပဲ = ၁၂၈ ရွေး'}};
const kyatOf=(o,D)=> G.mode==='kpy' ? pf(o.k||0)+pf(o.p)/16+pf(o.y)/D.y : pf(o.g)/D.g;
function kpyText(ky,D){ let k=Math.floor(ky+1e-9), r=(ky-k)*16, p=Math.floor(r+1e-9), y=(r-p)*(D.y/16); return `${k} ကျပ် ${p} ပဲ ${+y.toFixed(2)} ရွေး`; }
const money=n=>Math.round(n).toLocaleString('en-US');
function viewGold(){
  const D=GD[G.def];
  const fld=(label,inner)=>`<div class="fl"><div class="fb">${label}</div><div class="fi">${inner}</div></div>`;
  const inp=(id,val,ph)=>`<input id="${id}" inputmode="decimal" autocomplete="off" placeholder="${ph}" value="${ce(val)}">`;
  const wIn = G.mode==='kpy' ? inp('gk',G.w.k,'ကျပ်')+inp('gp',G.w.p,'ပဲ')+inp('gy',G.w.y,'ရွေး') : inp('gg',G.w.g,'ဂရမ်');
  const aIn = G.mode==='kpy' ? inp('ap',G.a.p,'ပဲ')+inp('ay',G.a.y,'ရွေး') : inp('ag',G.a.g,'ဂရမ်');
  root().innerHTML=`<div class="tc">
   <div class="radios">${Object.entries(GD).map(([k,d])=>`<button class="rad${k===G.def?' on':''}" data-d="${k}"><i></i>${d.t}</button>`).join('')}</div>
   <div class="seg s2"><button data-m="kpy" class="${G.mode==='kpy'?'on':''}">ကျပ်ပဲရွေး</button><button data-m="g" class="${G.mode==='g'?'on':''}">ဂရမ်</button></div>
   ${fld('ရွှေချိန်',wIn)}
   ${G.tab==='calc'
     ? fld('ရွှေဈေး (၁ ကျပ်သား)',inp('gpr',G.price,'ဈေးထည့်ပါ'))+fld('အလျော့',aIn)+fld('လက်ခ',inp('gfee',G.fee,'လက်ခ ထည့်ပါ'))
     : fld('ဝယ်ဈေး (၁ ကျပ်သား)',inp('gbuy',G.buy,'ဝယ်ဈေး'))+fld('ရောင်းဈေး (၁ ကျပ်သား)',inp('gsell',G.sell,'ရောင်းဈေး'))}
   <div class="rbox"><small id="gl">${G.tab==='calc'?'စုစုပေါင်း':'အမြတ် / အရှုံး'}</small><div class="rv" id="gr">0</div><div class="rw" id="gw"></div><div class="rd" id="gd"></div></div>
  </div><p class="tnote">အလျော့ကို ရွှေချိန်နဲ့ ပေါင်းပြီး ဈေးနဲ့မြှောက်ပါတယ်။ ဆိုင်အလိုက် တွက်ပုံ ကွာနိုင်လို့ ကိုးကားရန်သာ။</p>`;
  gCalc();
}
function gCalc(){
  const D=GD[G.def]; const w=kyatOf(G.w,D); let out,sub='',det='';
  if(G.tab==='calc'){
    const a=G.mode==='kpy'?pf(G.a.p)/16+pf(G.a.y)/D.y:pf(G.a.g)/D.g, price=pf(G.price), fee=pf(G.fee);
    const base=(w+a)*price; out=base+fee;
    det=`ရွှေချိန် ${kpyText(w,D)} (${nf(w*D.g,3)} g)`+(a?`<br>အလျော့ ${kpyText(a,D)}`:'')+`<br>ရွှေတန်ဖိုး ${money(base)}${fee?` + လက်ခ ${money(fee)}`:''}`;
  } else {
    out=w*(pf(G.sell)-pf(G.buy));
    det=`ရွှေချိန် ${kpyText(w,D)} (${nf(w*D.g,3)} g)<br>ကျပ်သားတစ်ခုမှာ ${money(pf(G.sell)-pf(G.buy))} ကွာ`;
  }
  const el=document.querySelector('#gr'); if(!el) return;
  el.textContent=(out<0?'−':'')+money(Math.abs(out)); el.className='rv'+(G.tab==='profit'?(out>0?' up':out<0?' down':''):'');
  document.querySelector('#gw').textContent=Math.abs(out)>=1&&Math.abs(out)<1e12?mmWords(Math.abs(Math.round(out)),'ကျပ်',0):'';
  document.querySelector('#gd').innerHTML=det;
}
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

/* ───── ဖိနပ် ───── */
const SHOE={mm:''};
const STEPS=['စာရွက်တစ်ရွက်ကို နံရံနဲ့ကပ်ပြီး ကြမ်းပြင်ပေါ် ချပါ။','ခြေဖနောင့်ကို နံရံကပ်ပြီး စာရွက်ပေါ် ခြေထောက်တင်ပါ။','အရှည်ဆုံး ခြေချောင်းဖျား ရှေ့မှာ ခဲတံနဲ့ မှတ်ပါ။','နံရံကနေ မှတ်ထားတဲ့ အမှတ်အထိ မီလီမီတာနဲ့ တိုင်းပြီး အောက်မှာ ရိုက်ထည့်ပါ။'];
function shoeRows(mm){
  if(!(mm>=150&&mm<=400)) return null; const L=mm/10, last=L+1.5, uk=3*(last/2.54)-25, r=x=>Math.round(x*2)/2;
  return [['Mondo (ခြေအလျား)',mm+' mm'],['JP / KR (cm)',+L.toFixed(1)],['US ကျား',r(uk+1)],['US မ',r(uk+2.5)],['UK',r(uk)],['EU (ခန့်)',r(last*1.5)]];
}
function viewShoe(){
  root().innerHTML=`<div class="tc"><div class="th"><h2>ဖိနပ်အရွယ်အစား</h2><small>လူကြီး</small></div>
   <ol class="steps">${STEPS.map(s=>`<li>${s}</li>`).join('')}</ol>
   <div class="fl"><div class="fb">ခြေအလျား</div><div class="fi"><input id="smm" inputmode="decimal" placeholder="ဥပမာ 265" value="${ce(SHOE.mm)}"><span class="u">mm</span></div></div>
   <div class="hintl">၂၁၅ – ၃၂၀ mm</div><div id="srows"></div>
   <button class="btn sun" id="scopy" style="width:100%;margin:12px 0 8px">အရွယ်အစား ကူးမည်</button></div>
   <p class="tnote">ခန့်မှန်းတန်ဖိုးသာ ဖြစ်ပါတယ်။ အမှတ်တံဆိပ်အလိုက် ကွာနိုင်လို့ ဝယ်မီ အဲဒီ brand ရဲ့ ဇယားကို စစ်ပါ။</p>`;
  sDraw();
}
function sDraw(){ const rows=shoeRows(pf(SHOE.mm)); const el=document.querySelector('#srows'); if(!el) return;
  el.innerHTML=(rows||[['Mondo (ခြေအလျား)','—'],['JP / KR (cm)','—'],['US ကျား','—'],['US မ','—'],['UK','—'],['EU (ခန့်)','—']]).map(([a,b])=>`<div class="ur"><label>${a}</label><span class="sv">${b}</span></div>`).join('');
  document.querySelector('#scopy').disabled=!rows; }
function sBind(){
  root().addEventListener('input',e=>{ if(e.target.id==='smm'){ SHOE.mm=e.target.value; sDraw(); }});
  root().addEventListener('click',e=>{ if(e.target.id==='scopy'){ const rows=shoeRows(pf(SHOE.mm)); if(!rows) return;
    const t=rows.map(r=>r[0]+': '+r[1]).join('\n'); (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('ကူးပြီးပါပြီ')).catch(()=>toast('ကူးမရပါ')); }});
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
function viewQR(){
  const T=[['web','🌐','Website'],['text','📄','စာ'],['wifi','📶','Wi-Fi'],['mail','✉','Email'],['tel','📞','ဖုန်း']];
  const L=(l,i)=>`<label class="qf">${l}${i}</label>`;
  const forms={web:L('Website လိပ်စာ',`<input class="qi" id="qweb" value="${ce(Q.web)}" placeholder="example.com">`),
   text:L('စာ',`<textarea class="qi" id="qtext" rows="3">${ce(Q.text)}</textarea>`),
   wifi:L('Wi-Fi နာမည်',`<input class="qi" id="qssid" value="${ce(Q.ssid)}">`)+`<div class="g2">${L('Password',`<input class="qi" id="qpw" value="${ce(Q.pw)}">`)}${L('လုံခြုံမှု',`<select class="qi" id="qsec"><option${Q.sec==='WPA'?' selected':''}>WPA</option><option${Q.sec==='WEP'?' selected':''}>WEP</option><option value="nopass"${Q.sec==='nopass'?' selected':''}>မရှိ</option></select>`)}</div>`,
   mail:L('Email လိပ်စာ',`<input class="qi" id="qmail" value="${ce(Q.mail)}" inputmode="email">`)+L('ခေါင်းစဉ် (မဖြစ်မနေ မလို)',`<input class="qi" id="qsub" value="${ce(Q.sub)}">`),
   tel:L('ဖုန်းနံပါတ်',`<input class="qi" id="qtel" value="${ce(Q.tel)}" inputmode="tel" placeholder="+66…">`)};
  const chips=(k,arr)=>`<div class="chs">${arr.map(([v,l])=>`<button class="ch${Q[k]===v?' on':''}" data-k="${k}" data-v="${v}">${l}</button>`).join('')}</div>`;
  root().innerHTML=`<div class="tc"><div class="th"><h2>QR Code ဖန်တီးရန်</h2><small>Offline လည်းရ</small></div>
   <div class="chs types">${T.map(([k,i,n])=>`<button class="ch${Q.type===k?' on':''}" data-k="type" data-v="${k}">${i} ${n}</button>`).join('')}</div>
   <div id="qform">${forms[Q.type]}</div></div>
   <div class="tc"><div class="th"><h2>ဒီဇိုင်း</h2></div>
    <div class="ql">အစက်ပုံစံ</div>${chips('pat',[['classy','Classy'],['rounded','Rounded'],['dots','Dots'],['square','Square']])}
    <div class="ql">ထောင့်ကွက်</div>${chips('eye',[['squircle','Squircle'],['circle','Circle'],['square','Square']])}
    <div class="ql">အရောင်</div><div class="sws">${SW.map(c=>`<button class="sw${c===Q.col?' on':''}" data-c="${c}" style="background:${c}" aria-label="${c}"></button>`).join('')}<input class="qi hex" id="qhex" value="${Q.col}" maxlength="7"></div>
    <div class="ql">နောက်ခံ</div>${chips('bg',[['white','အဖြူ'],['none','ကြည်လင်']])}
    <div class="ql">အလယ် logo (မဖြစ်မနေ မလို)</div><div class="chs"><label class="ch chf">📁 ပုံရွေးမည်<input type="file" id="qlogo" accept="image/*" hidden></label>${Q.logo?'<button class="ch" id="qlogoX">ဖယ်မည်</button>':''}</div></div>
   <div class="tc qout"><div id="qslot" class="qslot"></div>
    <div class="ql" style="text-align:center">ထုတ်မည့်အရွယ်</div>${chips('size',[[512,'512'],[1024,'1024'],[2048,'2048']])}
    <div class="qacts"><button class="btn sun" data-x="png">PNG</button><button class="btn" data-x="svg">SVG</button><button class="btn" data-x="webp">WebP</button><button class="btn" data-x="copy">ပုံကူး</button></div></div>`;
  qDraw();
}
let qT=0;
function qDraw(){ const d=qData(), slot=document.querySelector('#qslot'); if(!slot) return;
  const acts=document.querySelector('.qout .qacts'); if(acts) acts.style.display=d?'':'none';
  if(!d){ slot.innerHTML='<div class="qe">အပေါ်မှာ ရိုက်ထည့်ပါ၊ QR ချက်ချင်းပေါ်ပါမယ်</div>'; return; }
  try{ slot.innerHTML=`<div class="qchk${Q.bg==='none'?' tp':''}">${qSvg(d,260)}</div>`; }catch(e){ slot.innerHTML='<div class="qe">စာရှည်လွန်းနေပါတယ်</div>'; if(acts) acts.style.display='none'; }
}
function qBind(){
  const r=root();
  r.addEventListener('click',async e=>{ if(cur!=='qr') return;
    const ch=e.target.closest('.ch[data-k]'), sw=e.target.closest('.sw'), x=e.target.closest('[data-x]');
    if(ch){ Q[ch.dataset.k]=ch.dataset.k==='size'?+ch.dataset.v:ch.dataset.v; viewQR(); }
    else if(sw){ Q.col=sw.dataset.c; viewQR(); }
    else if(e.target.id==='qlogoX'){ Q.logo=null; viewQR(); }
    else if(x){ const d=qData(); if(!d) return; const k=x.dataset.x;
      if(k==='svg'){ const b=new Blob([qSvg(d,Q.size)],{type:'image/svg+xml'}); dl(b,'qrcode.svg'); return; }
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
function dl(b,n){ const a=document.createElement('a'); a.href=URL.createObjectURL(b); a.download=n; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),2000); }


/* ───── ဘတ် ⇄ ကျပ် ───── */
const B={rate:132,baht:'',kyat:''}; try{ const r=parseFloat(localStorage.getItem('uk_rate')); if(r>0) B.rate=r; }catch(e){}
function viewBaht(){
  root().innerHTML=`<div class="tc"><div class="th"><h2>ငွေလဲနှုန်း</h2><small>ကိုယ့်ဆိုင်ဈေး ထည့်ပါ</small></div>
   <div class="fl"><div class="fb">၁ ဘတ် =</div><div class="fi"><input id="brate" inputmode="decimal" value="${nf(B.rate,4)}"><span class="u">ကျပ်</span></div></div>
   <div class="fl"><div class="fb">၁ သိန်း =</div><div class="fi"><input id="blak" inputmode="decimal" value="${nf(1e5/B.rate,2)}"><span class="u">ဘတ်</span></div></div>
   <div class="hintl">နှစ်ခုထဲက တစ်ခုခုကို ရိုက်ရင် ကျန်တာ ညှိပေးပါတယ်။ ဥပမာ ၁ ဘတ် = ၁၃၂ ကျပ် ⇄ ၁ သိန်း = ၇၅၇.၅၈ ဘတ်</div></div>
   <div class="tc"><div class="fl"><div class="fb">🇹🇭 ဘတ်</div><div class="fi"><input id="bb" inputmode="decimal" placeholder="0" value="${ce(B.baht)}"></div></div>
   <div class="fl"><div class="fb">🇲🇲 ကျပ်</div><div class="fi"><input id="bk" inputmode="decimal" placeholder="0" value="${ce(B.kyat)}"></div></div>
   <div class="rw dark" id="bw"></div>
   <div class="acts2"><button class="btn soft" id="bclr">ရှင်းမည်</button><button class="btn" id="bshare">မျှဝေမည်</button></div></div>
   <p class="tnote">ဈေးကို app က မပေးပါဘူး၊ ကိုယ်တိုင် ထည့်ထားတာ မှတ်ထားပါတယ်။</p>`;
  bWords();
}
function bWords(){ const k=pf(B.kyat); $('#bw').textContent=k>0?mmWords(Math.round(k),'ကျပ်',0):''; }
function bBind(){
  root().addEventListener('input',e=>{ if(cur!=='baht') return; const id=e.target.id;
    if(id==='brate'||id==='blak'||id==='bb'||id==='bk') cleanNum(e.target);
    if(id==='brate'){ const r=pf(e.target.value); if(r>0){ B.rate=r; try{localStorage.setItem('uk_rate',r);}catch(_){} $('#blak').value=nf(1e5/r,2); fromBaht(); } }
    else if(id==='blak'){ const l=pf(e.target.value); if(l>0){ B.rate=1e5/l; try{localStorage.setItem('uk_rate',B.rate);}catch(_){} $('#brate').value=nf(B.rate,4); fromBaht(); } }
    else if(id==='bb'){ B.baht=e.target.value; B.kyat=pf(B.baht)?nf(Math.round(pf(B.baht)*B.rate*100)/100,2):''; $('#bk').value=B.kyat; bWords(); }
    else if(id==='bk'){ B.kyat=e.target.value; B.baht=pf(B.kyat)?nf(Math.round(pf(B.kyat)/B.rate*100)/100,2):''; $('#bb').value=B.baht; bWords(); } });
  function fromBaht(){ if(pf(B.baht)){ B.kyat=nf(Math.round(pf(B.baht)*B.rate*100)/100,2); $('#bk').value=B.kyat; bWords(); } }
  root().addEventListener('click',async e=>{ if(cur!=='baht') return;
    if(e.target.id==='bclr'){ B.baht=B.kyat=''; viewBaht(); }
    if(e.target.id==='bshare'){ if(!pf(B.baht)){ toast('ပမာဏ ထည့်ပါ'); return; }
      const t=`${B.baht} ဘတ် = ${B.kyat} ကျပ်\n(၁ ဘတ် = ${nf(B.rate,4)} ကျပ်)`;
      try{ if(navigator.share){ await navigator.share({text:t}); return; } }catch(x){ if(x&&x.name==='AbortError') return; }
      try{ await navigator.clipboard.writeText(t); toast('ကူးပြီးပါပြီ'); }catch(x){ toast('မျှဝေမရပါ'); } } });
}

const VIEWS={baht:viewBaht,gold:viewGold,goldprofit:viewGold,weight:viewConv('weight'),length:viewConv('length'),area:viewConv('area'),shoe:viewShoe,qr:viewQR};
gBind(); sBind(); qBind(); bBind(); drawHome();
function fromHash(){ const k=location.hash.slice(1); go(PAGES.some(p=>p[0]===k)?k:'home',false); }
window.addEventListener('popstate',fromHash);
fromHash();
})();
