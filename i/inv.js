/* Thean Card Studio · E-Invitation guest page */
(function(){
var KD='០១២៣៤៥៦៧៨៩',km=function(s){return String(s).replace(/\d/g,function(d){return KD[d]})};
var DAYS=['អាទិត្យ','ច័ន្ទ','អង្គារ','ពុធ','ព្រហស្បតិ៍','សុក្រ','សៅរ៍'],MON=['មករា','កុម្ភៈ','មីនា','មេសា','ឧសភា','មិថុនា','កក្កដា','សីហា','កញ្ញា','តុលា','វិច្ឆិកា','ធ្នូ'];
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var $=function(q,r){return (r||document).querySelector(q)};
var IC={music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',mute:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/><path d="M3 3l18 18"/>',pin:'<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',cal:'<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/>',lotus:'<path d="M12 4c2 3 2 7 0 10-2-3-2-7 0-10z"/><path d="M12 14c-3-1-6-4-7-8 3 0 6 2 7 5"/><path d="M12 14c3-1 6-4 7-8-3 0-6 2-7 5"/><path d="M4 16c3 2 13 2 16 0"/>',heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'};
var ic=function(n){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+IC[n]+'</svg>'};
var D=null,G=null,SLUG='',GID='',LG='km',AUD=null,PT=null;
function T(o){if(!o)return '';if(typeof o==='string')return o;return (LG==='en'?(o.en||o.km):(o.km||o.en))||''}
function N(n){return LG==='km'?km(n):String(n)}
function img(u,w){if(!u)return '';return /res\.cloudinary\.com\/.+\/upload\//.test(u)?u.replace('/upload/','/upload/w_'+(w||1400)+',q_auto,f_auto/'):u}
function dParts(ts){var d=new Date(ts);return {w:d.getDay(),d:d.getDate(),m:d.getMonth(),y:d.getFullYear(),h:d.getHours(),mi:d.getMinutes()}}
function tm(h,mi){if(LG==='en'){var hh=h%12||12;return hh+':'+('0'+mi).slice(-2)+(h<12?' AM':' PM')}var p=h<11?'ព្រឹក':h<13?'ថ្ងៃត្រង់':h<17?'រសៀល':h<19?'ល្ងាច':'យប់';return 'ម៉ោង '+km((h%12||12)+':'+('0'+mi).slice(-2))+' '+p}
function dLong(ts){var p=dParts(ts);if(LG==='en')return new Date(ts).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'});return 'ថ្ងៃ'+DAYS[p.w]+' ទី'+km(p.d)+' ខែ'+MON[p.m]+' ឆ្នាំ'+km(p.y)}
var L={km:{invite:'សូមគោរពអញ្ជើញ',open:'បើកសំបុត្រអញ្ជើញ',wed:'សិរីមង្គលអាពាហ៍ពិពាហ៍',wedEn:'The Wedding of',groom:'កូនប្រុស',bride:'កូនស្រី',gside:'ខាងកូនប្រុស',bside:'ខាងកូនស្រី',save:'សូមចងចាំថ្ងៃនេះ',days:'ថ្ងៃ',hours:'ម៉ោង',mins:'នាទី',secs:'វិនាទី',prog:'កម្មវិធីមង្គលការ',venue:'ទីកន្លែង',map:'បើកផែនទី',cal:'ដាក់ក្នុងប្រតិទិន',gal:'រូបភាពអនុស្សាវរីយ៍',rsvp:'បញ្ជាក់ការចូលរួម',yes:'ចូលរួម',no:'មិនអាចចូលរួម',ppl:'ចំនួនអ្នកចូលរួម',name:'ឈ្មោះរបស់អ្នក',send:'ផ្ញើ',thanks:'សូមអរគុណ! យើងបានទទួលការឆ្លើយតបរបស់អ្នក។',change:'កែប្រែ',wish:'សារជូនពរ',wishPh:'សរសេរពាក្យជូនពរដល់គូស្វាមីភរិយាថ្មី…',wishSend:'ផ្ញើពាក្យជូនពរ',noWish:'ចូរក្លាយជាអ្នកជូនពរដំបូង!',gift:'ចំណងដៃ',giftT:'ស្កេន KHQR ខាងក្រោម ប្រសិនបើលោកអ្នកចង់ផ្ញើចំណងដៃ',foot:'សូមអរគុណចំពោះវត្តមានរបស់លោកអ្នក',made:'បង្កើតដោយ Thean Card Studio',na:'សំបុត្រអញ្ជើញនេះ មិនមានទៀតទេ។',ended:'ពិធីបានប្រព្រឹត្តទៅរួចហើយ។ សូមអរគុណចំពោះការចូលរួម និងពរជ័យ!',err:'មិនបានផ្ញើទេ។ សូមព្យាយាមម្ដងទៀត។',hon:'ជាភ្ញៀវកិត្តិយស',lang:'EN'},
 en:{invite:'You are cordially invited',open:'Open the invitation',wed:'The Wedding Celebration',wedEn:'The Wedding of',groom:'Groom',bride:'Bride',gside:'Groom\'s parents',bside:'Bride\'s parents',save:'Save the date',days:'days',hours:'hours',mins:'min',secs:'sec',prog:'Programme',venue:'Venue',map:'Open map',cal:'Add to calendar',gal:'Our moments',rsvp:'RSVP',yes:'Will attend',no:'Cannot attend',ppl:'Number of guests',name:'Your name',send:'Send',thanks:'Thank you! We have received your reply.',change:'Change',wish:'Wishes',wishPh:'Write your wishes for the couple…',wishSend:'Send wishes',noWish:'Be the first to send your wishes!',gift:'Wedding gift',giftT:'If you wish to send a gift, scan the KHQR below',foot:'Thank you for celebrating with us',made:'Made with Thean Card Studio',na:'This invitation is not available.',ended:'The celebration has taken place. Thank you for your presence and blessings!',err:'Not sent. Please try again.',hon:'as our honoured guest',lang:'ខ្មែរ'}};
function t(k){return (L[LG]||L.km)[k]}
var DEF={km:'យើងខ្ញុំមានកិត្តិយសសូមគោរពអញ្ជើញ ឯកឧត្ដម លោកជំទាវ លោក លោកស្រី អ្នកនាង កញ្ញា អញ្ជើញចូលរួមជាភ្ញៀវកិត្តិយស ក្នុងពិធីអាពាហ៍ពិពាហ៍ កូនប្រុស កូនស្រី របស់យើងខ្ញុំ។\nវត្តមានរបស់លោកអ្នក គឺជាកិត្តិយស និងជាសិរីមង្គលដ៏ខ្ពង់ខ្ពស់សម្រាប់គ្រួសារយើងខ្ញុំ។',en:'With great joy, our families request the honour of your presence at the wedding of our son and daughter.\nYour presence will be our greatest blessing.'};
/* ---------- carved door (drawn, so it stays sharp on every phone) ---------- */
function doorSVG(right){var th=document.body.getAttribute('data-th'),light=th==='white';
  var g='<defs><linearGradient id="gd'+(right?1:0)+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a5512"/><stop offset=".35" stop-color="#f6d98a"/><stop offset=".55" stop-color="#c9973a"/><stop offset=".8" stop-color="#fbe7a6"/><stop offset="1" stop-color="#8a6417"/></linearGradient>'+
   '<linearGradient id="wd'+(right?1:0)+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--door1)"/><stop offset=".5" stop-color="var(--door2)"/><stop offset="1" stop-color="var(--door1)"/></linearGradient>'+
   '<filter id="gr'+(right?1:0)+'"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.35" numOctaves="3" seed="'+(right?7:3)+'"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 '+(light?'.10':'.28')+' 0"/></filter>'+
   '<filter id="sh'+(right?1:0)+'"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-opacity=".55"/></filter>'+
   '<pattern id="lt'+(right?1:0)+'" width="46" height="46" patternUnits="userSpaceOnUse"><path d="M23 2l21 21-21 21L2 23z" fill="none" stroke="url(#gd'+(right?1:0)+')" stroke-width="2.2"/><circle cx="23" cy="23" r="3.2" fill="url(#gd'+(right?1:0)+')"/></pattern></defs>';
  var gd='url(#gd'+(right?1:0)+')',S=' filter="url(#sh'+(right?1:0)+')"';
  var kbach=function(cx,cy,s){return '<g transform="translate('+cx+' '+cy+') scale('+s+')" fill="'+gd+'"'+S+'>'+
    '<path d="M0-120C26-80 34-40 0 0-34-40-26-80 0-120z"/><path d="M0-96C12-70 14-44 0-20-14-44-12-70 0-96z" fill="'+(light?'#f7eedd':'var(--door2)')+'"/>'+
    '<path d="M0 0C40-10 70-40 76-84 90-50 70-6 30 14 60 10 88 22 100 46 70 34 40 34 0 30z"/><path d="M0 0C-40-10-70-40-76-84-90-50-70-6-30 14-60 10-88 22-100 46-70 34-40 34 0 30z"/>'+
    '<path d="M0 30C24 40 36 66 30 96 16 74 6 62 0 60-6 62-16 74-30 96-36 66-24 40 0 30z"/><circle cx="0" cy="12" r="9" fill="'+(light?'#f7eedd':'var(--door1)')+'"/><circle cx="0" cy="12" r="5"/></g>'};
  var x='<svg viewBox="0 0 500 1000" preserveAspectRatio="none">'+g+
   '<rect width="500" height="1000" fill="url(#wd'+(right?1:0)+')"/><rect width="500" height="1000" filter="url(#gr'+(right?1:0)+')"/>'+
   '<g'+(right?' transform="translate(500 0) scale(-1 1)"':'')+'>'+
   '<rect x="18" y="18" width="464" height="964" rx="6" fill="none" stroke="'+gd+'" stroke-width="12"'+S+'/>'+
   '<rect x="40" y="40" width="420" height="920" rx="4" fill="none" stroke="'+gd+'" stroke-width="2.5" opacity=".9"/>'+
   '<path d="M80 520V200Q80 90 250 70Q420 90 420 200V520Z" fill="'+(light?'rgba(255,255,255,.35)':'rgba(0,0,0,.22)')+'" stroke="'+gd+'" stroke-width="6"'+S+'/>'+
   '<path d="M100 505V205Q100 112 250 94Q400 112 400 205V505Z" fill="none" stroke="'+gd+'" stroke-width="1.8" opacity=".85"/>'+
   kbach(250,300,1.25)+
   '<g fill="'+gd+'"'+S+'><path d="M100 505c30-6 52-28 58-60 6 32 28 54 58 60z" opacity=".95"/><path d="M400 505c-30-6-52-28-58-60-6 32-28 54-58 60z" opacity=".95"/></g>'+
   '<rect x="80" y="580" width="340" height="330" rx="6" fill="url(#lt'+(right?1:0)+')" stroke="'+gd+'" stroke-width="6" opacity=".95"'+S+'/>'+
   '<circle cx="250" cy="745" r="52" fill="'+(light?'#f7eedd':'var(--door2)')+'" stroke="'+gd+'" stroke-width="6"'+S+'/>'+kbach(250,748,.42)+
   '<g fill="'+gd+'">'+[60,140,220,300,380,460,540,620,700,780,860,940].map(function(y){return '<circle cx="29" cy="'+y+'" r="4.5"/>'}).join('')+'</g>'+
   '<g'+S+'><rect x="452" y="470" width="16" height="140" rx="8" fill="'+gd+'"/><circle cx="436" cy="560" r="26" fill="none" stroke="'+gd+'" stroke-width="7"/><circle cx="460" cy="520" r="10" fill="'+gd+'"/></g>'+
   '</g></svg>';return x}
/* ---------- page ---------- */
function vt(o){return T(o)}
function render(){document.documentElement.lang=LG;var x=D,ga=x.names&&x.names.a||{},gb=x.names&&x.names.b||{},at=+x.at||0,p=at?dParts(at):null,gname=G&&G.name;
  var h='';
  h+='<div id="door"><div class="glow"></div><div class="leaf l">'+doorSVG(false)+'</div><div class="leaf r">'+doorSVG(true)+'</div>'+
   '<div class="plq"><div class="k1 mo">'+esc(t('wed'))+'</div><h1 class="mo">'+esc(T(ga))+' <span class="en">&amp;</span> '+esc(T(gb))+'</h1>'+(LG==='km'&&(ga.en||gb.en)?'<div class="e1 en">'+esc((ga.en||'')+' & '+(gb.en||''))+'</div>':'')+
   (gname?'<div class="to">'+esc(t('invite'))+'</div><div class="gn">'+esc(gname)+'</div>':'')+
   '<button class="ob" type="button" data-open>'+esc(t('open'))+'</button></div></div>';
  h+='<section class="hero" style="background-image:url(\''+esc(img(x.cover,1600))+'\')"><div class="top mo">'+esc(t('wed'))+'<span class="en">'+esc(t('wedEn'))+'</span></div>'+
   '<h1 class="mo">'+esc(T(ga))+' &amp; '+esc(T(gb))+'</h1>'+((ga.en||gb.en)&&LG==='km'?'<div class="nm2 en">'+esc(((ga.en||'')+' & '+(gb.en||'')).toUpperCase())+'</div>':'')+(at?'<div class="dt">'+esc(dLong(at))+'</div>':'')+'<div class="scroll"></div></section><main>';
  var orn='<div class="orn">'+ic('lotus')+'</div>';
  h+='<div class="sec rv">'+orn+'<h2 class="mo">'+esc(t('invite'))+(gname?'</h2><div class="gn" style="font-size:19px;font-weight:700;color:var(--acc);margin:-6px 0 14px">'+esc(gname)+'</div>':'</h2>')+'<div class="p">'+esc(T(x.text)||DEF[LG])+'</div>'+
   '<div class="couple"><div class="c"><b>'+esc(t('groom'))+'</b><div class="mo">'+esc(T(ga))+'</div></div><div class="amp en">&amp;</div><div class="c"><b>'+esc(t('bride'))+'</b><div class="mo">'+esc(T(gb))+'</div></div></div>'+
   ((x.parents&&(T(x.parents.a)||T(x.parents.b)))?'<div class="par"><div><b>'+esc(t('gside'))+'</b>'+esc(T(x.parents.a))+'</div><div><b>'+esc(t('bside'))+'</b>'+esc(T(x.parents.b))+'</div></div>':'')+'</div>';
  if(at)h+='<div class="sec rv">'+orn+'<h2 class="mo">'+esc(t('save'))+'</h2><div class="date"><div class="d1">'+esc(LG==='km'?'ថ្ងៃ'+DAYS[p.w]:new Date(at).toLocaleDateString('en-GB',{weekday:'long'}))+'</div><div class="d2 mo">'+esc(LG==='km'?km(p.d)+' '+MON[p.m]+' '+km(p.y):new Date(at).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}))+'</div><div class="d3">'+esc(tm(p.h,p.mi))+'</div></div><div class="cd" data-cd></div></div>';
  var pr=(x.prog||[]).filter(function(i){return i&&(i.t||T(i))});
  if(pr.length)h+='<div class="sec rv">'+orn+'<h2 class="mo">'+esc(t('prog'))+'</h2><div class="prog">'+pr.map(function(i){return '<div class="it">'+(i.d?'<div class="tm" style="color:var(--gold2)">'+esc(T(i.d))+'</div>':'')+'<div class="tm">'+esc(LG==='km'?km(i.t||''):i.t||'')+'</div><div class="tx">'+esc(T(i))+'</div></div>'}).join('')+'</div></div>';
  var v=x.venue||{};if(T(v.name)||v.addr||v.map){var q=v.addr||T(v.name);h+='<div class="sec rv">'+orn+'<h2 class="mo">'+esc(t('venue'))+'</h2><div class="p" style="color:var(--ink);font-weight:700">'+esc(T(v.name))+'</div>'+(v.addr?'<div class="p">'+esc(v.addr)+'</div>':'')+
    (q?'<div class="map"><iframe loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q='+encodeURIComponent(q)+'&z=15&output=embed" title="Map"></iframe></div>':'')+
    '<div class="btns"><a class="b2" target="_blank" rel="noopener" href="'+esc(v.map||('https://maps.google.com/?q='+encodeURIComponent(q)))+'">'+ic('pin')+esc(t('map'))+'</a>'+(at?'<button class="b2" type="button" data-cal>'+ic('cal')+esc(t('cal'))+'</button>':'')+'</div></div>'}
  var ph=(x.photos||[]).filter(Boolean);if(ph.length)h+='<div class="sec rv">'+orn+'<h2 class="mo">'+esc(t('gal'))+'</h2><div class="gal">'+ph.slice(0,12).map(function(u){return '<img loading="lazy" alt="" src="'+esc(img(u,900))+'" data-big="'+esc(img(u,2000))+'">'}).join('')+'</div></div>';
  var ended=at&&Date.now()>at+864e5;
  if(!ended&&x.rsvp!==false)h+='<div class="sec rv" id="rsvp">'+orn+'<h2 class="mo">'+esc(t('rsvp'))+'</h2><div class="card" data-rsvp></div></div>';
  if(ended)h+='<div class="sec rv">'+orn+'<div class="p" style="color:var(--acc)">'+esc(t('ended'))+'</div></div>';
  h+='<div class="sec rv">'+orn+'<h2 class="mo">'+esc(t('wish'))+'</h2><div class="card"><label class="f" '+(gname?'hidden':'')+'>'+esc(t('name'))+'<input data-wn maxlength="40" value="'+esc(gname||'')+'"></label><label class="f">'+esc(t('wish'))+'<textarea data-wt rows="3" maxlength="300" placeholder="'+esc(t('wishPh'))+'"></textarea></label><div style="text-align:center;margin-top:12px"><button class="b1" type="button" data-ws>'+esc(t('wishSend'))+'</button></div></div><div class="ws" data-wl></div></div>';
  var gf=x.gift||{};if(gf.qr)h+='<div class="sec rv">'+orn+'<h2 class="mo">'+esc(t('gift'))+'</h2><div class="gift"><div class="p">'+esc(T(gf.note)||t('giftT'))+'</div><img alt="KHQR" src="'+esc(img(gf.qr,800))+'">'+(gf.name?'<div style="font-weight:700">'+esc(gf.name)+'</div>':'')+'</div></div>';
  h+='</main><footer class="foot"><h3 class="mo">'+esc(T(x.thanks)||t('foot'))+'</h3><div class="mo" style="font-size:18px;color:var(--gold)">'+esc(T(ga))+' &amp; '+esc(T(gb))+'</div><small><a href="https://kongthean.com/studio/card/" target="_blank" rel="noopener">'+esc(t('made'))+'</a></small></footer>';
  h+='<div class="fl">'+(x.music?'<button type="button" data-mu aria-label="Music">'+ic('music')+'</button>':'')+'<button type="button" class="lg" data-lg>'+esc(t('lang'))+'</button></div>';
  $('#app').innerHTML=h;
  if(OPENED){var dr=$('#door');if(dr)dr.remove()}
  drawRsvp();drawWishes();cd();reveal();
  if(AUD&&$('[data-mu]'))$('[data-mu]').classList.toggle('spin',!AUD.paused);
}
var OPENED=false;
function openDoor(){var dr=$('#door');if(!dr||dr.classList.contains('open'))return;dr.classList.add('open');OPENED=true;
  if(D.music){try{AUD=AUD||new Audio(D.music);AUD.loop=true;AUD.volume=.85;AUD.play().then(function(){var b=$('[data-mu]');if(b)b.classList.add('spin')}).catch(function(){})}catch(e){}}
  setTimeout(function(){if(PT)PT.burst(45)},500);
  setTimeout(function(){document.body.classList.remove('locked');dr.style.transition='opacity .8s';dr.style.opacity='0';setTimeout(function(){dr.remove()},800)},2500);
  if(G&&!G.seen&&GID)db().then(function(F){return F.me().then(function(){return F.set('inv/guests/'+SLUG+'/'+GID+'/seen',F.TS)})}).catch(function(){})}
function cd(){var b=$('[data-cd]');if(!b||!D.at)return;var ms=Math.max(0,D.at-Date.now()),a=[Math.floor(ms/864e5),Math.floor(ms%864e5/36e5),Math.floor(ms%36e5/6e4),Math.floor(ms%6e4/1e3)];
  b.innerHTML=[['days',a[0]],['hours',a[1]],['mins',a[2]],['secs',a[3]]].map(function(z){return '<div><b>'+N(('0'+z[1]).slice(-2))+'</b><small>'+esc(t(z[0]))+'</small></div>'}).join('')}
setInterval(cd,1000);
function reveal(){var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12}):null;
  document.querySelectorAll('.rv').forEach(function(el){if(io)io.observe(el);else el.classList.add('in')})}
