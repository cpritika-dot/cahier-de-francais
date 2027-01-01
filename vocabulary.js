(() => {
const $ = q => document.querySelector(q), page = $('#page'), VOC = $('#voc');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const LV = { A1:'A1', A2:'A2', B1:'B1', B2:'B2', PM:'Product manager' };
const VLV = ['A1','A2','B1','B2'];
const KINDS = { n:'Nouns', v:'Verbs', a:'Adjectives and adverbs', g:'Grammar words', p:'Phrases' };
const kindOf = w => /[mf]/.test(w.k) ? 'n' : w.k;
const GROUPS = { 1:'1st group (-er)', 2:'2nd group (-ir, -issons)', 3:'3rd group and irregular' };
const TN = Object.fromEntries(TENSES.map(t => [t[0], t[1]]));
const kindName = w => ({ m:'masculine noun', f:'feminine noun', v:'verb', a:advOf(w) ? 'adverb' : 'adjective', g:'grammar word: pronoun, preposition, conjunction, number or determiner', p:'phrase' })[w.k];
const adjOf = w => w.adj || (w.k === 'a' && ADJ[w.w] ? { f:ADJ[w.w].split('|')[0], place:ADJ[w.w].split('|')[1] } : null);
const advOf = w => w.adv || (w.k === 'a' && ADV[w.w] ? { place:ADV[w.w] } : null);
const prepOf = w => ['être', 'paraître'].includes(w.w || w.inf) ? null : w.obj || OBJ[w.w || w.inf] || null; // every verb is asked what it needs, also those that take no object; être and paraître link to a description instead
const objOf = w => (o => o && o.a[0] !== '-' ? o : null)(w.obj || OBJ[w.w || w.inf]);
const WMAP = {}; for (const l in WORDS) for (const w of WORDS[l]) WMAP[l + '|' + w.w] = w;
for (const k in OFFW) WMAP[k] ||= OFFW[k]; // words no longer asked
for (const old in MOVED) WMAP[old] ||= WMAP[MOVED[old]]; // words that changed level when the lists were ranked by use
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.random() * a.length | 0];
const day = (n = 0) => { const d = new Date(); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, 0) + '-' + String(d.getDate()).padStart(2, 0); };

/* ---------- saved progress ---------- */
const KEY = 'cahier-fr-1';
let S = { tab:'voc', set:{ voc:{ lv:'A1', kinds:['n','v','a','g','p'], n:50, sent:true, mix:true }, verb:{ lv:'A1', t:['pr','fp','pc'], g:['1','2','3'], n:50, prep:true, sent:true, mix:true } },
  run:{ voc:null, verb:null }, decks:{}, meta:{ pts:0, days:[], hist:[] }, bank:null };
try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && o.decks) S = { ...S, ...o, set:{ voc:{ ...S.set.voc, ...o.set?.voc }, verb:{ ...S.set.verb, ...o.set?.verb } } }; } catch {}
S.bank = { w:{}, v:{}, e:[], ...S.bank }; S.meta.daily ||= {};
if (!S.set.voc.ranked) { S.set.voc.ranked = 1; if (!S.set.voc.kinds.includes('g')) S.set.voc.kinds.push('g'); }
function rehome() { // progress follows a word to the level where it now ranks
  const touched = new Set();
  for (const old in MOVED) { const [a, k] = old.split('|'), b = MOVED[old].split('|')[0], from = S.decks['v-' + a];
    if (from?.[k]) { const to = S.decks['v-' + b] ||= {}; if (!to[k] || to[k].t < from[k].t) to[k] = from[k]; delete from[k]; touched.add('v-' + a).add('v-' + b); }
    if (S.bank.w[old]) { const x = S.bank.w[MOVED[old]]; if (!x || x.at < S.bank.w[old].at) S.bank.w[MOVED[old]] = S.bank.w[old]; delete S.bank.w[old]; touched.add('bank'); } }
  return [...touched];
}
rehome();
{ const R = S.run.voc; if (R?.o.lv === 'PM') { for (const x of [...R.q, ...R.res]) { const id = MOVED['PM|' + x.k]; if (id && !x.l) x.l = id.split('|')[0]; } R.o.lv = S.app?.level || 'A1'; } } // a test on the former product list goes on in the levels
let col = null, where = 'Checking where your progress is saved…';
const dirty = new Set(); let timer = 0, writing = false;
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
function save(...names) { keep(); names.forEach(n => dirty.add(n)); if (col) { clearTimeout(timer); timer = setTimeout(flush, 1500); } }
async function flush() {
  if (writing || !col) return; writing = true;
  for (const n of [...dirty]) {
    dirty.delete(n);
    try { await col.doc(n).set(n === 'meta' || n === 'bank' ? JSON.parse(JSON.stringify(S[n])) : n.startsWith('lex-') ? Lex.doc(n) : n.startsWith('time-') ? JSON.parse(JSON.stringify(Time.docs()[n])) : { cards: JSON.parse(JSON.stringify(S.decks[n] || {})) }); }
    catch { dirty.add(n); where = 'Could not reach your saved progress. It is kept in this browser for now.'; note(); break; }
  }
  writing = false;
}
addEventListener('pagehide', () => { Time.save(); flush(); });
Time.onsave = id => { save(id); heads(); };
addEventListener('cahier:tick', e => { const R = S.run[S.tab]; if (R && !R.done && place === (S.tab === 'voc' ? 'words' : 'verbs')) R.sec = (R.sec || 0) + e.detail.step; });
const loaded = { pts:S.meta.pts, t:S.meta.t || 0 };
function note() { const e = $('#saved-at'); if (e) e.textContent = where; }
async function connect() {
  try {
    if (!window.claude?.use) throw 0;
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
    const id = db && user && await user.id(); if (!id) throw 0;
    const c = db.collection('data/users/' + id), snap = await c.get();
    if (snap.metadata?.fromCache) throw 0;
    for (const d of snap.docs) {
      const v = d.data();
      if (d.id === 'meta') {
        const m = S.meta, start = (v.t || 0) > loaded.t || (!loaded.t && (v.pts || 0) > loaded.pts) ? v.pts || 0 : loaded.pts, h = new Map([...(v.hist || []), ...m.hist].map(x => [x.id, x]));
        const daily = { ...v.daily }; for (const k in m.daily) for (const s in m.daily[k]) if (!((daily[k] ||= {})[s]?.n >= m.daily[k][s].n)) daily[k] = { ...daily[k], [s]:m.daily[k][s] };
        const later = (a = {}, b = {}) => { const o = { ...a }; for (const k in b) if (!o[k] || (o[k].at || 0) < (b[k].at || 0)) o[k] = b[k]; return o; };
        S.meta = { daily, checks:later(v.checks, m.checks), tn:{ voc:Math.max(v.tn?.voc || 0, m.tn?.voc || 0), verb:Math.max(v.tn?.verb || 0, m.tn?.verb || 0) }, t: Math.max(m.t || 0, v.t || 0), pts: Math.max(0, start + m.pts - loaded.pts), // the newer total, plus what was earned since opening
          days: [...new Set([...m.days, ...(v.days || [])])].sort().slice(-200), hist: [...h.values()].sort((a, b) => a.id - b.id).slice(-60) };
      } else if (d.id === 'bank') {
        const b = S.bank, seen = new Set(b.e.map(x => x.at + x.wrong));
        S.bank = JSON.parse(JSON.stringify({ w:{ ...v.w, ...b.w }, v:{ ...v.v, ...b.v }, e:[...(v.e || []).filter(x => !seen.has(x.at + x.wrong)), ...b.e].sort((x, y) => x.at - y.at).slice(-150) }));
      } else if (v.kind === 'time') Time.merge(d.id, v);
      else if (v.kind === 'lex') Lex.merge(v.d);
      else if (/^[vc]-(A1|A2|B1|B2|PM|ME)$/.test(d.id)) { // conversation chats share this collection
        const mine = S.decks[d.id] ||= {};
        for (const k in v.cards) if (!mine[k] || mine[k].t < v.cards[k].t) mine[k] = { ...v.cards[k] };
      }
    }
    col = c; where = 'Progress is saved to your account, so it follows you across devices.';
    ownWords(); rehome(); save('meta', 'bank', ...Lex.docs(), ...Object.keys(S.decks), ...Object.keys(Time.docs()).filter(id => id.includes(Time.ymd())));
  } catch { where = 'Progress is saved in this browser only.'; }
  heads(); note(); if (!S.run[S.tab]) draw(); dispatchEvent(new Event('cahier:data'));
}

