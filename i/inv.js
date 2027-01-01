/* Thean Card Studio · E-Invitation guest page.
   The look comes from a style made in Admin → Invitation styles (pictures designed in Canva + colours + fonts + opening). */
(function(){
var KD='០១២៣៤៥៦៧៨៩',km=function(s){return String(s).replace(/\d/g,function(d){return KD[d]})};
var DAYS=['អាទិត្យ','ច័ន្ទ','អង្គារ','ពុធ','ព្រហស្បតិ៍','សុក្រ','សៅរ៍'],MON=['មករា','កុម្ភៈ','មីនា','មេសា','ឧសភា','មិថុនា','កក្កដា','សីហា','កញ្ញា','តុលា','វិច្ឆិកា','ធ្នូ'];
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var $=function(q,r){return (r||document).querySelector(q)};
var IC={pic:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 8"/>',msg:'<path d="M4 5h16v11H8l-4 4z"/>',list:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',mute:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/><path d="M3 3l18 18"/>',pin:'<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',cal:'<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/>',replay:'<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 3v5h5"/>'};
var ic=function(n){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+IC[n]+'</svg>'};
var D=null,G=null,S=null,SLUG='',GID='',LG='km',AUD=null,PT=null,MODE='live',PCV=null;
function T(o){if(!o)return '';if(typeof o==='string')return o;return (LG==='en'?(o.en||o.km):(o.km||o.en))||''}
function N(n){return LG==='km'?km(n):String(n)}
function img(u,w){if(!u)return '';return /res\.cloudinary\.com\/.+\/upload\//.test(u)?u.replace('/upload/','/upload/w_'+(w||1400)+',q_auto,f_auto/'):u}
function dParts(ts){var d=new Date(ts);return {w:d.getDay(),d:d.getDate(),m:d.getMonth(),y:d.getFullYear(),h:d.getHours(),mi:d.getMinutes()}}
function tm(h,mi){if(LG==='en'){var hh=h%12||12;return hh+':'+('0'+mi).slice(-2)+(h<12?' AM':' PM')}var p=h<11?'ព្រឹក':h<13?'ថ្ងៃត្រង់':h<17?'រសៀល':h<19?'ល្ងាច':'យប់';return 'ម៉ោង '+km((h%12||12)+':'+('0'+mi).slice(-2))+' '+p}
function dLong(ts){var p=dParts(ts);if(LG==='en')return new Date(ts).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'});return 'ថ្ងៃ'+DAYS[p.w]+' ទី'+km(p.d)+' ខែ'+MON[p.m]+' ឆ្នាំ'+km(p.y)}
var L={km:{invite:'សូមគោរពអញ្ជើញ',open:'បើកសំបុត្រអញ្ជើញ',tapSeal:'ចុចលើត្រា ដើម្បីបើកសំបុត្រ',wed:'សិរីមង្គលអាពាហ៍ពិពាហ៍',wedEn:'The Wedding Celebration of',groom:'កូនប្រុស',bride:'កូនស្រី',gside:'ខាងកូនប្រុស',bside:'ខាងកូនស្រី',save:'សូមចងចាំថ្ងៃនេះ',saveEn:'Save the date',days:'ថ្ងៃ',hours:'ម៉ោង',mins:'នាទី',secs:'វិនាទី',prog:'កម្មវិធីមង្គលការ',progEn:'Programme',venue:'ទីកន្លែង',venueEn:'Venue',map:'បើកផែនទី',cal:'ដាក់ក្នុងប្រតិទិន',gal:'រូបភាពអនុស្សាវរីយ៍',galEn:'Our moments',rsvp:'បញ្ជាក់ការចូលរួម',rsvpEn:'RSVP',yes:'ចូលរួម',no:'មិនអាចចូលរួម',ppl:'ចំនួនអ្នកចូលរួម',name:'ឈ្មោះរបស់អ្នក',send:'ផ្ញើ',thanks:'សូមអរគុណ! យើងបានទទួលការឆ្លើយតបរបស់អ្នក។',change:'កែប្រែ',wish:'ពាក្យជូនពរ',wishEn:'Wishes',wishPh:'សរសេរពាក្យជូនពរដល់គូស្វាមីភរិយាថ្មី…',wishSend:'ផ្ញើពាក្យជូនពរ',noWish:'ចូរក្លាយជាអ្នកជូនពរដំបូង!',gift:'ចំណងដៃ',giftEn:'Wedding gift',giftT:'ស្កេន KHQR ខាងក្រោម ប្រសិនបើលោកអ្នកចង់ផ្ញើចំណងដៃ',foot:'សូមអរគុណចំពោះវត្តមានរបស់លោកអ្នក',made:'បង្កើតដោយ Thean E-Invitation',na:'សំបុត្រអញ្ជើញនេះ មិនមានទៀតទេ។',ended:'ពិធីបានប្រព្រឹត្តទៅរួចហើយ។ សូមអរគុណចំពោះការចូលរួម និងពរជ័យ!',err:'មិនបានផ្ញើទេ។ សូមព្យាយាមម្ដងទៀត។',demo:'គំរូ · Preview',lang:'EN'},
 en:{invite:'You are cordially invited',open:'Open the invitation',tapSeal:'Tap the seal to open',wed:'The Wedding Celebration',wedEn:'The Wedding Celebration of',groom:'Groom',bride:'Bride',gside:'Groom\'s parents',bside:'Bride\'s parents',save:'Save the date',saveEn:'',days:'days',hours:'hours',mins:'min',secs:'sec',prog:'Programme',progEn:'',venue:'Venue',venueEn:'',map:'Open map',cal:'Add to calendar',gal:'Our moments',galEn:'',rsvp:'RSVP',rsvpEn:'',yes:'Will attend',no:'Cannot attend',ppl:'Number of guests',name:'Your name',send:'Send',thanks:'Thank you! We have received your reply.',change:'Change',wish:'Wishes',wishEn:'',wishPh:'Write your wishes for the couple…',wishSend:'Send wishes',noWish:'Be the first to send your wishes!',gift:'Wedding gift',giftEn:'',giftT:'If you wish to send a gift, scan the KHQR below',foot:'Thank you for celebrating with us',made:'Made with Thean E-Invitation',na:'This invitation is not available.',ended:'The celebration has taken place. Thank you for your presence and blessings!',err:'Not sent. Please try again.',demo:'Preview',lang:'ខ្មែរ'}};
/* ceremony (បុណ្យ) templates: same page, words for a merit-making ceremony instead of a wedding */
var LC={km:{wed:'សូមគោរពអញ្ជើញចូលរួម',wedEn:'You are warmly invited to',prog:'កម្មវិធីបុណ្យ',progEn:'Ceremony programme',save:'ថ្ងៃប្រារព្ធពិធីបុណ្យ',saveEn:'Ceremony day',gal:'រូបភាព',galEn:'Photos',wishPh:'សរសេរពាក្យជូនពរ ឬអនុមោទនា…',noWish:'ចូរក្លាយជាអ្នកជូនពរដំបូង!',gift:'ចូលរួមបុណ្យ',giftEn:'Merit offering',giftT:'ស្កេន KHQR ខាងក្រោម ប្រសិនបើលោកអ្នកចង់ចូលរួមបុណ្យ',foot:'សូមអរគុណចំពោះវត្តមាន និងការចូលរួមបុណ្យ',ended:'កម្មវិធីបុណ្យបានប្រព្រឹត្តទៅរួចហើយ។ សូមអរគុណ និងអនុមោទនា!',host:'ម្ចាស់បុណ្យ',hostEn:'Hosted by'},
 en:{wed:'You are warmly invited to',wedEn:'',prog:'Ceremony programme',progEn:'',save:'Ceremony day',saveEn:'',gal:'Photos',galEn:'',wishPh:'Write your blessings…',gift:'Merit offering',giftEn:'',giftT:'If you wish to join the merit offering, scan the KHQR below',foot:'Thank you for your presence and blessings',ended:'The ceremony has taken place. Thank you for your presence and blessings!',host:'Hosted by',hostEn:''}};
/* birthday (ខួបកំណើត) templates: one person's name and age, words for a birthday party */
var LB={km:{wed:'សូមគោរពអញ្ជើញចូលរួមកម្មវិធីខួបកំណើត',wedEn:'You are invited to the birthday party of',prog:'កម្មវិធីជប់លៀង',progEn:'Party programme',save:'ថ្ងៃជប់លៀងខួបកំណើត',saveEn:'Party day',gal:'រូបភាព',galEn:'Photos',wishPh:'សរសេរពាក្យជូនពរខួបកំណើត…',gift:'កាដូ',giftEn:'Birthday gift',giftT:'ស្កេន KHQR ខាងក្រោម ប្រសិនបើលោកអ្នកចង់ផ្ញើកាដូ',foot:'សូមអរគុណចំពោះវត្តមាន និងពាក្យជូនពររបស់លោកអ្នក',ended:'កម្មវិធីខួបកំណើតបានប្រព្រឹត្តទៅរួចហើយ។ សូមអរគុណចំពោះពាក្យជូនពរ!',host:'ម្ចាស់កម្មវិធី',hostEn:'Hosted by'},
 en:{wed:'You are invited to the birthday party of',wedEn:'',prog:'Party programme',progEn:'',save:'Party day',saveEn:'',gal:'Photos',galEn:'',wishPh:'Write your birthday wishes…',gift:'Birthday gift',giftEn:'',giftT:'If you wish to send a gift, scan the KHQR below',foot:'Thank you for celebrating with us',ended:'The party has taken place. Thank you for your wishes!',host:'Hosted by',hostEn:''}};
function BDAY(){return !!(S&&S.kind==='birthday')}
function CER(){return !!(S&&(S.kind==='ceremony'||S.kind==='birthday'))}
function t(k){if(BDAY()){var bb=LB[LG]||LB.km;if(bb[k]!=null)return bb[k]}if(CER()){var c=LC[LG]||LC.km;if(c[k]!=null)return c[k]}return (L[LG]||L.km)[k]}
function ttl(){var a=D.names&&D.names.a,b=D.names&&D.names.b;return CER()?T(a):T(a)+' & '+T(b)}
var DEFC={km:'យើងខ្ញុំមានកិត្តិយសសូមគោរពអញ្ជើញ ឯកឧត្ដម លោកជំទាវ លោក លោកស្រី អ្នកនាង កញ្ញា អញ្ជើញចូលរួមកម្មវិធីបុណ្យរបស់ក្រុមគ្រួសារយើងខ្ញុំ។\nវត្តមានរបស់លោកអ្នក គឺជាកិត្តិយស និងជាសិរីសួស្ដីដ៏ខ្ពង់ខ្ពស់សម្រាប់ក្រុមគ្រួសារយើងខ្ញុំ។',en:'Our family warmly invites you to join our merit-making ceremony.\nYour presence will be a great honour and blessing for our family.'};
var DEFB={km:'យើងខ្ញុំមានសេចក្ដីរីករាយ សូមគោរពអញ្ជើញលោកអ្នក មកចូលរួមអបអរសាទរខួបកំណើតជាមួយក្រុមគ្រួសារយើងខ្ញុំ។\nវត្តមាន និងពាក្យជូនពររបស់លោកអ្នក គឺជាកាដូដ៏មានតម្លៃបំផុត។',en:'With joy, our family invites you to celebrate a special birthday with us.\nYour presence and wishes are the best gift.'};
var DEF={km:'យើងខ្ញុំមានកិត្តិយសសូមគោរពអញ្ជើញ ឯកឧត្ដម លោកជំទាវ លោក លោកស្រី អ្នកនាង កញ្ញា អញ្ជើញចូលរួមជាភ្ញៀវកិត្តិយស ក្នុងពិធីអាពាហ៍ពិពាហ៍ កូនប្រុស កូនស្រី របស់យើងខ្ញុំ។\nវត្តមានរបស់លោកអ្នក គឺជាកិត្តិយស និងជាសិរីមង្គលដ៏ខ្ពង់ខ្ពស់សម្រាប់គ្រួសារយើងខ្ញុំ។',en:'With great joy, our families request the honour of your presence at the wedding of our son and daughter.\nYour presence will be our greatest blessing.'};
/* ---------- styles ---------- */
var FONTS={moul:'Moul-Regular.ttf',moulpali:'lib/moulpali.ttf',angkor:'lib/angkor.ttf',bokor:'lib/bokor.ttf',taprom:'lib/taprom.ttf',koulen:'lib/koulen.ttf',preahvihear:'lib/preahvihear.ttf',dangrek:'lib/dangrek.ttf',
  bt:'Battambang-Regular.ttf',hanuman:'lib/hanuman-r.ttf',kantumruy:'lib/kantumruy-r.ttf',nokora:'lib/nokora-r.ttf',suwannaphum:'lib/suwannaphum-r.ttf',siemreap:'lib/siemreap.ttf',content:'lib/content-r.ttf',
  playfair:'lib/playfair.ttf',cinzel:'lib/cinzel.ttf',bodoni:'LibreBodoni.ttf',notoserif:'lib/notoserif-r.ttf'};
var LOADED={};function font(k){k=FONTS[k]?k:null;if(!k)return null;var fam='f_'+k;if(!LOADED[k]&&window.FontFace){LOADED[k]=1;try{var ff=new FontFace(fam,'url(/studio/card/fonts/'+FONTS[k]+')');ff.load().then(function(f){document.fonts.add(f)}).catch(function(){})}catch(e){}if(k==='bt'){try{var fb2=new FontFace(fam,'url(/studio/card/fonts/Battambang-Bold.ttf)',{weight:'700'});fb2.load().then(function(f){document.fonts.add(f)}).catch(function(){})}catch(e){}}}return fam}
/* plain fall-back looks for invitations made before styles existed (no drawn ornaments) */
var BASIC={red:{open:'fade',col:{bg:'#4a0a10',cov:'#f3dfae',ink:'#3a1d12',soft:'#6b4a38',acc:'#8f0b16',btn:'#d9b25f',btnInk:'#3a0a0e',card:'rgba(255,250,242,.96)',line:'rgba(160,110,50,.35)'}},
  white:{open:'fade',col:{bg:'#efe6d6',cov:'#6f531c',ink:'#3a2c1d',soft:'#6e5e4a',acc:'#8a6620',btn:'#c9a04f',btnInk:'#2a1a10',card:'rgba(255,253,248,.96)',line:'rgba(160,120,60,.3)'}},
  emerald:{open:'fade',col:{bg:'#0b3a2d',cov:'#f0dca6',ink:'#13251e',soft:'#4a5d55',acc:'#0f4a39',btn:'#d4ad55',btnInk:'#13251e',card:'rgba(250,248,242,.96)',line:'rgba(120,140,110,.35)'}}};
function applyStyle(){var c=S.col||{},r=document.documentElement.style;
  var set=function(k,v){if(v!=null&&v!=='')r.setProperty(k,v)};
  set('--bgc',c.bg);set('--veil',c.veil||'rgba(246,238,222,.84)');set('--cov',c.cov);set('--opc',c.op||c.cov);set('--ink',c.ink);set('--soft',c.soft);set('--acc',c.acc);set('--btn',c.btn);set('--btnInk',c.btnInk);set('--card',c.card);set('--line',c.line);set('--dim',S.dim!=null?S.dim:0);
  var f=S.font||{};set('--tf',font(f.t||'moul')||'Moul');set('--bf',font(f.b||'bt')||'Bt');set('--ef',font(f.e||'playfair')||'Georgia');
  var mt=document.querySelector('meta[name=theme-color]');if(mt&&c.bg)mt.setAttribute('content',c.bg)}
/* ---------- pieces ---------- */
function frame(photo,cls){if(photo&&!cls&&D&&D.covMode==='full')return '<div class="fp full"><img class="phi" alt="" src="'+esc(img(photo,1400))+'"></div>';var fr=S.frame,w=S.win||{x:14,y:12,w:72,h:76};var ph='<div class="ph" style="'+(photo?'background-image:url(\''+esc(img(photo,1200))+'\');':'')+(fr?'left:'+w.x+'%;top:'+w.y+'%;width:'+w.w+'%;height:'+w.h+'%;'+(w.r?'border-radius:'+w.r+'px '+w.r+'px 0 0;':''):'')+'"></div>';
  return '<div class="fp'+(fr?'':' nofr')+(cls?' '+cls:'')+'"'+(fr&&S.ratio?' style="aspect-ratio:'+S.ratio+'"':'')+'>'+ph+(fr?'<img class="fr" alt="" src="'+esc(img(fr,1200))+'" onload="this.parentNode.style.aspectRatio=this.naturalWidth+\'/\'+this.naturalHeight">':'')+'</div>'}
function corners(cls,u){if(!u)return '';u=esc(img(u,600));return ['tl','tr','bl','br'].map(function(p){return '<img class="'+cls+' '+p+'" alt="" src="'+u+'">'}).join('')}
function head(k){var en=t(k+'En');return '<i class="anc" id="s-'+k+'"></i>'+(S.divider?'<img class="dv" alt="" src="'+esc(img(S.divider,800))+'">':'<div class="dvx"><i></i></div>')+'<h2 class="tf">'+esc(t(k))+'</h2>'+(en?'<div class="h2e en">'+esc(en)+'</div>':'')}
function card(inner,id){return '<div class="sec rv"'+(id?' id="'+id+'"':'')+'><div class="cardx'+(S.paper?' pp':'')+'"'+(S.paper?' style="background-image:url(\''+esc(img(S.paper,1200))+'\')"':'')+'>'+corners('co',S.corner)+inner+'</div></div>'}
function amp(lg){return S.amp?'<img class="ampi'+(lg?' lg':'')+'" alt="&amp;" src="'+esc(img(S.amp,300))+'">':(lg?'&amp;':'<span class="en">&amp;</span>')}
/* which programme icon: the one the couple chose, or found from the words (Khmer or English) */
/* programme icons: one shared library for every template (Admin → E-Invitation → Programme icons); a style may swap some icons;
   each line uses the icon the couple chose, or the first icon whose words appear in the line (Khmer or English) */
var PIDEF=[['photo',['ថតរូប','រូបថត','photo']],['toast',['ជល់កែវ','លើកកែវ','toast','champagne','cheers']],['ring',['ចិញ្ចៀន','ring']],['scarf',['ថោង','ស្បៃ','scarf']],['candle',['ពពិល','បង្វិល','candle','popil']],['bochea',['បូជាពាលា','ពាលា','sacred tribute','bochea']],['chomreun',['ចម្រើនព្រះបរិត្ត','បរិត្ត','chanting','chomreun']],['cheav',['ជាវខាន់ស្លា','ខាន់ស្លា','buying the areca','cheav']],['sampeah',['សំពះពេលា','ពេលា','auspicious hour','sampeah']],['pisa',['ពិសាស្លា','betel']],
 ['ancestors',['សែន','ដូនតា','ancestor']],['monk',['សូត្រ','សង្ឃ','មន្ត','monk','bless']],['hair',['កាត់សក់','កាត់សក','hair']],['knot',['ចងដៃ','ផ្ទឹម','hand-tying','hand tying','knot','tying']],['flower',['ផ្កាស្លា','ស្លា','areca']],
 ['procession',['ហែ','កំណោះ','ជំនូន','procession','dowry']],['dinner',['ភោជនាហារ','ពិសា','ជប់លៀង','dinner','banquet','reception','lunch','party']]],PIG=null;
function picLib(){if(S.progIcons===false)return null;var L={},g=PIG||{},sp=S.picons||{};
  PIDEF.forEach(function(d){var o=g[d[0]]||{};if(o.off)return;L[d[0]]={u:sp[d[0]]||o.url||'/i/icons/prog/'+d[0]+'.png',kw:d[1].concat(o.kw||[])}});
  Object.keys(g).forEach(function(k){var o=g[k]||{};if(L[k]||o.off||!o.url)return;L[k]={u:sp[k]||o.url,kw:o.kw||[]}});return L}
function picon(i,L){if(i.icon==='none')return '';if(i.icon&&L[i.icon])return L[i.icon].u;var w=((i.km||'')+' '+(i.en||'')).toLowerCase();var hit=function(x){x=String(x||'').toLowerCase();if(!x)return false;if(/^[a-z]/.test(x)){try{return new RegExp('(^|[^a-z])'+x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).test(w)}catch(e){}}return w.indexOf(x)>=0};
  for(var k in L){if(L[k].kw.some(hit))return L[k].u}return ''}
function photo2(){var ps=D.photos||[];return D.bgPhoto||ps[1]||ps[0]||D.cover||S.bg||''}
function nameBlock(){return S.nameFrame&&!D.nameImg?'<div class="nfr"><img class="nfi" alt="" src="'+esc(img(S.nameFrame,900))+'"><div class="nfn"'+(S.nfIn?' style="inset:'+esc(S.nfIn)+'"':'')+'>'+names()+'</div></div>':names()}
function names(cls){var a=D.names&&D.names.a||{},b=D.names&&D.names.b||{},ns=+D.nameScale||1;
  if(CER()&&!D.nameImg)return '<div class="cvn tf cer'+(cls?' '+cls:'')+'" style="--ns:'+ns+'">'+esc(T(a))+'</div>'+(LG==='km'&&a.en&&a.en!==a.km?'<div class="cve en">'+esc(a.en)+'</div>':'')+(BDAY()&&T(D.age)?'<div class="cva">'+esc(T(D.age))+'</div>':'');
  if(BDAY()&&D.nameImg&&T(D.age))return '<img class="nimg" alt="'+esc(T(a))+'" style="width:'+Math.min(100,Math.round(78*ns))+'%" src="'+esc(img(D.nameImg,1200))+'"><div class="cva">'+esc(T(D.age))+'</div>';
  if(D.nameImg)return '<img class="nimg" alt="'+esc(T(a)+' & '+T(b))+'" style="width:'+Math.min(100,Math.round(78*ns))+'%" src="'+esc(img(D.nameImg,1200))+'">';
  return '<div class="cvn tf fit'+(cls?' '+cls:'')+'" style="--ns:'+ns+'">'+esc(T(a))+' '+amp()+' '+esc(T(b))+'</div>'+(LG==='km'&&(a.en||b.en)?'<div class="cve en">'+esc((a.en||'')+' & '+(b.en||''))+'</div>':'')}
/* ---------- opening screen ---------- */
/* the seal on the doors, with the couple's first letters pressed into it */
function initials(){var n=D.names||{},f=function(o){var v=(o&&(o.en||o.km)||'').trim();return v?v.charAt(0).toUpperCase():''};var a=f(n.a),b=f(n.b);return a&&b?a+'&'+b:(a||b)}
function dseal(){return '<div class="dseal" data-open><img alt="" src="'+esc(img(S.seal,600))+'"><b>'+esc(initials())+'</b></div>'}
function opening(){var o=S.open||'fade',gname=G&&G.name,h='';
  var pane=function(u,cls,sw){return '<div class="'+cls+'"><i style="'+(u?'background-image:url(\''+esc(img(u,1600))+'\')':'background-color:var(--bgc)')+'"></i>'+sway(sw)+'</div>'};
  if(o==='cer'){var at0=+D.at||0;h+=pane(S.bg,'pa')+(S.top?'<img class="otop" alt="" src="'+esc(img(S.top,1200))+'">':'')+(S.bottom?'<img class="obot" alt="" src="'+esc(img(S.bottom,1200))+'">':'')+'<div class="ui">'+(S.orn?'<img class="oorn" alt="" src="'+esc(img(S.orn,300))+'">':'')+'<div class="k1 tf">'+esc(t('wed'))+'</div>'+nameBlock()+(at0?'<div class="odt">'+esc(dLong(at0))+'</div>':'')+(gname?'<div class="to">'+esc(t('invite'))+'</div><div class="gn">'+esc(gname)+'</div>':'')+'<button class="ob" type="button" data-open>'+esc(t('open'))+'</button></div>'}
  else if(o==='photo'){h+=pane(D.cover||(D.photos||[])[0]||S.bg,'pa')+'<div class="ui"><div class="k1 tf">'+esc(t('wed'))+'</div>'+names()+(gname?'<div class="to">'+esc(t('invite'))+'</div><div class="gn">'+esc(gname)+'</div>':'')+'<button class="ob" type="button" data-open>'+esc(t('open'))+'</button></div>'}
  else if(o==='scene'){h+=pane(S.cardBg||S.bg,'pa',(S.sway||{}).bg)+'<div class="ui">'+'<div class="k1 tf">'+esc(t('wed'))+'</div>'+(S.seal?dseal():'')+names()+(gname?'<div class="to">'+esc(t('invite'))+'</div><div class="gn">'+esc(gname)+'</div>':'')+'<button class="ob" type="button" data-open>'+esc(S.seal?t('tapSeal'):t('open'))+'</button></div>'}
  else if(o==='door'||o==='curtain'){h+=pane(S.L||S.bg,'pa')+pane(S.R||S.bg,'pb')+'<div class="line"></div>'+
    '<div class="ui"><div class="plate">'+corners('co',S.corner)+(S.doorSeal&&S.seal?dseal():'')+'<div class="k1 tf">'+esc(t('wed'))+'</div>'+names()+(gname?'<div class="to">'+esc(t('invite'))+'</div><div class="gn">'+esc(gname)+'</div>':'')+'<button class="ob" type="button" data-open>'+esc(S.doorSeal&&S.seal?t('tapSeal'):t('open'))+'</button></div></div>'}
  else{h+=pane(S.bg,'pa')+(o==='seal'?pane(S.bg,'pb'):'')+'<div class="line"></div>'+
    '<div class="ui">'+corners('cvc',S.corner)+'<div class="k1 tf">'+esc(t('wed'))+'</div>'+(LG==='km'?'<div class="k1e en">'+esc(t('wedEn'))+'</div>':'')+
     (o==='seal'?(S.seal?'<img class="seal" alt="" data-open src="'+esc(img(S.seal,600))+'">':''):'<div style="margin:16px 0 6px">'+frame(D.cover,'sm')+'</div>')+
     names()+(gname?'<div class="to">'+esc(t('invite'))+'</div><div class="gn">'+esc(gname)+'</div>':'')+
     '<button class="ob" type="button" data-open>'+esc(o==='seal'&&S.seal?t('tapSeal'):t('open'))+'</button></div>'}
  return '<div id="op" class="o-'+esc(o)+(S.plate==='clear'?' clr':'')+'">'+h+'</div>'}
/* ---------- page ---------- */
/* every invitation link stays open until 6 months after the wedding day (or 6 months after it was made, if there is no date) */
function linkOver(){if(MODE!=='live'||!D||QS.has('demo')||QS.has('style'))return false;var base=+D.at||+D.created||0;return !!base&&Date.now()>base+183*864e5}
function render(){document.documentElement.lang=LG;if(linkOver()){var na=D.names||{};$('#app').innerHTML='<div class="msg">'+esc(T(na.a))+(na.b?' &amp; '+esc(T(na.b)):'')+'<br><br>'+esc('សំបុត្រអញ្ជើញនេះបានបញ្ចប់ហើយ។ សូមអរគុណ។')+'<br>'+esc('This invitation has ended. Thank you.')+'<br><br><a href="https://kongthean.com/e-invitation/">Thean E-Invitation</a></div>';document.body.classList.remove('locked');return}if(D&&D.free){D.music='';if(D.photos&&D.photos.length>3)D.photos=D.photos.slice(0,3)}var x=D,ga=x.names&&x.names.a||{},gb=x.names&&x.names.b||{},at=+x.at||0,p=at?dParts(at):null,gname=G&&G.name;
  var bgl=$('#bgl');if(!bgl){bgl=document.createElement('div');bgl.id='bgl';document.body.insertBefore(bgl,document.body.firstChild)}var pbg=S.photoBg?photo2():S.bg;bgl.classList.toggle('pveil',!!S.photoBg);bgl.style.backgroundImage=pbg?'url("'+img(pbg,1600)+'")':'none';bgl.innerHTML=!S.photoBg&&S.bg?sway((S.sway||{}).bg):'';curtain();
  var h=OPENED?'':opening();
  h+='<div id="pg"><section class="hero'+(S.heroCard?' hc':'')+'"><div class="k1 tf">'+esc(t('wed'))+'</div>'+(LG==='km'?'<div class="k1e en">'+esc(t('wedEn'))+'</div>':'')+(S.noCover||(CER()&&!x.cover)?'':'<div style="margin-top:14px;width:100%">'+frame(x.cover)+'</div>')+'<div class="hn">'+nameBlock()+(at?'<div class="dt">'+esc(dLong(at))+'</div>':'')+'</div><div class="scroll"></div></section>';
  h+=card(head('invite')+(gname?'<div class="gname">'+esc(gname)+'</div>':'')+'<div class="p">'+esc(T(x.text)||(CER()?(BDAY()?DEFB:DEFC):DEF)[LG])+'</div>'+
   (CER()?(T(x.parents&&x.parents.a)?'<div class="host"><b>'+esc(t('host'))+'</b><div class="tf">'+esc(T(x.parents.a))+'</div></div>':''):'<div class="couple"><div class="c"><b>'+esc(t('groom'))+'</b><div class="tf">'+esc(T(ga))+'</div></div><div class="amp en">'+amp(1)+'</div><div class="c"><b>'+esc(t('bride'))+'</b><div class="tf">'+esc(T(gb))+'</div></div></div>'+
   ((x.parents&&(T(x.parents.a)||T(x.parents.b)))?'<div class="par"><div><b>'+esc(t('gside'))+'</b>'+esc(T(x.parents.a))+'</div><div><b>'+esc(t('bside'))+'</b>'+esc(T(x.parents.b))+'</div></div>':'')));
  if(at)h+=card(head('save')+'<div class="date"><div class="d1">'+esc(LG==='km'?'ថ្ងៃ'+DAYS[p.w]:new Date(at).toLocaleDateString('en-GB',{weekday:'long'}))+'</div><div class="d2 tf">'+esc(LG==='km'?km(p.d)+' '+MON[p.m]+' '+km(p.y):new Date(at).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}))+'</div><div class="d3">'+esc(tm(p.h,p.mi))+'</div></div><div class="cd" data-cd></div>');
  var pr=(x.prog||[]).filter(function(i){return i&&(i.t||T(i))});
  var PI=picLib();
  if(pr.length)h+=card(head('prog')+'<div class="prog'+(PI?' pb pi':S.bullet?' pb':'')+(S.progAlt?' alt':'')+'">'+pr.map(function(i){var pu=PI?picon(i,PI):'';return '<div class="it'+(PI&&!pu?' nb':'')+'">'+(pu?'<img class="bu" alt="" src="'+esc(img(pu,160))+'">':!PI&&S.bullet?'<img class="bu" alt="" src="'+esc(img(S.bullet,120))+'">':'')+'<div class="tm">'+esc(LG==='km'?km(i.t||''):i.t||'')+'</div><div class="tx">'+esc(T(i))+'</div></div>'}).join('')+'</div>');
  var v=x.venue||{};if(T(v.name)||v.addr||v.map){var q=v.addr||T(v.name);h+=card(head('venue')+'<div class="p" style="color:var(--ink);font-weight:700">'+esc(T(v.name))+'</div>'+(v.addr?'<div class="p">'+esc(v.addr)+'</div>':'')+
    (q&&MODE==='live'?'<div class="map"><iframe loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q='+encodeURIComponent(q)+'&z=15&output=embed" title="Map"></iframe></div>':'')+
    '<div class="btns"><a class="b2" target="_blank" rel="noopener" href="'+esc(v.map||('https://maps.google.com/?q='+encodeURIComponent(q)))+'">'+ic('pin')+esc(t('map'))+'</a>'+(at?'<button class="b2" type="button" data-cal>'+ic('cal')+esc(t('cal'))+'</button>':'')+'</div>')}
  var ph=(x.photos||[]).filter(Boolean);if(ph.length)h+=card(head('gal')+'<div class="gal">'+ph.slice(0,12).map(function(u){return '<img loading="lazy" alt="" src="'+esc(img(u,900))+'" data-big="'+esc(img(u,2000))+'">'}).join('')+'</div>');
  var ended=at&&Date.now()>at+864e5;
  if(!ended&&x.rsvp!==false)h+=card(head('rsvp')+'<div class="box" data-rsvp></div>','rsvp');
  if(ended)h+=card('<div class="p" style="color:var(--acc)">'+esc(t('ended'))+'</div>');
  h+=card(head('wish')+'<div class="box"><label class="f" '+(gname?'hidden':'')+'>'+esc(t('name'))+'<input data-wn maxlength="40" value="'+esc(gname||'')+'"></label><label class="f">'+esc(t('wish'))+'<textarea data-wt rows="3" maxlength="300" placeholder="'+esc(t('wishPh'))+'"></textarea></label><div style="text-align:center;margin-top:12px"><button class="b1" type="button" data-ws>'+esc(t('wishSend'))+'</button></div></div><div class="ws" data-wl></div>');
  var gf=x.gift||{};if(gf.qr)h+=card(head('gift')+'<div class="gift"><div class="p">'+esc(T(gf.note)||t('giftT'))+'</div><img alt="KHQR" src="'+esc(img(gf.qr,800))+'">'+(gf.name?'<div style="font-weight:700">'+esc(gf.name)+'</div>':'')+'</div>');
  h+='<footer class="foot"><h3 class="tf">'+esc(T(x.thanks)||t('foot'))+'</h3><div class="tf" style="font-size:18px">'+esc(ttl())+'</div><small><a href="https://kongthean.com/e-invitation/" target="_blank" rel="noopener">'+esc(t('made'))+'</a></small></footer></div>';
  if(S.nav)h+='<nav class="bnav">'+[['save','cal'],['venue','pin'],['gal','pic'],['wish','msg']].map(function(q){return '<button type="button" data-go="'+q[0]+'" aria-label="'+esc(t(q[0]))+'">'+ic(q[1])+'</button>'}).join('')+'</nav>';
  h+='<div class="fl'+(S.nav?' up':'')+'">'+(MODE!=='live'?'<button type="button" data-replay aria-label="Replay">'+ic('replay')+'</button>':'')+(x.music?'<button type="button" data-mu aria-label="Music">'+ic('music')+'</button>':'')+'<button type="button" class="lg" data-lg>'+esc(t('lang'))+'</button></div>'+(MODE!=='live'?'<div class="demo">'+esc(t('demo'))+'</div>':'');
  $('#app').innerHTML=h;
  document.body.classList.toggle('locked',!OPENED);
  drawRsvp();drawWishes();cd();reveal();fitNames();fitSway();if(OPENED&&!$('#sc'))curtainDown();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitNames);setTimeout(fitNames,1200);
  if(AUD&&$('[data-mu]'))$('[data-mu]').classList.toggle('spin',!AUD.paused);
}
function petals(){if(!window.Petals)return;if(PT)PT.stop();if(PCV)PCV.remove();if(S.petals===false&&!(S.butterflies||[]).length&&!S.glow){PT=null;return}PCV=document.createElement('canvas');PCV.className='pt'+(S.fxBack?' back':'');document.body.appendChild(PCV);
  var fl=(S.flowers||[]).filter(Boolean).map(function(u){return img(u,160)}),dens=S.fn||1;
  PT=Petals(PCV,{n:S.noFall?0:Math.max(2,Math.round(innerWidth*innerHeight/(fl.length?34000:26000)*dens)),ng:S.gn||3,imgs:fl,size:S.fs||1,flyers:(S.butterflies||[]).filter(Boolean).map(function(u){return img(u,160)}),nf:S.bn||4,glow:S.glow?img(S.glow,200):null,kinds:S.petalKind==='gold'?[['#fff8e1','#f3d27a','#c99a2e'],['#fffaf2','#f8e6c8','#e0b872']]:null})}
/* couple names stay on one line: shrink the text until it fits */
function fitNames(){document.querySelectorAll('.cvn.fit').forEach(function(el){el.style.fontSize='';var fs=parseFloat(getComputedStyle(el).fontSize)||24,n=0;while(el.scrollWidth>el.clientWidth+1&&fs>12&&n++<60){fs-=1;el.style.fontSize=fs+'px'}})}
addEventListener('resize',function(){clearTimeout(window._fnT);window._fnT=setTimeout(fitNames,150)});
var OPENED=false;
/* hanging flowers that sway gently: a see-through picture laid over a 1080x1920 background, placed the same way as background-size:cover */
function sway(u){return u?'<span class="sway"><img alt="" src="'+esc(img(u,1600))+'"></span>':''}
function fitSway(){[].forEach.call(document.querySelectorAll('.sway'),function(e){var p=e.parentNode,w=p.clientWidth,h=p.clientHeight,k=Math.max(w/1080,h/1920);if(!w||!h)return;e.style.width=Math.ceil(1080*k)+'px';e.style.height=Math.ceil(1920*k)+'px'})}
addEventListener('resize',function(){clearTimeout(window._swT);window._swT=setTimeout(fitSway,120)});
/* a velvet curtain that drops in at the top of the screen and stays while guests scroll */
function curtain(){var c=$('#curt');if(!S.curtain){if(c)c.remove();return}if(!c){c=document.createElement('img');c.id='curt';c.alt='';document.body.appendChild(c)}var u=img(S.curtain,1200);if(c.getAttribute('src')!==u)c.src=u}
function curtainDown(){var c=$('#curt');if(c)setTimeout(function(){c.classList.add('down')},60)}
addEventListener('scroll',function(){var c=$('#curt');if(c)c.classList.toggle('up',scrollY>60)},{passive:true});
/* "The Wedding Of" writes itself letter by letter, then the crest with the couple's letters, their names and the date */
function sceneType(){var sc=S.scene||{},n=D.names||{},a=(n.a&&(n.a.en||n.a.km))||'',b=(n.b&&(n.b.en||n.b.km))||'',at=+D.at||0,TX=sc.text||'The Wedding Of',el=document.createElement('div');el.id='sc';el.className='sty';
  var M=['January','February','March','April','May','June','July','August','September','October','November','December'],dd=at?new Date(at):null;
  el.innerHTML='<i class="sbg" style="background-image:url(\''+esc(img(sc.bg||S.bg,1600))+'\')"></i>'+(S.corner?['tl','tr','bl','br'].map(function(k){return '<img class="scr '+k+'" alt="" src="'+esc(img(S.corner,520))+'">'}).join(''):'')+
   '<div class="tbox"><div class="twr"><span data-tw></span><i class="car"></i></div>'+(D.nameImg?'<div class="tcr ni"><img alt="" src="'+esc(img(D.nameImg,800))+'"></div>':S.seal?'<div class="tcr"><img alt="" src="'+esc(img(S.seal,600))+'"><b>'+esc(initials())+'</b></div>':'')+
   '<div class="tnm">'+esc(a)+(a&&b?' <em>&amp;</em> ':'')+esc(b)+'</div><div class="tsd">Save the Date</div>'+(dd?'<div class="tdt">'+dd.getDate()+' . '+M[dd.getMonth()]+' . '+dd.getFullYear()+'</div>':'')+'</div>';
  document.body.appendChild(el);requestAnimationFrame(function(){requestAnimationFrame(function(){el.classList.add('on')})});
  var sp=el.querySelector('[data-tw]'),i=0,TT=[],done=false;
  TT.push(setTimeout(function step(){if(done)return;sp.textContent=TX.slice(0,++i);if(i<TX.length)TT.push(setTimeout(step,95));else el.classList.add('typed')},800));
  var end=function(){if(done)return;done=true;TT.forEach(clearTimeout);el.classList.add('out');curtainDown();setTimeout(function(){el.remove()},900);if(PT&&!S.noFall)PT.burst(Math.max(4,Math.round(26*(S.fn||1))))};
  TT.push(setTimeout(end,sc.hold||(800+TX.length*95+4600)));el.addEventListener('click',end)}
/* photo story: the second photo fills the screen and slowly zooms, the title and date appear, then a soft veil covers it and the page shows */
function scenePhoto(){var sc=S.scene||{},at=+D.at||0,el=document.createElement('div');el.id='sc';el.className='sph';
  el.innerHTML='<i class="sbg" style="background-image:url(\''+esc(img(photo2(),1600))+'\')"></i><i class="sgr"></i><div class="ptx"><div class="k1 tf">'+esc(t('wed'))+'</div>'+(at?'<div class="pdt">'+esc(dLong(at))+'</div>':'')+'</div><i class="sveil"></i>';
  document.body.appendChild(el);requestAnimationFrame(function(){requestAnimationFrame(function(){el.classList.add('on')})});
  var done=false,T1=setTimeout(function(){el.classList.add('veil')},sc.hold||4600),T2=setTimeout(function(){end()},(sc.hold||4600)+1400),
   end=function(){if(done)return;done=true;clearTimeout(T1);clearTimeout(T2);el.classList.add('veil','out');curtainDown();setTimeout(function(){el.remove()},900);if(PT&&!S.noFall)PT.burst(Math.max(4,Math.round(26*(S.fn||1))))};
  el.addEventListener('click',end)}
function scene(){var sc=S.scene||{};if(S.open==='photo'){scenePhoto();return}if(sc.kind==='type'){sceneType();return}var n=D.names||{},a=(n.a&&(n.a.en||n.a.km))||'',b=(n.b&&(n.b.en||n.b.km))||'',at=+D.at||0,fl=(S.butterflies||[]).slice(0,2);
  var el=document.createElement('div');el.id='sc';
  el.innerHTML='<div class="scam"><i class="sbg" style="background-image:url(\''+esc(img(sc.bg||S.bg,1600))+'\')"></i>'+(sc.bottom?'<img class="sbt" alt="" src="'+esc(img(sc.bottom,1400))+'">':'')+sway((S.sway||{}).scene)+'</div><i class="smist"></i>'+
   fl.map(function(u,k){return '<img class="sfly f'+k+'" alt="" src="'+esc(img(u,240))+'">'}).join('')+
   '<div class="stx"'+(sc.ty!=null?' style="top:'+(+sc.ty)+'%"':'')+'><div class="sst">SAVE THE DATE</div>'+(at?'<div class="sdt">'+esc(new Date(at).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}).toUpperCase())+'</div>':'')+'<div class="snm">'+esc(a)+(a&&b?'<em>&amp;</em>':'')+esc(b)+'</div></div>'+
   '<i class="sfr" style="background-image:url(\''+esc(img(S.bg,1600))+'\')">'+sway((S.sway||{}).bg)+'</i>';
  document.body.appendChild(el);fitSway();requestAnimationFrame(function(){requestAnimationFrame(function(){el.classList.add('on')})});
  var T1=setTimeout(function(){el.classList.add('thru')},(sc.hold||5000)),done=false,end=function(){if(done)return;done=true;clearTimeout(T1);clearTimeout(T2);el.classList.add('out');curtainDown();setTimeout(function(){el.remove()},900);if(PT&&!S.noFall)PT.burst(Math.max(4,Math.round(26*(S.fn||1))))},
   T2=setTimeout(end,(sc.hold||5000)+1700);
  el.addEventListener('click',end)}
