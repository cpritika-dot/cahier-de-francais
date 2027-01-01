/* Time spent per section and day. Counts only while the page is visible and in use (something touched, typed or scrolled in the last 2 minutes).
   One small record per day and browser tab, so two devices never overwrite each other. */
const SECTIONS = { words:'Words', verbs:'Verb conjugations', conversation:'Conversation' };
const Time = (() => {
  const KEY = 'cahier-time', IDLE = 12e4, GAP = 3e5;
  let docs = {}, sid = Math.random().toString(36).slice(2, 8), last = Date.now(), prev = Date.now(), unsaved = 0;
  try { docs = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}
  try { sid = sessionStorage.getItem(KEY) || sid; sessionStorage.setItem(KEY, sid); } catch {}
  const ymd = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, 0) + '-' + String(d.getDate()).padStart(2, 0);
  const sum = d => Object.values(d.s).reduce((a, b) => a + b, 0);
  const T = { ymd, docs:() => docs, onsave:() => {},
    merge(id, d) { if (d && d.s && (!docs[id] || sum(docs[id]) < sum(d))) docs[id] = JSON.parse(JSON.stringify(d)); },
    day(k = ymd()) { const o = { words:0, verbs:0, conversation:0 }; for (const i in docs) if (docs[i].d === k) for (const p in o) o[p] += docs[i].s[p] || 0; return { ...o, all:o.words + o.verbs + o.conversation }; },
    log(k = ymd()) { return Object.values(docs).filter(d => d.d === k).flatMap(d => d.log).filter(l => l.s >= 10).sort((a, b) => a.a - b.a); },
    days() { return [...new Set(Object.values(docs).map(d => d.d))].sort().reverse(); },
    text(s) { const m = Math.round(s / 60); return s < 1 ? '0 min' : s < 60 ? 'under 1 min' : m < 60 ? m + ' min' : (m / 60 | 0) + ' h ' + String(m % 60).padStart(2, 0); },
    clock(t) { return new Date(t).toLocaleTimeString([], { hour:'2-digit', minute:'2-digit' }); },
    save() { unsaved = 0; const id = 'time-' + ymd() + '-' + sid; if (!docs[id]) return; try { localStorage.setItem(KEY, JSON.stringify(docs)); } catch {} T.onsave(id); } };
  for (const e of ['pointerdown', 'pointermove', 'keydown', 'input', 'wheel', 'touchmove']) addEventListener(e, () => { last = Date.now(); }, { capture:true, passive:true });
  setInterval(() => {
    const now = Date.now(), step = Math.min(2, (now - prev) / 1000), p = place; prev = now;
    if (!SECTIONS[p] || document.hidden || now - last > IDLE) { if (unsaved) T.save(); return; }
    const d = docs['time-' + ymd() + '-' + sid] ||= { kind:'time', d:ymd(), s:{}, log:[] };
    d.s[p] = (d.s[p] || 0) + step;
    let l = d.log[d.log.length - 1];
    if (!l || l.p !== p || now - l.b > GAP) { l = { p, a:now, b:now, s:0 }; d.log.push(l); if (d.log.length > 40) d.log.shift(); }
    l.b = now; l.s += step; unsaved += step;
    dispatchEvent(new CustomEvent('cahier:tick', { detail:{ p, step } }));
    if (unsaved > 20) T.save();
  }, 1000);
  addEventListener('cahier:view', () => { if (unsaved) T.save(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && unsaved) T.save(); });
  return T;
})();
