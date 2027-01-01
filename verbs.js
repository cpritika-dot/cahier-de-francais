// Conjugation engine. Each verb line: infinitive | meaning | group | flags
// flags: e = être auxiliary, b = être or avoir, * = very frequent (asked more often),
//        è é 2 a y = spelling pattern of -er verbs, o = only the "il" form
const VERBS_RAW = {
A1: `
être|to be|3|*
avoir|to have|3|*
aller|to go|3|e*
faire|to do, to make|3|*
prendre|to take|3|*
venir|to come|3|e*
pouvoir|to be able to, can|3|*
vouloir|to want|3|*
devoir|to have to, must|3|*
savoir|to know (a fact)|3|*
dire|to say, to tell|3|*
voir|to see|3|*
mettre|to put|3|*
parler|to speak|1|*
aimer|to like, to love|1|*
donner|to give|1|*
finir|to finish|2|*
choisir|to choose|2|*
habiter|to live (somewhere)|1|
travailler|to work|1|
manger|to eat|1|
écouter|to listen to|1|
regarder|to watch, to look at|1|
acheter|to buy|1|è
jouer|to play|1|
étudier|to study|1|
arriver|to arrive|1|e
commencer|to begin|1|
s'appeler|to be called|1|2
demander|to ask|1|
chercher|to look for|1|
trouver|to find|1|
préférer|to prefer|1|é
se lever|to get up|1|è
s'habiller|to get dressed|1|
penser|to think|1|
payer|to pay|1|y
rentrer|to go home|1|b
remplir|to fill|2|
grandir|to grow up|2|
réussir|to succeed|2|
rougir|to blush|2|
grossir|to put on weight|2|
obéir|to obey|2|
boire|to drink|3|
lire|to read|3|
écrire|to write|3|
partir|to leave|3|e
sortir|to go out|3|b
dormir|to sleep|3|
attendre|to wait for|3|
entendre|to hear|3|
répondre|to answer|3|
vendre|to sell|3|
comprendre|to understand|3|
apprendre|to learn|3|
connaître|to know (a person, a place)|3|
ouvrir|to open|3|
descendre|to go down|3|b
`,
A2: `
oublier|to forget|1|
voyager|to travel|1|
envoyer|to send|1|
essayer|to try|1|y
rencontrer|to meet|1|
raconter|to tell (a story)|1|
espérer|to hope|1|é
tomber|to fall|1|e
rester|to stay|1|e
monter|to go up|1|b
se promener|to go for a walk|1|è
changer|to change|1|
nettoyer|to clean|1|
jeter|to throw|1|2
expliquer|to explain|1|
se coucher|to go to bed|1|
passer|to pass, to spend (time)|1|b
se dépêcher|to hurry|1|
inviter|to invite|1|
réfléchir|to think, to reflect|2|
maigrir|to lose weight|2|
vieillir|to grow old|2|
guérir|to heal, to cure|2|
punir|to punish|2|
applaudir|to applaud|2|
ralentir|to slow down|2|
nourrir|to feed|2|
perdre|to lose|3|
rendre|to give back|3|
devenir|to become|3|e
revenir|to come back|3|e
tenir|to hold|3|
servir|to serve|3|
sentir|to feel, to smell|3|
offrir|to offer, to give|3|
découvrir|to discover|3|
recevoir|to receive|3|
croire|to believe|3|
vivre|to live|3|
suivre|to follow|3|
courir|to run|3|
conduire|to drive|3|
permettre|to allow|3|
promettre|to promise|3|
rire|to laugh|3|
s'asseoir|to sit down|3|
falloir|to be necessary|3|o
naître|to be born|3|e
mourir|to die|3|e
traduire|to translate|3|
se souvenir|to remember|3|
`,
B1: `
améliorer|to improve|1|
organiser|to organise|1|
gérer|to manage|1|é
partager|to share|1|
proposer|to suggest|1|
remplacer|to replace|1|
développer|to develop|1|
éviter|to avoid|1|
refuser|to refuse|1|
conseiller|to advise|1|
emmener|to take (someone) along|1|è
répéter|to repeat|1|é
se rappeler|to recall|1|2
s'inquiéter|to worry|1|é
s'ennuyer|to be bored|1|
considérer|to consider|1|é
encourager|to encourage|1|
annoncer|to announce|1|
établir|to establish|2|
investir|to invest|2|
agir|to act|2|
avertir|to warn|2|
réagir|to react|2|
fournir|to supply|2|
définir|to define|2|
élargir|to widen|2|
franchir|to cross|2|
craindre|to fear|3|
éteindre|to switch off|3|
peindre|to paint|3|
rejoindre|to join|3|
produire|to produce|3|
construire|to build|3|
détruire|to destroy|3|
décrire|to describe|3|
s'inscrire|to sign up|3|
obtenir|to obtain|3|
maintenir|to maintain|3|
paraître|to seem|3|
reconnaître|to recognise|3|
disparaître|to disappear|3|
apercevoir|to catch sight of|3|
surprendre|to surprise|3|
admettre|to admit|3|
se plaindre|to complain|3|
battre|to beat|3|
plaire|to please|3|
poursuivre|to pursue|3|
défendre|to defend, to forbid|3|
mentir|to lie|3|
se taire|to be quiet|3|
valoir|to be worth|3|
`,
B2: `
privilégier|to favour|1|
renouveler|to renew|1|2a
engendrer|to generate|1|
exiger|to demand|1|
nuancer|to qualify, to add nuance|1|
céder|to give in|1|é
appuyer|to press, to support|1|
souligner|to emphasise|1|
démontrer|to demonstrate|1|
se méfier|to be wary|1|
remédier|to remedy|1|
révéler|to reveal|1|é
renoncer|to give up|1|
projeter|to plan, to project|1|2
négliger|to neglect|1|
susciter|to arouse|1|
s'efforcer|to strive|1|
approfondir|to deepen|2|
aboutir|to lead to, to succeed|2|
enrichir|to enrich|2|
subir|to undergo|2|
garantir|to guarantee|2|
accomplir|to accomplish|2|
assouplir|to make flexible|2|
convertir|to convert|2|
convaincre|to convince|3|
vaincre|to defeat|3|
résoudre|to solve|3|
conclure|to conclude|3|
exclure|to exclude|3|
acquérir|to acquire|3|
conquérir|to conquer|3|
concevoir|to design, to conceive|3|
percevoir|to perceive|3|
décevoir|to disappoint|3|
soumettre|to submit|3|
transmettre|to pass on|3|
atteindre|to reach|3|
contraindre|to compel|3|
restreindre|to restrict|3|
soutenir|to support|3|
contenir|to contain|3|
entreprendre|to undertake|3|
s'abstenir|to abstain|3|
fuir|to flee|3|
élire|to elect|3|
interdire|to forbid|3|
nuire|to harm|3|
émettre|to emit, to issue|3|
ressentir|to feel (an emotion)|3|
interrompre|to interrupt|3|
prévoir|to plan, to foresee|3|
`};
const TENSES = [
  ['pr','Présent','A1'],['fp','Futur proche','A1'],['pc','Passé composé','A1'],['im','Impératif','A1'],
  ['rc','Passé récent','A2'],['if','Imparfait','A2'],['fu','Futur simple','A2'],['co','Conditionnel présent','A2'],
  ['pq','Plus-que-parfait','B1'],['su','Subjonctif présent','B1'],['fa','Futur antérieur','B2'],['cp','Conditionnel passé','B2']];