function openIt(){var op=$('#op');if(!op||op.classList.contains('open'))return;op.classList.add('open');OPENED=true;
  if(S.open==='scene'||S.open==='photo'){if(D.music){try{AUD=AUD||new Audio(D.music);AUD.loop=true;AUD.volume=.85;AUD.play().then(function(){var b=$('[data-mu]');if(b)b.classList.add('spin')}).catch(function(){})}catch(e){}}
    scene();op.style.transition='opacity .8s';op.style.opacity='0';setTimeout(function(){document.body.classList.remove('locked');op.remove()},850);countView();return}
  if(D.music){try{AUD=AUD||new Audio(D.music);AUD.loop=true;AUD.volume=.85;AUD.play().then(function(){var b=$('[data-mu]');if(b)b.classList.add('spin')}).catch(function(){})}catch(e){}}
  setTimeout(function(){if(PT&&!S.noFall)PT.burst(Math.max(4,Math.round(26*(S.fn||1))))},700);curtainDown();
  setTimeout(function(){document.body.classList.remove('locked');op.style.transition='opacity .8s';op.style.opacity='0';setTimeout(function(){op.remove()},800)},3100);
  countView();
  if(MODE==='live'&&G&&!G.seen&&GID)db().then(function(F){return F.me().then(function(){return F.set('inv/guests/'+SLUG+'/'+GID+'/seen',F.TS)})}).catch(function(){})}
