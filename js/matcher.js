/*
 * Zikr matcher
 * Turns any text (Arabic, Urdu, Bengali, Hindi, English) into a rough
 * "sound skeleton" (consonants only, written in Latin letters) and then counts
 * how many times a phrase occurs, allowing a few small differences.
 * So "আস্তাগফিরুল্লাহ", "أستغفر الله" and "astagfirullah" all look the same.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ZikrMatcher = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var MAP = {};
  function add(chars, to) { chars.split(' ').forEach(function (c) { if (c) MAP[c] = to; }); }

  /* Arabic + Urdu */
  add('ب', 'b'); add('پ', 'p'); add('ت ط ٹ ة', 't'); add('ث س ص ش ژ', 's'); add('ج', 'j'); add('چ', 's');
  add('ح ه ہ ھ ۃ ۂ', 'h'); add('خ ك ک ق', 'k'); add('د ض ڈ', 'd'); add('ذ ز ظ', 's'); add('ر ڑ', 'r');
  add('ف', 'f'); add('غ گ', 'g'); add('ل', 'l'); add('م', 'm'); add('ن ں', 'n');
  /* Arabic vowels, hamza, ayn and marks are dropped */

  /* Bengali */
  add('ক খ', 'k'); add('গ ঘ', 'g'); add('ঙ ণ ন ঞ ং', 'n'); add('চ ছ', 's'); add('জ ঝ য', 'j');
  add('ট ঠ ত থ ৎ', 't'); add('ড ঢ দ ধ', 'd'); add('প', 'p'); add('ফ', 'f'); add('ব ভ', 'b'); add('ম', 'm');
  add('র ড় ঢ়', 'r'); add('ল', 'l'); add('শ ষ স', 's'); add('হ ঃ', 'h');

  /* Hindi (Devanagari) */
  add('क ख क़ ख़', 'k'); add('ग घ ग़', 'g'); add('ङ ण न ञ ं', 'n'); add('च छ', 's'); add('ज झ', 'j'); add('ज़', 's');
  add('ट ठ त थ', 't'); add('ड ढ द ध', 'd'); add('प', 'p'); add('फ फ़', 'f'); add('ब भ', 'b'); add('म', 'm');
  add('र ड़ ढ़', 'r'); add('ल', 'l'); add('श ष स', 's'); add('ह ः', 'h');

  var DIGRAPHS = [
    ['sh', 's'], ['gh', 'g'], ['kh', 'k'], ['th', 't'], ['dh', 'd'], ['ch', 's'], ['ph', 'f'],
    ['bh', 'b'], ['ck', 'k'], ['ts', 's'], ['zh', 's']
  ];
  var LATIN = { q: 'k', x: 'ks', z: 's', v: 'f', c: 'k' };  /* hard c = k ; "ch" was already turned into s above */

  function skeleton(text) {
    if (!text) return '';
    var t = String(text).normalize('NFC').toLowerCase();
    /* Latin: remove accents, apostrophes, then handle digraphs before the letter map */
    var latinPart = t.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    var out = '';
    var i, ch;
    /* first reduce digraphs only inside Latin runs */
    latinPart = latinPart.replace(/[a-z]+/g, function (w) {
      DIGRAPHS.forEach(function (d) { w = w.split(d[0]).join(d[1]); });
      return w;
    });
    for (i = 0; i < latinPart.length; i++) {
      ch = latinPart.charAt(i);
      if (ch >= 'a' && ch <= 'z') {
        if ('aeiouyw'.indexOf(ch) !== -1) continue;
        out += (LATIN[ch] !== undefined ? LATIN[ch] : ch);
      } else if (MAP[ch] !== undefined) {
        out += MAP[ch];
      }
      /* everything else (vowels, marks, spaces, digits, punctuation) is ignored */
    }
    /* "c" typed as hard c was mapped to k; real "ch" digraph became "c" and stays */
    return out;
  }

  function editDistance(a, b, limit) {
    var la = a.length, lb = b.length;
    if (Math.abs(la - lb) > limit) return limit + 1;
    var prev = [], cur = [], i, j;
    for (j = 0; j <= lb; j++) prev[j] = j;
    for (i = 1; i <= la; i++) {
      cur[0] = i;
      var rowMin = cur[0];
      for (j = 1; j <= lb; j++) {
        var cost = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
        if (cur[j] < rowMin) rowMin = cur[j];
      }
      if (rowMin > limit) return limit + 1;
      var tmp = prev; prev = cur; cur = tmp;
    }
    return prev[lb];
  }

  /* how many small differences we accept for a pattern of this length */
  function tolerance(len, lenient) {
    if (lenient === 2) return len <= 6 ? 1 : len <= 11 ? 2 : 3;   /* loose */
    if (lenient) return len <= 9 ? 1 : len <= 13 ? 2 : 3;         /* sounds folded, same tolerance */
    if (len <= 9) return 1;
    if (len <= 13) return 2;
    return 3;
  }
  /* lenient pass: sounds that are easy to mix up are treated as one (t/d, k/g, s/j, b/p/f, n/m) */
  var FOLD = { d: 't', g: 'k', j: 's', p: 'b', f: 'b', m: 'n' };
  function fold(s) {
    var o = '';
    for (var i = 0; i < s.length; i++) o += FOLD[s.charAt(i)] || s.charAt(i);
    return o;
  }

  /*
   * Count how many times `pattern` fits into `text`, even when the phrases are
   * said back to back with no pause. The text is cut into pieces of about the
   * phrase length; the cut that gives the most good pieces wins (and, on a tie,
   * the one with the fewest small mistakes). Noise between phrases is skipped.
   */
  function countSkeleton(text, pattern, lenient) {
    if (lenient) { text = fold(text); pattern = fold(pattern); }
    var n = pattern.length;
    if (n < 3 || !text) return 0;
    var tol = tolerance(n, lenient), m = text.length, i, L;
    var cnt = [], cost = [];
    for (i = 0; i <= m; i++) { cnt[i] = -1; cost[i] = 0; }
    cnt[0] = 0;
    function relax(j, c, w) {
      if (c > cnt[j] || (c === cnt[j] && w < cost[j])) { cnt[j] = c; cost[j] = w; }
    }
    for (i = 0; i < m; i++) {
      if (cnt[i] < 0) continue;
      relax(i + 1, cnt[i], cost[i]);                       /* skip one letter of noise */
      var win = lenient === 2 ? 1 : tol;
      for (L = Math.max(2, n - win); L <= n + win && i + L <= m; L++) {
        var d = editDistance(pattern, text.substr(i, L), tol);
        if (d <= tol) relax(i + L, cnt[i] + 1, cost[i] + d);
      }
    }
    return Math.max(0, cnt[m]);
  }

  /* count a phrase (any script) in a transcript (any script) */
  function count(transcript, phrases, loose) {
    var s = skeleton(transcript);
    var list = Array.isArray(phrases) ? phrases : [phrases];
    var best = 0;
    for (var k = 0; k < list.length; k++) {
      var p = skeleton(list[k]);
      var c = Math.max(countSkeleton(s, p), countSkeleton(s, p, loose ? 2 : 1));
      if (c > best) best = c;
    }
    return best;
  }

  return { skeleton: skeleton, count: count, countSkeleton: countSkeleton, editDistance: editDistance };
});