const RULES = {
  pr:'The present: learn the stem change, then add the endings for the group.',
  fp:'Present of aller + infinitive.', rc:'Present of venir + de + infinitive.',
  pc:'Present of avoir or être + past participle. With être, the participle agrees with the subject.',
  im:'Present tu, nous and vous forms without the pronoun. -er verbs drop the -s in the tu form.',
  if:'Take the present nous form, drop -ons, add -ais, -ais, -ait, -ions, -iez, -aient.',
  fu:'Future stem (often the infinitive) + -ai, -as, -a, -ons, -ez, -ont.',
  co:'Future stem + the imparfait endings: -ais, -ais, -ait, -ions, -iez, -aient.',
  pq:'Imparfait of avoir or être + past participle.',
  su:'Usually the present ils stem + -e, -es, -e, -ent, with the imparfait forms for nous and vous.',
  fa:'Future of avoir or être + past participle.', cp:'Conditional of avoir or être + past participle.' };

const sp = s => s.split(' ');
const ALT = { // full irregulars: present, future stem, participle, [subjunctive], [imperative]
  'être':['suis es est sommes êtes sont','ser','été','sois sois soit soyons soyez soient','sois soyons soyez'],
  avoir:['ai as a avons avez ont','aur','eu','aie aies ait ayons ayez aient','aie ayons ayez'],
  aller:['vais vas va allons allez vont','ir','allé','aille ailles aille allions alliez aillent','va allons allez'],
  faire:['fais fais fait faisons faites font','fer','fait','fasse fasses fasse fassions fassiez fassent'],
  pouvoir:['peux peux peut pouvons pouvez peuvent','pourr','pu','puisse puisses puisse puissions puissiez puissent',''],
  vouloir:['veux veux veut voulons voulez veulent','voudr','voulu','veuille veuilles veuille voulions vouliez veuillent','veuille/veux veuillons/voulons veuillez/voulez'],
  devoir:['dois dois doit devons devez doivent','devr','dû','',''],
  savoir:['sais sais sait savons savez savent','saur','su','sache saches sache sachions sachiez sachent','sache sachons sachez'],
  dire:['dis dis dit disons dites disent','dir','dit'],
  interdire:['interdis interdis interdit interdisons interdisez interdisent','interdir','interdit'],
  voir:['vois vois voit voyons voyez voient','verr','vu'],
  'prévoir':['prévois prévois prévoit prévoyons prévoyez prévoient','prévoir','prévu'],
  boire:['bois bois boit buvons buvez boivent','boir','bu'],
  croire:['crois crois croit croyons croyez croient','croir','cru'],
  vivre:['vis vis vit vivons vivez vivent','vivr','vécu'],
  courir:['cours cours court courons courez courent','courr','couru'],
  mourir:['meurs meurs meurt mourons mourez meurent','mourr','mort'],
  rire:['ris ris rit rions riez rient','rir','ri'],
  asseoir:['assieds/assois assieds/assois assied/assoit asseyons/assoyons asseyez/assoyez asseyent/assoient','assiér/assoir','assis'],
  falloir:['- - faut - - -','faudr','fallu','- - faille - - -',''],
  'naître':['nais nais naît/nait naissons naissez naissent','naîtr/naitr','né'],
  battre:['bats bats bat battons battez battent','battr','battu'],
  plaire:['plais plais plaît/plait plaisons plaisez plaisent','plair','plu'],
  taire:['tais tais tait taisons taisez taisent','tair','tu'],
  valoir:['vaux vaux vaut valons valez valent','vaudr','valu','vaille vailles vaille valions valiez vaillent',''],
  'résoudre':['résous résous résout résolvons résolvez résolvent','résoudr','résolu'],
  fuir:['fuis fuis fuit fuyons fuyez fuient','fuir','fui'],
  nuire:['nuis nuis nuit nuisons nuisez nuisent','nuir','nui'],
  interrompre:['interromps interromps interrompt interrompons interrompez interrompent','interrompr','interrompu'],
};
Object.assign(ALT, {
  pleuvoir:['- - pleut - - -','pleuvr','plu','- - pleuve - - -',''],
  'haïr':['hais hais hait haïssons haïssez haïssent','haïr','haï'],
  suffire:['suffis suffis suffit suffisons suffisez suffisent','suffir','suffi'],
  cueillir:['cueille cueilles cueille cueillons cueillez cueillent','cueiller','cueilli'],
  assaillir:['assaille assailles assaille assaillons assaillez assaillent','assaillir','assailli'],
  tressaillir:['tressaille tressailles tressaille tressaillons tressaillez tressaillent','tressaillir','tressailli'],
  pourvoir:['pourvois pourvois pourvoit pourvoyons pourvoyez pourvoient','pourvoir','pourvu'],
  'vêtir':['vêts vêts vêt vêtons vêtez vêtent','vêtir','vêtu'],
  traire:['trais trais trait trayons trayez traient','trair','trait'],
  'émouvoir':['émeus émeus émeut émouvons émouvez émeuvent','émouvr','ému'],
  promouvoir:['promeus promeus promeut promouvons promouvez promeuvent','promouvr','promu'],
  bouillir:['bous bous bout bouillons bouillez bouillent','bouillir','bouilli'],
  maudire:['maudis maudis maudit maudissons maudissez maudissent','maudir','maudit'],
  dissoudre:['dissous dissous dissout dissolvons dissolvez dissolvent','dissoudr','dissous'],
  coudre:['couds couds coud cousons cousez cousent','coudr','cousu'],
  repentir:['repens repens repent repentons repentez repentent','repentir','repenti'],
});
// a prefix on an irregular verb: sourire follows rire, accueillir follows cueillir
const LIKE = 'sourire rire;survivre vivre;revivre vivre;refaire faire;défaire faire;satisfaire faire;parfaire faire;abattre battre;combattre battre;débattre battre;rabattre battre;corrompre rompre;accueillir cueillir;recueillir cueillir;parcourir courir;accourir courir;secourir courir;recourir courir;concourir courir;revêtir vêtir;distraire traire;extraire traire;soustraire traire;déplaire plaire;redire dire;prédire interdire;contredire interdire;médire interdire;entrevoir voir;revoir voir;renaître naître;enfuir fuir;recoudre coudre;reconduire conduire';
ALT.rompre = ['romps romps rompt rompons rompez rompent','rompr','rompu'];
for (const p of LIKE.split(';')) { const [a, b] = p.split(' '); if (ALT[a] || !ALT[b]) continue;
  const tail = b === 'interdire' ? 'dire' : b === 'cueillir' ? 'cueillir' : b, pre = a.slice(0, a.length - tail.length), cut = b === 'interdire' ? 5 : 0;
  ALT[a] = ALT[b].map(x => x && x.split(' ').map(y => y === '-' ? y : y.split('/').map(z => pre + z.slice(cut)).join('/')).join(' ')); }