var RS={go:true,n:1,edit:false};
function drawRsvp(){var b=$('[data-rsvp]');if(!b)return;var r=G&&G.rsvp;
  if(r&&!RS.edit){b.innerHTML='<div class="done">'+esc(t('thanks'))+'<br><b>'+esc(r.go?t('yes')+' · '+N(r.n||1)+(LG==='km'?' នាក់':''):t('no'))+'</b></div><div style="text-align:center;margin-top:10px"><button class="b2" type="button" data-rch>'+esc(t('change'))+'</button></div>';return}
  if(r){RS.go=!!r.go;RS.n=r.n||1}
  b.innerHTML=(G?'':'<label class="f">'+esc(t('name'))+'<input data-rn maxlength="40"></label>')+'<div class="yn" style="margin-top:'+(G?0:12)+'px"><button type="button" data-go="1" class="'+(RS.go?'on':'')+'">'+esc(t('yes'))+'</button><button type="button" data-go="0" class="'+(!RS.go?'on':'')+'">'+esc(t('no'))+'</button></div>'+
   (RS.go?'<div class="f">'+esc(t('ppl'))+'<div class="cnt"><button type="button" data-n="-1">−</button><b>'+N(RS.n)+'</b><button type="button" data-n="1">+</button></div></div>':'')+
   '<div style="text-align:center;margin-top:14px"><button class="b1" type="button" data-rs>'+esc(t('send'))+'</button></div><p class="f" data-rerr style="color:#c62828;text-align:center"></p>'}