/* general link: count each phone once (no name), so the couple sees about how many phones opened it */
function countView(){if(MODE==='live'&&!GID&&D&&!D.free){var vk='iv-v-'+SLUG,vs=null;try{vs=localStorage.getItem(vk)}catch(e){}if(!vs)db().then(function(F){return F.me().then(function(u){return F.set('inv/views/'+SLUG+'/'+u.uid,F.TS)})}).then(function(){try{localStorage.setItem(vk,'1')}catch(e){}}).catch(function(){})}}
function cd(){var b=$('[data-cd]');if(!b||!D.at)return;var ms=Math.max(0,D.at-Date.now()),a=[Math.floor(ms/864e5),Math.floor(ms%864e5/36e5),Math.floor(ms%36e5/6e4),Math.floor(ms%6e4/1e3)];
  b.innerHTML=[['days',a[0]],['hours',a[1]],['mins',a[2]],['secs',a[3]]].map(function(z){return '<div><b>'+N(('0'+z[1]).slice(-2))+'</b><small>'+esc(t(z[0]))+'</small></div>'}).join('')}
setInterval(cd,1000);
function reveal(){var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08}):null;
  document.querySelectorAll('.rv').forEach(function(el){if(io)io.observe(el);else el.classList.add('in')})}
var RS={go:true,n:1,edit:false};
function drawRsvp(){var b=$('[data-rsvp]');if(!b)return;var r=G&&G.rsvp;
  if(r&&!RS.edit){b.innerHTML='<div class="done">'+esc(t('thanks'))+'<br><b>'+esc(r.go?t('yes')+' · '+N(r.n||1)+(LG==='km'?' នាក់':''):t('no'))+'</b></div><div style="text-align:center;margin-top:10px"><button class="b2" type="button" data-rch>'+esc(t('change'))+'</button></div>';return}
  if(r){RS.go=!!r.go;RS.n=r.n||1}
  b.innerHTML=(G?'':'<label class="f">'+esc(t('name'))+'<input data-rn maxlength="40"></label>')+'<div class="yn" style="margin-top:'+(G?0:12)+'px"><button type="button" data-go="1" class="'+(RS.go?'on':'')+'">'+esc(t('yes'))+'</button><button type="button" data-go="0" class="'+(!RS.go?'on':'')+'">'+esc(t('no'))+'</button></div>'+
   (RS.go?'<div class="f">'+esc(t('ppl'))+'<div class="cnt"><button type="button" data-n="-1">−</button><b>'+N(RS.n)+'</b><button type="button" data-n="1">+</button></div></div>':'')+
   '<div style="text-align:center;margin-top:14px"><button class="b1" type="button" data-rs>'+esc(t('send'))+'</button></div><p class="f" data-rerr style="color:#c62828;text-align:center"></p>'}