const FAM = [ // ending, present endings, future, participle
  [/prendre$/,'prends prends prend prenons prenez prennent','prendr','pris'],
  [/venir$/,'viens viens vient venons venez viennent','viendr','venu'],
  [/tenir$/,'tiens tiens tient tenons tenez tiennent','tiendr','tenu'],
  [/mettre$/,'mets mets met mettons mettez mettent','mettr','mis'],
  [/crire$/,'cris cris crit crivons crivez crivent','crir','crit'],
  [/lire$/,'lis lis lit lisons lisez lisent','lir','lu'],
  [/naître$/,'nais nais naît/nait naissons naissez naissent','naîtr/naitr','nu'],
  [/raître$/,'rais rais raît/rait raissons raissez raissent','raîtr/raitr','ru'],
  [/partir$/,'pars pars part partons partez partent','partir','parti'],
  [/sortir$/,'sors sors sort sortons sortez sortent','sortir','sorti'],
  [/dormir$/,'dors dors dort dormons dormez dorment','dormir','dormi'],
  [/servir$/,'sers sers sert servons servez servent','servir','servi'],
  [/sentir$/,'sens sens sent sentons sentez sentent','sentir','senti'],
  [/mentir$/,'mens mens ment mentons mentez mentent','mentir','menti'],
  [/vrir$/,'vre vres vre vrons vrez vrent','vrir','vert'],
  [/ffrir$/,'ffre ffres ffre ffrons ffrez ffrent','ffrir','ffert'],
  [/cevoir$/,'çois çois çoit cevons cevez çoivent','cevr','çu'],
  [/suivre$/,'suis suis suit suivons suivez suivent','suivr','suivi'],
  [/uire$/,'uis uis uit uisons uisez uisent','uir','uit'],
  [/indre$/,'ins ins int ignons ignez ignent','indr','int'],
  [/vaincre$/,'vaincs vaincs vainc vainquons vainquez vainquent','vaincr','vaincu'],
  [/clure$/,'clus clus clut cluons cluez cluent','clur','clu'],
  [/quérir$/,'quiers quiers quiert quérons quérez quièrent','querr','quis'],
  [/ndre$/,'nds nds nd ndons ndez ndent','ndr','ndu'],
  [/rdre$/,'rds rds rd rdons rdez rdent','rdr','rdu'],
];
const alts = s => s.split('/');
const cross = (a, f) => alts(a).map(f).join('/');
const E_IF = sp('ais ais ait ions iez aient'), E_FU = sp('ai as a ons ez ont');
const VOW = /^[aeiouhéèêâîôûœàëïü]/i;

