(function () {
  'use strict';

  /* ---------- texts ---------- */
  var T = {
    bn: {
      title: 'জিকির কাউন্টার', menuTitle: 'সেটিং ও অপশন',  undo: '−১', listen: 'শুনে গুনুন', stop: 'শোনা বন্ধ করুন', reset: 'রিসেট', resetSure: 'আবার চাপুন',
      recLangTitle: 'যে ভাষায় বলবেন', recLangNote: 'স্বয়ংক্রিয় মোডে শোনার ভাষা নিজে বদলে বদলে চেষ্টা করে, যেটায় মেলে সেটা ধরে রাখে। চাইলে একটা ভাষা নিজে বেছে নিন। উচ্চারণ বা বানান একটু আলাদা হলেও ধরে নেওয়া হবে।',
      targetTitle: 'লক্ষ্য (প্রতি রাউন্ড)', targetOwn: 'নিজের সংখ্যা',
      optTitle: 'অপশন', optVibrate: 'প্রতি গণনায় কাঁপুনি', optSound: 'প্রতি গণনায় ছোট শব্দ', optWake: 'শোনার সময় স্ক্রিন জাগিয়ে রাখুন', optLoose: 'উচ্চারণ একটু আলাদা হলেও গুনুন (ঢিলা মিলানো)',
      addTitle: 'নিজের জিকির যোগ করুন', addName: 'নাম', addPhrase: 'যা বলবেন (আরবি, বাংলা বা ইংরেজি অক্ষরে)', addBtn: 'যোগ করুন', delCustom: 'এই জিকির মুছুন',
      resetAll: 'সব জিকির রিসেট করুন',
      saveNote: 'আপনার সংখ্যা এই ব্রাউজারেই সেভ থাকে। রিসেট না করা পর্যন্ত বা ব্রাউজারের ডেটা মুছে না ফেলা পর্যন্ত থেকে যাবে। সার্ভারে কিছুই পাঠানো বা সেভ হয় না।',
      footNote: 'মাইক দিয়ে শোনার জন্য Chrome বা Edge (Android/কম্পিউটার) সবচেয়ে ভালো, আর ইন্টারনেট লাগে। শোনা ঠিকমতো না হলে পর্দায় ট্যাপ করেও গুনতে পারেন।',
      tapAria: 'এক গুনুন', rounds: 'রাউন্ড', auto: 'স্বয়ংক্রিয়',
      idle: 'মাইক চালু করুন বা বৃত্তে ট্যাপ করুন', starting: 'মাইক চালু হচ্ছে…', live: 'শুনছি… জিকির বলুন',
      heard: 'শুনেছি: ', noSupport: 'এই ব্রাউজারে মাইকে শোনা চলে না। Chrome বা Edge ব্যবহার করুন। এখন ট্যাপ করে গুনতে পারেন।',
      micDenied: 'মাইকের অনুমতি দেওয়া হয়নি। ব্রাউজারের সাইট সেটিংসে মাইক অনুমতি দিন।',
      netError: 'ইন্টারনেট সংযোগ দরকার (ব্রাউজার শোনার জন্য ইন্টারনেট ব্যবহার করে)।',
      flaky: 'শোনা বারবার বন্ধ হয়ে যাচ্ছে। আবার মাইক চালু করুন।', noMic: 'মাইক পাওয়া যায়নি।',
      hintLive: 'ভুল গুনলে −১ চাপুন। কম গুনলে বৃত্তে ট্যাপ করুন।', hintIdle: ''
    },
    en: {
      title: 'Zikr Counter', menuTitle: 'Settings & options',  undo: '−1', listen: 'Listen & count', stop: 'Stop listening', reset: 'Reset', resetSure: 'Tap again',
      recLangTitle: 'Language you will speak', recLangNote: 'Auto mode switches the listening language by itself and keeps the one that matches. You can also pick one yourself. Slightly different pronunciation or spelling is still accepted.',
      targetTitle: 'Target (per round)', targetOwn: 'Your own number',
      optTitle: 'Options', optVibrate: 'Vibrate on every count', optSound: 'Soft tick on every count', optWake: 'Keep the screen awake while listening', optLoose: 'Count even if pronunciation is a bit off (loose match)',
      addTitle: 'Add your own dhikr', addName: 'Name', addPhrase: 'What you say (Arabic, Bengali or English letters)', addBtn: 'Add', delCustom: 'Delete this dhikr',
      resetAll: 'Reset all dhikr',
      saveNote: 'Your counts are saved in this browser. They stay until you reset them or clear the browser data. Nothing is saved on a server.',
      footNote: 'Listening works best in Chrome or Edge (Android or computer) and needs internet. If it misses something, tap the circle to count by hand.',
      tapAria: 'Count one', rounds: 'rounds', auto: 'Auto',
      idle: 'Turn the microphone on or tap the circle', starting: 'Starting the microphone…', live: 'Listening… say your dhikr',
      heard: 'Heard: ', noSupport: 'This browser cannot listen to the microphone. Use Chrome or Edge. You can still tap to count.',
      micDenied: 'Microphone permission was not given. Allow the microphone in the site settings of your browser.',
      netError: 'An internet connection is needed (the browser uses the internet to recognise speech).',
      flaky: 'Listening keeps stopping. Please turn the microphone on again.', noMic: 'No microphone was found.',
      hintLive: 'Counted too many? Tap −1. Missed one? Tap the circle.', hintIdle: ''
    },
    ar: {
      title: 'عدّاد الذكر', menuTitle: 'الإعدادات والخيارات',  undo: '−١', listen: 'استمع واعدّ', stop: 'إيقاف الاستماع', reset: 'تصفير', resetSure: 'اضغط مرة أخرى',
      recLangTitle: 'لغة النطق', recLangNote: 'الوضع التلقائي يبدّل لغة الاستماع بنفسه ويبقى على ما يطابق. يمكنك أيضًا اختيار لغة بنفسك. يُقبل اختلاف بسيط في النطق أو الكتابة.',
      targetTitle: 'الهدف (لكل جولة)', targetOwn: 'رقم خاص بك',
      optTitle: 'خيارات', optVibrate: 'اهتزاز عند كل عدّة', optSound: 'صوت خفيف عند كل عدّة', optWake: 'إبقاء الشاشة مضاءة أثناء الاستماع', optLoose: 'احتسب حتى لو كان النطق مختلفًا قليلًا (مطابقة مرنة)',
      addTitle: 'أضف ذكرك الخاص', addName: 'الاسم', addPhrase: 'ما ستقوله (بحروف عربية أو بنغالية أو إنجليزية)', addBtn: 'إضافة', delCustom: 'حذف هذا الذكر',
      resetAll: 'تصفير كل الأذكار',
      saveNote: 'تُحفظ أعدادك في هذا المتصفح، وتبقى حتى تصفّرها أو تمسح بيانات المتصفح. لا يُحفظ شيء على خادم.',
      footNote: 'الاستماع يعمل أفضل في Chrome أو Edge ويحتاج إلى الإنترنت. إن فاته شيء فاضغط الدائرة للعدّ يدويًا.',
      tapAria: 'عدّ واحدة', rounds: 'جولة', auto: 'تلقائي',
      idle: 'شغّل الميكروفون أو اضغط الدائرة', starting: 'جارٍ تشغيل الميكروفون…', live: 'أستمع… قل الذكر',
      heard: 'سمعتُ: ', noSupport: 'هذا المتصفح لا يدعم الاستماع. استخدم Chrome أو Edge. يمكنك العدّ بالضغط.',
      micDenied: 'لم يتم السماح بالميكروفون. اسمح به من إعدادات الموقع في المتصفح.',
      netError: 'يلزم اتصال بالإنترنت (يستخدم المتصفح الإنترنت للتعرف على الكلام).',
      flaky: 'يتوقف الاستماع مرارًا. شغّل الميكروفون مرة أخرى.', noMic: 'لا يوجد ميكروفون.',
      hintLive: 'إن زادت العدّة اضغط −١. وإن نقصت اضغط الدائرة.', hintIdle: ''
    }
  };

  /* ---------- dhikr list ---------- */
  var BUILTIN = [
    { id: 'istighfar', ar: 'أَسْتَغْفِرُ اللَّهَ', target: 100,
      names: { bn: 'আস্তাগফিরুল্লাহ', en: 'Astaghfirullah', ar: 'أستغفر الله' },
      means: { bn: 'আমি আল্লাহর কাছে ক্ষমা চাই', en: 'I ask Allah for forgiveness', ar: 'أطلب المغفرة من الله' },
      phrases: ['أستغفر الله', 'আস্তাগফিরুল্লাহ', 'Astaghfirullah'] },
    { id: 'subhanallah', ar: 'سُبْحَانَ اللَّهِ', target: 33,
      names: { bn: 'সুবহানাল্লাহ', en: 'Subhanallah', ar: 'سبحان الله' },
      means: { bn: 'আল্লাহ পবিত্র', en: 'Glory be to Allah', ar: 'تنزيه الله' },
      phrases: ['سبحان الله', 'সুবহানাল্লাহ', 'Subhanallah'] },
    { id: 'alhamdulillah', ar: 'الْحَمْدُ لِلَّهِ', target: 33,
      names: { bn: 'আলহামদুলিল্লাহ', en: 'Alhamdulillah', ar: 'الحمد لله' },
      means: { bn: 'সকল প্রশংসা আল্লাহর', en: 'All praise is for Allah', ar: 'الثناء على الله' },
      phrases: ['الحمد لله', 'আলহামদুলিল্লাহ', 'Alhamdulillah'] },
    { id: 'akbar', ar: 'اللَّهُ أَكْبَرُ', target: 33,
      names: { bn: 'আল্লাহু আকবার', en: 'Allahu Akbar', ar: 'الله أكبر' },
      means: { bn: 'আল্লাহ সবচেয়ে মহান', en: 'Allah is the Greatest', ar: 'الله أعظم' },
      phrases: ['الله أكبر', 'আল্লাহু আকবার', 'Allahu Akbar'] },
    { id: 'tawhid', ar: 'لَا إِلَٰهَ إِلَّا اللَّهُ', target: 100,
      names: { bn: 'লা ইলাহা ইল্লাল্লাহ', en: 'La ilaha illallah', ar: 'لا إله إلا الله' },
      means: { bn: 'আল্লাহ ছাড়া কোনো ইলাহ নেই', en: 'There is no god but Allah', ar: 'لا معبود بحق إلا الله' },
      phrases: ['لا إله إلا الله', 'লা ইলাহা ইল্লাল্লাহ', 'La ilaha illallah'] },
    { id: 'durood', ar: 'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ', target: 100,
      names: { bn: 'আল্লাহুম্মা সাল্লি আলা মুহাম্মাদ', en: 'Allahumma salli ala Muhammad', ar: 'الصلاة على النبي' },
      tabs: { bn: 'দরুদ', en: 'Durood', ar: 'الصلاة على النبي' },
      means: { bn: 'হে আল্লাহ, মুহাম্মাদ ﷺ-এর উপর রহমত বর্ষণ করুন', en: 'O Allah, send blessings upon Muhammad ﷺ', ar: 'اللهم صل على محمد' },
      phrases: ['اللهم صل على محمد', 'আল্লাহুম্মা সাল্লি আলা মুহাম্মাদ', 'Allahumma salli ala Muhammad'] },
    { id: 'salawat', ar: 'صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ', target: 100,
      names: { bn: 'সাল্লাল্লাহু আলাইহি ওয়াসাল্লাম', en: 'Sallallahu alaihi wasallam', ar: 'صلى الله عليه وسلم' },
      means: { bn: 'আল্লাহ তাঁর উপর রহমত ও শান্তি বর্ষণ করুন', en: 'May Allah send blessings and peace upon him ﷺ', ar: 'صلاة الله وسلامه عليه' },
      phrases: ['صلى الله عليه وسلم', 'সাল্লাল্লাহু আলাইহি ওয়াসাল্লাম', 'Sallallahu alaihi wasallam'] }
  ];
  var REC_LANGS = [['ar-SA', 'العربية'], ['bn-BD', 'বাংলা'], ['en-US', 'English'], ['ur-PK', 'اردو'], ['hi-IN', 'हिन्दी']];
  var AUTO_ORDER = ['ar-SA', 'bn-BD', 'en-US', 'ur-PK', 'hi-IN'];
  var TARGETS = [33, 99, 100, 313, 1000];

  /* ---------- storage ---------- */
  var KEY = 'zikr.v1';
  var state = { counts: {}, targets: {}, sel: 'istighfar', recLang: 'auto', ui: 'bn', autoIdx: 0, custom: [], vibrate: true, sound: false, wake: true, loose: true };
  try {
    var saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved && typeof saved === 'object') for (var k in saved) if (k in state) state[k] = saved[k];
  } catch (e) { /* private mode: keep defaults */ }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ } }

  /* ---------- helpers ---------- */
  var $ = function (id) { return document.getElementById(id); };
  function t(key) { return (T[state.ui] && T[state.ui][key]) || T.en[key] || ''; }
  var LOC = { bn: 'bn-BD', en: 'en', ar: 'ar-EG' };
  function fmt(n) { try { return new Intl.NumberFormat(LOC[state.ui] || 'en', { useGrouping: false }).format(n); } catch (e) { return String(n); } }
  function allDhikr() {
    return BUILTIN.concat(state.custom.map(function (c) {
      return { id: c.id, custom: true, ar: c.phrase, target: c.target || 33, names: { bn: c.name, en: c.name, ar: c.name }, means: { bn: '', en: '', ar: '' }, phrases: [c.phrase] };
    }));
  }
  function current() {
    var list = allDhikr();
    for (var i = 0; i < list.length; i++) if (list[i].id === state.sel) return list[i];
    state.sel = list[0].id; return list[0];
  }
  function targetOf(d) { return Math.max(1, parseInt(state.targets[d.id] || d.target, 10) || d.target); }
  function countOf(d) { return Math.max(0, parseInt(state.counts[d.id] || 0, 10) || 0); }
  var hasArabicScript = function (s) { return /[\u0600-\u06FF]/.test(s); };

  /* ---------- rendering ---------- */
  var ringEls = [], ringN = 0, popTimer = null;
  function buildRing(n) {
    var svg = $('ring'); svg.innerHTML = ''; ringEls = []; ringN = n;
    var r = n > 66 ? 3.3 : n > 40 ? 4.4 : n > 20 ? 5.6 : 7;
    var NS = 'http://www.w3.org/2000/svg';
    var defs = document.createElementNS(NS, 'defs');
    defs.innerHTML = '<radialGradient id="goldbead" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff0b8"/><stop offset=".45" stop-color="#e8bb52"/><stop offset="1" stop-color="#b9821f"/></radialGradient>';
    svg.appendChild(defs);
    [['band', 130], ['lip-out', 138.5], ['lip-in', 121.5]].forEach(function (g) {
      var gc = document.createElementNS(NS, 'circle');
      gc.setAttribute('cx', 150); gc.setAttribute('cy', 150); gc.setAttribute('r', g[1]); gc.setAttribute('class', 'groove ' + g[0]);
      svg.appendChild(gc);
    });
    for (var i = 0; i < n; i++) {
      var a = (-90 + i * 360 / n) * Math.PI / 180;
      var c = document.createElementNS(NS, 'circle');
      c.setAttribute('cx', (150 + 130 * Math.cos(a)).toFixed(2));
      c.setAttribute('cy', (150 + 130 * Math.sin(a)).toFixed(2));
      c.setAttribute('r', r);
      c.setAttribute('class', 'bead');
      svg.appendChild(c); ringEls.push(c);
    }
  }
  function renderRing(count, target, pop) {
    var n = Math.min(target, 100);
    if (n !== ringN) buildRing(n);
    var inRound = count % target;
    var filled = (count > 0 && inRound === 0) ? n : Math.floor(inRound / target * n);
    for (var i = 0; i < ringEls.length; i++) ringEls[i].setAttribute('class', 'bead' + (i < filled ? ' on' : ''));
    if (pop && filled > 0) {
      var el = ringEls[filled - 1]; el.setAttribute('class', 'bead on pop');
      clearTimeout(popTimer); popTimer = setTimeout(function () { el.setAttribute('class', 'bead on'); }, 160);
    }
  }
  function render(pop) {
    var d = current(), count = countOf(d), target = targetOf(d);
    var arEl = $('dhikrAr');
    arEl.textContent = d.ar;
    var arabicLine = !d.custom || hasArabicScript(d.ar);
    arEl.setAttribute('dir', arabicLine ? 'rtl' : 'ltr'); arEl.setAttribute('lang', arabicLine ? 'ar' : state.ui);
    $('dhikrName').textContent = d.custom ? d.names.en : (d.names[state.ui] || d.names.en);
    $('dhikrMean').textContent = d.means[state.ui] || '';
    $('num').textContent = fmt(count);
    var rounds = Math.floor(count / target), inRound = count % target;
    $('of').textContent = fmt(inRound) + ' / ' + fmt(target) + (rounds ? '  ·  ' + fmt(rounds) + ' ' + t('rounds') : '');
    renderRing(count, target, pop);
    $('targetInput').value = target;
    var tg = $('targets').children;
    for (var i = 0; i < tg.length; i++) tg[i].setAttribute('aria-pressed', String(parseInt(tg[i].dataset.v, 10) === target));
    $('delCustom').hidden = !d.custom;
    renderTabs();
  }
  function renderTabs() {
    var box = $('tabs'), list = allDhikr(), html = '';
    list.forEach(function (d) {
      var name = d.custom ? d.names.en : (d.names[state.ui] || d.names.en);
      var c = countOf(d);
      html += '<button type="button" class="tab" data-id="' + d.id + '"' + (d.id === state.sel ? ' aria-current="true"' : '') + '></button>';
    });
    if (box.children.length !== list.length || box.dataset.ui !== state.ui) { box.innerHTML = html; box.dataset.ui = state.ui; }
    var btns = box.children;
    for (var i = 0; i < list.length; i++) {
      var d2 = list[i], n2 = d2.custom ? d2.names.en : ((d2.tabs && d2.tabs[state.ui]) || d2.names[state.ui] || d2.names.en), c2 = countOf(d2);
      btns[i].dataset.id = d2.id;
      btns[i].textContent = n2;
      if (c2 > 0) { var s = document.createElement('small'); s.textContent = fmt(c2); btns[i].appendChild(s); }
      if (d2.id === state.sel) btns[i].setAttribute('aria-current', 'true'); else btns[i].removeAttribute('aria-current');
    }
  }
  function renderStaticText() {
    document.documentElement.lang = state.ui;
    document.documentElement.dir = state.ui === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      if (el.id === 'micText') return;
      if (el.id === 'reset' && armedReset) return;
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });
    document.querySelectorAll('.uilang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.ui === state.ui)); });
    $('micText').textContent = wantListen ? t('stop') : t('listen');
    $('addName').placeholder = ''; $('addPhrase').placeholder = '';
    renderRecLangs(); renderTargets(); setStatus(statusKind);
    $('hint').textContent = wantListen ? t('hintLive') : t('hintIdle');
    document.title = t('title');
  }
  function renderRecLangs() {
    var box = $('recLang'); box.innerHTML = '';
    [['auto', t('auto')]].concat(REC_LANGS).forEach(function (l) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = l[1]; b.dataset.v = l[0];
      b.setAttribute('aria-pressed', String(state.recLang === l[0])); if (l[0] !== 'auto') b.lang = l[0].slice(0, 2);
      box.appendChild(b);
    });
  }
  function renderTargets() {
    var box = $('targets'); box.innerHTML = '';
    TARGETS.forEach(function (n) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = fmt(n); b.dataset.v = n; box.appendChild(b);
    });
  }

  /* ---------- counting + feedback ---------- */
  var audioCtx = null;
  function tick() {
    if (!state.sound) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      var o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = 'sine'; o.frequency.value = 880; g.gain.value = 0.0001;
      o.connect(g); g.connect(audioCtx.destination);
      var now = audioCtx.currentTime;
      g.gain.exponentialRampToValueAtTime(0.06, now + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
      o.start(now); o.stop(now + 0.1);
    } catch (e) { /* ignore */ }
  }
  function feedback() {
    if (state.vibrate && navigator.vibrate) { try { navigator.vibrate(25); } catch (e) { /* ignore */ } }
    tick();
    var tap = $('tap'); tap.classList.remove('bump'); void tap.offsetWidth; tap.classList.add('bump');
  }
  function change(delta) {
    if (!delta) return;
    var d = current(), before = countOf(d), after = Math.max(0, before + delta);
    if (after === before) return;
    state.counts[d.id] = after; save();
    render(delta > 0);
    if (delta > 0) feedback();
  }

  /* ---------- speech recognition ---------- */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var rec = null, wantListen = false, running = false, counted = {}, statusKind = 'idle', restarts = [], restartTimer = null, wakeLock = null;

  function effectiveLang() { return state.recLang === 'auto' ? AUTO_ORDER[(state.autoIdx || 0) % AUTO_ORDER.length] : state.recLang; }
  function langName(code) { for (var i = 0; i < REC_LANGS.length; i++) if (REC_LANGS[i][0] === code) return REC_LANGS[i][1]; return code; }
  var noMatchFinals = 0, goodLang = null, startedAt = 0;
  function rotateLang() {
    state.autoIdx = ((state.autoIdx || 0) + 1) % AUTO_ORDER.length; save();
    noMatchFinals = 0; restartRec();
  }
  function setStatus(kind, extra) {
    statusKind = kind;
    var el = $('status');
    el.className = 'status' + (kind === 'live' ? ' live' : (kind === 'noSupport' || kind === 'micDenied' || kind === 'netError' || kind === 'flaky' || kind === 'noMic') ? ' err' : '');
    el.textContent = t(kind) + (extra || '') + (kind === 'live' && state.recLang === 'auto' ? '  (' + langName(effectiveLang()) + ')' : '');
  }
  function setMicUi() {
    var m = $('mic'); m.setAttribute('aria-pressed', String(wantListen));
    $('micText').textContent = wantListen ? t('stop') : t('listen');
    $('hint').textContent = wantListen ? t('hintLive') : t('hintIdle');
  }
  function holdWake() {
    if (!state.wake || !navigator.wakeLock || wakeLock) return;
    navigator.wakeLock.request('screen').then(function (l) { wakeLock = l; l.addEventListener('release', function () { wakeLock = null; }); }).catch(function () { /* ignore */ });
  }
  function dropWake() { if (wakeLock) { try { wakeLock.release(); } catch (e) { /* ignore */ } wakeLock = null; } }

  function onResult(e) {
    var d = current(), total = 0;
    for (var i = e.resultIndex; i < e.results.length; i++) {
      var res = e.results[i], best = 0;
      for (var j = 0; j < res.length; j++) {
        var c = window.ZikrMatcher.count(res[j].transcript, d.phrases, state.loose);
        if (c > best) best = c;
      }
      var prev = counted[i] || 0, delta = 0;
      if (res.isFinal) { delta = best - prev; counted[i] = best; }
      else if (best > prev) { delta = best - prev; counted[i] = best; }
      total += delta;
      if (res[0]) $('heard').textContent = t('heard') + res[0].transcript;
      if (res.isFinal && res[0] && String(res[0].transcript).trim()) {
        if (best > 0) noMatchFinals = 0; else noMatchFinals++;
      }
    }
    if (total) { noMatchFinals = 0; goodLang = effectiveLang(); change(total); }
    /* Auto mode: speech was heard twice but nothing matched, so try the next language */
    if (state.recLang === 'auto' && noMatchFinals >= (goodLang === effectiveLang() ? 6 : 2)) rotateLang();
  }
  function makeRec() {
    var r = new SR();
    r.lang = effectiveLang(); r.continuous = true; r.interimResults = true; r.maxAlternatives = 5;
    r.onstart = function () { running = true; counted = {}; setStatus('live'); };
    r.onresult = onResult;
    r.onerror = function (ev) {
      var er = ev && ev.error;
      if (er === 'not-allowed' || er === 'service-not-allowed') { stopListening('micDenied'); }
      else if (er === 'audio-capture') { stopListening('noMic'); }
      else if (er === 'network') { setStatus('netError'); }
    };
    r.onend = function () {
      running = false;
      if (!wantListen) return;
      var now = Date.now();
      restarts = restarts.filter(function (x) { return now - x < 12000; });
      restarts.push(now);
      if (restarts.length > 12) { stopListening('flaky'); return; }
      clearTimeout(restartTimer);
      restartTimer = setTimeout(function () { if (wantListen) begin(); }, restarts.length > 3 ? 900 : 250);
    };
    return r;
  }
  function begin() {
    if (running) return;
    try { rec = makeRec(); startedAt = Date.now(); setStatus(statusKind === 'netError' ? 'netError' : 'starting'); rec.start(); }
    catch (e) { startedAt = 0; /* start() failed; the watchdog below tries again */ }
  }
  function startListening() {
    if (!SR) { setStatus('noSupport'); return; }
    wantListen = true; restarts = []; setMicUi(); holdWake(); begin();
  }
  function stopListening(kind) {
    wantListen = false; clearTimeout(restartTimer);
    if (rec) { try { rec.onend = null; rec.abort(); } catch (e) { /* ignore */ } }
    running = false; dropWake(); setMicUi(); setStatus(kind || 'idle');
  }
  function restartRec() {
    if (!wantListen) return;
    if (rec) { try { rec.onend = null; rec.abort(); } catch (e) { /* ignore */ } }
    running = false; counted = {};
    setTimeout(function () { if (wantListen) begin(); }, 200);
  }
  /* watchdog: if listening is wanted but the recogniser is not running (a restart failed silently), start it again */
  setInterval(function () {
    if (!wantListen || running || !SR) return;
    if (Date.now() - startedAt < 4000) return;
    if (rec) { try { rec.onend = null; rec.abort(); } catch (e) { /* ignore */ } }
    begin();
  }, 1500);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible' && wantListen) { holdWake(); if (!running) begin(); }
  });

  /* ---------- events ---------- */
  var armedReset = false, armedAll = false, armTimer = null, armAllTimer = null;
  $('tap').addEventListener('click', function () { change(1); });
  $('undo').addEventListener('click', function () { change(-1); });
  $('mic').addEventListener('click', function () { if (wantListen) stopListening(); else startListening(); });

  $('reset').addEventListener('click', function () {
    var b = $('reset');
    if (!armedReset) {
      armedReset = true; b.classList.add('armed'); b.textContent = t('resetSure');
      armTimer = setTimeout(disarm, 3000); return;
    }
    disarm(); var d = current(); state.counts[d.id] = 0; save(); counted = {}; render(false);
    if (wantListen) restartRec();
  });
  function disarm() { armedReset = false; clearTimeout(armTimer); var b = $('reset'); b.classList.remove('armed'); b.textContent = t('reset'); }

  $('resetAll').addEventListener('click', function () {
    var b = $('resetAll');
    if (!armedAll) { armedAll = true; b.classList.add('armed'); b.textContent = t('resetSure'); armAllTimer = setTimeout(disarmAll, 3000); return; }
    disarmAll(); state.counts = {}; save(); counted = {}; render(false);
    if (wantListen) restartRec();
  });
  function disarmAll() { armedAll = false; clearTimeout(armAllTimer); var b = $('resetAll'); b.classList.remove('armed'); b.textContent = t('resetAll'); }

  $('tabs').addEventListener('click', function (ev) {
    var b = ev.target.closest('.tab'); if (!b) return;
    state.sel = b.dataset.id; save(); disarm(); counted = {}; render(false);
    b.scrollIntoView({ inline: 'nearest', block: 'nearest', behavior: 'smooth' });
    if (wantListen) restartRec();
  });
  $('recLang').addEventListener('click', function (ev) {
    var b = ev.target.closest('.chip'); if (!b) return;
    state.recLang = b.dataset.v; noMatchFinals = 0; save(); renderRecLangs();
    if (wantListen) restartRec();
  });
  $('targets').addEventListener('click', function (ev) {
    var b = ev.target.closest('.chip'); if (!b) return;
    state.targets[current().id] = parseInt(b.dataset.v, 10); save(); render(false);
  });
  $('targetInput').addEventListener('change', function () {
    var v = Math.max(1, Math.min(100000, parseInt(this.value, 10) || 0));
    if (v) { state.targets[current().id] = v; save(); }
    render(false);
  });
  document.querySelector('.uilang').addEventListener('click', function (ev) {
    var b = ev.target.closest('button'); if (!b) return;
    state.ui = b.dataset.ui; save(); $('tabs').dataset.ui = ''; renderStaticText(); render(false);
  });
  [['optVibrate', 'vibrate'], ['optSound', 'sound'], ['optWake', 'wake'], ['optLoose', 'loose']].forEach(function (p) {
    var el = $(p[0]); el.checked = !!state[p[1]];
    el.addEventListener('change', function () {
      state[p[1]] = el.checked; save();
      if (p[1] === 'wake') { if (el.checked && wantListen) holdWake(); else if (!el.checked) dropWake(); }
      if (p[1] === 'sound' && el.checked) tick();
    });
  });
  $('addForm').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var name = $('addName').value.trim(), phrase = $('addPhrase').value.trim();
    if (!name || !phrase) return;
    var id = 'c' + Date.now().toString(36);
    state.custom.push({ id: id, name: name, phrase: phrase, target: 33 });
    state.sel = id; save(); this.reset(); counted = {}; render(false);
    drawerOpen(false); document.querySelector('.stage').scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (wantListen) restartRec();
  });
  $('delCustom').addEventListener('click', function () {
    var d = current(); if (!d.custom) return;
    state.custom = state.custom.filter(function (c) { return c.id !== d.id; });
    delete state.counts[d.id]; delete state.targets[d.id];
    state.sel = BUILTIN[0].id; save(); counted = {}; render(false);
    if (wantListen) restartRec();
  });

  /* ---------- start ---------- */
  /* settings drawer (three-line button in the header) */
  var drawer = $('drawer'), drBack = $('drBack'), menuBtn = $('menuBtn');
  function drawerOpen(open) {
    document.body.classList.toggle('dr-open', open);
    drBack.hidden = !open; drawer.setAttribute('aria-hidden', String(!open)); menuBtn.setAttribute('aria-expanded', String(open));
    if (open) $('drClose').focus(); else menuBtn.focus();
  }
  menuBtn.addEventListener('click', function () { drawerOpen(!document.body.classList.contains('dr-open')); });
  $('drClose').addEventListener('click', function () { drawerOpen(false); });
  drBack.addEventListener('click', function () { drawerOpen(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.body.classList.contains('dr-open')) drawerOpen(false); });
  if (!SR) { $('mic').classList.add('unsupported'); }
  renderStaticText(); render(false);
  if (!SR) setStatus('noSupport');
  window.__zikr = { state: state, change: change };   /* handy for testing */
})();
