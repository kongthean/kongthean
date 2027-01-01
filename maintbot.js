/* Thean chat bot: knows the live maintenance switches set in Admin.
   window.TheanMaintBot.answer(text, lang) returns a bot reply {text, live} or null when the
   question is not about maintenance. States are read from the public database and refreshed. */
(function () {
  if (window.TheanMaintBot) return;
  var DB = 'https://thean-12952-default-rtdb.asia-southeast1.firebasedatabase.app/settings/public/';
  var SV = [
    ['site', 'maintenance', 'Website', 'គេហទំព័រ', ['website', 'web site', 'site', 'web ', 'kongthean', 'homepage', 'home page', 'គេហទំព័រ', 'វេបសាយ', 'វិបសាយ', 'វេបសាយ', 'គេហ']],
    ['post', 'postMaint', 'Thean Studio', 'Thean Studio', ['thean studio', 'studio', 'publish', 'posting', 'post ', 'ស្ទូឌីយោ', 'ប៉ុស្ត៍', 'បង្ហោះ']],
    ['card', 'cardMaint', 'Card Studio', 'Card Studio', ['card studio', 'card', 'cards', 'កាត']],
    ['einv', 'einvMaint', 'E-Invitation', 'សំបុត្រអញ្ជើញអនឡាញ', ['e-invitation', 'einvitation', 'e invitation', 'invitation', 'invite', 'សំបុត្រអញ្ជើញ', 'ធៀប', 'អញ្ជើញ']],
    ['gift', 'giftMaint', 'Digital Gift Book', 'ចំណងដៃឌីជីថល', ['digital gift', 'gift book', 'gift', 'screen id', 'ចំណងដៃ']],
    ['map', 'mapMaint', 'THEAN MAP', 'THEAN MAP', ['thean map', ' map', 'ផែនទី']],
    ['pay', 'payMaint', 'Payment', 'ប្រព័ន្ធទូទាត់ប្រាក់', ['payment', ' pay ', 'paying', 'khqr', 'aba pay', 'ទូទាត់', 'បង់ប្រាក់', 'បង់លុយ']]
  ];
  var ST = {}, loaded = false, at = 0;
  function load() {
    at = Date.now();
    return Promise.all(SV.map(function (s) {
      return fetch(DB + s[1] + '.json', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (v) { ST[s[0]] = v || null; }).catch(function () {});
    })).then(function () { loaded = true; });
  }
  load(); setInterval(load, 60000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden && Date.now() - at > 20000) load(); });

  var ASK = ['maintenance', 'maintain', 'maintainance', 'maintanance', 'mantenance', 'under construction', 'down', 'not working', 'not work', "doesn't work", 'does not work', 'dont work', "don't work", "isn't working", 'is it working', 'working now', 'still working', 'working normally', 'work now', 'broken', 'outage', 'offline', 'not loading', "won't load", 'cannot open', "can't open", 'cant open', 'can not open', 'unable to open', 'not open', "won't open", 'cannot access', "can't access", 'cant access', 'not available', 'unavailable', 'closed', 'error', 'problem with', 'being updated', 'updating', 'upgrade',
    'ថែទាំ', 'ជួសជុល', 'មិនដំណើរការ', 'ដំណើរការទេ', 'ដំណើរការអត់', 'ដំណើរការឬទេ', 'ដំណើរការធម្មតា', 'បើកមិនបាន', 'បើកមិនចេញ', 'បើកអត់បាន', 'បើកអត់ចេញ', 'ចូលមិនបាន', 'ចូលអត់បាន', 'ប្រើមិនបាន', 'ប្រើអត់បាន', 'ប្រើបានទេ', 'គាំង', 'ខូច', 'មានបញ្ហា', 'បិទ', 'ធ្វើបច្ចុប្បន្នភាព', 'អាប់ដេត'];
  function norm(t) { return ' ' + String(t || '').toLowerCase().replace(/[’`]/g, "'").replace(/[?!.,;:()"]/g, ' ').replace(/\s+/g, ' ') + ' '; }
  function hasAny(t, L) { for (var i = 0; i < L.length; i++) if (t.indexOf(L[i]) >= 0) return true; return false; }
  function list(names, km) { if (names.length < 2) return names[0] || ''; var last = names[names.length - 1]; return names.slice(0, -1).join(', ') + (km ? ' និង ' : ' and ') + last; }
  function pick(v, km, en, kmK) { var a = String((km ? v[kmK] : v[en]) || '').trim(), b = String((km ? v[en] : v[kmK]) || '').trim(); return a || b; }

  function answer(text, lg) {
    var t = norm(text), km = lg === 'km' || /[\u1780-\u17FF]/.test(String(text || ''));
    var asked = SV.filter(function (s) { if (s[0] === 'post' && t.indexOf('card studio') >= 0 && t.indexOf('thean studio') < 0 && t.replace(/card studio/g, '').indexOf('studio') < 0) return false; return hasAny(t, s[4]); });
    if (!hasAny(t, ASK) && !(asked.length && hasAny(t, [' working', ' work ', ' works ', 'open', 'ដំណើរការ', 'ប្រើបាន', 'ចូលបាន', 'បើកបាន']))) return null;
    /* "closed"/"error"/"problem" alone are too general: only answer when a service is named or "maintenance" words are used */
    var strong = asked.length > 0 || hasAny(t, ['maintenance', 'maintain', 'maintainance', 'maintanance', 'mantenance', 'under construction', 'down', 'outage', 'offline', 'ថែទាំ', 'ជួសជុល', 'គាំង', 'being updated', 'ធ្វើបច្ចុប្បន្នភាព']);
    if (!asked.length && !strong) return null;
    if (!loaded) return { text: km ? 'ខ្ញុំកំពុងពិនិត្យស្ថានភាពប្រព័ន្ធ។ ក្រុមការងាររបស់យើងអាចបញ្ជាក់ជូនអ្នកភ្លាមៗ។ សូមចុច «ជជែកជាមួយភ្នាក់ងារ»។' : 'I am checking our system status. Our team can confirm it for you right away: tap «Talk to Live Agent».', live: true };
    var nm = function (s) { return km ? s[3] : s[2]; };
    var on = SV.filter(function (s) { var v = ST[s[0]]; return v && v.on; });
    var out = [];
    function details(s) {
      var v = ST[s[0]] || {}, ttl = pick(v, km, 'titleEn', 'titleKm'), msg = pick(v, km, 'en', 'km'), back = pick(v, km, 'backEn', 'backKm'), r = [];
      if (ttl || msg) r.push([ttl, msg].filter(Boolean).join(km ? '៖ ' : ': '));
      if (back) r.push(/^(back|we will be back|ត្រឡប់|នឹងត្រឡប់)/i.test(back) ? back : (km ? 'រំពឹងថានឹងត្រឡប់មកវិញ៖ ' : 'Expected back: ') + back);
      return r.join('\n');
    }
    if (asked.length) {
      var aOn = asked.filter(function (s) { return on.indexOf(s) >= 0; }), aOff = asked.filter(function (s) { return on.indexOf(s) < 0; });
      if (aOn.length) {
        out.push(km ? 'បាទ/ចាស ' + list(aOn.map(nm), km) + ' កំពុងធ្វើការថែទាំនៅពេលនេះ។' : 'Yes, ' + list(aOn.map(nm), km) + (aOn.length > 1 ? ' are' : ' is') + ' under maintenance right now.');
        var d = details(aOn[0]); if (d) out.push(d);
      }
      if (aOff.length) out.push(km ? (aOn.length ? '' : 'ទេ ') + list(aOff.map(nm), km) + ' កំពុងដំណើរការធម្មតា។ ប្រសិនបើទំព័រណាមួយបើកមិនបានសម្រាប់អ្នក សូមប្រាប់យើងថាទំព័រណា ក្រុមការងាររបស់យើងនឹងជួយអ្នក។' : (aOn.length ? '' : 'No, ') + list(aOff.map(nm), km) + (aOff.length > 1 ? ' are' : ' is') + ' working normally. If a page does not open for you, tell me which one and our team will help.');
      var others = on.filter(function (s) { return asked.indexOf(s) < 0; });
      if (others.length) out.push(aOn.length ? (km ? 'កំពុងថែទាំផងដែរ៖ ' + list(others.map(nm), km) + '។' : 'Also under maintenance: ' + list(others.map(nm), km) + '.') : (km ? 'សេវាកម្មដែលកំពុងថែទាំនៅពេលនេះ៖ ' + list(others.map(nm), km) + '។' : 'Under maintenance right now: ' + list(others.map(nm), km) + '.'));
      else if (aOn.length) out.push(km ? 'សេវាកម្មផ្សេងទៀតរបស់យើងកំពុងដំណើរការធម្មតា។' : 'Our other services are working normally.');
    } else if (!on.length) {
      out.push(km ? 'ទេ សេវាកម្មទាំងអស់របស់យើងកំពុងដំណើរការធម្មតានៅពេលនេះ។ ប្រសិនបើមានអ្វីមួយបើកមិនបាន សូមប្រាប់យើងថាទំព័រណា ក្រុមការងាររបស់យើងនឹងជួយអ្នក។' : 'No, all our services are working normally right now. If something does not open, tell me which page and our team will help.');
    } else {
      out.push(km ? 'បាទ/ចាស សេវាកម្មខ្លះរបស់យើងកំពុងធ្វើការថែទាំនៅពេលនេះ៖ ' + list(on.map(nm), km) + '។' : 'Yes, some of our services are under maintenance right now: ' + list(on.map(nm), km) + '.');
      var d2 = details(on[0]); if (d2) out.push(d2);
      if (on.length < SV.length) out.push(km ? 'សេវាកម្មផ្សេងទៀតរបស់យើងកំពុងដំណើរការធម្មតា។' : 'Our other services are working normally.');
    }
    out.push(km ? 'អ្នកអាចបន្តជជែកជាមួយយើងនៅទីនេះបាន។' : 'You can keep chatting with us here.');
    return { text: out.filter(Boolean).join('\n\n').slice(0, 1900), live: true };
  }
  window.TheanMaintBot = { answer: answer, refresh: load, state: function () { return ST; } };
})();