function drawWishes(){var b=$('[data-wl]');if(!b)return;var L2=WL.slice().sort(function(a,c){return (c.at||0)-(a.at||0)});
  b.innerHTML=L2.length?L2.slice(0,150).map(function(w){return '<div class="w"><i>'+esc((w.name||'?').charAt(0).toUpperCase())+'</i><div><b>'+esc(w.name||'')+'</b>'+esc(w.text||'')+'</div></div>'}).join(''):'<div class="p" style="text-align:center">'+esc(t('noWish'))+'</div>'}
var WL=[];
function db(){return new Promise(function(r){(function w(){window.INVDB?r(window.INVDB()):setTimeout(w,30)})()})}
function ics(){var x=D,s=new Date(x.at),e=new Date(+x.at+4*36e5),f=function(d){return d.toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'')};var ti=ttl()+(CER()?'':' · '+t('wed')),loc=(T(x.venue&&x.venue.name)||'')+(x.venue&&x.venue.addr?', '+x.venue.addr:'');
  if(/Android|CrOS/i.test(navigator.userAgent)){window.open('https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(ti)+'&dates='+f(s)+'/'+f(e)+'&location='+encodeURIComponent(loc)+'&details='+encodeURIComponent(location.href),'_blank');return}
  var c=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Thean//Invitation//EN','BEGIN:VEVENT','UID:'+SLUG+'@kongthean.com','DTSTAMP:'+f(new Date()),'DTSTART:'+f(s),'DTEND:'+f(e),'SUMMARY:'+ti,'LOCATION:'+loc,'URL:'+location.href,'BEGIN:VALARM','TRIGGER:-P1D','ACTION:DISPLAY','DESCRIPTION:'+ti,'END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
  var u=URL.createObjectURL(new Blob([c],{type:'text/calendar'})),a=document.createElement('a');a.href=u;a.download='invitation.ics';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(u);a.remove()},1500)}