function drawWishes(){var b=$('[data-wl]');if(!b)return;var L=WL.slice().sort(function(a,c){return (c.at||0)-(a.at||0)});
  b.innerHTML=L.length?L.slice(0,150).map(function(w){return '<div class="w"><i>'+esc((w.name||'?').charAt(0).toUpperCase())+'</i><div><b>'+esc(w.name||'')+'</b>'+esc(w.text||'')+'</div></div>'}).join(''):'<div class="p" style="text-align:center">'+esc(t('noWish'))+'</div>'}
var WL=[];
function db(){return new Promise(function(r){(function w(){window.INVDB?r(window.INVDB()):setTimeout(w,30)})()})}
function ics(){var x=D,s=new Date(x.at),e=new Date(+x.at+4*36e5),f=function(d){return d.toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'')};var ti=T(x.names.a)+' & '+T(x.names.b)+' · '+t('wed'),loc=(T(x.venue&&x.venue.name)||'')+(x.venue&&x.venue.addr?', '+x.venue.addr:'');
  if(/Android|CrOS/i.test(navigator.userAgent)){window.open('https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(ti)+'&dates='+f(s)+'/'+f(e)+'&location='+encodeURIComponent(loc)+'&details='+encodeURIComponent(location.href),'_blank');return}
  var c=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Thean//Invitation//EN','BEGIN:VEVENT','UID:'+SLUG+'@kongthean.com','DTSTAMP:'+f(new Date()),'DTSTART:'+f(s),'DTEND:'+f(e),'SUMMARY:'+ti,'LOCATION:'+loc,'URL:'+location.href,'BEGIN:VALARM','TRIGGER:-P1D','ACTION:DISPLAY','DESCRIPTION:'+ti,'END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
  var u=URL.createObjectURL(new Blob([c],{type:'text/calendar'})),a=document.createElement('a');a.href=u;a.download='invitation.ics';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(u);a.remove()},1500)}