function base(inf, g, fl) { // simple tenses of the bare verb
  let pr, fuS, pp, su, im, ifS;
  if (g === 1) {
    const st = inf.slice(0, -2);
    const soft = e => /^[ao]/.test(e) ? st.replace(/g$/, 'ge').replace(/c$/, 'ç') + e : st + e;
    let S = st, F = inf;
    const grave = st.replace(/[eé]((?:[^aeiouyéè]|[gq]u$)+)$/, 'è$1');
    if (fl.includes('è')) { S = grave; F = S + 'er'; }
    if (fl.includes('é')) { S = grave; F = inf + '/' + S + 'er'; }
    if (fl.includes('2')) { S = st + st.slice(-1); F = S + 'er'; if (fl.includes('a')) { S += '/' + grave; F += '/' + grave + 'er'; } }
    if (/[ou]y$/.test(st)) { S = st.slice(0, -1) + 'i'; F = S + 'er'; }
    if (fl.includes('y')) { S = st.slice(0, -1) + 'i/' + st; F = cross(S, x => x + 'er'); }
    if (/envoyer$/.test(inf)) F = inf.replace('envoyer', 'enverr');
    const s = e => cross(S, x => x + e);
    pr = [s('e'), s('es'), s('e'), soft('ons'), st + 'ez', s('ent')];
    su = [s('e'), s('es'), s('e'), st + 'ions', st + 'iez', s('ent')];
    fuS = F; pp = st + 'é'; im = [s('e'), soft('ons'), st + 'ez'];
    return { pr, su, im, fuS, pp, if: E_IF.map(soft) };
  }
  if (g === 2) {
    const st = inf.slice(0, -1);
    pr = ['s', 's', 't', 'ssons', 'ssez', 'ssent'].map(e => st + e); fuS = inf; pp = st;
  } else if (ALT[inf]) {
    const a = ALT[inf]; pr = sp(a[0]); fuS = a[1]; pp = a[2];
    if (a[3]) su = sp(a[3]); if (a[4] !== undefined) im = a[4] ? sp(a[4]) : [];
  } else {
    const f = FAM.find(f => f[0].test(inf)); if (!f) throw Error('No pattern for ' + inf);
    const pre = inf.replace(f[0], ''), P = x => cross(x, y => pre + y);
    pr = sp(f[1]).map(P); fuS = P(f[2]); pp = pre + f[3];
  }
  ifS = inf === 'être' ? 'ét' : inf === 'falloir' ? 'fall' : inf === 'pleuvoir' ? 'pleuv' : cross(pr[3], x => x.replace(/ons$/, ''));
  const iff = E_IF.map(e => cross(ifS, x => x + e));
  if (!su) { const i = cross(pr[5], x => x.replace(/ent$/, '')); su = ['e', 'es', 'e'].map(e => cross(i, x => x + e)).concat(iff[3], iff[4], cross(i, x => x + 'ent')); }
  if (!im) im = [cross(pr[1], x => x.replace(/es$/, 'e')), pr[3], pr[4]];
  return { pr, su, im, fuS, pp, if: iff };
}
const SUBJ = { je:0, tu:1, il:2, elle:2, on:2, nous:3, vous:4, ils:5, elles:5 };
const REFL = ['me', 'te', 'se', 'nous', 'vous', 'se'];
const el = (p, w) => /e$/.test(p) && VOW.test(w) ? p.slice(0, -1) + "'" + w : p + ' ' + w;

