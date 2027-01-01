/* Noisette, the little coffee cup: more steam for a better score, and never a sad face. */
const Noisette = (() => {
  const dot = x => `M${x - 6} 119a6 6 0 1 0 12 0a6 6 0 1 0-12 0`;
  const eyes = `<path d="${dot(81)}${dot(119)}" fill="#17204a"/>`, line = d => `<path d="${d}" stroke="#17204a" stroke-width="5"/>`;
  const MOODS = [ // from this score up, what it says, steam, face
    { from:90, fr:'Extraordinaire !', en:'Outstanding work. Try a harder level or a longer conversation.', steam:'M70 56q-12-12 0-24t0-22M130 56q-12-12 0-24t0-22M100 54C74 38 82 18 100 30C118 18 126 38 100 54z', face:line('M73 122q8-11 16 0M111 122q8-11 16 0') + '<path d="M86 134h28a14 15 0 0 1-28 0z" fill="#17204a"/>' },
    { from:75, fr:'Très beau travail !', en:'Above average. A few repeat mistakes are all that is left.', steam:'M84 58q-12-12 0-24t0-20M116 58q-12-12 0-24t0-20', face:eyes + line('M85 137q15 15 30 0') },
    { from:50, fr:'Ça avance bien !', en:'A solid base. Ten minutes a day will move this up.', steam:'M100 58q-12-11 0-22t0-20', face:eyes + line('M90 139q10 7 20 0') },
    { from:0, fr:'On reprend ensemble !', en:'Still warming up. Every mistake here comes back until you know it.', steam:'M100 58q-8-7 0-14', face:`<path d="M78 117a6 6 0 1 0 12 0a6 6 0 1 0-12 0M116 117a6 6 0 1 0 12 0a6 6 0 1 0-12 0" fill="#17204a"/>` + line('M113 104q9-7 17 0M90 140q12 6 23-5') }];
  const mood = score => MOODS.find(m => score >= m.from) || MOODS[3];
  const svg = (m, size) => `<svg class="noisette" viewBox="22 4 164 182" width="${size}" height="${size}" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${m.steam}" stroke="#8494c4" stroke-width="7"/><path d="M146 98h12a19 19 0 0 1 0 38h-16" stroke="#e0912f" stroke-width="12"/><path d="M46 80h108v44a44 44 0 0 1-44 44h-20a44 44 0 0 1-44-44z" fill="#f2b04a"/><ellipse cx="100" cy="80" rx="54" ry="12" fill="#6b3f22"/><ellipse cx="100" cy="82" rx="30" ry="5" fill="#d9a878"/><path d="M34 176h132" style="stroke:light-dark(#2f4db8,#8ea3ff)" stroke-width="12"/>${m.face}</svg>`;
  const says = (score, size = 104) => { const none = score === null, m = none ? { ...MOODS[1], fr:'On commence ?', en:'Answer a few questions or write a message, and your score appears here.' } : mood(score);
    return `<div class="cup">${svg(m, size)}<p><b lang="fr">${m.fr}</b><span>${m.en}</span></p></div>`; };
  document.getElementById('cup').innerHTML = svg(MOODS[1], 40); // one pose in the header for now
  return { says, face:(score, size) => svg(mood(score), size) };
})();
