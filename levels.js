/* How much a mistake costs, by level. Used by words, verbs and conversation. */
const LEVELS = ['A1', 'A2', 'B1', 'B2'];
const COST = { // points lost: core = a wrong answer, sentence = a mistake in your own sentence, small = accent or spelling slip
  A1: { core:0, sentence:0, small:0 },
  A2: { core:2, sentence:0, small:0 },
  B1: { core:5, sentence:5, small:2 },
  B2: { core:10, sentence:10, small:5 } };
COST.PM = COST.B2; // the product manager list is marked like B2
const FULL = 10, WORST = -10; // a question or message never takes more than 10 points away
const aboveLevel = (point, lv) => LEVELS.indexOf(point) > LEVELS.indexOf(lv === 'PM' ? 'B2' : lv);
const signed = n => (n < 0 ? '−' : '+') + Math.abs(n);