document.addEventListener('click',function(e){var b=e.target.closest('button,img[data-big],img[data-open],.dseal,.lb');if(!b)return;
  if(b.hasAttribute('data-open')){openIt();return}
  if(b.dataset.go){var a=document.getElementById('s-'+b.dataset.go)||document.getElementById('s-prog');if(a)a.closest('.sec').scrollIntoView({behavior:'smooth',block:'start'});return}
  if(b.classList.contains('lb')){b.remove();return}
  if(b.hasAttribute('data-big')){var l=document.createElement('div');l.className='lb';l.innerHTML='<img alt="" src="'+esc(b.getAttribute('data-big'))+'">';document.body.appendChild(l);return}
  if(b.hasAttribute('data-replay')){OPENED=false;if(AUD){AUD.pause()}scrollTo(0,0);render();return}
  if(b.hasAttribute('data-mu')){if(!AUD){AUD=new Audio(D.music);AUD.loop=true}if(AUD.paused){AUD.play().catch(function(){});b.classList.add('spin');b.innerHTML=ic('music')}else{AUD.pause();b.classList.remove('spin');b.innerHTML=ic('mute')}return}
  if(b.hasAttribute('data-lg')){LG=LG==='km'?'en':'km';try{localStorage.setItem('inv-lang',LG)}catch(x){}var y=scrollY;render();scrollTo(0,y);return}
  if(b.hasAttribute('data-cal')){ics();return}
  if(b.hasAttribute('data-rch')){RS.edit=true;drawRsvp();return}
  if(b.dataset.go!=null){RS.go=b.dataset.go==='1';drawRsvp();return}
  if(b.dataset.n){RS.n=Math.max(1,Math.min(20,RS.n+(+b.dataset.n)));drawRsvp();return}
  if(b.hasAttribute('data-rs')){if(MODE!=='live'){G=G||{name:'Guest'};G.rsvp={go:RS.go,n:RS.go?RS.n:0};RS.edit=false;drawRsvp();return}
    var nm=G?G.name:(($('[data-rn]')||{}).value||'').trim();if(!nm){$('[data-rn]').focus();return}b.disabled=true;var v={go:RS.go,n:RS.go?RS.n:0,at:0};
    db().then(function(F){return F.me().then(function(u){v.at=F.TS;if(G&&GID)return F.set('inv/guests/'+SLUG+'/'+GID+'/rsvp',v).then(function(){G.rsvp={go:v.go,n:v.n}});return F.push('inv/open/'+SLUG,{name:nm.slice(0,40),go:v.go,n:v.n,at:F.TS,uid:u.uid}).then(function(){G={name:nm,rsvp:{go:v.go,n:v.n},anon:true}})})}).then(function(){RS.edit=false;drawRsvp()}).catch(function(){b.disabled=false;var er=$('[data-rerr]');if(er)er.textContent=t('err')});return}
  if(b.hasAttribute('data-ws')){var wn=($('[data-wn]').value||'').trim(),wt=($('[data-wt]').value||'').trim();if(!wn){$('[data-wn]').closest('label').hidden=false;$('[data-wn]').focus();return}if(!wt){$('[data-wt]').focus();return}
    if(MODE!=='live'){WL.push({name:wn,text:wt,at:Date.now()});$('[data-wt]').value='';drawWishes();return}b.disabled=true;
    db().then(function(F){return F.me().then(function(u){return F.push('inv/wishes/'+SLUG,{name:wn.slice(0,40),text:wt.slice(0,300),at:F.TS,uid:u.uid})})}).then(function(){$('[data-wt]').value='';b.disabled=false}).catch(function(){b.disabled=false;alert(t('err'))});return}
});
/* ---------- start ---------- */
var QS=new URLSearchParams(location.search);
function parse(){var q=decodeURIComponent(location.search.slice(1)).split('&')[0],m;if(q&&q.indexOf('=')<0){m=q.split('/')}else{m=[QS.get('s')||'',QS.get('g')||'']}
  if(!m[0]&&!QS.has('style')&&!QS.has('demo')){var p=location.pathname.replace(/^\/+i\/?/,'').split('/');m=p}SLUG=(m[0]||'').replace(/[^\w-]/g,'').slice(0,60);GID=(m[1]||'').replace(/[^\w-]/g,'').slice(0,40)}