document.addEventListener('click',function(e){var b=e.target.closest('button,img[data-big],.lb');if(!b)return;
  if(b.hasAttribute('data-open')){openDoor();return}
  if(b.classList.contains('lb')){b.remove();return}
  if(b.hasAttribute('data-big')){var l=document.createElement('div');l.className='lb';l.innerHTML='<img alt="" src="'+esc(b.getAttribute('data-big'))+'">';document.body.appendChild(l);return}
  if(b.hasAttribute('data-mu')){if(!AUD){AUD=new Audio(D.music);AUD.loop=true}if(AUD.paused){AUD.play().catch(function(){});b.classList.add('spin');b.innerHTML=ic('music')}else{AUD.pause();b.classList.remove('spin');b.innerHTML=ic('mute')}return}
  if(b.hasAttribute('data-lg')){LG=LG==='km'?'en':'km';try{localStorage.setItem('inv-lang',LG)}catch(x){}var y=scrollY;render();scrollTo(0,y);return}
  if(b.hasAttribute('data-cal')){ics();return}
  if(b.hasAttribute('data-rch')){RS.edit=true;drawRsvp();return}
  if(b.dataset.go!=null){RS.go=b.dataset.go==='1';drawRsvp();return}
  if(b.dataset.n){RS.n=Math.max(1,Math.min(20,RS.n+(+b.dataset.n)));drawRsvp();return}
  if(b.hasAttribute('data-rs')){var nm=G?G.name:(($('[data-rn]')||{}).value||'').trim();if(!nm){$('[data-rn]').focus();return}b.disabled=true;var v={go:RS.go,n:RS.go?RS.n:0,at:0};
    db().then(function(F){return F.me().then(function(u){v.at=F.TS;if(G&&GID)return F.set('inv/guests/'+SLUG+'/'+GID+'/rsvp',v).then(function(){G.rsvp={go:v.go,n:v.n}});return F.push('inv/open/'+SLUG,{name:nm.slice(0,40),go:v.go,n:v.n,at:F.TS,uid:u.uid}).then(function(){G={name:nm,rsvp:{go:v.go,n:v.n},anon:true}})})}).then(function(){RS.edit=false;drawRsvp()}).catch(function(){b.disabled=false;var er=$('[data-rerr]');if(er)er.textContent=t('err')});return}
  if(b.hasAttribute('data-ws')){var wn=($('[data-wn]').value||'').trim(),wt=($('[data-wt]').value||'').trim();if(!wn){$('[data-wn]').closest('label').hidden=false;$('[data-wn]').focus();return}if(!wt){$('[data-wt]').focus();return}b.disabled=true;
    db().then(function(F){return F.me().then(function(u){return F.push('inv/wishes/'+SLUG,{name:wn.slice(0,40),text:wt.slice(0,300),at:F.TS,uid:u.uid})})}).then(function(){$('[data-wt]').value='';b.disabled=false}).catch(function(){b.disabled=false;alert(t('err'))});return}
});
/* ---------- start ---------- */
function parse(){var q=decodeURIComponent(location.search.slice(1)).split('&')[0],m;if(q&&q.indexOf('=')<0){m=q.split('/')}else{var u=new URLSearchParams(location.search);m=[u.get('s')||'',u.get('g')||'']}
  if(!m[0]){var p=location.pathname.replace(/^\/+i\/?/,'').split('/');m=p}SLUG=(m[0]||'').replace(/[^\w-]/g,'').slice(0,60);GID=(m[1]||'').replace(/[^\w-]/g,'').slice(0,40)}
