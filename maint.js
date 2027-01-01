/* Thean maintenance screen for simple pages (THEAN MAP, Payment, Digital Gift screen).
   Turned on/off in Admin. Reads settings/public/<app>Maint from the database (public read).
   Use: <script src="/maint.js" data-app="map" data-en="THEAN MAP" data-km="ផែនទីធាន" [data-key="mt-key-name"]></script>
   The team opens the page during maintenance with the Team link (?team=...). */
(function () {
  var me = document.currentScript; if (!me) return;
  var APP = me.getAttribute('data-app'); if (!APP) return;
  var NEN = me.getAttribute('data-en') || 'this service', NKM = me.getAttribute('data-km') || NEN;
  var KEYN = me.getAttribute('data-key') || ('mt-' + APP);
  var DB = 'https://thean-12952-default-rtdb.asia-southeast1.firebasedatabase.app';
  var MT = null, LINKS = null, KH = null, LG = null;
  try { LG = localStorage.getItem('cs-lang') || localStorage.getItem('pay-lang') || localStorage.getItem('map-lang'); } catch (e) {}
  if (LG !== 'en' && LG !== 'km') LG = 'km';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function hash(k) { return crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(k))).then(function (h) { return [].map.call(new Uint8Array(h), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }); }
  try {
    var q = new URLSearchParams(location.search), k = q.get('team');
    if (k) { sessionStorage.setItem(KEYN, k.slice(0, 64)); q.delete('team'); history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash); }
    var kk = sessionStorage.getItem(KEYN);
    if (kk && window.crypto && crypto.subtle) hash(kk).then(function (h) { KH = h; draw(); });
  } catch (e) {}
  function link(k, v) { v = String(v || '').trim(); if (k === 'email') return 'mailto:' + v; if (k === 'phone') return 'tel:' + v.replace(/[^\d+]/g, ''); if (k === 'telegram') return /^https?:/.test(v) ? v : 'https://t.me/' + v.replace(/^@/, ''); if (k === 'messenger') return /^https?:/.test(v) ? v : 'https://m.me/' + v; return v; }
  var css = '#thmt{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:20px;background:rgba(14,22,20,.92);font-family:"Kantumruy Pro",system-ui,sans-serif;color:#1c1c1c}' +
    '#thmt .c{background:#fff;border-radius:22px;max-width:440px;width:100%;padding:28px 24px;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.35)}' +
    '#thmt img{width:64px;height:64px;border-radius:16px;margin:0 auto 10px;display:block}#thmt h1{font-size:1.35rem;margin:6px 0 8px;line-height:1.5}' +
    '#thmt p{margin:0 0 10px;color:#555;line-height:1.7;white-space:pre-line}#thmt .b{font-weight:700;color:#1c1c1c}' +
    '#thmt .l{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:12px}#thmt a{display:inline-block;padding:9px 16px;border-radius:999px;background:#163023;color:#fff;text-decoration:none;font-weight:600;font-size:.92rem}' +
    '#thmt a.ch{background:#f3b11c;color:#163023;font-size:1rem;padding:11px 22px}' +
    '#thmt .g{display:flex;gap:6px;justify-content:center;margin-top:14px}#thmt button{border:1px solid #ccc;background:#fff;border-radius:999px;padding:5px 12px;font:inherit;cursor:pointer}#thmt button.on{background:#163023;color:#fff;border-color:#163023}';
  function draw() {
    var ov = document.getElementById('thmt');
    var on = !!(MT && MT.on) && !(KH && MT.keyHash && KH === MT.keyHash);
    if (!on) { if (ov) ov.remove(); document.documentElement.style.overflow = ''; return; }
    if (!document.body) { document.addEventListener('DOMContentLoaded', draw); return; }
    if (!ov) {
      if (!document.getElementById('thmtcss')) { var st = document.createElement('style'); st.id = 'thmtcss'; st.textContent = css; document.head.appendChild(st); }
      ov = document.createElement('div'); ov.id = 'thmt'; ov.setAttribute('role', 'dialog'); document.body.appendChild(ov);
    }
    document.documentElement.style.overflow = 'hidden';
    var km = LG === 'km', x = function (e, k) { return (km ? (k || e) : (e || k)) || ''; };
    var name = km ? NKM : NEN;
    var title = x(MT.titleEn, MT.titleKm) || (km ? 'កំពុងថែទាំប្រព័ន្ធ' : 'We are improving ' + name);
    var msg = x(MT.en, MT.km) || (km ? 'សូមអភ័យទោស ' + name + ' កំពុងធ្វើបច្ចុប្បន្នភាព។ សូមត្រឡប់មកវិញបន្តិចទៀត។' : 'Sorry, ' + name + ' is being updated. Please come back soon.');
    var back = x(MT.backEn, MT.backKm), L = LINKS || {};
    var C = MT.contacts === false ? [] : [['phone', km ? 'ហៅទូរស័ព្ទ' : 'Call'], ['telegram', 'Telegram'], ['messenger', 'Messenger'], ['email', km ? 'អ៊ីមែល' : 'Email']].filter(function (r) { return L[r[0]]; });
    ov.innerHTML = '<div class="c"><img src="/logo.png" alt=""><h1>' + esc(title) + '</h1><p>' + esc(msg) + '</p>' + (back ? '<p class="b">' + esc(back) + '</p>' : '') +
      (MT.chat !== false ? '<div class="l"><a class="ch" href="/support">' + (km ? 'ជជែកជាមួយយើង' : 'Chat with us') + '</a></div>' : '') +
      (C.length ? '<div class="l">' + C.map(function (r) { return '<a target="_blank" rel="noopener" href="' + esc(link(r[0], L[r[0]])) + '">' + esc(r[1]) + '</a>'; }).join('') + '</div>' : '') +
      '<div class="g"><button type="button" data-l="km" class="' + (km ? 'on' : '') + '">ខ្មែរ</button><button type="button" data-l="en" class="' + (km ? '' : 'on') + '">EN</button></div></div>';
    ov.onclick = function (e) { var b = e.target.closest && e.target.closest('[data-l]'); if (b) { LG = b.getAttribute('data-l'); draw(); } };
  }
  function load() {
    fetch(DB + '/settings/public/' + APP + 'Maint.json', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (v) {
      MT = v || null;
      if (MT && MT.on && LINKS == null) { LINKS = {}; fetch(DB + '/site/content/links.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (l) { LINKS = l || {}; draw(); }).catch(function () {}); }
      draw();
    }).catch(function () {});
  }
  load(); setInterval(load, 60000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) load(); });
})();
