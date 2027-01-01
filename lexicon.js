/* Turns the ranked words of freq.js into the level lists and the verb pool, and keeps the details Claude looks up for them.
   Only everyday and workplace words are asked: a line of freq.js without a meaning, and the DROP words of focus.js, are left out of every list.
   A1 = the 3,000 most used words, A2 = 3,001 to 5,000, B1 = 5,001 to 7,000, B2 = 7,001 to 9,000.
   Entries of words.js keep their own meanings and examples and move to the level where they rank; phrases and unranked words stay as extras. */
const BAND = { A1:[0, 3000], A2:[3000, 5000], B1:[5000, 7000], B2:[7000, 9000] };
const bandText = l => (BAND[l][0] + 1).toLocaleString('en') + ' to ' + BAND[l][1].toLocaleString('en');
const FAMOF = {}, MOVED = {}, LEXW = {}, VRANK = {}, OFFW = {}; // OFFW: words left out, kept only so that saved answers and a test already started still work
const OFF_EXTRA = new Set(['essor', 'néfaste', "Il n'en reste pas moins que", "Se rendre à l'évidence"]);
const bareOf = w => w.replace(/^(se |s')/, '');
const famOf = w => FAMOF[w] || FAMOF[bareOf(w)] || w; // words with the same root share a family
{
  const sort = k => /[mfx]/.test(k) ? 'n' : k === 'd' ? 'a' : k, rich = {}, bands = { A1:[], A2:[], B1:[], B2:[] };
  for (const l in bands) for (const w of WORDS[l]) if (w.k !== 'p') rich[w.w] ||= { l, w };
  FREQ_RAW.trim().split('\n').forEach((line, i) => {
    const [w, k, f = '', fam, v = '', m = '', need = ''] = line.split('|'), l = Object.keys(BAND).find(b => i < BAND[b][1]), own = rich[w];
    FAMOF[w] = FAMOF[bareOf(w)] = 'f' + fam;
    let e;
    if (own && sort(own.w.k) === sort(k)) { e = own.w; own.used = true; if (e.pm && m) e.m = [...new Set([...e.m, ...m.split(' / ').map(x => x.trim())])]; if (own.l !== l) MOVED[own.l + '|' + w] = l + '|' + w; }
    else {
      e = { w, k:k === 'x' ? 'm' : k === 'd' ? 'a' : k, m:m ? m.split(' / ').map(x => x.trim()) : [], thin:true };
      if (k === 'x') e.both = true;
      if (k === 'a') e.adj = { f:f === '=' ? w : f, place:'either' };
      if (k === 'd') e.adv = { place:'either' };
    }
    e.rank = i + 1; LEXW[w] = e;
    if ((e.thin && !m) || DROP.has(w)) { e.off = true; OFFW[l + '|' + w] = e; } else bands[l].push(e);
    if (need && !OBJ[w]) e.obj = { a:[need], cue:need === '-' ? '' : 'quelqu’un ou quelque chose', ex:'', exEn:'' }; // until Claude has looked up a better example
    if (k === 'v') { VRANK[bareOf(w)] = i + 1; if (v) {
      const g = +v[0], fl = v.slice(1), refl = bareOf(w) !== w, bare = bareOf(w);
      if (!VMAP[w]) VMAP[w] = { inf:w, en:m.replace(/ \/ /g, ', '), g, core:false, both:fl.includes('b'), refl, bare, lv:l, etre:refl || /[eb]/.test(fl), only:fl.includes('o'), b:base(bare, g, fl) };
      if (e.off) VMAP[w].off = true; if (e.obj) VMAP[w].obj ||= e.obj;
    } }
  });
  for (const l in bands) { // extras are spread evenly through the level
    for (const w of WORDS[l]) if (OFF_EXTRA.has(w.w)) { w.off = true; OFFW[l + '|' + w.w] = w; }
    const extra = WORDS[l].filter(w => !w.off && !(rich[w.w]?.w === w && rich[w.w].used)), step = Math.floor(bands[l].length / (extra.length + 1));
    const list = []; bands[l].forEach((e, i) => { list.push(e); if ((i + 1) % step === 0 && extra.length) list.push(extra.shift()); });
    WORDS[l] = byTheme(list.concat(extra)); // what is needed at work, in interviews and in daily life comes first
  }
}
for (const w of PM_WORDS) { const l = LEVELS.find(l => WORDS[l].some(x => x.w === w)); if (l) MOVED['PM|' + w] = l + '|' + w; } // saved answers follow the word into its level
const VERBS_BY_USE = Object.values(VMAP).filter(v => !v.off).map(v => { v.rank = VRANK[v.bare] || 9999; return v; }).sort((a, b) => a.rank - b.rank);
const POOLS = {};
pool = lv => POOLS[lv] ||= VERBS_BY_USE.filter(v => v.rank <= BAND[lv][1] || LEVELS.indexOf(v.lv) <= LEVELS.indexOf(lv)); // the most used verbs, at every level

/* ---------- details looked up by Claude: meaning, example, place, preposition ---------- */
const Lex = (() => {
  const KEY = 'cahier-lex', busy = new Set(); let det = {};
  try { det = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}
  const t = (x, n) => typeof x === 'string' ? x.trim().slice(0, n) : '', page = w => 'lex-' + Math.floor((LEXW[w].rank - 1) / 100);
  function apply(w) {
    const e = LEXW[w], d = det[w]; if (!e || !d || !e.thin) return;
    e.m = [...new Set([...e.m, ...d.m])]; e.ex = d.ex; e.exEn = d.en; e.thin = false;
    if (e.adj && d.pl) e.adj.place = d.pl; if (e.adv && d.pl) e.adv.place = d.pl;
    if (e.k === 'v' && d.prep && !OBJ[w]) e.obj = { a:[d.prep], cue:d.prep === '-' ? '' : d.obj || 'quelque chose', ex:d.ex, exEn:d.en };
    const v = VMAP[w]; if (v) { if (!v.en) v.en = d.m.join(', '); if (e.obj) v.obj = e.obj; }
  }
  Object.keys(det).forEach(apply);
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(det)); } catch {} };
  return {
    thin:w => !!LEXW[w]?.thin, busy,
    doc:id => { const d = {}; for (const w in det) if (LEXW[w] && page(w) === id) d[w] = det[w]; return { kind:'lex', d }; },
    docs:() => [...new Set(Object.keys(det).filter(w => LEXW[w]).map(page))],
    merge(d) { for (const w in d) if (!det[w] && Array.isArray(d[w]?.m)) { det[w] = d[w]; apply(w); } keep(); },
    async load(list, ask) { // returns the documents to save
      const l = list.filter(w => LEXW[w]?.thin && !busy.has(w)); if (!l.length) return [];
      l.forEach(w => busy.add(w));
      try {
        const name = { m:'masculine noun', f:'feminine noun', v:'verb', a:'adjective', g:'small word (pronoun, preposition, conjunction, number or determiner)' };
        const a = await ask.json(`Dictionary details for French words, for an English-speaking learner. For each word, in the kind given, return the everyday sense first.
Return only a JSON array with one object per word, in the same order: {"w":"copied exactly","m":["1 to 3 short English meanings, verbs with to"],"ex":"a short, natural, correct French sentence that uses it","en":"that sentence in English","place":"adjectives only: before, after or either (beside the noun); adverbs only: middle (between auxiliary and participle), edge (start or end of the sentence) or either","prep":"verbs only: what stands before its usual object: 0 for nothing, à, de, or - if it takes no object","obj":"verbs only: a short typical French object with its article, such as un repas, without the preposition"}
Leave out keys that do not apply. Keep examples simple and suitable for everyone.
Words: ${JSON.stringify(l.map(w => { const e = LEXW[w]; return { w, kind:e.both ? 'noun used for both genders' : e.adv ? 'adverb' : name[e.k] }; }))}`, { modelTier:'default' });
        const out = new Set();
        for (const x of Array.isArray(a) ? a : []) {
          const w = x?.w, m = (Array.isArray(x?.m) ? x.m : []).map(y => t(y, 60)).filter(Boolean).slice(0, 3); if (!l.includes(w) || !m.length) continue;
          const e = LEXW[w], d = { m, ex:t(x.ex, 200), en:t(x.en, 200) };
          if ((e.adj ? ['before', 'after'] : e.adv ? ['middle', 'edge'] : []).includes(x.place)) d.pl = x.place;
          if (e.k === 'v' && ['0', 'à', 'de', '-'].includes(String(x.prep))) { d.prep = String(x.prep); d.obj = t(x.obj, 40); }
          det[w] = d; apply(w); out.add(page(w));
        }
        keep(); return [...out];
      } finally { l.forEach(w => busy.delete(w)); }
    } };
})();