parse();
if(!SLUG){$('#app').innerHTML='<div class="msg">'+esc(L.km.na)+'<br>'+esc(L.en.na)+'</div>'}
else db().then(function(F){return Promise.all([F.get('inv/pub/'+SLUG),GID?F.get('inv/guests/'+SLUG+'/'+GID).catch(function(){return null}):null]).then(function(a){
  D=a[0];G=a[1];if(!D||D.on===false){$('#app').innerHTML='<div class="msg">'+esc(L.km.na)+'<br>'+esc(L.en.na)+'</div>';document.body.classList.remove('locked');return}
  document.body.setAttribute('data-th',D.theme||'red');var tc={red:'#3a070c',white:'#efe7d8',emerald:'#06231b'}[D.theme||'red'];document.querySelector('meta[name=theme-color]').setAttribute('content',tc);
  LG=D.lang==='en'?'en':'km';try{var sv=localStorage.getItem('inv-lang');if(sv)LG=sv}catch(e){}
  document.title=T(D.names&&D.names.a)+' & '+T(D.names&&D.names.b)+' · '+t('wed');
  var cv=document.createElement('canvas');cv.className='pt';document.body.appendChild(cv);
  render();PT=window.Petals?Petals(cv,{n:Math.max(8,Math.round(innerWidth*innerHeight/26000)),kinds:D.petals==='gold'?[['#fff8e1','#f3d27a','#c99a2e'],['#fffaf2','#f8e6c8','#e0b872']]:null}):null;
  F.on('inv/wishes/'+SLUG,function(v){WL=v?Object.keys(v).map(function(k){return v[k]}):[];drawWishes()});
})}).catch(function(){$('#app').innerHTML='<div class="msg">'+esc(L.km.na)+'</div>'});
})();
