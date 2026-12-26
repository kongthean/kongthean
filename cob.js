/* Thean Live help: a team member shares the Thean page they have open (Admin or Inbox) with the
   Founder & CEO or IT Manager after they tap Accept. Only this website tab is shared, never the rest of the
   phone or computer. Passwords are never sent. Both people can click and type at the same time. */
const BASE='https://www.gstatic.com/firebasejs/10.12.2/';
const APPS=['thean-admin','agent'];
let A=null,D=null,AU=null,app=null,db=null,me=null,myName='',myRole='';
const R=p=>D.ref(db,p);
const T=()=>D.serverTimestamp();

async function boot(){
  [A,D,AU]=await Promise.all([import(BASE+'firebase-app.js'),import(BASE+'firebase-database.js'),import(BASE+'firebase-auth.js')]);
  const find=()=>{for(const n of APPS){try{return A.getApp(n)}catch(e){}}return null};
  while(!(app=find()))await new Promise(r=>setTimeout(r,1500));
  db=D.getDatabase(app,app.options.databaseURL);
  AU.onAuthStateChanged(AU.getAuth(app),async u=>{
    if(!u||u.isAnonymous){stopListen();me=null;return}
    try{const s=await D.get(R('agents/'+u.uid));if(!s.exists())return;const a=s.val()||{};me=u;myName=a.name||u.email||'Team member';myRole=a.role||'owner';listen()}catch(e){}
  });
}

/* ---------- small helpers ---------- */
function pathOf(el,root){const p=[];while(el&&el!==root&&el.parentElement){p.unshift(Array.prototype.indexOf.call(el.parentElement.children,el));el=el.parentElement}return el===root?p:null}
function byPath(root,p){let el=root;for(const i of p||[]){if(!el||!el.children[i])return null;el=el.children[i]}return el}
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function attrs(el){const o={};for(const a of el.attributes)o[a.name.replace(/\./g,'_')]=a.value;return o}
function setAttrs(el,o){for(const a of [...el.attributes])if(!(a.name in (o||{})))el.removeAttribute(a.name);for(const k in o||{})try{el.setAttribute(k,o[k])}catch(e){}}
async function logIt(t,who){try{await D.push(R('teamlog'),{t,title:who||'',name:myName,email:(me&&me.email)||'',rank:myRole==='agent'?'support':(myRole||'owner'),at:T()})}catch(e){}}

/* ---------- UI host (outside <body>, so it is never part of the shared page) ---------- */
let host=null,ui=null;
function UI(){if(ui)return ui;host=document.createElement('thean-help');document.documentElement.appendChild(host);ui=host.attachShadow({mode:'open'});
  ui.innerHTML='<style>:host{all:initial}*{box-sizing:border-box;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}.bg{position:fixed;inset:0;background:rgba(5,12,24,.55);display:flex;align-items:center;justify-content:center;z-index:2147483646;padding:18px}.card{background:#fff;color:#14213d;border-radius:20px;max-width:380px;width:100%;padding:22px;box-shadow:0 20px 60px rgba(0,0,0,.35)}.card h3{margin:0 0 8px;font-size:19px}.card p{margin:0 0 16px;color:#52607a;font-size:14.5px;line-height:1.5}.ic{width:48px;height:48px;border-radius:14px;background:linear-gradient(135deg,#36a8dc,#1a6fbd);display:flex;align-items:center;justify-content:center;margin-bottom:12px}.row{display:flex;gap:10px}.b{flex:1;border:0;border-radius:999px;padding:12px;font-size:15px;font-weight:700;cursor:pointer}.no{background:#eef1f6;color:#14213d}.ok{background:linear-gradient(135deg,#36a8dc,#1a6fbd);color:#fff}.bar{position:fixed;left:50%;top:10px;transform:translateX(-50%);z-index:2147483646;background:#b3261e;color:#fff;border-radius:999px;padding:7px 8px 7px 14px;display:flex;gap:10px;align-items:center;font-size:13px;font-weight:600;box-shadow:0 6px 20px rgba(0,0,0,.3);max-width:calc(100vw - 20px)}.bar i{width:8px;height:8px;border-radius:50%;background:#fff;animation:p 1.2s infinite}.bar button{border:0;background:#fff;color:#b3261e;border-radius:999px;padding:6px 12px;font-weight:700;cursor:pointer}@keyframes p{50%{opacity:.3}}.cur{position:fixed;z-index:2147483647;pointer-events:none;transition:transform .12s linear;left:0;top:0}.cur span{position:absolute;left:16px;top:16px;background:#1a6fbd;color:#fff;font-size:11px;font-weight:700;padding:3px 8px;border-radius:999px;white-space:nowrap}.rip{position:fixed;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;border:3px solid #36a8dc;z-index:2147483647;pointer-events:none;animation:r .6s forwards}@keyframes r{to{transform:scale(1.8);opacity:0}}</style><div id="w"></div>';
  return ui}