function sample(photo){var at=new Date();at.setDate(at.getDate()+45);at.setHours(7,0,0,0);
  if(BDAY())return {names:{a:{km:'សុខា',en:'Sokha'},b:{km:'',en:''}},age:{km:'ខួបកំណើតគម្រប់ ១ ឆ្នាំ',en:'1st Birthday'},parents:{a:{km:'លោក ចាន់ វិបុល\nលោកស្រី លី សុភា'}},at:+at,
    venue:{name:{km:'ភោជនីយដ្ឋាន ម្លប់ស្វាយ',en:'Mlob Svay Restaurant'},addr:'Phnom Penh, Cambodia'},prog:[{t:'17:00',km:'ស្វាគមន៍ភ្ញៀវ',en:'Welcome guests'},{t:'18:00',km:'ច្រៀងជូនពរ និងកាត់នំខួបកំណើត',en:'Birthday song and cake cutting'},{t:'18:30',km:'អញ្ជើញពិសាអាហារ',en:'Dinner'},{t:'19:30',km:'ល្បែងកម្សាន្ត និងថតរូបអនុស្សាវរីយ៍',en:'Games and photos'}],
    cover:S.sample||'',photos:S.sample?[S.sample]:[],rsvp:true};
  if(CER())return {names:{a:{km:'បុណ្យឡើងផ្ទះថ្មី',en:'New House Blessing Ceremony'},b:{km:'',en:''}},parents:{a:{km:'លោក សុខ ចាន់ណា\nលោកស្រី មាស សុភា និងកូនចៅ'}},at:+at,
    venue:{name:{km:'គេហដ្ឋានថ្មី ភូមិត្រពាំងរពៅ',en:'Our new home, Trapeang Ropov village'},addr:'Kampot, Cambodia'},prog:[{t:'06:30',km:'និមន្តព្រះសង្ឃ',en:'Inviting the monks'},{t:'07:00',km:'សូត្រមន្តចម្រើនព្រះបរិត្ត',en:'Monks chanting'},{t:'10:30',km:'ប្រគេនចង្ហាន់ព្រះសង្ឃ',en:'Offering food to the monks'},{t:'11:00',km:'បង្សុកូល និងប្រោះព្រំទឹកមន្ត',en:'Bangskol and holy water blessing'},{t:'11:30',km:'អញ្ជើញភ្ញៀវពិសាអាហារ',en:'Lunch for guests'}],
    cover:S.sample||'',photos:S.sample?[S.sample]:[],rsvp:true};
  return {names:{a:{km:'ដារ៉ា',en:'Dara'},b:{km:'សុភា',en:'Sophea'}},parents:{a:{km:'លោក សុខ ចាន់\nលោកស្រី ម៉ៅ ស្រីនី'},b:{km:'លោក ហេង រតនា\nលោកស្រី លី សុផល'}},at:+at,
    venue:{name:{km:'សណ្ឋាគារ សុខា ភ្នំពេញ',en:'Sokha Phnom Penh Hotel'},addr:'Sokha Phnom Penh Hotel'},prog:[{t:'07:00',km:'ពិធីហែជំនូន',en:'Procession'},{t:'09:00',km:'ពិធីកាត់សក់',en:'Hair cutting ceremony'},{t:'10:30',km:'ពិធីសំពះផ្ទឹម និងចងដៃ',en:'Knot tying ceremony'},{t:'17:00',km:'អញ្ជើញពិសាភោជនាហារ',en:'Reception dinner'}],
    cover:photo||'',photos:photo?[photo]:[],rsvp:true}}