const VERBS = {}, VMAP = {};
for (const lv in VERBS_RAW) VERBS[lv] = VERBS_RAW[lv].trim().split('\n').map(l => {
  const [inf, en, g, fl] = l.split('|'), refl = /^(se |s')/.test(inf), bare = inf.replace(/^(se |s')/, '');
  const v = { inf, en, g: +g, core: fl.includes('*'), both: fl.includes('b'), refl, bare, lv,
    etre: refl || /[eb]/.test(fl), only: fl.includes('o'), b: base(bare, +g, fl) };
  return VMAP[inf] = v;
});
const CORE = VERBS.A1.filter(v => v.core);
let pool = lv => lv === 'A1' ? VERBS.A1 : CORE.concat(VERBS[lv]);
const subjects = (v, t) => v.only ? (t === 'im' ? [] : ['il']) : t === 'im' ? (v.b.im.length ? ['tu', 'nous', 'vous'] : []) : Object.keys(SUBJ);

function agree(pp, s) { // participles after être, most usual first
  const pl = /s$/.test(pp) ? pp : pp + 's', f = pp + 'e', fp = f + 's';
  return { je:[pp,f], tu:[pp,f], il:[pp], elle:[f], on:[pp,pl,f,fp], nous:[pl,fp], vous:[pl,pp,f,fp], ils:[pl], elles:[fp] }[s];
}
function forms(v, t, s) { // every accepted answer, the usual one first
  const p = SUBJ[s], b = v.b, R = w => v.refl ? el(REFL[p], w) : w;
  const fut = (x, e) => alts(x).map(y => y + e);
  if (t === 'pr') return alts(b.pr[p]).map(R);
  if (t === 'if') return alts(b.if[p]).map(R);
  if (t === 'su') return alts(b.su[p]).map(R);
  if (t === 'fu') return fut(b.fuS, E_FU[p]).map(R);
  if (t === 'co') return fut(b.fuS, E_IF[p]).map(R);
  if (t === 'im') { const i = { tu:0, nous:1, vous:2 }[s]; return alts(b.im[i]).map(w => v.refl ? w + '-' + ['toi', 'nous', 'vous'][i] : w); }
  const inf = v.refl ? el(REFL[p], v.bare) : v.inf;
  if (t === 'fp') return [forms(VMAP.aller, 'pr', s)[0] + ' ' + inf];
  if (t === 'rc') return [forms(VMAP.venir, 'pr', s)[0] + ' ' + el('de', inf)];
  const at = { pc:'pr', pq:'if', fa:'fu', cp:'co' }[t], out = [];
  if (v.etre) { const a = forms(VMAP['être'], at, s)[0]; out.push(...agree(b.pp, s).map(x => R(a) + ' ' + x)); }
  if (!v.etre || v.both) out.push(forms(VMAP.avoir, at, s)[0] + ' ' + b.pp);
  return [...new Set(out)];
}
function subjectLabel(v, t, s) { // "je", "j'", "que nous", "qu'il", "(tu)"
  if (t === 'im') return '(' + s + ')';
  const f = forms(v, t, s)[0], x = s === 'je' && VOW.test(f) ? "j'" : s;
  return t === 'su' ? (/^[ieo]/.test(x) ? "qu'" : 'que ') + x : x;
}
if (typeof module !== 'undefined') module.exports = { VERBS, VMAP, TENSES, forms, subjects, subjectLabel, pool };