const W=()=>UI().getElementById('w');

/* ---------- team member side ---------- */
let offSt=null,sess=null;
function stopListen(){if(offSt){offSt();offSt=null}endShare(false)}
function listen(){if(offSt)return;offSt=D.onValue(R('cob/'+me.uid+'/st'),async sn=>{const st=sn.val();
  if(st!=='ask'){const m=W().querySelector('.bg[data-ask]');if(m)m.remove()}
  if(st!=='on'&&sess)endShare(false);
  if(st!=='ask'&&st!=='on')return;let v={};try{v=(await D.get(R('cob/'+me.uid+'/req'))).val()||{}}catch(e){return}
  if(st==='ask'&&!sess&&(Date.now()-(v.at||0)<180000))ask(v);
  if(st==='on'&&!sess){let ok={};try{ok=(await D.get(R('cob/'+me.uid+'/okSid'))).val()}catch(e){}if(ok&&ok===v.sid)startShare(v)}})}
function ask(req){if(W().querySelector('.bg[data-ask]'))return;const d=document.createElement('div');d.className='bg';d.dataset.ask=1;
  d.innerHTML='<div class="card"><div class="ic"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg></div><h3>Live help request</h3><p><b>'+esc(req.byName||'The IT team')+'</b> wants to see and use this Thean page with you to help. Only this page is shared, not the rest of your phone or computer. Passwords are hidden. You can end it at any time.</p><div class="row"><button class="b no">Reject</button><button class="b ok">Accept</button></div></div>';
  d.querySelector('.no').onclick=async()=>{d.remove();try{await D.update(R('cob/'+me.uid),{st:'no',at:T()})}catch(e){}logIt('help_no',req.byName)};
  d.querySelector('.ok').onclick=async()=>{d.remove();try{await D.update(R('cob/'+me.uid),{st:'on',okSid:req.sid||'',at:T()});D.onDisconnect(R('cob/'+me.uid)).update({st:'end'})}catch(e){}logIt('help_ok',req.byName)};
  W().appendChild(d)}

let mo=null,loopT=0,last={},dirty=true,scSet=new Set(),offEv=null,offCur=null,ptT=0;
function headHTML(){let h='<meta charset="utf-8"><base href="'+location.origin+location.pathname.replace(/[^/]*$/,'')+'">';
  document.querySelectorAll('style,link[rel="stylesheet"]').forEach(n=>{if(n.closest('thean-help'))return;h+=n.tagName==='STYLE'?'<style>'+n.textContent+'</style>':'<link rel="stylesheet" href="'+esc(n.href)+'">'});return h}