function go(){if(PIG===null){var once=false,fin=function(v){if(once)return;once=true;PIG=v||{};go()};setTimeout(function(){fin({})},2500);db().then(function(F){return F.get('settings/public/progIcons')}).then(fin,function(){fin({})});return}
  LG=D.lang==='en'?'en':'km';try{var sv=localStorage.getItem('inv-lang');if(sv)LG=sv}catch(e){}
  applyStyle();document.title=ttl()+(CER()?'':' · '+t('wed'));render();petals()}
function fail(){$('#app').innerHTML='<div class="msg">'+esc(L.km.na)+'<br>'+esc(L.en.na)+'</div>';document.body.classList.remove('locked')}
parse();
if(QS.has('demo')||QS.has('style')){MODE='demo';G={name:'លោក ចាន់ វិបុល និងភរិយា'};
  /* Admin and Card Studio send the style to preview with postMessage, or ?style=ID loads a saved style */
  addEventListener('message',function(e){if(e.origin!==location.origin||!e.data||!e.data.invStyle)return;S=e.data.invStyle;D=Object.assign(sample(e.data.sample||S.sample||''),e.data.invData||{});OPENED=!!e.data.opened;if(AUD)AUD.pause();go()});
  if(QS.get('style'))db().then(function(F){return Promise.all([F.get('settings/public/invStyles/'+QS.get('style').replace(/[^\w-]/g,'')),F.get('settings/public/invSample').catch(function(){return null})])}).then(function(a){if(!a[0]){fail();return}S=a[0];D=sample(S.sample||a[1]||'');OPENED=QS.get('opened')==='1';go()}).catch(fail);
  else if(window.parent!==window)window.parent.postMessage({invReady:1},location.origin)}
else if(!SLUG)fail();
else db().then(function(F){return Promise.all([F.get('inv/pub/'+SLUG),GID?F.get('inv/guests/'+SLUG+'/'+GID).catch(function(){return null}):null]).then(function(a){
  D=a[0];G=a[1];if(!D||D.on===false){fail();return}
  return (D.style?F.get('settings/public/invStyles/'+D.style).catch(function(){return null}):Promise.resolve(null)).then(function(st){
    S=st||BASIC[D.theme]||BASIC.red;go();
    F.on('inv/wishes/'+SLUG,function(v){WL=v?Object.keys(v).map(function(k){return v[k]}):[];drawWishes()})})})}).catch(fail);
})();