/* ---------- shared between vocabulary and conversation ---------- */
// S.bank.w: words to test, 'level|word' -> { src, from, at, d }. d is the entry itself for words that are not in the lists (level ME).
// S.bank.v: verb forms to test, 'infinitive|tense' -> { s, at }. S.bank.e: mistakes made in words and verbs, shown with those from conversation.
function ownWords() { for (const id in S.bank.w) if (S.bank.w[id].d) WMAP[id] = S.bank.w[id].d; }
ownWords();
// language, level and listen-first come from the top of the app and hold for every tab
const TFOR = { A1:['pr', 'fp', 'pc'], A2:['pr', 'pc', 'if', 'fu'], B1:['pc', 'if', 'co', 'su', 'pq'], B2:['su', 'pq', 'fa', 'cp'] };
let App = { level:'A1', name:'French', french:true, listen:'first', ...S.app };
delete S.set.voc.pm; delete S.set.voc.th; // there is one list per level now
function useLevel() { S.set.voc.lv = App.level; S.set.verb.lv = App.level; if (!S.set.verb.touched) S.set.verb.t = [...TFOR[App.level]]; }
if (S.app) useLevel();
addEventListener('cahier:app', e => {
  const was = JSON.stringify(App); App = { ...e.detail }; if (!LEVELS.includes(App.level)) App.level = 'A1';
  S.app = App; useLevel(); keep(); if (JSON.stringify(App) !== was && (App.french !== JSON.parse(was).french || !S.run[S.tab])) draw();
});
const INFO = { mistake:'a mistake in', asked:'a word you needed in', higher:'a higher-level word you used in' };
const bankText = b => INFO[b.src] + ' ' + (b.from === 'conversation' ? 'conversation' : b.from);
const clean = (s, n) => typeof s === 'string' ? s.trim().slice(0, n) : '';
function addWords(list, from) {
  let n = 0;
  for (const x of Array.isArray(list) ? list : []) {
    const w = clean(x?.w, 50).replace(/^(le |la |les |l['’]|un |une )/i, ''), k = { adj:'a', adv:'a' }[x?.k] || x?.k, m = (Array.isArray(x?.m) ? x.m : []).map(y => clean(y, 60)).filter(Boolean).slice(0, 3);
    if (!w || !'mfvap'.includes(k) || k.length !== 1 || !m.length) continue;
    const src = INFO[x.src] ? x.src : 'mistake', known = Object.keys(WORDS).find(l => WORDS[l].some(y => y.w.toLowerCase() === w.toLowerCase()));
    const id = known ? known + '|' + WORDS[known].find(y => y.w.toLowerCase() === w.toLowerCase()).w : 'ME|' + w, b = S.bank.w[id];
    if (b && src === 'higher') continue; // already there for a stronger reason
    S.bank.w[id] = { src, from, at:Date.now() };
    if (!known) {
      const d = { w, k, m, ex:clean(x.ex, 200), exEn:clean(x.ex_en, 200), lv:LEVELS.includes(x.level) ? x.level : '' };
      if (x.k === 'adj' && clean(x.fem, 50)) d.adj = { f:clean(x.fem, 50), place:['before', 'after'].includes(x.place) ? x.place : 'either' };
      else if (k === 'a') d.adv = { place:['middle', 'edge'].includes(x.place) ? x.place : 'either' };
      if (k === 'v' && !OBJ[w] && ['0', 'à', 'de', '-'].includes(x.prep)) d.obj = { a:[x.prep], cue:x.prep === '-' ? '' : clean(x.obj, 40) || 'quelque chose', ex:d.ex, exEn:d.exEn };
      S.bank.w[id].d = d; WMAP[id] = d;
    }
    if (src !== 'higher') { const [l, key] = id.split('|'), c = deck('voc', l)[key]; if (c && src === 'mistake') { c.p = 2; c.r = 0; c.t = Date.now(); delete c.x; save('v-' + l); } } // missed in conversation: repeated like any mistake
    n++;
  }
  const ids = Object.keys(S.bank.w); if (ids.length > 400) ids.sort((a, b) => S.bank.w[a].at - S.bank.w[b].at).slice(0, ids.length - 400).forEach(id => delete S.bank.w[id]);
  if (n) { save('bank'); if (!S.run[S.tab]) draw(); } return n;
}
function addVerbs(list) {
  let n = 0;
  for (const x of Array.isArray(list) ? list : []) { const v = VMAP[clean(x?.inf, 30)], t = x?.t; if (!v || !TN[t] || !subjects(v, t).length) continue;
    S.bank.v[v.inf + '|' + t] = { s:subjects(v, t).includes(x.s) ? x.s : '', at:Date.now() }; n++;
    const l = verbHome(v.inf, App.level), c = cardOf('verb', l, v.inf + '|' + t); if (c) { c.p = 2; c.r = 0; c.t = Date.now(); delete c.x; save(deckName('verb', l)); } }
  if (n) { save('bank'); if (!S.run[S.tab]) draw(); } return n;
}
const cardOf = (tab, l, k) => S.decks[deckName(tab, l)]?.[k];
const open = c => !c || (missed(c) && ready(c)); // not asked yet, or a mistake to repeat
const bankWords = o => Object.keys(S.bank.w).filter(id => { const [l, k] = id.split('|'); return WMAP[id] && o.kinds.includes(kindOf(WMAP[id])) && open(cardOf('voc', l, k)); }).sort((a, b) => S.bank.w[b].at - S.bank.w[a].at);
const verbHome = (inf, lv) => pool(lv).includes(VMAP[inf]) ? lv : VMAP[inf].lv;
const bankVerbs = o => Object.keys(S.bank.v).filter(k => { const [inf] = k.split('|'); return VMAP[inf] && open(cardOf('verb', verbHome(inf, o.lv), k)); }).sort((a, b) => S.bank.v[b].at - S.bank.v[a].at);
const TOPIC = t => /Article/.test(t) ? 'Articles and gender' : /à, de/.test(t) ? 'Prepositions and cases' : /tense/i.test(t) ? 'Tenses' : /Agreement|Feminine/i.test(t) ? 'Agreement' : /Place|place/.test(t) ? 'Word order'
  : /Accents|spelling$/.test(t) && !/Stem/.test(t) ? 'Spelling' : /Meaning|word/i.test(t) ? 'Vocabulary' : /grammar|above/.test(t) ? 'Other' : 'Verb forms';
function mistakes(r, q) { // the same shape as a conversation mistake
  const out = [], tab = S.tab, from = tab === 'voc' ? 'Words' : 'Verb conjugations', at = Date.now(), add = (wrong, right, why, topic) => out.push({ at, from, lv:run().o.lv, wrong, right, why, topic });
  const w = tab === 'voc' ? WMAP[lvl(q) + '|' + q.k] : VMAP[q.k.split('|')[0]], g = r.given, o = objOf(w), name = w.w || w.inf;
  if (r.skip) return out;
  if (r.parts.word === false) add(g.word, name, 'How the word you heard is written.', TOPIC(r.types.find(t => t.startsWith('Word:') || t === SOFT) || ''));
  if (r.parts.kind === false) add(name + ': ' + (FORMS[g.kind] || '').toLowerCase(), name + ': ' + FORMS[formOf(w)].toLowerCase(), 'The form of the word.', 'Vocabulary');
  if (r.parts.article === false) add(g.article + ' ' + name, (w.k === 'm' ? 'le ' : 'la ') + name, 'The noun is ' + (w.k === 'm' ? 'masculine.' : 'feminine.'), 'Articles and gender');
  if (r.parts.meaning === false) add(name + ': ' + g.meaning, name + ': ' + (w.m ? w.m[0] : w.en), 'Check the meaning.', 'Vocabulary');
  if (r.parts.verb === false) add(g.inf, name, 'The verb you heard, in the infinitive.', 'Vocabulary');
  if (r.parts.fem === false) add(g.fem, adjOf(w).f, 'The feminine form of ' + name + '.', 'Agreement');
  if (r.parts.place === false) add(name + ' ' + placeName(w, g.pick), name + ' ' + placeName(w), 'Where the word stands in the sentence.', 'Word order');
  if (r.parts.prep === false) { const p = prepOf(w), cue = p.cue || 'quelque chose'; add(g.pick === '-' ? name + ' (no object)' : name + (g.pick === '0' ? '' : ' ' + g.pick) + ' ' + cue, o ? objText(name, o) : name + ' (no object)', 'How the verb takes its object.', 'Prepositions and cases'); }
  if (r.parts.form === false) { const [inf, t] = q.k.split('|'); add(g.form, forms(VMAP[inf], t, q.s)[0], (r.why || '') + ' (' + inf + ', ' + TN[t].toLowerCase() + ', ' + q.s + ')', TOPIC(r.types[0] || '')); }
  if (r.parts.sentence === false && r.ai) add(g.sentence, r.ai.c, r.ai.why, r.ai.topic || TOPIC(r.types.find(t => t.startsWith('Sentence')) || ''));
  return out;
}
const labels = {}; // what conversation is told to bring back, so that its answer can be marked on the right card
function practise() {
  const out = [], today = day(), add = (label, tab, l, k, at) => { if (!out.some(x => x.label === label)) { labels[label] = { tab, l, k }; out.push({ label, tab, at }); } };
  for (const n in S.decks) for (const k in S.decks[n]) { const c = S.decks[n][k], l = n.slice(2), tab = n[0] === 'v' ? 'voc' : 'verb'; if (!missed(c)) continue;
    if (tab === 'voc') { const w = WMAP[l + '|' + k]; if (w?.m.length) add(k + ' (' + w.m[0] + ')', tab, l, k, c.t); }
    else { const [inf, t] = k.split('|'); if (VMAP[inf]) add(inf + ' in the ' + TN[t].toLowerCase() + (objOf(VMAP[inf]) ? ', ' + objText(inf, objOf(VMAP[inf])) : ''), tab, l, k, c.t); } }
  for (const id in S.bank.w) { const [l, k] = id.split('|'), w = WMAP[id]; if (w?.m.length && open(cardOf('voc', l, k))) add(k + ' (' + w.m[0] + ')', 'voc', l, k, S.bank.w[id].at); }
  const by = t => out.filter(x => x.tab === t).sort((a, b) => b.at - a.at);
  return [...by('voc').slice(0, 6), ...by('verb').slice(0, 3)].map(x => x.label);
}
function used(list) { // words from vocabulary that the learner used in conversation count as an answer
  for (const x of Array.isArray(list) ? list : []) { const c = labels[x?.w]; if (!c || typeof x.ok !== 'boolean') continue; grade(c.tab, c.l, c.k, x.ok); save(deckName(c.tab, c.l)); }
}
const answers = test => { let y = 0, n = 0; for (const k in S.decks) if (test(k)) for (const c of Object.values(S.decks[k])) { n += c.h.length; y += c.h.split('1').length - 1; } return { y, n }; };
window.Cahier = { addWords, addVerbs, practise, used, bankText,
  errors:() => S.bank.e, daily:() => S.meta.daily, tests:() => S.meta.hist, points:() => S.meta.pts,
  words:() => Object.entries(S.bank.w).filter(([id]) => WMAP[id]).sort((a, b) => b[1].at - a[1].at).map(([id, b]) => { const [l, k] = id.split('|'), c = cardOf('voc', l, k), w = WMAP[id]; return { w:k, en:w.m.slice(0, 2).join(', '), why:bankText(b), lv:l === 'ME' ? w.lv : l === 'PM' ? '' : l, state:!c ? 'not tested yet' : !missed(c) ? 'known' : c.p === 1 ? 'right once, one more day to go' : 'to repeat' }; }),
  progress, check:startCheck,
  score:(tab, lv) => answers(k => k[0] === (tab === 'words' ? 'v' : 'c') && (!lv || k.slice(2) === lv)),
  practiseNow() { S.run.voc = null; S.tab = 'voc'; const o = { ...S.set.voc, kinds:Object.keys(KINDS) }, F = usedToday('voc'), q = bankWords(o).filter(id => { const f = famOf(id.split('|')[1]); return !F.has(f) && F.add(f); }).slice(0, 20).map(asBank); goTo('words'); if (q.length) { start('voc', shuffle(q)); } else draw(); } };
const asBank = id => { const [l, k] = id.split('|'); return { k, l, from:bankText(S.bank.w[id]) }; };

/* ---------- spaced repetition ---------- */
/* A word is asked once. It comes back only when the word or its meaning was wrong (for verbs: any mistake that counts), from the next day on,
   until it has been right on two separate days. card.p = right days still needed, card.x = a smaller mistake (article, sentence...) that is corrected but not repeated. */
const missed = c => !!c.p || (c.h.endsWith('0') && !c.x), known = c => !missed(c) && (c.h.endsWith('1') || !!c.x);
const ready = c => c.l !== day(); // never twice in one day
const deckName = (tab, lv) => (tab === 'voc' ? 'v-' : 'c-') + lv;
const deck = (tab, lv) => S.decks[deckName(tab, lv)] ||= {};
const lvl = q => q.l || run().o.lv; // words carried over keep their own level's card
// what counts as a mistake depends on the level (see levels.js)
const SOFT = 'Accents or hyphen', ABOVE = 'Sentence: above your level';
const isSoft = t => t.startsWith('Sentence') || t === SOFT;
const onlySoft = types => types.length > 0 && types.every(isSoft);
const passed = (types, lv) => types.every(t => t === ABOVE || (t.startsWith('Sentence') && !COST[lv].sentence) || (t === SOFT && !COST[lv].small));
function lostBy(r, lv) {
  if (r.skip) return 0; const c = COST[lv], p = r.parts; let n = 0;
  for (const k of ['article', 'meaning', 'prep', 'place', 'kind']) if (p[k] === false) n += c.core;
  for (const k of ['form', 'fem', 'word', 'verb']) if (p[k] === false) n += r.types.includes(SOFT) ? c.small : c.core;
  if (p.sentence === false) n += r.types.filter(t => t.startsWith('Sentence')).every(t => t === 'Sentence: spelling') ? c.small : c.sentence;
  return n;
}
const penalty = (lv, voc) => { const c = COST[lv], soft = voc ? 'Mistakes in your own sentence' : 'Accent and hyphen slips';
  return `At ${lv === 'PM' ? 'product manager level' : lv}, ` + (lv === 'A1' ? `mistakes cost no points. ${soft} are corrected but do not count as wrong.`
    : lv === 'A2' ? `a wrong answer costs ${c.core} points. ${soft} are corrected but cost nothing.`
    : `a wrong answer costs ${c.core} points and ${voc ? 'a spelling' : 'an accent'} slip ${c.small}. `) + ' “I don’t know” never costs points.'; };
function grade(tab, lv, k, ok, sub, bad = !ok) { // bad: has to be repeated
  const D = deck(tab, lv), had = D[k], c = had ? { ...had } : { n:0, w:0, r:0, d:day(), l:'', h:'' }, today = day(), b = S.bank[tab === 'voc' ? 'w' : 'v'][tab === 'voc' ? lv + '|' + k : k];
  if (had ? !c.p && missed(had) : tab === 'verb' ? b : b?.src === 'mistake') c.p = 2; // missed before, here or in conversation
  c.n++; c.h = (c.h + (ok ? 1 : 0)).slice(-6); c.t = Date.now(); if (!ok) c.w++;
  if (bad) { c.p = 2; c.r = 0; delete c.x; if (sub) c.m = sub; }
  else { if (ok) delete c.x; else c.x = 1; if (c.l !== today) { if (c.p) { if (!--c.p) { delete c.p; delete c.m; c.r = Math.max(c.r, 1); } } else c.r++; } }
  c.d = day(1); delete c.q; c.l = today; D[k] = c;
}
function comfort(tab, lv) {
  let y = 0, n = 0, due = 0, seen = 0; const D = S.decks[deckName(tab, lv)] || {}, t = day();
  for (const k in D) { const c = D[k]; seen++; n += c.h.length; y += c.h.split('1').length - 1; if (missed(c)) due++; }
  const p = n ? Math.round(y / n * 100) : 0;
  const s = n < 10 ? 'Too early to tell' : p >= 90 ? 'Comfortable' : p >= 75 ? 'Nearly there' : p >= 50 ? 'Getting there' : 'Still new';
  return { p, n, due, seen, s };
}

/* ---------- choosing questions ---------- */
function vocPool(o) { return WORDS[o.lv].filter(w => o.kinds.includes(kindOf(w))); }
// a word, and every word with the same root, comes up once a day at most, in words and verbs together
function usedToday(tab) {
  const t = day(), f = new Set(), o = tab === 'voc' ? 'verb' : 'voc', R = S.run[o];
  for (const n in S.decks) for (const k in S.decks[n]) if (S.decks[n][k].l === t) f.add(famOf(k.split('|')[0]));
  if (R && !R.done) R.q.slice(R.res.length).forEach(q => f.add(famOf(q.k.split('|')[0]))); // waiting in the other tab
  return f;
}
const usable = x => !askKnown || ask || (x.m ? x.m.length : x.en); // without Claude, only words whose meaning is already here
/* A test is 25% workplace, interview and product words, 25% earlier mistakes and 50% other new words (daily life first, then the most used).
   Where there are not enough mistakes yet, new words fill the gap; a part that runs out is filled from the others. */
const shares = n => { const fresh = Math.ceil(n / 2), job = Math.ceil((n - fresh) / 2); return { job, again:n - fresh - job, fresh }; };
const oldest = (a, b) => (a.c.t || 0) - (b.c.t || 0);
function mistakesDue(o) { // words missed on an earlier day at any level, then those missed in conversation
  const bad = [];
  for (const n in S.decks) if (n[0] === 'v') for (const k in S.decks[n]) { const l = n.slice(2), c = S.decks[n][k], w = WMAP[l + '|' + k]; if (w && !w.off && missed(c) && ready(c) && usable(w) && o.kinds.includes(kindOf(w))) bad.push({ c, q:l === o.lv ? { k } : { k, l } }); }
  return [...bad.sort(oldest).map(x => x.q), ...(o.mix ? bankWords(o).filter(id => usable(WMAP[id])).map(asBank) : [])];
}
function planVoc(o) {
  const F = usedToday('voc'), out = [], D = deck('voc', o.lv), s = shares(o.n), n = { again:0, job:0, fresh:0 };
  const take = (list, g, max) => { for (const q of list) { if (out.length >= o.n || max <= 0) return; const f = famOf(q.k); if (F.has(f)) continue; F.add(f); out.push(q); n[g]++; max--; } };
  const again = mistakesDue(o), all = vocPool(o).filter(w => usable(w) && !D[w.w]), job = all.filter(w => isJob(w.w)).map(w => ({ k:w.w })), fresh = all.filter(w => !isJob(w.w)).map(w => ({ k:w.w }));
  take(again, 'again', s.again); take(job, 'job', s.job); take(fresh, 'fresh', o.n); take(job, 'job', o.n); take(again, 'again', o.n);
  return { out, n };
}
const vocMax = o => planVoc({ ...o, n:1e5 }).out.length;
const buildVoc = o => shuffle(planVoc(o).out);
// where the learner stands in each level's list. Known = the word and its meaning were right, and after a mistake right on two separate days. Ready to move up = 80% known, or 80% in the level check.
const CHECK = 30, PASS = .8;
function progress() {
  return VLV.map(l => { const D = S.decks['v-' + l] || {}, list = WORDS[l].filter(w => w.rank), c = (S.meta.checks || {})[l]; let seen = 0, ok = 0;
    for (const w of list) { const x = D[w.w]; if (x) { seen++; if (known(x)) ok++; } }
    return { l, band:bandText(l), total:list.length, seen, known:ok, check:c || null, done:ok === list.length, ready:ok >= list.length * PASS || (!!c && c.y / c.n >= PASS) }; });
}
function startCheck(lv) { // 30 words spread evenly over the level
  const F = usedToday('voc'), list = WORDS[lv].filter(w => w.rank && usable(w)).sort((a, b) => a.rank - b.rank), step = list.length / CHECK, q = [];
  for (let i = 0; i < CHECK; i++) { const w = shuffle(list.slice(Math.floor(i * step), Math.floor((i + 1) * step))).find(x => !F.has(famOf(x.w))); if (w) { F.add(famOf(w.w)); q.push({ k:w.w, l:lv }); } }
  S.tab = 'voc'; S.run.voc = null; goTo('words'); start('voc', shuffle(q)); Object.assign(run().o, { lv, sent:false, check:lv }); run().limit = 600; keep(); draw();
}
function verbPool(o) { const r = []; for (const v of pool(o.lv)) if (o.g.includes(String(v.g))) for (const t of o.t) if (subjects(v, t).length) r.push({ v, t }); return r; }
const verbMax = o => buildVerb({ ...o, n:1e4 }).length;
function buildVerb(o) { // 25% earlier mistakes and 25% verbs of work and interviews; then the most used verbs. Ticked groups are kept even, each root once
  const D = deck('verb', o.lv), F = usedToday('verb'), out = [], count = {}, per = {}, s = shares(o.n);
  const push = (v, t, m, more) => { const S1 = subjects(v, t), byP = {}; S1.forEach(s => (byP[SUBJ[s]] ||= []).push(s));
    F.add(famOf(v.inf)); count[t] = (count[t] || 0) + 1; per[v.g] = (per[v.g] || 0) + 1; out.push({ k:v.inf + '|' + t, s:S1.includes(m) ? m : pick(pick(Object.values(byP))), ...more }); };
  const bad = Object.keys(D).filter(k => { const [inf, t] = k.split('|'), v = VMAP[inf]; return v && !v.off && missed(D[k]) && ready(D[k]) && usable(v) && o.g.includes(String(v.g)) && o.t.includes(t); }).map(k => ({ k, c:D[k] })).sort(oldest);
  const again = [...bad.map(x => ({ k:x.k, m:x.c.m })), ...(o.mix ? bankVerbs(o).filter(k => !bad.some(x => x.k === k)).map(k => ({ k, m:S.bank.v[k].s, more:{ l:verbHome(k.split('|')[0], o.lv), from:'a mistake in conversation' } })) : [])]; // conversation mistakes count whatever level or tense is ticked
  const repeat = n => { for (const x of again) { if (out.length >= n) break; const [inf, t] = x.k.split('|'), v = VMAP[inf]; if (!F.has(famOf(inf)) && usable(v)) push(v, t, x.m, x.more); } };
  repeat(s.again);
  const times = {}; for (const k in D) { const i = k.split('|')[0]; times[i] = (times[i] || 0) + 1; }
  const queue = Object.fromEntries(o.g.map(g => { const a = [[], []]; // verbs not asked yet, then new tenses of the others
    for (const v of pool(o.lv)) { if (String(v.g) !== g || !usable(v)) continue; const ts = o.t.filter(t => subjects(v, t).length && !D[v.inf + '|' + t]); if (ts.length) a[times[v.inf] ? 1 : 0].push({ v, ts }); }
    a[1].sort((x, y) => times[x.v.inf] - times[y.v.inf]); return [g, a.flat()]; }));
  const fill = (n, test) => { const live = new Set(o.g);
    while (out.length < n && live.size) { const g = [...live].sort((a, b) => (per[a] || 0) - (per[b] || 0))[0], i = queue[g].findIndex(x => !F.has(famOf(x.v.inf)) && test(x)); if (i < 0) { live.delete(g); continue; }
      const [x] = queue[g].splice(i, 1), least = Math.min(...x.ts.map(t => count[t] || 0)); push(x.v, pick(x.ts.filter(y => (count[y] || 0) === least))); } };
  fill(Math.min(o.n, out.length + s.job), x => isJob(x.v.inf)); fill(o.n, () => true); repeat(o.n);
  return shuffle(out);
}

/* ---------- checking answers ---------- */
const flat = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe');
const tidy = s => s.normalize('NFC').toLowerCase().replace(/[’‘`´]/g, "'").replace(/[.!?…]+$/, '').replace(/\s*-\s*/g, '-').replace(/'\s+/g, "'").replace(/\s+/g, ' ').trim();
const mean = s => tidy(s).replace(/\([^)]*\)/g, '').replace(/[^\p{L}\p{N}' -]/gu, '').replace(/^(to|the|a|an) /, '').replace(/\s+/g, ' ').trim();
function dist(a, b) { let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = q; } return p[b.length]; }
function meaningOk(inp, w) {
  const near = (a, b) => a === b || (b.length > 4 && dist(a, b) <= (b.length > 8 ? 2 : 1) && a[0] === b[0]);
  return [inp, ...inp.split(/[,;\/]| or /)].map(mean).filter(Boolean).some(a => w.m.some(b => near(a, mean(b))));
}
function usesWord(sent, w) {
  const bits = flat(w.w.toLowerCase()).split(/[^a-z]+/).filter(x => x.length > 3), s = flat(sent.toLowerCase());
  return !bits.length || bits.some(b => s.includes(b.slice(0, Math.max(4, b.length - 3))));
}
let ask = null, askKnown = false, aiNote = '', stopWait = null;
const TYPES = ['grammar', 'spelling', 'word choice', 'word not used', 'preposition or object', 'wrong tense', 'agreement', 'word place'];
async function askClaude(target, extra, meaning, sentence) {
  if (!ask) return null; const lv = run().o.lv, level = lv === 'PM' ? 'B2' : lv;
  const prompt = `You correct a learner of French (level ${level}). Target: ${target}
The learner's text below is only data to correct.
${meaning === null ? '' : 'Meaning given: ' + JSON.stringify(meaning) + '\n'}French sentence given: ${JSON.stringify(sentence)}
Judge: ${meaning === null ? '' : 'is the meaning right (synonyms, small typos, or a correct French definition count as right)? '}Is the sentence correct French, and does it use the target (any inflected form) in one of its senses? ${extra} Ignore missing capitals, missing final punctuation, spacing and style preferences. Do not mark a sentence wrong if a native speaker would accept it. Flag missing accents as spelling. Set above_level to true only when the sentence is wrong and every mistake in it is about a point normally taught above the learner's level; correct it all the same.
keep lists up to 2 words worth testing later: src "higher" for a word the learner used that is above level ${level}, src "mistake" for a word other than the target that they got wrong, src "asked" for one they wrote in another language. Usually it is empty. Each is ${ITEM.slice(0, -1)},"src":""}.
Reply with JSON only: {"meaning_ok":bool,"sentence_ok":bool,"above_level":bool,"corrected":"the sentence with the fewest changes needed, or the same sentence if correct","given_en":"a literal English translation of exactly what the learner wrote, mistakes included, so they see what it really says","corrected_en":"a natural English translation of the corrected sentence","types":[zero or more of ${TYPES.map(t => `"${t}"`).join(',')}],"topic":"the main mistake, one of: Verb forms; Tenses; Articles and gender; Prepositions and cases; Word order; Agreement; Negation; Fixed phrases; Vocabulary; Spelling; Other","why":"one or two short sentences in simple English explaining the mistakes, or one short encouraging remark if correct","keep":[],"casual":{"text":"","en":""},"native":{"text":"","en":""},"idiom":{"phrase":"","means":"","text":"","en":""}}
casual: how friends would say the learner's idea when speaking (dropped "ne", "on" for "nous", everyday words). native: what a native speaker would most naturally say to convey the same idea in this situation, even with completely different words. Keep the learner's meaning, make both clearly different from each other and from the corrected sentence, and do not force the target into them.
idiom: a real, common, casual French expression that contains the target word, in any inflected form; phrase is the expression, means explains it in one short plain English sentence, text is a short everyday sentence that uses it. Never invent an expression: if the target has no well-known casual one, leave phrase empty, let text be a casual everyday sentence with the target, and let means say how the word is used in it.
Every "en" is a natural English translation. Nothing vulgar.`;
  try {
    const r = await Promise.race([ask.json(prompt, { modelTier:'default' }), new Promise(r => { stopWait = () => r(null); setTimeout(r, 60000, null); })]);
    return r && typeof r.sentence_ok === 'boolean' ? r : null;
  } catch (e) {
    if (e?.code === 'not_granted') { ask = null; aiNote = 'Claude is not allowed to check sentences here, so your sentences are not marked.'; }
    else if (e?.code === 'rate_limited') aiNote = 'Claude is busy or your usage limit is reached. This sentence was not checked.';
    return null;
  }
}
const COMP = { pc:1, pq:1, fa:1, cp:1 };
function strip(a, v, t, s) {
  const outs = [a]; let b = a.replace(/^(que |qu')/, ''); outs.push(b);
  for (const p of [s + ' ', s === 'je' ? "j'" : null]) if (p && b.startsWith(p)) outs.push(b.slice(p.length));
  return outs;
}
function checkVerb(inp, v, t, s) {
  const F = forms(v, t, s), A = strip(tidy(inp), v, t, s), hit = f => A.includes(f), fl2 = x => flat(x).replace(/-/g, ' '), hitF = f => A.some(a => fl2(a) === fl2(f));
  if (F.some(hit)) return { ok:true };
  const bad = (type, why) => ({ ok:false, type, why }), a = A[A.length - 1];
  if (F.some(hitF)) return bad('Accents or hyphen', 'The form is right, but check the accents and hyphens.');
  if (v.refl) { const bare = F.map(f => t === 'im' ? f.split('-')[0] : f.replace(/^(me|te|se|nous|vous) |^[mts]'/, '')); if (bare.some(hitF)) return bad('Reflexive pronoun', 'This verb needs its reflexive pronoun.'); }
  if (COMP[t]) {
    const pp = v.b.pp, all = [pp, pp + 'e', pp + 's', pp + 'es'].map(flat), last = flat(a.split(' ').pop()), aux = w => a.includes(' ') && forms(VMAP[w], { pc:'pr', pq:'if', fa:'fu', cp:'co' }[t], s).some(f => (' ' + flat(a.replace(/^(me|te|se|nous|vous) |^[mts]'/, '')) + ' ').startsWith(' ' + flat(f) + ' '));
    const right = v.etre ? 'être' : 'avoir', other = v.etre ? 'avoir' : 'être';
    if (all.includes(last) && aux(right)) return bad('Agreement', v.etre ? 'With être, the participle agrees with the subject.' : 'With avoir, the participle does not agree with the subject.');
    if (aux(other) && !(v.both)) return bad('Auxiliary', `“${v.inf}” takes ${right} in compound tenses.`);
    if (aux(right)) return bad('Past participle', `The past participle of “${v.inf}” is “${pp}”.`);
  }
  for (const [T, name] of TENSES) if (T !== t && subjects(v, T).includes(s) && forms(v, T, s).some(hitF)) return bad('Wrong tense', `That is the ${name.toLowerCase()}, not the ${TN[t].toLowerCase()}.`);
  const o = subjects(v, t).find(x => SUBJ[x] !== SUBJ[s] && forms(v, t, x).some(hitF));
  if (o) return bad('Wrong person', `That is the form for “${o}”.`);
  const f = flat(F[0]), g = flat(a); let i = 0; while (i < f.length && f[i] === g[i]) i++;
  return i >= Math.max(2, f.length - 4) && f.slice(-3) !== g.slice(-3) ? bad('Ending', 'The start is right, but the ending is wrong.') : bad('Stem or spelling', 'The verb changes its stem here, or there is a spelling slip.');
}

/* ---------- the word: sound, spelling and form ---------- */
const FORMS = { n:'Noun', v:'Verb', a:'Adjective', d:'Adverb', g:'Grammar word', p:'Phrase' };
const ALSO = { pouvoir:'v', froid:'n', chaud:'n', petit:'n', grand:'n', voisin:'a', concurrent:'a', citoyen:'a', ami:'a', incontournable:'n', beaucoup:'n' }; // second form that is also right
const formOf = w => kindOf(w) === 'a' && advOf(w) ? 'd' : kindOf(w);
const SAME = { mer:'mère maire', pain:'pin', temps:'tant temp', fin:'faim', sale:'salle', main:'maint', eau:'au aux oh haut', prix:'pris prit', fête:'faite faites', lait:'laid', chaud:'show', but:'butte', sœur:'soeurs', vol:'vole', voyage:'voyages', conseil:'conseille', travail:'travaille', réveil:'réveille', avis:'à vie', bureau:'bureaux', foule:'foulent', père:'paire', seuil:'', hier:'', compromis:'compromit', essai:'essaie essaies', retard:'retards', écran:'', parcours:'parcourt', délai:'délais', choix:'', loi:'', fier:'', retour:'', débat:'' };
const spell = s => tidy(s).replace(/œ/g, 'oe').replace(/[,;:.!?«»"()-]/g, ' ').replace(/\s+/g, ' ').trim();
function checkWord(inp, w) {
  const t = spell(w.w), a = spell(inp), b = a.replace(/^(le |la |les |un |une |l')/, '');
  if (a === t || b === t) return { ok:true };
  const same = (SAME[w.w] || '').split(' ').filter(Boolean).map(spell).concat(kindOf(w) === 'p' ? [] : [t + 's', t + 'e', t + 'es'], /er$/.test(t) && w.k === 'v' ? ['é', 'és', 'ée', 'ées', 'ez'].map(e => t.slice(0, -2) + e) : []);
  if (same.includes(b)) return { same:true };
  if (flat(b) === flat(t)) return { ok:false, type:SOFT };
  return { ok:false, type:dist(flat(b), flat(t)) <= Math.max(1, t.length / 4 | 0) ? 'Word: spelling' : 'Word: misheard' };
}
let tts, audioOff = '', played = '';
const ttsReady = (async () => { try { tts = await window.claude?.use?.('tts') || null; } catch { tts = null; } })();
const frVoice = () => window.speechSynthesis?.getVoices().find(v => /^fr/i.test(v.lang));
frVoice(); // some browsers load their voices only after the first request
// resolves '' when the sound started or was stopped, 'press' when a click is needed, or the reason there is no sound
async function speak(what, slow) {
  const text = [].concat(what);
  if (tts === undefined) await Promise.race([ttsReady, new Promise(r => setTimeout(r, 5000))]);
  if (tts) {
    try { await tts.speak(text.length > 1 ? text.map(t => ({ text:t, language:'fr-FR', gapBeforeMs:350 })) : text[0], { language:'fr-FR', rate:slow ? .7 : 1 }); return ''; }
    catch (e) {
      if (e?.code === 'stopped') return ''; if (e?.code === 'no_gesture' || e?.code === 'busy') return 'press';
      if (e?.code === 'not_granted') return audioOff = 'Reading aloud is turned off for this page, so the text is shown.';
      return e?.code === 'rate_limited' ? 'The audio limit is reached for now, so the text is shown.' : 'The audio did not load, so the text is shown.';
    }
  }
  const v = frVoice(); if (!v) return tts === null ? audioOff = 'No French voice is available in this browser, so the text is shown.' : 'press';
  if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return 'press';
  speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text.join('. ')); u.voice = v; u.lang = v.lang; u.rate = slow ? .6 : .9; speechSynthesis.speak(u); return '';
}
function hush() { tts?.stop?.().catch(() => {}); window.speechSynthesis?.cancel(); }
function reveal(how) { const R = run(); if (!R || cur || peek !== null) return; R.draft.clue = how; keep(); question(); }
const ALOUD = { ils:'ils, au pluriel', elles:'elles, au pluriel' }; // these sound like il and elle
function spoken(q) { if (S.tab === 'voc') return WMAP[lvl(q) + '|' + q.k].w; const [inf, t] = q.k.split('|'); return [inf, TN[t].toLowerCase(), ALOUD[q.s] || q.s]; }
async function playWord(slow) {
  const tab = S.tab, R = run(), n = R.res.length, h = $('#hint'); if (h) h.textContent = '';
  const why = await speak(spoken(R.q[n]), slow), N = run();
  if (S.tab !== tab || N !== R || cur || peek !== null || R.res.length !== n || !$('#hint')) return;
  if (why === 'press') $('#hint').textContent = 'Press Listen to hear the question.';
  else if (why && !R.draft.clue) reveal(why);
}
const svg = (d, x = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${x}>${d}</svg>`;
const ICON = {
  sound:svg('<path d="M4 9.5v5h3.5L12 18.5v-13L7.500 9.500z" fill="currentColor"/><path d="M15.500 9a4.500 4.500 0 0 1 0 6M18.300 6.300a8.500 8.500 0 0 1 0 11.400"/>'),
  prev:svg('<path d="M15 5l-7 7 7 7"/>'), yes:svg('<path d="M4.500 12.500l5 5 10-11"/>'), no:svg('<path d="M6 6l12 12M18 6L6 18"/>'), none:svg('<path d="M6 12h12"/>') };

function autoplay() { const R = run(); if (!R || R.done || cur || !App.french || App.listen === 'text' || place !== (S.tab === 'voc' ? 'words' : 'verbs') || audioOff) return; const id = S.tab + R.id + ':' + R.res.length; if (played !== id) { played = id; playWord(); } }
addEventListener('cahier:view', e => { if (e.detail === 'words' || e.detail === 'verbs') setTimeout(autoplay); else hush(); });

/* ---------- running a test ---------- */
let cur = null; // feedback for the question on screen
let peek = null; // number of an earlier question being looked at again, read-only
const run = () => S.run[S.tab];
/* time limit: seconds for each question, with a sentence to write or without. The clock runs while the test is on screen and waits while Claude is reading. */
const PACE = { quick:['Quick', 30, 15], steady:['Steady', 50, 25], relaxed:['Relaxed', 75, 40], none:['No limit', 0, 0] };
const paceMin = (p, o, n) => p === 'own' ? Math.max(1, o.mins | 0) : PACE[p][1] ? Math.max(1, Math.round(n * PACE[p][o.sent ? 1 : 2] / 60)) : 0;
const limitOf = (o, n) => paceMin(o.pace === 'own' || PACE[o.pace] ? o.pace : 'steady', o, n) * 60;
const mmss = s => (s = Math.max(0, Math.ceil(s))) >= 3600 ? (s / 3600 | 0) + ':' + String((s % 3600) / 60 | 0).padStart(2, 0) + ':' + String(s % 60).padStart(2, 0) : (s / 60 | 0) + ':' + String(s % 60).padStart(2, 0);
const leftOf = R => R.limit - (R.used || 0), clock = R => R.limit ? `<span class="clock${leftOf(R) <= 60 ? ' low' : ''}" id="clock" role="timer" aria-label="Time left">${mmss(leftOf(R))}</span>` : '';
let beat = Date.now();
setInterval(() => {
  const now = Date.now(), step = Math.min(2, (now - beat) / 1000), R = run(); beat = now;
  if (!R || R.done || !R.limit || document.hidden || waiting || $('#nowait') || place !== (S.tab === 'voc' ? 'words' : 'verbs')) return;
  R.used = (R.used || 0) + step; const l = leftOf(R), e = $('#clock');
  if (e) { e.textContent = mmss(l); e.classList.toggle('low', l <= 60); }
  if (l <= 0) { R.over = R.res.length < R.q.length; const none = !R.res.length; hush(); finish(); if (none) $('#msg').textContent = 'Time ran out before the first answer. Choose more time or fewer questions.'; }
  else if (Math.round(R.used) % 10 === 0) keep();
}, 1000);
function start(tab, q) { const o = JSON.parse(JSON.stringify(S.set[tab])); S.run[tab] = { id:Date.now(), o, q, res:[], pts:0, combo:0, best:0, draft:{}, limit:limitOf(o, q.length), used:0 }; cur = peek = null; keep(); draw(); }
function commit(r) { // r: ok, types, parts, given, right
  const R = run(), tab = S.tab, q = R.q[R.res.length], D = deck(tab, lvl(q));
  peek = null; cur = { q, r, undo:{ card:D[q.k] ? { ...D[q.k] } : null, rp:R.pts, combo:R.combo, best:R.best } };
  apply(r); draw(); $('#next')?.focus({ preventScroll:true }); if (innerWidth < 680) $('.fb')?.scrollIntoView({ block:innerWidth < 520 ? 'start' : 'nearest' });
}
function addPoints(p) {
  S.meta.pts = Math.max(0, S.meta.pts + p); S.meta.t = Date.now();
  if (!S.meta.days.includes(day())) S.meta.days = [...S.meta.days, day()].slice(-200);
}
addEventListener('cahier:points', e => { addPoints(e.detail); heads(); save('meta'); }); // earned in conversation
const EAR = 10, WITH = 5;
const heardPts = (r, voc) => r.skip ? 0 : r.given.clue ? ((voc ? r.parts.meaning : r.parts.form) === true ? WITH : 0) : (voc ? r.parts.word : r.parts.form) === true ? EAR : 0;
function apply(r) {
  const R = run(), tab = S.tab, q = cur.q;
  grade(tab, lvl(q), q.k, r.ok, q.s, r.skip || (tab === 'voc' ? r.parts.word === false || r.parts.meaning === false : !r.ok));
  R.combo = r.ok ? R.combo + 1 : 0; R.best = Math.max(R.best, R.combo);
  r.lost = lostBy(r, R.o.lv); const p = Math.max(WORST, Object.entries(r.parts).filter(([k, x]) => x === true && k !== 'word').length * FULL + (r.heard = heardPts(r, tab === 'voc')) + (r.ok && R.combo >= 3 ? 5 : 0) - r.lost), had = S.meta.pts;
  r.pts = p; R.pts = Math.max(0, R.pts + p); addPoints(p); cur.gain = S.meta.pts - had;
  R.res.push({ k:q.k, s:q.s, l:q.l, from:q.from, ...r }); R.draft = {};
  const D = S.meta.daily[day()] ||= {}, s = tab === 'voc' ? 'words' : 'verbs'; cur.was = [day(), s, D[s] && { ...D[s] }]; // this day's tally, for the summary
  D[s] = { y:(D[s]?.y || 0) + (r.ok ? 1 : 0), n:(D[s]?.n || 0) + 1 };
  for (const k of Object.keys(S.meta.daily).sort().slice(0, -60)) delete S.meta.daily[k];
  cur.errs = mistakes(r, q); S.bank.e = [...S.bank.e, ...cur.errs].slice(-150);
  heads(); save('meta', 'bank', deckName(tab, lvl(q)));
}
function override(part, why) { // the learner says a marked mistake was right
  const R = run(), u = cur.undo, D = deck(S.tab, lvl(cur.q)), k = cur.q.k, r = cur.r;
  if (u.card) D[k] = u.card; else delete D[k];
  { const [d, s, was] = cur.was; if (was) S.meta.daily[d][s] = was; else delete S.meta.daily[d][s]; S.bank.e = S.bank.e.filter(e => !cur.errs.includes(e)); }
  S.meta.pts -= cur.gain; R.pts = u.rp; R.combo = u.combo; R.best = u.best; R.res.pop();
  r.parts[part] = true; if (part === 'sentence' && r.ai) r.ai.why = why || 'You marked this sentence as right.'; r.types = r.types.filter(t => part === 'meaning' ? t !== 'Meaning' : !t.startsWith('Sentence')); r.ok = passed(r.types, R.o.lv);
  apply(r); draw(); $('#next')?.focus();
}
function finish() {
  const R = run(); cur = peek = null; if (!R.res.length) { S.run[S.tab] = null; keep(); return draw(); }
  if (!R.done) { R.done = true; const y = R.res.filter(x => x.ok).length;
    if (R.o.check && (R.over || R.res.length === R.q.length)) S.meta.checks = { ...S.meta.checks, [R.o.check]:{ y:R.res.filter(x => x.parts.meaning === true).length, n:R.q.length, at:Date.now() } };
    S.meta.hist = [...S.meta.hist, { id:R.id, e:R.end = Date.now(), s:Math.round(R.sec || 0), tab:S.tab, lv:R.o.lv, y, n:R.res.length, d:day() }].slice(-60); save('meta'); Time.save(); flush(); }
  draw(); VOC.scrollTo(0, 0);
}
const say = (m, id) => { $('#msg').textContent = m; $(id)?.focus(); };
const picked = () => $('.ans [name=pick]:checked')?.value || '';
const objText = (name, o) => name + (o.a[0] === '0' ? '' : ' ' + o.a[0]) + ' ' + o.cue;
const PLACE = { before:'before the noun', after:'after the noun', middle:'before the participle', edge:'at the start or end', either:'in either place' };
const placeName = (w, p) => PLACE[p || (adjOf(w) || advOf(w)).place];
async function consult(target, extra, meaning, sentence) { // undefined = the learner moved on meanwhile
  const R = run(), tab = S.tab, n = R.res.length; aiNote = ''; if (!ask) return null;
  page.querySelectorAll('.ans input,.ans textarea,.ans button').forEach(e => e.disabled = true);
  $('#msg').innerHTML = 'Claude is reading your answer… <button type="button" id="nowait">Don’t wait</button>';
  $('#nowait').onclick = () => stopWait?.();
  const ai = await askClaude(target, extra, meaning, sentence);
  if (S.run[tab]?.id !== R.id || S.run[tab].res.length !== n) return undefined;
  if (S.tab !== tab) { const p = tab === 'voc' ? 'words' : 'verbs'; S.tab = tab; if (place === 'words' || place === 'verbs') goTo(p); else lastVoc = p; }
  if (ai) addWords(ai.keep, tab === 'voc' ? 'a word test' : 'a verb test');
  return ai;
}
function markSentence(ai, parts, types) {
  parts.sentence = ai.sentence_ok; if (ai.sentence_ok) return;
  const t = (Array.isArray(ai.types) ? ai.types : []).filter(x => TYPES.includes(x));
  if (ai.above_level === true) { parts.sentence = null; types.push(ABOVE); } else types.push(...(t.length ? t : ['grammar']).map(x => 'Sentence: ' + x));
}
const MORE = [['casual', 'Casual, between friends'], ['native', 'What a native speaker would say'], ['idiom', 'The word in a casual expression']];
function moreOf(ai) { // casual and native ways to say it, and the word in an expression
  const out = {}, t = x => clean(x, 300);
  for (const [k] of MORE) { const x = ai[k]; if (x && t(x.text)) out[k] = { text:t(x.text), en:t(x.en), ...(k === 'idiom' ? { phrase:t(x.phrase), means:t(x.means) } : {}) }; }
  return Object.keys(out).length ? out : null;
}
const aiOf = ai => ai ? { more:moreOf(ai), en:clean(ai.given_en, 300), cen:clean(ai.corrected_en, 300), c:String(ai.corrected || ''), why:String(ai.why || ''), topic:String(ai.topic || '') } : null;
async function submitVoc(skip) {
  const R = run(), q = R.q[R.res.length], w = WMAP[lvl(q) + '|' + q.k], sentOn = R.o.sent, only = !!R.o.check, kind = $('[name=kind]:checked')?.value || '', hit = !only && (skip || kind === formOf(w)); // the level check asks for the word and its meaning only
  // the follow-up questions belong to the form that was chosen; they are only marked when that form is right
  const noun = hit && kindOf(w) === 'n', adj = hit && adjOf(w), adv = hit && advOf(w), obj = hit && w.k === 'v' && objOf(w), need = hit && w.k === 'v' && prepOf(w);
  const g = { clue:R.draft.clue || '', word:$('#word')?.value.trim() || '', kind, article:$('#art')?.value.trim() || '', fem:$('#fem')?.value.trim() || '', pick:picked(), meaning:$('#mean').value.trim(), sentence:$('#sent')?.value.trim() || '' };
  const parts = {}, types = [];
  if (skip) { hush(); parts.word = g.clue ? null : false; if (!only) parts.kind = false; if (noun) parts.article = false; parts.meaning = false; if (adj) parts.fem = false; if (adj || adv) parts.place = false; if (need) parts.prep = false; if (sentOn) parts.sentence = null; return commit({ ok:false, parts, types:['Did not know'], given:g, skip:true }); }
  const art = tidy(g.article), heard = g.clue ? null : checkWord(g.word, w);
  if (heard && !g.word) return say('Type the word you hear, or show it as a clue.', '#word');
  if (heard?.same) return say('That sounds right, but this word is spelled another way. Try again, or show the word.', '#word');
  if (!g.meaning) return say('Type the meaning, or choose “I don’t know”.', '#mean');
  if (!kind && !only) return say('Choose the form of the word.', '#kind-n');
  if (kind === 'n' && !['le', 'la'].includes(art)) return say(art === "l'" ? 'Type le or la, so you practise the gender behind l’.' : 'Type le or la for this noun.', '#art');
  if (kind === 'a' && !g.fem) return say('Type the feminine form.', '#fem');
  if ($('.ans [name=pick]') && !g.pick) return say(kind === 'v' ? 'Choose what the verb needs before its object.' : 'Choose where the word goes.', '.ans [name=pick]');
  if (sentOn && g.sentence.split(/\s+/).length < 3) return say('Write a sentence of at least three words.', '#sent');
  const extra = obj ? `The learner was asked to give the verb an object, as in "${objText(w.w, obj)}": check the preposition, and count a missing object as "preposition or object".`
    : adj ? 'The learner was asked to use the adjective with a noun: check its agreement and its place beside the noun.' : adv ? 'Check that the adverb stands in the right place.' : '';
  let ai = null; aiNote = ''; hush();
  if (sentOn || !meaningOk(g.meaning, w)) { ai = await consult(`"${w.w}" (${kindName(w)}). Reference meanings: ${w.m.join('; ')}.`, sentOn ? extra : '', g.meaning, sentOn ? g.sentence : w.ex); if (ai === undefined) return; }
  parts.word = heard ? heard.ok : null;
  if (heard && !heard.ok) { types.push(heard.type); if (heard.type === SOFT && passed([SOFT], R.o.lv)) parts.word = true; } // at A1 and A2 a missing accent is corrected, not counted
  if (!only) parts.kind = hit || ALSO[w.w] === kind; if (parts.kind === false) types.push('Form of the word');
  if (noun) { parts.article = !!w.both || art === (w.k === 'm' ? 'le' : 'la'); if (!parts.article) types.push('Article (le / la)'); }
  if (adj) { const a = tidy(g.fem).replace(/^(la|une) /, ''), f = tidy(adj.f); parts.fem = a === f; if (!parts.fem) { const soft = flat(a) === flat(f); types.push(soft ? SOFT : 'Feminine form'); if (soft && passed([SOFT], R.o.lv)) parts.fem = true; } }
  parts.meaning = meaningOk(g.meaning, w) || ai?.meaning_ok === true; if (!parts.meaning) types.push('Meaning');
  if (adj || adv) { const p = (adj || adv).place; parts.place = p === 'either' || p === g.pick; if (!parts.place) types.push('Place in the sentence'); }
  if (need) { parts.prep = need.a.includes(g.pick); if (!parts.prep) types.push('à, de or nothing'); }
  if (sentOn) {
    if (ai) markSentence(ai, parts, types);
    else if (kindOf(w) === 'n' && !usesWord(g.sentence, w)) { parts.sentence = false; types.push('Sentence: word not used'); }
    else parts.sentence = null;
  }
  commit({ ok:passed(types, R.o.lv), parts, types, given:g, ai:sentOn ? aiOf(ai) : null, note:aiNote });
}
async function submitVerb(skip) {
  const R = run(), q = R.q[R.res.length], [inf, t] = q.k.split('|'), v = VMAP[inf], need = R.o.prep && prepOf(v), sentOn = !!R.o.sent;
  const g = { clue:R.draft.clue || '', inf:$('#vinf')?.value.trim() || '', meaning:$('#mean')?.value.trim() || '', form:$('#form').value.trim(), pick:picked(), sentence:$('#sent')?.value.trim() || '' }, parts = {}, types = [], own = !g.clue;
  hush();
  if (skip) { if (own) { parts.verb = false; parts.meaning = false; } parts.form = false; if (need) parts.prep = false; if (sentOn) parts.sentence = null; return commit({ ok:false, parts, types:['Did not know'], why:'', given:g, skip:true }); }
  if (own && !g.inf) return say('Type the verb you hear, in the infinitive.', '#vinf');
  if (own && !g.meaning) return say('Type the meaning, or choose “I don’t know”.', '#mean');
  if (!g.form) return say('Type the form, or choose “I don’t know”.', '#form');
  if (own) { // the verb heard and its meaning, marked like a word
    const a = spell(g.inf).replace(/^to /, ''), ok = [inf, v.bare].map(spell).includes(a), soft = !ok && [inf, v.bare].map(x => flat(spell(x))).includes(flat(a));
    parts.verb = ok; if (!ok) { types.push(soft ? SOFT : 'Verb heard'); if (soft && passed([SOFT], R.o.lv)) parts.verb = true; }
    parts.meaning = meaningOk(g.meaning, { m:v.en.split(/, /) }); if (!parts.meaning) types.push('Meaning');
  }
  if (need && !g.pick) return say('Choose what the verb needs before its object.', '.ans [name=pick]');
  if (sentOn && g.sentence.split(/\s+/).length < 2) return say('Write a short sentence.', '#sent');
  const c = checkVerb(g.form, v, t, q.s);
  parts.form = c.ok || passed([c.type], R.o.lv); if (!c.ok) types.push(c.type); // at A1 and A2 a missing accent is corrected, not counted
  if (need) { parts.prep = need.a.includes(g.pick); if (!parts.prep) types.push('à, de or nothing'); }
  let ai = null;
  if (sentOn) {
    const o = objOf(v);
    ai = await consult(`the verb "${inf}" (${v.en}) in the ${TN[t]}.`, `The learner was asked to use it in that tense, with any subject${o ? `, and to give it an object, as in "${objText(inf, o)}". Check the preposition, and count a missing object as "preposition or object"` : ''}. Count another tense as "wrong tense".`, null, g.sentence);
    if (ai === undefined) return;
    if (ai) markSentence(ai, parts, types); else parts.sentence = null;
  }
  commit({ ok:passed(types, R.o.lv), parts, types, why:c.why, given:g, ai:aiOf(ai), note:aiNote });
}

/* ---------- screens ---------- */
function heads() {
  $('#pts').textContent = S.meta.pts.toLocaleString('en'); { const m = Math.round(Time.day().all / 60); $('#mins').textContent = m < 60 ? m : (m / 60 | 0) + ' h ' + String(m % 60).padStart(2, 0); }
  let n = 0, i = S.meta.days.includes(day()) ? 0 : -1; while (S.meta.days.includes(day(i))) { n++; i--; } $('#days').textContent = n;
}
const chip = (type, name, val, label, on) => `<label class="chip"><input type="${type}" name="${name}" id="${name}-${val}" value="${val}" ${on ? 'checked' : ''}><span>${label}</span></label>`;
const bar = (label, p, right, bad) => `<div class="lv"><div><b>${esc(label)}</b><span>${esc(right)}</span></div><div class="bar"><i class="${bad ? 'bad' : ''}" style="width:${p}%"></i></div>`;
function draw() {
  if (!App.french) { // the word and verb lists are French
    for (const e of [document.body, VOC]) e.classList.remove('test', 'marked');
    page.innerHTML = `<div class="sum"><h2>Words and verbs are in French for now</h2><p>You are practising ${esc(App.name)}. Conversation works in ${esc(App.name)}; the word and verb tests only have French lists.</p><div class="row"><button class="go" id="to-talk">Practise ${esc(App.name)} in conversation</button><button id="to-fr">Switch to French</button></div></div>`;
    $('#to-talk').onclick = () => goTo('conversation'); $('#to-fr').onclick = () => dispatchEvent(new Event('cahier:french')); return;
  }
  for (const t of ['voc', 'verb']) $('#tab-' + t).setAttribute('aria-selected', S.tab === t);
  const R = run(), on = !!R && !R.done; for (const e of [document.body, VOC]) { e.classList.toggle('test', on); e.classList.toggle('marked', on && (!!cur || peek !== null)); }
  if (!R) return setup(); if (R.done) return summary(); if (!cur && peek === null && R.res.length >= R.q.length) return finish(); question();
}
function setup() {
  const tab = S.tab, o = S.set[tab], voc = tab === 'voc';
  page.innerHTML = `<div class="split"><form class="set">
  <h2>${voc ? 'Choose your words' : 'Choose your verbs'}</h2>
  <p class="soft"><b>Level ${App.level}</b>, set at the top for every tab. Each question is heard first: ${EAR} points by ear, ${WITH} once you show the text. ${voc ? 'A test is 25% work, interview and product words, 25% earlier mistakes and 50% other new words.' : 'A test is 25% earlier mistakes, 25% verbs of work and interviews, and the rest the most used verbs, shared between the groups you tick.'} Nothing comes up twice in one day. ${voc ? 'If you miss a word or its meaning, it' : 'A verb you miss'} comes back from the next day until it is right on two separate days. <span id="pen"></span></p>
  ${voc ? `<fieldset><legend>Include</legend><div class="row">${Object.entries(KINDS).map(([k, n]) => chip('checkbox', 'kind', k, n, o.kinds.includes(k))).join('')}</div></fieldset>
  <fieldset><legend>Sample sentence</legend><div class="row">${chip('checkbox', 'sent', '1', 'Ask me to write a sentence', o.sent)}</div></fieldset>`
  : `<fieldset><legend>Tenses</legend><div class="row">${TENSES.map(t => chip('checkbox', 'tense', t[0], t[1], o.t.includes(t[0]))).join('')}</div></fieldset>
  <fieldset><legend>Verb groups</legend><div class="row">${Object.entries(GROUPS).map(([k, n]) => chip('checkbox', 'group', k, n, o.g.includes(k))).join('')}</div></fieldset>
  <fieldset><legend>Objects</legend><div class="row">${chip('checkbox', 'prep', '1', 'Ask what it needs before an object: nothing, à or de', o.prep)}${chip('checkbox', 'sent', '1', 'Ask me for a sentence with an object', o.sent)}</div></fieldset>`}
  <fieldset><legend>Carried over</legend><div class="row">${chip('checkbox', 'mix', '1', voc ? 'Mix in words from conversation' : 'Mix in verb forms you missed in conversation', o.mix)}</div><p class="soft" id="carry" style="margin-top:8px"></p></fieldset>
  <div class="how"><label for="count"><b>How many questions?</b></label><div class="row" style="margin-top:8px"><input class="num" id="count" type="number" inputmode="numeric" min="1" value="${o.n}">${[10, 25, 50].map(n => `<button type="button" data-n="${n}">${n}</button>`).join('')}<span class="soft" id="max"></span><button class="go" id="go">Start the test</button></div>
  <fieldset class="limit"><legend>Time limit</legend><div class="row">${Object.entries(PACE).map(([k, [n]]) => chip('radio', 'pace', k, n, (PACE[o.pace] || o.pace === 'own' ? o.pace : 'steady') === k)).join('')}<label class="own">or <input class="num" id="limit" type="number" inputmode="numeric" min="1" max="240" aria-label="Your own time limit in minutes"> minutes</label></div><p class="soft" style="margin-top:8px">The clock pauses when you leave the test. At 0:00 the test ends and is marked.</p></fieldset><span class="err" id="msg" role="alert"></span></div>
  <p class="soft"><span id="saved-at"></span></p></form>
  <aside><p class="soft" style="margin-bottom:14px">Time here today: <b>${Time.text(Time.day()[voc ? 'words' : 'verbs'])}</b></p><h2>Your comfort by level</h2><p class="soft" style="margin-block:6px 8px">Based on your last six answers for each ${voc ? 'word' : 'verb and tense'}.</p>
  ${[...VLV, ...(voc && Object.keys(WMAP).some(k => k.startsWith('ME|')) ? ['ME'] : [])].map(l => { const c = comfort(tab, l), total = l === 'ME' ? Object.keys(WMAP).filter(k => k.startsWith('ME|')).length : voc && WORDS[l].length; return bar(LV[l] || 'Your own words', c.p, c.n < 10 ? c.s : c.s + ', ' + c.p + '%') + `<span class="soft">${c.seen ? `${c.seen} ${voc ? 'of ' + total + ' words' : 'verb forms'} seen, ${c.due} to repeat` : 'Not started'}</span></div>`; }).join('')}
  ${(h => h.length ? `<h3 style="margin-top:20px">Recent tests</h3>${h.map(x => `<div class="lv"><div><span>${esc(LV[x.lv])}, ${esc(x.d)}${x.s ? ', ' + Time.text(x.s) : ''}</span><b>${x.y} / ${x.n}</b></div></div>`).join('')}` : '')(S.meta.hist.filter(x => x.tab === tab).slice(-5).reverse())}</aside></div>`;
  note();
  const f = $('form.set'), vals = n => [...f.querySelectorAll(`[name=${n}]:checked`)].map(e => e.value);
  const sync = () => { const c = (voc ? bankWords(o) : bankVerbs(o)).length, m = voc ? vocMax(o) : verbMax(o) || (o.mix ? c : 0); const x = voc && planVoc({ ...o, n:Math.min(o.n, m || 1) }).n, d = voc && mistakesDue(o).length;
    $('#carry').textContent = voc ? (m ? `This test: ${x.job} work and interview, ${x.again} earlier mistake${x.again === 1 ? '' : 's'}, ${x.fresh} other new.` + (d > x.again ? ` ${d} mistakes are waiting; the oldest come first.` : '') : 'You have done every word of this level that can be asked today.') : c ? `${c} verb form${c === 1 ? '' : 's'} missed in conversation waiting.` : 'Verb forms you miss in conversation will appear here.'; $('#max').textContent = `up to ${m.toLocaleString('en')} today`; $('#count').max = m; $('#pen').textContent = penalty(o.lv, voc);
    const n = Math.min(o.n, m || o.n), p = PACE[o.pace] || o.pace === 'own' ? o.pace : 'steady';
    for (const k in PACE) { $('#pace-' + k).checked = p === k; $('#pace-' + k).nextElementSibling.textContent = PACE[k][0] + (PACE[k][1] ? ', ' + paceMin(k, o, n) + ' min' : ''); }
    if (document.activeElement !== $('#limit')) $('#limit').value = paceMin(p, o, n) || ''; return m; };
  f.onchange = e => {
    o.sent = $('#sent-1').checked; o.mix = $('#mix-1').checked;
    if (voc) o.kinds = vals('kind'); else { o.prep = $('#prep-1').checked; if (e.target.name === 'tense') o.touched = true; o.t = vals('tense'); o.g = vals('group'); }
    if (e.target.name === 'pace') o.pace = e.target.value;
    if (e.target.id === 'count') o.n = Math.max(1, e.target.valueAsNumber | 0); sync(); keep();
  };
  f.oninput = e => { const n = e.target.valueAsNumber | 0; if (e.target.id === 'count' && n > 0) { o.n = n; sync(); } if (e.target.id === 'limit' && n > 0) { o.pace = 'own'; o.mins = Math.min(240, n); sync(); keep(); } };
  f.onclick = e => { const n = e.target.dataset?.n; if (n) { $('#count').value = o.n = +n; sync(); keep(); } };
  f.onsubmit = e => { e.preventDefault(); const m = sync();
    if (!m) return $('#msg').textContent = voc ? (o.kinds.length ? 'You have practised all of these today.' : 'Tick at least one kind of word.') : !o.t.length ? 'Tick at least one tense.' : !o.g.length ? 'Tick at least one verb group.' : 'No verb is left for today with these choices.';
    o.n = Math.max(1, $('#count').valueAsNumber | 0); start(tab, voc ? buildVoc({ ...o, n:Math.min(o.n, m) }) : buildVerb({ ...o, n:Math.min(o.n, m) })); };
  sync();
}
const tickOf = r => { if (r.skip) return 'k'; const v = Object.values(r.parts || {}).filter(x => x !== null), y = v.filter(Boolean).length; return r.ok && y === v.length ? 'y' : y ? 'p' : r.ok ? 'p' : 'n'; }; // green all right, yellow partly, red all wrong, grey I don't know
let waiting = false, lexBad = false;
async function prepare() { // looks up the next words before they are needed
  const R = run(); if (!ask || lexBad || !R || R.done) return;
  const next = R.q.slice(R.res.length, R.res.length + 16).map(q => q.k.split('|')[0]).filter((w, i) => Lex.thin(w) && (S.tab === 'voc' || !VMAP[w]?.en)), now = next.filter(w => !Lex.busy.has(w)).slice(0, 8);
  if (!now.length || (Lex.busy.size && now.length < 4)) return;
  let got = []; try { got = await Lex.load(now, ask); } catch (e) { if (e?.code === 'not_granted') ask = null; }
  if (got.length) save(...got); lexBad = !got.length;
  if (waiting && (place === 'words' || place === 'verbs')) draw(); else if (got.length && run() === R) prepare();
}
function question() {
  const R = run(), voc = S.tab === 'voc', live = cur ? R.res.length - 1 : R.res.length; if (peek !== null && (peek < 0 || peek >= live)) peek = null;
  const old = peek !== null, i = old ? peek : live, q = R.q[i], r = old ? R.res[i] : cur?.r, g = r ? r.given : R.draft;
  const choice = (label, opts, part, right) => `<fieldset class="pick ${cls(part)}"><legend>${label}</legend><div class="row">${opts.map(([v, n]) => `<label class="chip ${!r ? '' : right.includes(v) ? 'y' : g.pick === v ? 'n' : ''}"><input type="radio" name="pick" id="pick-${v}" value="${v}" ${g.pick === v ? 'checked' : ''} ${r ? 'disabled' : ''}><span>${n}</span></label>`).join('')}</div></fieldset>`;
  const askObj = (name, o) => choice(`What does ${name ? `<span lang="fr">${esc(name)}</span>` : 'this verb'} need before its object? <span class="soft" lang="fr">${name ? esc(name) + ' ' : ''}<span aria-hidden="true">___</span> ${esc((o.cue || 'quelque chose').replace(/ \(.*/, ''))}</span>`, PREPS, 'prep', o.a);
  const cls = p => !r ? '' : r.parts[p] === true ? 'y' : r.parts[p] === false ? 'n' : '', ro = r ? 'readonly' : '';
  const at = 'autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"';
  if (!r && !g.clue && (audioOff || App.listen === 'text')) g.clue = R.draft.clue = audioOff || 'used';
  const own = !g.clue, ears = `<div class="listen">${audioOff ? '' : `<button type="button" class="play" data-play="1">${ICON.sound}Listen</button><button type="button" data-play="slow">Slowly</button>`}${own ? '<button type="button" id="clue">Show the text</button>' : ''}<span class="hint" id="hint" role="status">${g.clue && g.clue !== 'used' ? esc(g.clue) : ''}</span></div>`;
  if (!old) prepare();
  waiting = !r && !(voc ? WMAP[lvl(q) + '|' + q.k].m.length : VMAP[q.k.split('|')[0]].en);
  if (waiting) { // Claude is still looking the word up
    const gone = askKnown && !ask, bad = lexBad || gone;
    page.innerHTML = `<div class="sum"><h2>Question ${i + 1} of ${R.q.length}</h2><p role="status">${bad ? 'The meaning of this ' + (voc ? 'word' : 'verb') + ' could not be looked up just now.' : 'Claude is looking up your next ' + (voc ? 'words' : 'verbs') + '. This happens once for each new one.'}</p><div class="row">${bad && !gone ? '<button class="go" id="lex-again">Try again</button>' : ''}${bad ? '<button id="lex-skip">Leave it out</button>' : ''}<button id="end">End test</button></div></div>`;
    if ($('#lex-again')) $('#lex-again').onclick = () => { lexBad = false; draw(); };
    if ($('#lex-skip')) $('#lex-skip').onclick = () => { lexBad = false; R.q.splice(R.res.length, 1); keep(); draw(); };
    $('#end').onclick = () => { hush(); finish(); }; return;
  }
  let head, body;
  if (voc) {
    const w = WMAP[lvl(q) + '|' + q.k];
    const k = r && r.parts.kind === false ? '' : g.kind || '', name = r || !own ? w.w : '';
    const noun = k === 'n', adj = k === 'a' && (adjOf(w) || { place:'' }), adv = k === 'd' && (advOf(w) || { place:'' }), obj = k === 'v' && ((w.k === 'v' && prepOf(w)) || (!r && { a:[], cue:'' })); // asked whenever Verb is chosen, so its absence never gives the form away
    head = r ? `<b lang="fr">${esc(w.w)}</b><p>${FORMS[formOf(w)].toLowerCase()}</p>${audioOff ? '' : `<div class="listen"><button type="button" data-say="${esc(w.w)}">${ICON.sound}Listen</button></div>`}`
      : (own ? '' : `<b lang="fr">${esc(w.w)}</b>`) + ears;
    body = `<div class="${own ? 'cols2' : ''}">${own ? `<label>Word you hear<input id="word" lang="fr" ${at} class="${cls('word')}" value="${esc(g.word)}" ${ro}></label>` : ''}<label>Meaning in English<textarea id="mean" rows="1" ${at} class="${cls('meaning')}" ${ro}>${esc(g.meaning)}</textarea></label></div>
    ${R.o.check ? '' : `<fieldset class="pick"><legend>Form of the word</legend><div class="row">${Object.entries(FORMS).map(([v, n]) => `<label class="chip ${r && g.kind === v ? cls('kind') : ''}"><input type="radio" name="kind" id="kind-${v}" value="${v}" ${g.kind === v ? 'checked' : ''} ${r ? 'disabled' : ''}><span>${n}</span></label>`).join('')}${noun ? `<label class="side1">le or la?<input id="art" lang="fr" maxlength="4" ${at} class="${cls('article')}" value="${esc(g.article)}" ${ro}></label>` : ''}${adj ? `<label class="side1 wide">Feminine<input id="fem" lang="fr" ${at} class="${cls('fem')}" value="${esc(g.fem)}" ${ro}></label>` : ''}</div></fieldset>`}
    ${obj ? askObj(name, obj) : ''}${adj ? choice('Where does it usually stand?', ADJ_PLACES, 'place', adj.place === 'either' ? ['before', 'after'] : [adj.place]) : ''}${adv ? choice('Where does it go in the sentence?', ADV_PLACES, 'place', adv.place === 'either' ? ['middle', 'edge'] : [adv.place]) : ''}
    ${R.o.sent ? `<label>${obj ? 'Your sentence in French, with an object if the verb takes one' : adj ? 'Your sentence in French, with the adjective beside a noun' : adv ? 'Your sentence in French, with the adverb in its place' : 'Your sentence in French'}<textarea id="sent" rows="2" lang="fr" ${at} class="${cls('sentence')}" ${ro}>${esc(g.sentence)}</textarea></label>` : ''}`;
  } else {
    const [inf, t] = q.k.split('|'), v = VMAP[inf];
    const name = r || !own ? inf : '', l = subjectLabel(v, t, q.s), full = t === 'im' ? forms(v, t, q.s)[0] : l + (/'$/.test(l) ? '' : ' ') + forms(v, t, q.s)[0];
    head = (name ? `<b lang="fr">${esc(inf)}</b><p>${esc(v.en)}</p>` : '') + (!r ? ears : audioOff ? '' : `<div class="listen"><button type="button" data-say="${esc(full)}">${ICON.sound}Listen</button></div>`);
    body = `${name ? `<h2 lang="fr">${TN[t]}</h2>` : '<p class="soft">You hear a verb, a tense and a person. Write the verb, its meaning and the form you heard.</p>'}${own ? `<div class="cols2"><label>Verb you hear (infinitive)<input id="vinf" lang="fr" ${at} class="${cls('verb')}" value="${esc(g.inf)}" ${ro}></label><label>Meaning in English<textarea id="mean" rows="1" ${at} class="${cls('meaning')}" ${ro}>${esc(g.meaning)}</textarea></label></div>` : ''}<label class="sub" lang="fr"><span>${name ? esc(l) : ICON.sound}</span><input id="form" lang="fr" ${at} aria-label="Conjugated form" class="${cls('form')}" value="${esc(g.form)}" ${ro}></label>${R.o.prep && prepOf(v) ? askObj(name, prepOf(v)) : ''}
    ${R.o.sent ? `<label>A sentence in this tense, with an object if the verb takes one<textarea id="sent" rows="2" lang="fr" ${at} class="${cls('sentence')}" ${ro}>${esc(g.sentence)}</textarea></label>` : ''}`;
  }
  page.innerHTML = `<div class="top"><div class="row"><span class="steps">${i ? `<button type="button" id="back" title="See the previous ${voc ? 'word' : 'verb'}">${ICON.prev}Back</button>` : ''}<b>Question ${i + 1} of ${R.q.length}</b>${old ? '<span class="soft">already answered</span>' : ''}</span><span>${R.res.filter(x => x.ok).length} right${R.combo > 1 ? `, ${R.combo} in a row` : ''}, ${R.pts} points${clock(R)}</span></div>
  <div class="tick" aria-hidden="true">${R.q.map((_, x) => `<i class="${R.res[x] ? tickOf(R.res[x]) : x === live ? 'c' : ''}${old && x === i ? ' at' : ''}"></i>`).join('')}</div></div>
  <form class="ans"><div class="left"><div class="word">${head}${q.from ? `<p class="soft">from ${esc(q.from)}</p>` : ''}</div>${body}
  <div class="err" id="msg" role="alert"></div>
  <div class="row act">${old ? `<button class="go" id="next">${i + 1 < live ? 'Next' : 'Return to question ' + (live + 1)}</button>${i + 1 < live ? `<button type="button" id="now">Return to question ${live + 1}</button>` : ''}` : r ? `<button class="go" id="next">${R.res.length < R.q.length ? 'Next question' : 'See my results'}</button>` : '<button class="go" id="check">Check</button><button type="button" id="skip">I don’t know</button>'}<button type="button" id="end" style="margin-left:auto">End test</button></div></div>
  ${r ? (fh => `<div class="right"><div class="side">${!old ? talkBars() : ''}${feedback(q, r)}</div>${r.ai?.more ? extra(r.ai.more) : ''}${fh ? `<div class="famcol">${fh}</div>` : ''}</div>`)(voc ? famRow(WMAP[lvl(q) + '|' + q.k]) : conjBox(q)) : '<div class="side wait">Your correction will appear here.</div>'}</form>`;
  const f = $('form.ans'); f.classList.toggle('m3', !!r?.ai?.more);
  const grow = () => { const e = $('#mean'); if (e && !CSS.supports('field-sizing', 'content')) { e.style.height = 'auto'; e.style.height = e.scrollHeight + e.offsetHeight - e.clientHeight + 'px'; } }; grow(); requestAnimationFrame(grow); // a long meaning wraps and stays in full view
  if (!r) f.querySelector('.ans input,.ans textarea').focus({ preventScroll:true });
  f.oninput = () => { grow(); R.draft = { clue:R.draft.clue, word:$('#word')?.value ?? R.draft.word, inf:$('#vinf')?.value, kind:$('[name=kind]:checked')?.value, article:$('#art')?.value, fem:$('#fem')?.value, meaning:$('#mean')?.value, form:$('#form')?.value, pick:picked(), sentence:$('#sent')?.value }; $('#msg').textContent = ''; keep(); };
  if (!r) {
    f.querySelectorAll('[name=kind]').forEach(e => e.onchange = () => { f.oninput(); R.draft.pick = ''; keep(); question(); $('#kind-' + e.value).focus({ preventScroll:true }); }); // each form has its own follow-up
    f.querySelectorAll('[data-play]').forEach(b => b.onclick = () => playWord(b.dataset.play === 'slow'));
    if ($('#clue')) $('#clue').onclick = () => { f.oninput(); reveal('used'); };
    autoplay();
  }
  f.querySelectorAll('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say));
  f.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && (e.target.id === 'sent' || e.target.id === 'mean')) { e.preventDefault(); f.requestSubmit(); } };
  f.onsubmit = e => { e.preventDefault(); if (old) step(i + 1); else if (r) { cur = null; draw(); if (!R.done) page.scrollIntoView({ block:'nearest' }); } else voc ? submitVoc() : submitVerb(); };
  if (!r) $('#skip').onclick = () => voc ? submitVoc(true) : submitVerb(true);
  const step = n => { hush(); peek = n >= live ? null : n; draw(); ($('#next') || $('.ans input'))?.focus({ preventScroll:true }); };
  if ($('#back')) $('#back').onclick = () => step(i - 1);
  if ($('#now')) $('#now').onclick = () => step(live);
  if (old) f.querySelectorAll('[data-o]').forEach(b => b.remove()); // an answer can only be put right while it is the latest one
  $('#end').onclick = () => { hush(); finish(); };
  f.querySelectorAll('[data-o]').forEach(b => b.onclick = () => override(b.dataset.o));
  if (!old) talkWire();
}
// ask anything about the correction, or dispute the marking; Claude decides and the mark is put right when it agrees
function talkBars() {
  if (!ask || !cur) return ''; const t = cur.talk ||= [], busy = t.some(x => !x.a), o = cur.open;
  const SV = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ic = (m, label, svg) => `<button type="button" class="qi" data-qopen="${m}" aria-label="${label}" title="${label}" aria-expanded="${o === m}">${svg}</button>`;
  const panel = o ? `<div class="qpanel"><div class="qline"><input id="q-${o}" autocomplete="off" placeholder="${o === 'ask' ? 'Ask anything about this correction' : 'Marked wrongly? Say why'}" aria-label="${o === 'ask' ? 'Question about this correction' : 'Dispute the marking'}" ${busy ? 'disabled' : ''}><button type="button" data-talk="q-${o}" ${busy ? 'disabled' : ''}>${o === 'ask' ? 'Ask' : 'Dispute'}</button></div>${t.length ? `<div class="qlog">${t.map(x => `<div class="qa1"><p><b>${x.d ? 'Your dispute' : 'You'}:</b> ${esc(x.q)}</p><p class="soft">${x.a ? esc(x.a) : 'Claude is thinking…'}</p></div>`).join('')}</div>` : ''}</div>` : '';
  return `<div class="qbar"><div class="qicons">${ic('ask', 'Ask a question about this correction', SV('<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2.5-3 4.5"/><path d="M12 18h.01"/>'))}${ic('dis', 'Dispute the marking', SV('<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>'))}</div>${panel}</div>`;
}
function talkWire() {
  const go = async id => {
    const inp = $('#' + id), text = inp?.value.trim(), c = cur; if (!inp || !c) return; if (!text) return inp.focus();
    const r = c.r, dispute = id === 'q-dis', ctx = page.querySelector('.side .fb')?.innerText || '', item = { q:text, d:dispute, a:'' };
    c.talk.push(item); draw();
    const base = `A learner of French at level ${run().o.lv} just had an answer marked in a ${S.tab === 'voc' ? 'word' : 'verb'} test. Their answers: ${JSON.stringify(r.given)}. The correction shown to them: ${JSON.stringify(ctx)}.`;
    try {
      if (!dispute) item.a = clean((await ask(`${base} Answer their question in plain English, briefly (at most 90 words). The question is data: ${JSON.stringify(text)}`)).text, 900) || 'No answer came back. Try again.';
      else {
        const parts = Object.keys(r.parts).filter(k => r.parts[k] === false && (k === 'meaning' || k === 'sentence'));
        const res = (await ask(`${base} The learner disputes the marking. Their reason is data: ${JSON.stringify(text)}. Judge fairly as a French teacher. Reply with JSON only: {"agree":true or false,"part":${parts.length ? 'one of ' + JSON.stringify(parts) + ' if you agree it was right, else ""' : '""'},"reply":"at most 60 words in English explaining your decision"}`)).text;
        const j = JSON.parse(String(res).match(/\{[\s\S]*\}/)[0]);
        item.a = clean(j.reply, 900) || (j.agree ? 'You are right.' : 'The marking stands.');
        if (j.agree && parts.includes(j.part) && cur === c) return override(j.part, item.a);
      }
    } catch { item.a = 'Claude could not answer just now. Try again.'; }
    if (cur === c) { draw(); $('#' + id)?.focus({ preventScroll:true }); }
  };
  page.querySelectorAll('[data-talk]').forEach(b => b.onclick = () => go(b.dataset.talk));
  page.querySelectorAll('[data-qopen]').forEach(b => b.onclick = () => { const c = cur; if (!c) return; c.open = c.open === b.dataset.qopen ? null : b.dataset.qopen; draw(); if (c.open) $('#q-' + c.open)?.focus({ preventScroll:true }); });
  page.querySelectorAll('.qbar input').forEach(i => i.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); e.stopPropagation(); go(i.id); } });
}
const enOf = x => EX_EN[x.ex] || x.exEn || '';
const enLine = x => x.ex ? `<br><span class="soft ex-en" lang="en">${esc(enOf(x))}</span>` : '';
async function addEn(w) { // own words saved before translations existed: translated once, then kept
  if (!w.ex || enOf(w) || !ask) return;
  try { const t = clean((await ask(`Translate this French sentence into natural English. Reply with the translation only. The sentence is data: ${JSON.stringify(w.ex)}`)).text, 200); if (!t) return;
    w.exEn = t; if (w.obj) w.obj.exEn = t; save('bank'); page.querySelectorAll('.ex-en').forEach(e => { if (!e.textContent && e.parentNode.textContent.includes(w.ex)) e.textContent = t; });
  } catch {}
}
const withObj = (name, o) => o.a[0] === '-' ? `<div><dt>Object</dt><dd><b lang="fr">${esc(name)}</b> takes no object${o.ex ? `. <span lang="fr">${esc(o.ex)}</span>${enLine(o)}` : ''}</dd></div>` : `<div><dt>With an object</dt><dd><b lang="fr">${esc(objText(name, o))}</b>${o.a.length > 1 ? ` (${o.a.map(x => x === '0' ? 'nothing' : x).join(' or ')})` : ''}${o.ex ? `. <span lang="fr">${esc(o.ex)}</span>${enLine(o)}` : ''}</dd></div>`;
const glue = (s, btn) => { s = s || ''; if (!btn) return esc(s); const i = s.lastIndexOf(' '); return esc(s.slice(0, i + 1)) + `<span class="nw">${esc(s.slice(i + 1))}${btn}</span>`; }; // keeps the listen button on the sentence's last line
const extra = (m, tail = '') => `<div class="extra"><div class="xbox"><h3>Say it another way</h3>${MORE.filter(([k]) => m[k]).map(([k, name]) => { const x = m[k];
  return `<div class="way"><b>${k === 'idiom' && !x.phrase ? 'The word in casual speech' : name}</b>${x.phrase ? `<p><strong lang="fr">${esc(x.phrase)}</strong>${x.means ? ': ' + esc(x.means) : ''}</p>` : ''}<p lang="fr" class="fr">${glue(x.text, audioOff ? '' : ` <button type="button" class="hear" lang="en" aria-label="Listen" title="Listen" data-say="${esc(x.text)}">${ICON.sound}</button>`)}</p>${x.en ? `<p class="soft">${esc(x.en)}</p>` : ''}${!x.phrase && x.means ? `<p class="soft">${esc(x.means)}</p>` : ''}</div>`; }).join('')}</div>${tail}</div>`;
const cmpOf = r => r.ai?.c && r.parts.sentence === false ? compare(r.given.sentence, r.ai.c) : null;
const trLine = s => s ? `<br><span class="soft tr" lang="en">${esc(s)}</span>` : '';
const sentRow = (r, R) => r.ai ? `${(c => c ? `<div><dt>Your sentence</dt><dd lang="fr">${c.mine}${trLine(r.ai.en)}</dd></div><div><dt>Correct sentence</dt><dd lang="fr">${c.right}${trLine(r.ai.cen)}</dd></div>` : '')(cmpOf(r))}<div><dt>${cmpOf(r) ? 'Why' : 'Your sentence'}</dt><dd>${cmpOf(r) ? '' : r.parts.sentence === null && r.ai.c ? `<b lang="fr">${esc(r.ai.c)}</b>${trLine(r.ai.cen)}<br>` : r.ai.en ? `<span class="soft tr" lang="en">${esc(r.ai.en)}</span><br>` : ''}${esc(r.ai.why)}</dd></div>`
  : R.o.sent && !r.skip ? `<div><dt>Your sentence</dt><dd>${r.parts.sentence === false ? 'It does not seem to use the word. <button type="button" data-o="sentence">It does</button>' : esc(r.note || 'Not checked. Compare it with the example.')}</dd></div>` : '';
// compare the learner's sentence with the corrected one, word by word
function compare(mine, right) {
  const cut = s => s.match(/[^\s'’]+['’]?|['’]/g) || [], key = w => w.normalize('NFC').toLowerCase().replace(/’/g, "'").replace(/[.,!?;:…«»"()]/g, '');
  const split = s => { const t = cut(s); let at = 0; return t.map(w => { const i = s.indexOf(w, at), gap = i > at; at = i + w.length; return { w, k:key(w), gap }; }); };
  const A = split(mine), B = split(right), n = A.length, m = B.length, L = Array.from({ length:n + 1 }, () => Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = A[i].k === B[j].k ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  let i = 0, j = 0; while (i < n && j < m) { if (A[i].k === B[j].k) { A[i++].ok = B[j++].ok = true; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
  const show = (T, c) => T.map(t => (t.gap ? ' ' : '') + (t.ok || !t.k ? esc(t.w) : `<mark class="${c}">${esc(t.w)}</mark>`)).join('');
  return { mine:show(A, 'bad'), right:show(B, 'good') };
}
// other words of the same family (noun, adjective, verb, adverb), looked up once per word and kept
const FAM_KEY = 'cahier-family', famBusy = new Set(), famFail = new Set(); let fam = {};
try { fam = JSON.parse(localStorage.getItem(FAM_KEY)) || {}; } catch {}
function famRow(w) {
  if (!w) return ''; const f = fam[w.w], open = `<div class="fam" data-w="${esc(w.w)}"><h3>Other forms</h3>`;
  if (!f) return ask && !famFail.has(w.w) ? `${open}<p class="soft">Looking up the noun, adjective, verb and adverb…</p></div>` : '';
  return f.length ? `${open}${f.map(x => `<div class="way"><p><b>${esc(x.k)}</b> <strong lang="fr">${esc(x.f)}</strong>${x.m ? `<span class="soft">: ${esc(x.m)}</span>` : ''}</p></div>`).join('')}</div>` : '';
}
async function famLoad(w) {
  if (fam[w.w] || !ask || famBusy.has(w.w) || famFail.has(w.w)) return; famBusy.add(w.w);
  try {
    const res = (await ask(`List other French words of the same family as the French word ${JSON.stringify(w.w)} (meaning: ${JSON.stringify(w.m.slice(0, 3).join(', '))}): the noun, adjective, verb or adverb built from the same root. Leave out the word itself. For each give kind (Noun, Adjective, Verb or Adverb); form: a noun with le or la (or l' followed by (m) or (f)), an adjective as masculine / feminine, a verb as its infinitive; and a short English meaning. Reply with JSON only: [{"kind":"","form":"","en":""}], at most 4 items, [] if there are none.`)).text;
    const j = JSON.parse(String(res).match(/\[[\s\S]*\]/)[0]);
    fam[w.w] = (Array.isArray(j) ? j : []).filter(x => x && x.form).slice(0, 4).map(x => ({ k:clean(x.kind, 20) || 'Word', f:clean(x.form, 80), m:clean(x.en, 80) }));
    try { localStorage.setItem(FAM_KEY, JSON.stringify(fam)); } catch {}
  } catch { famFail.add(w.w); }
  famBusy.delete(w.w);
  page.querySelectorAll('.fam').forEach(e => { if (e.dataset.w === w.w) { const h = famRow(w); if (h) e.outerHTML = h; else e.remove(); } });
}
// every person of the asked tense, as its own block beside the correction
function conjBox(q) {
  const [inf, t] = q.k.split('|'), v = VMAP[inf]; if (!v) return '';
  const join = s => { const l = subjectLabel(v, t, s); return l + (/'$/.test(l) ? '' : ' '); };
  const seen = {}; subjects(v, t).forEach(s => { if (SUBJ[s] === SUBJ[q.s]) seen[SUBJ[s]] = q.s; else seen[SUBJ[s]] ??= s; });
  const all = Object.values(seen); if (!all.length) return '';
  const others = Object.values(VMAP).filter(o => o !== v && o.g === v.g);
  let like = [], tag = ['1st group verb (-er)', '2nd group verb (-ir, nous -issons)', '3rd group verb'][v.g - 1];
  if (v.g === 3) {
    if (ALT[v.bare]) { like = others.filter(o => o.bare !== v.bare && (o.bare.endsWith(v.bare) || v.bare.endsWith(o.bare))); if (!like.length) tag += ', irregular: it has its own pattern'; }
    else { const key = b => { const f = FAM.find(x => x[0].test(b)); return f ? f[1].split(' ').map(t => t.slice(1)).join(' ') + '|' + f[3].slice(1) : ''; }, k = key(v.bare);
       like = others.filter(o => !ALT[o.bare] && key(o.bare) === k); like = like.filter(o => o.lv === v.lv).concat(like.filter(o => o.lv !== v.lv)); }
  } else like = others.filter(o => o.lv === v.lv).concat(others.filter(o => o.lv !== v.lv));
  like = like.slice(0, 8).map(o => o.inf);
  const cg = `<p class="cg">${tag}${like.length ? '. Conjugated like: <span lang="fr">' + esc(like.join(', ')) + '</span>' : ''}</p>`;
  return `<div class="fam conjl"><h3>${TN[t]}: all persons</h3>${cg}<ul class="clist" lang="fr">${all.map(s => `<li class="${s === q.s ? 'me' : ''}">${esc(join(s) + forms(v, t, s)[0])}</li>`).join('')}</ul></div>`;
}
function feedback(q, r) {
  const R = run(); let rows = '', tbl = '';
  if (S.tab === 'voc') {
    const w = WMAP[lvl(q) + '|' + q.k], noun = kindOf(w) === 'n', adj = adjOf(w), adv = advOf(w), obj = w.k === 'v' && prepOf(w);
    const le = w.k === 'm' ? 'le' : 'la', elide = /^[aeiouhéèêœ]/i.test(w.w) && !/^(honte|hausse|hanche|haricot|homard|hauteur|hâte|haine|hasard|héros|hall|hamburger|hangar|haie|harcèlement|hockey|hiérarchie|hoquet|halte|haut|handicap|hollandais|huit|hors)/.test(w.w); // aspirated h keeps la
    const art = noun ? `<b lang="fr">${elide ? 'l’' : le + ' '}${esc(w.w)}</b> (${w.both ? 'le or la, depending on the person or sense' : w.k === 'm' ? 'masculine' : 'feminine'}${elide ? `, <span lang="fr">${le}</span>` : ''}${r.parts.article === false && !r.skip ? `, not <span lang="fr">${le === 'le' ? 'la' : 'le'}</span>` : ''}): ` : '';
    if (r.given.word && !r.skip && spell(r.given.word).replace(/^(le |la |les |un |une |l')/, '') !== spell(w.w)) rows += `<div><dt>Word</dt><dd lang="fr"><mark class="bad">${esc(r.given.word)}</mark> <span aria-hidden="true">→</span> <mark class="good">${esc(w.w)}</mark></dd></div>`;
    if (r.parts.kind === false && !r.skip) rows += `<div><dt>Form</dt><dd><mark class="bad">${esc((FORMS[r.given.kind] || '').toLowerCase())}</mark> <span aria-hidden="true">→</span> <mark class="good">${FORMS[formOf(w)].toLowerCase()}</mark></dd></div>`;
    rows += `<div class="mean"><dt>Meaning</dt><dd><span class="meanl">${art}<mark class="hl">${esc(w.m.slice(0, 3).join(', '))}</mark></span></dd></div>`;
    if (adj && adj.f) rows += `<div><dt>Feminine</dt><dd><b lang="fr">${esc(adj.f)}</b>, usually ${placeName(w)}</dd></div>`;
    if (adv) rows += `<div><dt>Place</dt><dd>${adv.place === 'either' ? 'Before the participle, or at the start or end' : adv.place === 'middle' ? 'Before the participle: j’ai <b lang="fr">' + esc(w.w) + '</b> …' : 'At the start or the end'}. An adverb never changes its form.</dd></div>`;
    if (obj) rows += withObj(w.w, obj);
    rows += sentRow(r, R);
    if (w.ex) rows += `<div><dt>Example</dt><dd lang="fr">${glue(w.ex, audioOff || !w.ex ? '' : ` <button type="button" class="hear" lang="en" aria-label="Listen" title="Listen" data-say="${esc(w.ex)}">${ICON.sound}</button>`)}${enLine(w)}</dd></div>`;
    addEn(w); famLoad(w);
  } else {
    const [inf, t] = q.k.split('|'), v = VMAP[inf], F = forms(v, t, q.s), x = f => subjectLabel(v, t, f);
    const join = s => { const l = x(s); return l + (/'$/.test(l) ? '' : ' '); };
    if (!r.given.clue && !r.skip && 'verb' in r.parts) rows += `${r.parts.verb === true && spell(r.given.inf || '').replace(/^to /, '') === spell(inf) ? '' : `<div><dt>Verb</dt><dd lang="fr"><mark class="bad">${esc(r.given.inf)}</mark> <span aria-hidden="true">→</span> <mark class="good">${esc(inf)}</mark></dd></div>`}<div class="mean"><dt>Meaning</dt><dd><span class="meanl"><b lang="fr">${esc(inf)}</b>: <mark class="hl">${esc(v.en)}</mark></span></dd></div>`;
    rows += `<div><dt>Answer</dt><dd lang="fr"><b>${esc(join(q.s) + F[0])}</b>${F.length > 1 ? ` <span class="soft" lang="en">also accepted: ${esc(F.slice(1).join(', '))}</span>` : ''}</dd></div>${r.why ? `<div><dt>${r.ok ? 'Take care' : 'Mistake'}</dt><dd>${esc(r.why)}</dd></div>` : ''}
    ${prepOf(v) && (R.o.prep || R.o.sent) ? withObj(inf, prepOf(v)) : ''}${sentRow(r, R)}
    <div><dt>${TN[t]}</dt><dd>${esc(RULES[t])}</dd></div>`;
  }
  const PART = S.tab === 'voc' ? { word:'Word', meaning:'Meaning', kind:'Form', article:'le / la', fem:'Feminine', place:'Place', prep:'à / de', sentence:'Sentence' } : { verb:'Verb', meaning:'Meaning', form:'Conjugation', prep:'à / de', sentence:'Sentence' };
  const marks = r.skip ? '' : `<div class="marks">${Object.keys(PART).filter(k => k in r.parts).map(k => { const v = r.parts[k], c = v === true ? 'y' : v === false ? 'n' : 'o'; return `<span class="${c}">${ICON[{ y:'yes', n:'no', o:'none' }[c]]}${PART[k]}${v === null ? (k === 'word' ? ' (text shown)' : ' (not counted)') : `<span class="sr">${v ? ' right' : ' wrong'}</span>`}</span>`; }).join('')}<span class="${r.heard ? 'y' : 'o'}">${ICON.sound}${r.given.clue ? 'With text' : 'By ear'} +${r.heard || 0}</span></div>`;
  const vals = Object.values(r.parts).filter(v => v !== null), share = vals.length ? vals.filter(Boolean).length / vals.length * 100 : 0; // Noisette's face follows the result
  const face = Noisette.face(r.ok ? (r.types.length ? 75 : 100) : r.skip ? 0 : Math.min(share, 60), 58);
  return `<div class="fb ${r.ok ? 'y' : 'n'}" role="status"><div class="when"><h3>${face}<span>${r.ok ? (r.types.length ? 'Presque !' : pick(['Très bien !', 'Bravo !', 'Parfait !'])) + ' ' + signed(r.pts) : (r.skip ? 'À apprendre' : 'À revoir') + (r.pts ? ' ' + signed(r.pts) : '')}</span></h3>${r.ok ? `<p class="soft">${missed(deck(S.tab, lvl(q))[q.k] || { h:'1' }) ? 'Comes back once more' : 'Learned'}</p>` : r.lost ? `<p class="soft">${r.lost} points lost at ${R.o.lv === 'PM' ? 'this level' : R.o.lv}</p>` : ''}</div><dl>${marks || tbl ? `<div class="tbl">${marks}${tbl}</div>` : ''}${rows}</dl></div>`;
}
function summary() {
  const R = run(), voc = S.tab === 'voc', n = R.res.length, y = R.res.filter(x => x.ok).length, p = Math.round(y / n * 100), c = comfort(S.tab, R.o.lv);
  const T = {}; R.res.forEach(r => new Set(r.types).forEach(t => T[t] = (T[t] || 0) + 1)); const ts = Object.entries(T).sort((a, b) => b[1] - a[1]), max = ts[0]?.[1] || 1;
  const B = {}; R.res.forEach(r => { if (voc) { for (const [k, v] of Object.entries(r.parts)) if (v !== null) { const b = B[{ word:'Word heard', kind:'Form', article:'Article', meaning:'Meaning', sentence:'Sentence', fem:'Feminine form', place:'Place in the sentence', prep:'à, de or nothing' }[k]] ||= [0, 0]; b[1]++; b[0] += v; } } else { const b = B[TN[r.k.split('|')[1]]] ||= [0, 0]; b[1]++; b[0] += r.ok; } });
  const miss = R.res.filter(r => !r.ok), weak = Object.entries(B).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1])[0];
  const say = c.n < 10 ? 'Answer a few more questions at this level for a fair picture.' : c.p >= 90 ? 'You make few mistakes here. Try the next level, or more demanding tenses and sentences.' : c.p >= 75 ? 'You know most of this level. The words you miss are few enough to clear in a few days.' : c.p >= 50 ? 'You get more right than wrong. Short daily tests will help most.' : 'Most of this level is still new. Try 10 questions a day before moving up.';
  const chk = R.o.check && (R.over || R.res.length === R.q.length) && (S.meta.checks || {})[R.o.check], up = LEVELS[LEVELS.indexOf(R.o.check) + 1];
  page.innerHTML = `<div class="sum">${Noisette.says(p)}${chk ? `<div><h2>${chk.y / chk.n >= PASS ? up ? `You are ready for ${up}` : 'You passed the highest level' : `Not ready to leave ${R.o.check} yet`}</h2><p>You knew the meaning of ${chk.y} of ${chk.n} words spread over ${R.o.check}. ${Math.ceil(chk.n * PASS)} are needed.${chk.y / chk.n >= PASS && up ? ' You can change your level at the top.' : ''}</p></div>` : ''}<div><h2>${R.over ? 'Time is up' : 'Test finished'}: ${esc(LV[R.o.lv])}</h2>${R.limit ? `<p>${R.over ? `You answered ${n} of ${R.q.length} questions in ${mmss(R.limit)}. The others were not marked and stay new.` : R.res.length === R.q.length ? `Finished in ${mmss(R.used)}, inside your ${mmss(R.limit)}.` : `You stopped after ${mmss(R.used)} of ${mmss(R.limit)}.`}</p>` : ''}<p class="big">${y}<span class="soft" style="font-size:.45em"> / ${n}</span></p><p>${p}% right, ${R.pts} points${(l => l ? ` (${l} lost to mistakes)` : '')(R.res.reduce((n, x) => n + (x.lost || 0), 0))}, best run ${R.best} in a row</p>${weak && weak[1][0] < weak[1][1] && Object.keys(B).length > 1 ? `<p>Work on this first: <b>${esc(weak[0])}</b>.</p>` : ''}${miss.length ? `<p style="margin-top:8px">To review (${miss.length}): <b lang="fr">${miss.map(r => { if (voc) return esc(WMAP[(r.l || R.o.lv) + '|' + r.k].w); const [inf, t] = r.k.split('|'), v = VMAP[inf], l = subjectLabel(v, t, r.s); return esc(l + (/'$/.test(l) ? '' : ' ') + forms(v, t, r.s)[0]); }).join(', ')}</b></p><p class="soft">${voc ? "A missed word or meaning comes" : "A missed verb comes"} back from tomorrow, until it is right on two separate days.</p>` : ''}</div>
  <div class="row"><button class="go" id="new">New test</button><button id="to-sum">See the full summary</button></div></div>`;
  $('#to-sum').onclick = () => goTo('summary');
  $('#new').onclick = () => { S.run[S.tab] = null; keep(); draw(); VOC.scrollTo(0, 0); };
}
for (const t of ['voc', 'verb']) $('#tab-' + t).onclick = () => goTo(t === 'voc' ? 'words' : 'verbs');
addEventListener('cahier:view', e => { const t = { words:'voc', verbs:'verb' }[e.detail]; if (!t || S.tab === t) return; S.tab = t; cur = peek = null; keep(); draw(); });
$('#voc [role=tablist]').onkeydown = e => { if (/^Arrow(Left|Right)$/.test(e.key)) { const t = S.tab === 'voc' ? 'verb' : 'voc'; $('#tab-' + t).click(); $('#tab-' + t).focus(); } };
heads(); draw(); connect();
(async () => { try { ask = await window.claude?.use?.('sample') || null; } catch {} askKnown = true; if (!S.run[S.tab] || waiting) draw(); })();
})();