function bodyHTML(){const b=document.body.cloneNode(true),L=document.body.querySelectorAll('input,textarea,select'),C=b.querySelectorAll('input,textarea,select');
  L.forEach((el,i)=>{const c=C[i];if(!c)return;if(el.tagName==='TEXTAREA'){c.textContent=el.value;return}if(el.tagName==='SELECT'){[...c.options].forEach((o,j)=>{o.toggleAttribute('selected',el.options[j]&&el.options[j].selected)});return}
    const t=(el.type||'').toLowerCase();if(t==='password'){c.setAttribute('value','•'.repeat(Math.min(el.value.length,12)));return}if(t==='checkbox'||t==='radio'){c.toggleAttribute('checked',el.checked);return}if(t==='file'){c.removeAttribute('value');return}c.setAttribute('value',el.value)});
  b.querySelectorAll('script').forEach(s=>{s.textContent='';s.setAttribute('type','x')});
  b.querySelectorAll('iframe,video,audio,object,embed').forEach(f=>{f.removeAttribute('src');f.removeAttribute('srcdoc')});
  b.querySelectorAll('img[src^="data:"],[style*="data:"]').forEach(i=>{if((i.getAttribute('src')||i.getAttribute('style')||'').length>30000){i.removeAttribute('src');if(i.hasAttribute('style'))i.setAttribute('style',i.getAttribute('style').replace(/url\(["']?data:[^)]*\)/g,'none'))}});
  b.querySelectorAll('[on]').length;return b.innerHTML}
function scrollers(){const o={};for(const el of scSet){if(!el.isConnected){scSet.delete(el);continue}const p=pathOf(el,document.body);if(p&&(el.scrollTop||el.scrollLeft))o[p.join('_')||'b']=[el.scrollLeft,el.scrollTop]}return o}
async function push(){if(!sess)return;const u={};
  if(dirty){dirty=false;const bd=bodyHTML();if(bd!==last.bd){last.bd=bd;u.bd=bd}const hd=headHTML();if(hd!==last.hd){last.hd=hd;u.hd=hd}
    const ha=attrs(document.documentElement),ba=attrs(document.body),k=JSON.stringify([ha,ba]);if(k!==last.ab){last.ab=k;u.ha=ha;u.ba=ba}}
  const v=[innerWidth,innerHeight,Math.round(scrollX),Math.round(scrollY)].join(',');if(v!==last.v){last.v=v;u.vp=v}
  const sc=JSON.stringify(scrollers());if(sc!==last.sc){last.sc=sc;u.sc=sc}
  if(Object.keys(u).length){u.t=Date.now();try{await D.update(R('cob/'+me.uid+'/s'),u)}catch(e){}}}
const mark=()=>{dirty=true};const onScroll=e=>{if(e.target&&e.target.nodeType===1&&e.target!==document.documentElement)scSet.add(e.target)};
const onPt=e=>{const n=Date.now();if(n-ptT<150)return;ptT=n;const t=e.touches?e.touches[0]:e;if(!t)return;D.set(R('cob/'+me.uid+'/pt'),{x:Math.round(t.clientX),y:Math.round(t.clientY)}).catch(()=>{})};
function startShare(req){sess=req;last={};dirty=true;
  const bar=document.createElement('div');bar.className='bar';bar.innerHTML='<i></i><span>Live help: '+esc(req.byName||'IT')+' can see and use this page</span><button type="button">End</button>';bar.querySelector('button').onclick=()=>endShare(true);W().appendChild(bar);
  const cur=document.createElement('div');cur.className='cur';cur.hidden=true;cur.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24"><path d="M4 2l16 9-7 2-3 7z" fill="#1a6fbd" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg><span>'+esc(req.byName||'IT')+'</span>';W().appendChild(cur);
  mo=new MutationObserver(mark);mo.observe(document.body,{subtree:true,childList:true,attributes:true,characterData:true});mo.observe(document.documentElement,{attributes:true});
  addEventListener('input',mark,true);addEventListener('change',mark,true);addEventListener('scroll',onScroll,true);addEventListener('pointermove',onPt,true);addEventListener('touchmove',onPt,{capture:true,passive:true});addEventListener('resize',mark);
  loopT=setInterval(push,450);push();
  offCur=D.onValue(R('cob/'+me.uid+'/cur'),s=>{const v=s.val();if(!v){cur.hidden=true;return}cur.hidden=false;cur.style.transform='translate('+v.x+'px,'+v.y+'px)'});
  offEv=D.onChildAdded(R('cob/'+me.uid+'/ev'),s=>{const e=s.val()||{};D.remove(s.ref).catch(()=>{});if(sess)apply(e)})}
function endShare(byMe){if(!sess&&!mo)return;const who=sess&&sess.byName;sess=null;clearInterval(loopT);if(mo){mo.disconnect();mo=null}
  removeEventListener('input',mark,true);removeEventListener('change',mark,true);removeEventListener('scroll',onScroll,true);removeEventListener('pointermove',onPt,true);removeEventListener('touchmove',onPt,{capture:true});removeEventListener('resize',mark);
  if(offEv){offEv();offEv=null}if(offCur){offCur();offCur=null}W().querySelectorAll('.bar,.cur').forEach(n=>n.remove());
  if(byMe&&me){D.update(R('cob/'+me.uid),{st:'end',s:null,ev:null,cur:null,pt:null,at:T()}).catch(()=>{});logIt('help_end',who)}}
function ripple(x,y){const r=document.createElement('div');r.className='rip';r.style.left=x+'px';r.style.top=y+'px';W().appendChild(r);setTimeout(()=>r.remove(),650)}
function apply(e){let el=e.p?byPath(document.body,e.p):null;
  if(e.k==='scroll'){let t=el;while(t&&t!==document.body){const cs=getComputedStyle(t);if(/(auto|scroll)/.test(cs.overflowY+cs.overflowX)&&(t.scrollHeight>t.clientHeight||t.scrollWidth>t.clientWidth))break;t=t.parentElement}
    (t&&t!==document.body?t:window).scrollBy(e.dx||0,e.dy||0);return}
  if(!el&&e.x!=null)el=document.elementFromPoint(e.x,e.y);if(!el)return;
  if(e.k==='click'){ripple(e.x,e.y);const o={bubbles:true,cancelable:true,view:window,clientX:e.x,clientY:e.y};
    try{el.dispatchEvent(new PointerEvent('pointerdown',o))}catch(x){}el.dispatchEvent(new MouseEvent('mousedown',o));if(el.focus)try{el.focus({preventScroll:true})}catch(x){}
    try{el.dispatchEvent(new PointerEvent('pointerup',o))}catch(x){}el.dispatchEvent(new MouseEvent('mouseup',o));el.click();return}
  if(e.k==='input'){if(el.isContentEditable)el.textContent=e.v;else if(el.tagName==='SELECT'||el.tagName==='INPUT'||el.tagName==='TEXTAREA'){if((el.type||'')==='password'||(el.type||'')==='file')return;
      const pr=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el),'value');pr&&pr.set?pr.set.call(el,e.v):el.value=e.v}
    el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));return}
  if(e.k==='key'){const o={key:e.key,code:e.key,bubbles:true,cancelable:true};el.dispatchEvent(new KeyboardEvent('keydown',o));el.dispatchEvent(new KeyboardEvent('keyup',o));
    if(e.key==='Enter'&&el.form&&el.tagName==='INPUT'){try{el.form.requestSubmit()}catch(x){}}}}

/* ---------- helper (Founder & CEO / IT Manager) side ---------- */
function view(box,uid,opt){opt=opt||{};let fr,doc,ov,k=1,vp=[1280,800,0,0],off=[],tgt=null,curT=0,whT=0,acc={dx:0,dy:0},started=false;
  box.innerHTML='<div class="cbbar"><b>'+esc(opt.title||'Live help')+'</b><div class="cbst"></div><div class="cbz"><button type="button" data-z="-" title="Smaller">−</button><span data-zl>Fit</span><button type="button" data-z="+" title="Bigger">+</button><button type="button" data-z="fit">Fit</button><button type="button" data-z="1">100%</button><button type="button" data-z="2">200%</button></div>'+(opt.onHide?'<button class="cbx" type="button" data-cbhide>Hide</button>':'')+(opt.onEnd?'<button class="cbx cbend" type="button" data-cbx>End</button>':'')+'</div><div class="cbwrap"><div class="cbstage"><iframe sandbox="allow-same-origin" title="Shared screen"></iframe><div class="cbov"></div><div class="cbpt" hidden></div></div></div><div class="cbtype" hidden><label><span>Typing into the selected field</span><input type="text"><select hidden></select></label><button class="btn ghost sm" type="button" data-cbenter>Enter</button></div>';
  const st=box.querySelector('.cbst'),wrap=box.querySelector('.cbwrap'),stage=box.querySelector('.cbstage'),pt=box.querySelector('.cbpt'),ty=box.querySelector('.cbtype'),ti=ty.querySelector('input'),tsel=ty.querySelector('select');
  fr=stage.querySelector('iframe');ov=stage.querySelector('.cbov');
  const status=(t,c)=>{st.className='cbst '+(c||'');st.textContent=t;opt.onStatus&&opt.onStatus(c)};
  let zm=opt.zoom||0;const zl=box.querySelector('[data-zl]');
  const fit=()=>{const w=(wrap.clientWidth||600)-32,hh=(wrap.clientHeight||innerHeight-200)-32,fk=Math.max(.2,Math.min(w/vp[0],hh/vp[1]));k=zm?zm:Math.max(fk,Math.min(1,w/vp[0]));zl.textContent=Math.round(k*100)+'%';box.querySelectorAll('[data-z]').forEach(b=>b.classList.toggle('on',(b.dataset.z==='fit'&&!zm)||(+b.dataset.z===zm)));stage.style.width=vp[0]*k+'px';stage.style.height=vp[1]*k+'px';fr.style.width=vp[0]+'px';fr.style.height=vp[1]+'px';fr.style.transform='scale('+k+')'};
  addEventListener('resize',fit);
  box.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>{const z=b.dataset.z;if(z==='fit')zm=0;else if(z==='+')zm=Math.min(3,Math.round(((zm||k)+.25)*4)/4);else if(z==='-')zm=Math.max(.25,Math.round(((zm||k)-.25)*4)/4);else zm=+z;opt.onZoom&&opt.onZoom(zm);fit()});
  const xb=box.querySelector('[data-cbx]');if(xb)xb.onclick=()=>opt.onEnd();const hb=box.querySelector('[data-cbhide]');if(hb)hb.onclick=()=>opt.onHide();
  const init=hd=>{doc=fr.contentDocument;doc.open();doc.write('<!doctype html><html><head>'+(hd||'')+'<style>html,body{scroll-behavior:auto!important}*{caret-color:transparent}</style></head><body></body></html>');doc.close()};
  const s=v=>{if(!v)return;if(v.hd!=null||!doc)init(v.hd||'');if(v.vp){vp=v.vp.split(',').map(Number);fit()}
    if(v.ha)setAttrs(doc.documentElement,v.ha);if(v.ba)setAttrs(doc.body,v.ba);if(v.bd!=null)doc.body.innerHTML=v.bd;
    const se=doc.scrollingElement||doc.documentElement;se.scrollLeft=vp[2];se.scrollTop=vp[3];
    try{const sc=JSON.parse(v.sc||'{}');for(const key in sc){const el=key==='b'?doc.body:byPath(doc.body,key.split('_').map(Number));if(el){el.scrollLeft=sc[key][0];el.scrollTop=sc[key][1]}}}catch(e){}
    if(tgt){const el=byPath(doc.body,tgt);if(el&&document.activeElement!==ti&&document.activeElement!==tsel&&el.tagName!=='SELECT')ti.value=el.getAttribute('value')||el.textContent||''}};
  let S={};
  off.push(D.onValue(R('cob/'+uid+'/s'),sn=>{const v=sn.val();if(!v)return;const u={};for(const key in v)if(JSON.stringify(v[key])!==JSON.stringify(S[key]))u[key]=v[key];if(!doc&&v.hd)u.hd=v.hd;if(!doc&&v.bd)u.bd=v.bd,u.ha=v.ha,u.ba=v.ba,u.vp=v.vp,u.sc=v.sc;S=v;s(u)}));
  off.push(D.onValue(R('cob/'+uid+'/pt'),sn=>{const v=sn.val();if(!v){pt.hidden=true;return}pt.hidden=false;pt.style.transform='translate('+v.x*k+'px,'+v.y*k+'px)'}));
  off.push(D.onValue(R('cob/'+uid+'/st'),sn=>{const v=sn.val();
    if(v==='ask')status('Waiting for them to tap Accept… They see the request when Admin or the Inbox is open.','wait');
    else if(v==='on'){started=true;status('Live: you can both see and use the page.','on')}
    else if(v==='no')status('They tapped Reject.','no');
    else if(v==='end')status(started?'Live help ended.':'Ended.','no')}));
  const ev=e=>D.push(R('cob/'+uid+'/ev'),Object.assign({t:Date.now()},e)).catch(()=>{});
  const at=e=>{const r=ov.getBoundingClientRect();return [Math.round((e.clientX-r.left)/k),Math.round((e.clientY-r.top)/k)]};
  ov.addEventListener('click',e=>{if(!doc)return;const [x,y]=at(e),el=doc.elementFromPoint(x,y);if(!el)return;const p=pathOf(el,doc.body);ev({k:'click',p,x,y});
    const f=el.closest('input,textarea,select,[contenteditable="true"]');
    if(f&&!/^(checkbox|radio|button|submit|file|password)$/i.test(f.type||'')){tgt=pathOf(f,doc.body);ty.hidden=false;
      if(f.tagName==='SELECT'){ti.hidden=true;tsel.hidden=false;tsel.innerHTML=[...f.options].map(o=>'<option value="'+esc(o.value)+'"'+(o.hasAttribute('selected')?' selected':'')+'>'+esc(o.textContent)+'</option>').join('')}
      else{tsel.hidden=true;ti.hidden=false;ti.value=f.tagName==='TEXTAREA'?f.textContent:(f.getAttribute('value')||'');ti.placeholder=f.getAttribute('placeholder')||'Type here';setTimeout(()=>ti.focus(),30)}}
    else if(f&&/password/i.test(f.type||'')){ty.hidden=true;tgt=null;opt.toast&&opt.toast('Passwords are typed by the team member only')}
    else{ty.hidden=true;tgt=null}});
  let tT=0;ti.addEventListener('input',()=>{clearTimeout(tT);tT=setTimeout(()=>tgt&&ev({k:'input',p:tgt,v:ti.value}),180)});
  ti.addEventListener('keydown',e=>{if(e.key==='Enter'&&tgt){clearTimeout(tT);ev({k:'input',p:tgt,v:ti.value});ev({k:'key',p:tgt,key:'Enter'})}});
  tsel.addEventListener('change',()=>tgt&&ev({k:'input',p:tgt,v:tsel.value}));
  ty.querySelector('[data-cbenter]').onclick=()=>{if(tgt){ev({k:'input',p:tgt,v:ti.value});ev({k:'key',p:tgt,key:'Enter'})}};
  ov.addEventListener('mousemove',e=>{const n=Date.now();if(n-curT<110)return;curT=n;const [x,y]=at(e);D.set(R('cob/'+uid+'/cur'),{x,y}).catch(()=>{})});
  ov.addEventListener('mouseleave',()=>D.remove(R('cob/'+uid+'/cur')).catch(()=>{}));
  ov.addEventListener('wheel',e=>{e.preventDefault();acc.dx+=e.deltaX/k;acc.dy+=e.deltaY/k;if(whT)return;whT=setTimeout(()=>{whT=0;const [x,y]=at(e),el=doc&&doc.elementFromPoint(x,y);ev({k:'scroll',p:el?pathOf(el,doc.body):null,dx:Math.round(acc.dx),dy:Math.round(acc.dy),x,y});acc={dx:0,dy:0}},120)},{passive:false});
  let ty0=null;ov.addEventListener('touchstart',e=>{ty0=e.touches[0].clientY},{passive:true});ov.addEventListener('touchmove',e=>{if(ty0==null)return;e.preventDefault();const y=e.touches[0].clientY,d=(ty0-y)/k;ty0=y;acc.dy+=d;if(whT)return;whT=setTimeout(()=>{whT=0;ev({k:'scroll',p:null,dx:0,dy:Math.round(acc.dy)});acc={dx:0,dy:0}},120)},{passive:false});
  fit();
  return {stop(){off.forEach(f=>f());off=[];removeEventListener('resize',fit);D.remove(R('cob/'+uid+'/cur')).catch(()=>{})}}}

async function request(uid,byName){const sid=Math.random().toString(36).slice(2,10);
  await D.set(R('cob/'+uid),{st:'ask',req:{by:me.uid,byName:byName||myName,at:Date.now(),sid},at:T()});return sid}
async function end(uid){await D.update(R('cob/'+uid),{st:'end',ev:null,cur:null,at:T()})}

window.TheanCob={ready:()=>!!db&&!!me,request:(u,n)=>request(u,n),end:u=>end(u),view:(b,u,o)=>view(b,u,o)};
boot().catch(()=>{});
