/* Prayer-time banner: calculated in the browser with the open-source "adhan" library (MIT). No API, no server. */
(function () {
  'use strict';
  if (!window.adhan) return;
  var A = window.adhan;

  /* [id, bn, en, division, lat, lng] */
  var DIV = { dhaka: ['ঢাকা বিভাগ', 'Dhaka Division'], khulna: ['খুলনা বিভাগ', 'Khulna Division'], barishal: ['বরিশাল বিভাগ', 'Barishal Division'], chattogram: ['চট্টগ্রাম বিভাগ', 'Chattogram Division'], sylhet: ['সিলেট বিভাগ', 'Sylhet Division'], rajshahi: ['রাজশাহী বিভাগ', 'Rajshahi Division'], rangpur: ['রংপুর বিভাগ', 'Rangpur Division'], mymensingh: ['ময়মনসিংহ বিভাগ', 'Mymensingh Division'] };
  var D = [
    ['dhaka', 'ঢাকা', 'Dhaka', 'dhaka', 23.8103, 90.4125], ['faridpur', 'ফরিদপুর', 'Faridpur', 'dhaka', 23.6070, 89.8429], ['gazipur', 'গাজীপুর', 'Gazipur', 'dhaka', 24.0023, 90.4264],
    ['gopalganj', 'গোপালগঞ্জ', 'Gopalganj', 'dhaka', 23.0050, 89.8266], ['kishoreganj', 'কিশোরগঞ্জ', 'Kishoreganj', 'dhaka', 24.4449, 90.7766], ['madaripur', 'মাদারীপুর', 'Madaripur', 'dhaka', 23.1641, 90.1896],
    ['manikganj', 'মানিকগঞ্জ', 'Manikganj', 'dhaka', 23.8617, 90.0003], ['munshiganj', 'মুন্সিগঞ্জ', 'Munshiganj', 'dhaka', 23.5422, 90.5305], ['narayanganj', 'নারায়ণগঞ্জ', 'Narayanganj', 'dhaka', 23.6238, 90.5000],
    ['narsingdi', 'নরসিংদী', 'Narsingdi', 'dhaka', 23.9322, 90.7151], ['rajbari', 'রাজবাড়ী', 'Rajbari', 'dhaka', 23.7574, 89.6445], ['shariatpur', 'শরীয়তপুর', 'Shariatpur', 'dhaka', 23.2423, 90.4348],
    ['tangail', 'টাঙ্গাইল', 'Tangail', 'dhaka', 24.2513, 89.9167],
    ['bagerhat', 'বাগেরহাট', 'Bagerhat', 'khulna', 22.6602, 89.7856], ['chuadanga', 'চুয়াডাঙ্গা', 'Chuadanga', 'khulna', 23.6401, 88.8418], ['jashore', 'যশোর', 'Jashore', 'khulna', 23.1664, 89.2081],
    ['jhenaidah', 'ঝিনাইদহ', 'Jhenaidah', 'khulna', 23.5450, 89.1726], ['khulna', 'খুলনা', 'Khulna', 'khulna', 22.8456, 89.5403], ['kushtia', 'কুষ্টিয়া', 'Kushtia', 'khulna', 23.9013, 89.1200],
    ['magura', 'মাগুরা', 'Magura', 'khulna', 23.4873, 89.4199], ['meherpur', 'মেহেরপুর', 'Meherpur', 'khulna', 23.7622, 88.6318], ['narail', 'নড়াইল', 'Narail', 'khulna', 23.1725, 89.5126],
    ['satkhira', 'সাতক্ষীরা', 'Satkhira', 'khulna', 22.7185, 89.0705],
    ['barguna', 'বরগুনা', 'Barguna', 'barishal', 22.0953, 90.1121], ['barishal', 'বরিশাল', 'Barishal', 'barishal', 22.7010, 90.3535], ['bhola', 'ভোলা', 'Bhola', 'barishal', 22.6859, 90.6482],
    ['jhalokathi', 'ঝালকাঠি', 'Jhalokathi', 'barishal', 22.6406, 90.1987], ['patuakhali', 'পটুয়াখালী', 'Patuakhali', 'barishal', 22.3596, 90.3299], ['pirojpur', 'পিরোজপুর', 'Pirojpur', 'barishal', 22.5841, 89.9720],
    ['bandarban', 'বান্দরবান', 'Bandarban', 'chattogram', 22.1953, 92.2184], ['brahmanbaria', 'ব্রাহ্মণবাড়িয়া', 'Brahmanbaria', 'chattogram', 23.9571, 91.1115], ['chandpur', 'চাঁদপুর', 'Chandpur', 'chattogram', 23.2333, 90.6713],
    ['chattogram', 'চট্টগ্রাম', 'Chattogram', 'chattogram', 22.3569, 91.7832], ['cumilla', 'কুমিল্লা', 'Cumilla', 'chattogram', 23.4607, 91.1809], ['coxsbazar', 'কক্সবাজার', "Cox's Bazar", 'chattogram', 21.4272, 92.0058],
    ['feni', 'ফেনী', 'Feni', 'chattogram', 23.0159, 91.3976], ['khagrachhari', 'খাগড়াছড়ি', 'Khagrachhari', 'chattogram', 23.1193, 91.9847], ['lakshmipur', 'লক্ষ্মীপুর', 'Lakshmipur', 'chattogram', 22.9447, 90.8282],
    ['noakhali', 'নোয়াখালী', 'Noakhali', 'chattogram', 22.8696, 91.0995], ['rangamati', 'রাঙ্গামাটি', 'Rangamati', 'chattogram', 22.7324, 92.2985],
    ['habiganj', 'হবিগঞ্জ', 'Habiganj', 'sylhet', 24.3745, 91.4155], ['moulvibazar', 'মৌলভীবাজার', 'Moulvibazar', 'sylhet', 24.4829, 91.7774], ['sunamganj', 'সুনামগঞ্জ', 'Sunamganj', 'sylhet', 25.0658, 91.3950],
    ['sylhet', 'সিলেট', 'Sylhet', 'sylhet', 24.8949, 91.8687],
    ['bogura', 'বগুড়া', 'Bogura', 'rajshahi', 24.8465, 89.3773], ['joypurhat', 'জয়পুরহাট', 'Joypurhat', 'rajshahi', 25.0968, 89.0227], ['naogaon', 'নওগাঁ', 'Naogaon', 'rajshahi', 24.7936, 88.9318],
    ['natore', 'নাটোর', 'Natore', 'rajshahi', 24.4206, 89.0000], ['chapainawabganj', 'চাঁপাইনবাবগঞ্জ', 'Chapainawabganj', 'rajshahi', 24.5965, 88.2775], ['pabna', 'পাবনা', 'Pabna', 'rajshahi', 24.0064, 89.2372],
    ['rajshahi', 'রাজশাহী', 'Rajshahi', 'rajshahi', 24.3745, 88.6042], ['sirajganj', 'সিরাজগঞ্জ', 'Sirajganj', 'rajshahi', 24.4534, 89.7007],
    ['dinajpur', 'দিনাজপুর', 'Dinajpur', 'rangpur', 25.6217, 88.6354], ['gaibandha', 'গাইবান্ধা', 'Gaibandha', 'rangpur', 25.3288, 89.5280], ['kurigram', 'কুড়িগ্রাম', 'Kurigram', 'rangpur', 25.8054, 89.6361],
    ['lalmonirhat', 'লালমনিরহাট', 'Lalmonirhat', 'rangpur', 25.9923, 89.2847], ['nilphamari', 'নীলফামারী', 'Nilphamari', 'rangpur', 25.9318, 88.8560], ['panchagarh', 'পঞ্চগড়', 'Panchagarh', 'rangpur', 26.3411, 88.5542],
    ['rangpur', 'রংপুর', 'Rangpur', 'rangpur', 25.7439, 89.2752], ['thakurgaon', 'ঠাকুরগাঁও', 'Thakurgaon', 'rangpur', 26.0337, 88.4617],
    ['jamalpur', 'জামালপুর', 'Jamalpur', 'mymensingh', 24.9375, 89.9372], ['mymensingh', 'ময়মনসিংহ', 'Mymensingh', 'mymensingh', 24.7471, 90.4203], ['netrokona', 'নেত্রকোনা', 'Netrokona', 'mymensingh', 24.8103, 90.7289],
    ['sherpur', 'শেরপুর', 'Sherpur', 'mymensingh', 25.0204, 90.0152]
  ];

  var TX = {
    bn: { left: 'ওয়াক্ত শেষ হতে বাকি', startsIn: 'শুরু হতে বাকি', running: 'চলমান', gap: 'এখন নামাজের ওয়াক্ত নেই', gapSub: 'সূর্যোদয়ের পর ইশরাক/চাশতের সময়', settings: 'নামাজের সময়ের সেটিং', madhab: 'মাযহাব (আসরের সময়)', hanafi: 'হানাফি', shafi: 'শাফেয়ি / মালেকি / হাম্বলি', district: 'জেলা (বাংলাদেশ)', gps: 'আমার লোকেশন ব্যবহার করুন', gpsBusy: 'লোকেশন খোঁজা হচ্ছে…', gpsFail: 'লোকেশন পাওয়া যায়নি। ব্রাউজারে অনুমতি দিন।', gpsNo: 'এই ব্রাউজারে লোকেশন সুবিধা নেই।', myLoc: 'আমার লোকেশন', all: 'সমস্ত নামাজের সময় দেখতে ক্লিক করুন', full: 'আজকের নামাজের সময়', sun: 'সূর্যোদয়', sunset: 'সূর্যাস্ত', forb: 'সালাতের নিষিদ্ধ সময় (আনুমানিক)', fSunrise: 'সূর্যোদয়ের সময়', fNoon: 'ঠিক দুপুর', fSunset: 'সূর্যাস্তের আগে', sehri: 'পরবর্তী সাহরি শেষ', iftar: 'পরবর্তী ইফতার', toSehri: 'সাহরি শেষ হতে বাকি', toIftar: 'ইফতারের বাকি', leftShort: 'শেষ হতে বাকি',  close: 'বন্ধ করুন', note: 'সময় হিসাব করা হয় ডিভাইসেই (কারাচি পদ্ধতি)। মসজিদের সময়সূচির সাথে ১–২ মিনিট পার্থক্য হতে পারে।', p: { fajr: 'ফজর', sunrise: 'সূর্যোদয়', dhuhr: 'জোহর', asr: 'আসর', maghrib: 'মাগরিব', isha: 'ইশা' } },
    en: { left: 'time left in this waqt', startsIn: 'starts in', running: 'now', gap: 'No prayer time right now', gapSub: 'Ishraq / Chasht time after sunrise', settings: 'Prayer time settings', madhab: 'Madhab (Asr time)', hanafi: 'Hanafi', shafi: "Shafi'i / Maliki / Hanbali", district: 'District (Bangladesh)', gps: 'Use my location', gpsBusy: 'Finding location…', gpsFail: 'Could not get location. Please allow it in the browser.', gpsNo: 'Location is not available in this browser.', myLoc: 'My location', all: 'Tap to see all prayer times', full: "Today's prayer times", sun: 'Sunrise', sunset: 'Sunset', forb: 'Times when prayer is not allowed (approx.)', fSunrise: 'Sunrise', fNoon: 'Midday', fSunset: 'Before sunset', sehri: 'Next suhoor ends', iftar: 'Next iftar', toSehri: 'Until suhoor ends', toIftar: 'Until iftar', leftShort: 'time left',  close: 'Close', note: 'Times are calculated on your device (Karachi method). They can differ by 1–2 minutes from your mosque timetable.', p: { fajr: 'Fajr', sunrise: 'Sunrise', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Isha' } },
    ar: { left: 'المتبقي من الوقت', startsIn: 'يبدأ بعد', running: 'الآن', gap: 'ليس وقت صلاة الآن', gapSub: 'وقت الإشراق والضحى بعد الشروق', settings: 'إعدادات مواقيت الصلاة', madhab: 'المذهب (وقت العصر)', hanafi: 'حنفي', shafi: 'شافعي / مالكي / حنبلي', district: 'المحافظة (بنغلاديش)', gps: 'استخدم موقعي', gpsBusy: 'جارٍ تحديد الموقع…', gpsFail: 'تعذّر تحديد الموقع. اسمح به في المتصفح.', gpsNo: 'الموقع غير متاح في هذا المتصفح.', myLoc: 'موقعي', all: 'اضغط لعرض كل مواقيت الصلاة', full: 'مواقيت صلاة اليوم', sun: 'الشروق', sunset: 'الغروب', forb: 'أوقات النهي عن الصلاة (تقريبي)', fSunrise: 'عند الشروق', fNoon: 'وقت الزوال', fSunset: 'قبل الغروب', sehri: 'انتهاء السحور القادم', iftar: 'الإفطار القادم', toSehri: 'حتى انتهاء السحور', toIftar: 'حتى الإفطار', leftShort: 'المتبقي',  close: 'إغلاق', note: 'تُحسب الأوقات على جهازك (طريقة كراتشي) وقد تختلف دقيقة أو دقيقتين عن جدول المسجد.', p: { fajr: 'الفجر', sunrise: 'الشروق', dhuhr: 'الظهر', asr: 'العصر', maghrib: 'المغرب', isha: 'العشاء' } }
  };

  var KEY = 'zikr.prayer.v1';
  var S = { mode: 'district', district: 'dhaka', lat: null, lng: null, madhab: 'hanafi' };
  try { var sv = JSON.parse(localStorage.getItem(KEY) || 'null'); if (sv && typeof sv === 'object') for (var k in sv) if (k in S) S[k] = sv[k]; } catch (e) { /* ignore */ }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } }

  function ui() { var l = document.documentElement.lang; return TX[l] ? l : 'bn'; }
  function tx(k) { return TX[ui()][k]; }
  var NUMLOC = { bn: 'bn-BD', en: 'en', ar: 'ar-EG' };
  function digits(s) {
    if (ui() === 'en') return s;
    var base = ui() === 'bn' ? 0x09E6 : 0x0660;
    return String(s).replace(/[0-9]/g, function (d) { return String.fromCharCode(base + (+d)); });
  }
  function distObj() { for (var i = 0; i < D.length; i++) if (D[i][0] === S.district) return D[i]; return D[0]; }
  function place() {
    if (S.mode === 'gps' && S.lat != null) return { lat: S.lat, lng: S.lng, tz: undefined, name: tx('myLoc') };
    var d = distObj(); return { lat: d[4], lng: d[5], tz: 'Asia/Dhaka', name: ui() === 'en' ? d[2] : d[1] };
  }
  function calc(date, p) {
    var prm = A.CalculationMethod.Karachi();
    prm.madhab = S.madhab === 'shafi' ? A.Madhab.Shafi : A.Madhab.Hanafi;
    return new A.PrayerTimes(new A.Coordinates(p.lat, p.lng), date, prm);
  }
  function hm(date, p) {
    var parts = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: p.tz }).formatToParts(date);
    var h = '', m = '';
    parts.forEach(function (x) { if (x.type === 'hour') h = x.value; if (x.type === 'minute') m = x.value; });
    return digits(h + ':' + m);
  }
  function clock(ms) {
    var s = Math.max(0, Math.floor(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
    function z(n) { return (n < 10 ? '0' : '') + n; }
    return digits(z(h) + ':' + z(m) + ':' + z(x));
  }
  /* calendar day in the chosen place, so the day boundary is right even when the device is in another country */
  function dayOf(date, p, off) {
    var f = new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit', timeZone: p.tz }).format(date).split('-');
    return new Date(Date.UTC(+f[0], +f[1] - 1, +f[2] + off, 12, 0, 0));
  }
  function timeline(now, p) {
    var segs = [];
    for (var off = -1; off <= 1; off++) {
      var pt = calc(dayOf(now, p, off), p);
      segs.push({ k: 'fajr', a: pt.fajr, b: pt.sunrise }, { k: 'gap', a: pt.sunrise, b: pt.dhuhr }, { k: 'dhuhr', a: pt.dhuhr, b: pt.asr },
        { k: 'asr', a: pt.asr, b: pt.maghrib }, { k: 'maghrib', a: pt.maghrib, b: pt.isha }, { k: 'isha', a: pt.isha, b: null });
    }
    for (var i = 0; i < segs.length; i++) if (!segs[i].b) segs[i].b = segs[i + 1] ? segs[i + 1].a : new Date(segs[i].a.getTime() + 36e5 * 8);
    return segs;
  }

  /* ---------- DOM ---------- */
  var root = document.getElementById('waqt');
  if (!root) return;
  root.innerHTML =
    '<div class="waqt-card">' +
      '<div class="waqt-txt"><p class="waqt-l1" id="waqtL1"></p><p class="waqt-l2" id="waqtL2"></p><button type="button" class="waqt-all" id="waqtAll"><span id="waqtAllT"></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>' +
      '<button type="button" class="waqt-gear" id="waqtGear" aria-expanded="false" aria-controls="waqtSheet"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.488.488 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/></svg></button>' +
    '</div>' +
    '<div class="waqt-sheet" id="waqtSheet" hidden>' +
      '<h2 id="wsTitle"></h2>' +
      '<div class="wf"><span id="wsMadhab"></span><div class="wseg" id="wMadhab" role="group"><button type="button" data-v="hanafi"></button><button type="button" data-v="shafi"></button></div></div>' +
      '<div class="wf"><span id="wsDistrict"></span><button type="button" class="wpickbtn" id="wDistrict" aria-haspopup="dialog"><b id="wDistrictV"></b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>' +
      '<button type="button" class="wgps" id="wGps"></button><p class="wmsg" id="wMsg" role="status"></p>' +
            '<p class="wnote" id="wNote"></p>' +
    '</div>';
  var full = document.createElement('div');
  full.className = 'wfull'; full.id = 'waqtFull'; full.hidden = true; full.setAttribute('role', 'dialog'); full.setAttribute('aria-modal', 'true');
  full.innerHTML = '<div class="wf-in"><button type="button" class="wf-close" id="wfClose"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>' +
    '<header class="wf-head"><h2 id="wfTitle"></h2><p id="wfDate"></p><div class="wf-sun"><div><b id="wfRise"></b><span id="wfRiseL"></span></div><div><b id="wfSet"></b><span id="wfSetL"></span></div></div></header>' +
    '<div class="wf-main"><div class="wf-ring"><p class="wf-cur" id="wfCur"></p><div class="wf-dial"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" class="wf-track"/><circle cx="60" cy="60" r="52" class="wf-prog" id="wfProg" transform="rotate(-90 60 60)"/></svg><b id="wfClock"></b></div><p class="wf-sub" id="wfSub"></p></div><ul class="wf-list" id="wfList"></ul></div>' +
    '<section class="wf-box"><h3 id="wfForb"></h3><ul class="wf-forb" id="wfForbL"></ul></section>' +
    '<section class="wf-box wf-fast"><div><b id="wfSehri"></b><span id="wfSehriL"></span></div><div><b id="wfIftar"></b><span id="wfIftarL"></span></div><div class="wf-cd"><b id="wfCd"></b><span id="wfCdL"></span></div></section>' +
    '<p class="wnote" id="wfNote"></p></div>';
  document.body.appendChild(full);
  var $ = function (id) { return document.getElementById(id); };
  var gearBtn = $('waqtGear'), sheet = $('waqtSheet'), busyGps = false;

  var DCOL = { dhaka: '#dcefe3', khulna: '#fbefc4', barishal: '#d6ebf7', chattogram: '#f9dcdc', sylhet: '#e5dcf4', rajshahi: '#fde2c6', rangpur: '#d3efec', mymensingh: '#ecf1c6' };
  var pick = document.createElement('div');
  pick.className = 'wpick'; pick.id = 'wPick'; pick.hidden = true; pick.setAttribute('role', 'dialog'); pick.setAttribute('aria-modal', 'true');
  document.body.appendChild(pick);
  function dname(d) { return ui() === 'en' ? d[2] : d[1]; }
  function renderPick() {
    var html = '<div class="wpick-in"><div class="wpick-head"><h2>' + tx('district') + '</h2><button type="button" class="wf-close wpick-x" id="wPickX" aria-label="' + tx('close') + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button></div>';
    Object.keys(DIV).forEach(function (dk) {
      html += '<section class="wdiv" style="--dc:' + DCOL[dk] + '"><h3>' + DIV[dk][ui() === 'en' ? 1 : 0] + '</h3><div class="wchips">';
      D.forEach(function (d) {
        if (d[3] === dk) html += '<button type="button" class="wchip' + (S.mode !== 'gps' && S.district === d[0] ? ' on' : '') + '" data-d="' + d[0] + '">' + dname(d) + '</button>';
      });
      html += '</div></section>';
    });
    pick.innerHTML = html + '</div>';
  }
  function openPick() { renderPick(); pick.hidden = false; document.body.classList.add('wf-lock'); var on = pick.querySelector('.wchip.on'); if (on) on.scrollIntoView({ block: 'center' }); }
  function closePick() { pick.hidden = true; if (full.hidden) document.body.classList.remove('wf-lock'); $('wDistrict').focus(); }
  pick.addEventListener('click', function (e) {
    if (e.target.closest('#wPickX')) { closePick(); return; }
    var c = e.target.closest('.wchip'); if (!c) return;
    S.mode = 'district'; S.district = c.dataset.d; save(); lastKey = ''; $('wMsg').textContent = ''; fillSelects(); tick(); closePick();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pick.hidden) closePick(); });
  function fillSelects() {
    var m = $('wMadhab').children;
    m[0].textContent = tx('hanafi'); m[1].textContent = tx('shafi');
    for (var i = 0; i < m.length; i++) m[i].setAttribute('aria-pressed', String(m[i].dataset.v === S.madhab));
    $('wDistrictV').textContent = S.mode === 'gps' ? tx('myLoc') : dname(distObj());
  }
  function texts() {
    $('wsTitle').textContent = tx('settings'); $('wsMadhab').textContent = tx('madhab'); $('wsDistrict').textContent = tx('district');
    $('wGps').textContent = tx('gps'); $('wNote').textContent = tx('note');
    $('waqtAllT').textContent = tx('all'); $('wfClose').setAttribute('aria-label', tx('close')); gearBtn.setAttribute('aria-label', tx('settings')); gearBtn.title = tx('settings');
    fillSelects();
  }
  var segCache = null, lastKey = '';
  function tick() {
    var now = new Date(), p = place();
    var key = S.mode + S.district + S.lat + S.lng + S.madhab + ui() + dayOf(now, p, 0).getTime();
    if (key !== lastKey) { lastKey = key; segCache = timeline(now, p); }
    var seg = null;
    for (var i = 0; i < segCache.length; i++) if (now >= segCache[i].a && now < segCache[i].b) { seg = segCache[i]; break; }
    if (!seg) { segCache = timeline(now, p); return; }
    var L = TX[ui()], l1, l2;
    if (seg.k === 'gap') {
      var nm = L.p.dhuhr;
      l1 = nm + ' ' + L.startsIn + ': <b>' + clock(seg.b - now) + '</b>';
      l2 = L.gap + ' · ' + L.gapSub + ' · ' + p.name;
    } else {
      var n = L.p[seg.k];
      l1 = n + ' ' + L.left + ': <b>' + clock(seg.b - now) + '</b>';
      l2 = n + ' ' + L.running + ': ' + hm(seg.a, p) + '–' + hm(seg.b, p) + ' · ' + p.name;
    }
    if (!full.hidden) renderFull(now, p, seg);
    $('waqtL1').innerHTML = l1; $('waqtL2').textContent = l2;
  }

  function renderFull(now, p, seg) {
    var L = TX[ui()], pt = calc(dayOf(now, p, 0), p), nx = calc(dayOf(now, p, 1), p), rows = [['fajr', pt.fajr, pt.sunrise], ['dhuhr', pt.dhuhr, pt.asr], ['asr', pt.asr, pt.maghrib], ['maghrib', pt.maghrib, pt.isha], ['isha', pt.isha, nx.fajr]];
    $('wfTitle').textContent = L.full;
    $('wfDate').textContent = new Intl.DateTimeFormat(NUMLOC[ui()], { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: p.tz }).format(now) + ' · ' + p.name;
    $('wfRise').textContent = hm(pt.sunrise, p); $('wfRiseL').textContent = L.sun; $('wfSet').textContent = hm(pt.maghrib, p); $('wfSetL').textContent = L.sunset;
    $('wfList').innerHTML = rows.map(function (r) { return '<li' + (seg.k === r[0] ? ' class="on"' : '') + '><span>' + L.p[r[0]] + '</span><b>' + hm(r[1], p) + ' – ' + hm(r[2], p) + '</b></li>'; }).join('');
    var gap = seg.k === 'gap';
    $('wfCur').textContent = gap ? L.gap : L.p[seg.k];
    $('wfSub').textContent = gap ? L.p.dhuhr + ' ' + L.startsIn : L.leftShort;
    $('wfClock').textContent = clock(seg.b - now);
    var frac = Math.min(1, Math.max(0, (now - seg.a) / (seg.b - seg.a))), C = 2 * Math.PI * 52;
    $('wfProg').setAttribute('stroke-dasharray', (C * (1 - frac)).toFixed(1) + ' ' + C.toFixed(1));
    var M = 6 * 60000;
    $('wfForb').textContent = L.forb;
    $('wfForbL').innerHTML = [[L.fSunrise, pt.sunrise, new Date(pt.sunrise.getTime() + 15 * 60000)], [L.fNoon, new Date(pt.dhuhr.getTime() - M), pt.dhuhr], [L.fSunset, new Date(pt.maghrib.getTime() - 15 * 60000), pt.maghrib]]
      .map(function (r) { return '<li><span>' + r[0] + '</span><b>' + hm(r[1], p) + ' – ' + hm(r[2], p) + '</b></li>'; }).join('');
    var sehri = now < pt.fajr ? pt.fajr : nx.fajr, iftar = now < pt.maghrib ? pt.maghrib : nx.maghrib;
    $('wfSehri').textContent = hm(sehri, p); $('wfSehriL').textContent = L.sehri; $('wfIftar').textContent = hm(iftar, p); $('wfIftarL').textContent = L.iftar;
    var toS = sehri - now, toI = iftar - now, sehriNext = toS < toI;
    $('wfCd').textContent = clock(sehriNext ? toS : toI); $('wfCdL').textContent = sehriNext ? L.toSehri : L.toIftar;
    $('wfNote').textContent = L.note;
  }
  function openFull() { full.hidden = false; document.body.classList.add('wf-lock'); tick(); $('wfClose').focus(); }
  function closeFull() { full.hidden = true; document.body.classList.remove('wf-lock'); $('waqtAll').focus(); }
  $('waqtAll').addEventListener('click', openFull);
  $('wfClose').addEventListener('click', closeFull);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !full.hidden) closeFull(); });
  gearBtn.addEventListener('click', function () {
    var open = sheet.hidden; sheet.hidden = !open; gearBtn.setAttribute('aria-expanded', String(open));
    if (open) texts();
  });
  $('wMadhab').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    S.madhab = b.dataset.v; save(); lastKey = ''; fillSelects(); tick();
  });
  $('wDistrict').addEventListener('click', openPick);
  $('wGps').addEventListener('click', function () {
    if (busyGps) return;
    if (!navigator.geolocation) { $('wMsg').textContent = tx('gpsNo'); return; }
    busyGps = true; $('wMsg').textContent = tx('gpsBusy');
    navigator.geolocation.getCurrentPosition(function (pos) {
      busyGps = false; $('wMsg').textContent = '';
      S.mode = 'gps'; S.lat = pos.coords.latitude; S.lng = pos.coords.longitude; save(); lastKey = ''; fillSelects(); tick();
    }, function () { busyGps = false; $('wMsg').textContent = tx('gpsFail'); }, { enableHighAccuracy: false, timeout: 15000, maximumAge: 600000 });
  });
  new MutationObserver(function () { lastKey = ''; texts(); tick(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  /* tell the CSS how tall the fixed header is, so the banner can sit right under it */
  function setHdr() { var h = document.querySelector('header.top'); if (h) document.documentElement.style.setProperty('--hdr', h.offsetHeight + 'px'); }
  setHdr(); window.addEventListener('resize', setHdr); window.addEventListener('load', setHdr);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(setHdr);
  texts(); tick(); setInterval(tick, 1000);
  window.__waqt = { S: S, tick: tick };
})();
