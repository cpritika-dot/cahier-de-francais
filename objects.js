/* How each verb takes its object, and what is asked for adjectives and adverbs.
   verb | answer | object shown in the question | example sentence
   answer: 0 = nothing before the object, à, de, - = takes no object. Several accepted answers are separated by commas, usual one first. */
const OBJ_RAW = `
être|-||Je suis à la maison.
avoir|0|un frère|J'ai un frère.
aller|à|Paris|Je vais à Paris demain.
faire|0|un gâteau|Je fais un gâteau pour Léa.
prendre|0|le bus|Je prends le bus le matin.
venir|de|Lyon (where you are from)|Il vient de Lyon.
pouvoir|0|partir|Tu peux partir à midi.
vouloir|0|un café|Je veux un café.
devoir|0|partir|Je dois partir maintenant.
savoir|0|la réponse|Tu sais la réponse ?
dire|à|quelqu'un|Je dis bonjour à ma voisine.
voir|0|quelqu'un|Je vois mes amis ce soir.
mettre|0|un manteau|Elle met son manteau.
parler|à,de|quelqu'un|Je parle à mon frère de mon travail.
aimer|0|quelqu'un|J'aime cette ville.
donner|à|quelqu'un|Je donne la clé à ma sœur.
finir|0|le travail|Nous finissons le travail à six heures.
choisir|0|un dessert|Je choisis un dessert.
habiter|à,0|Paris|J'habite à Paris.
travailler|-||Je travaille à la maison.
manger|0|une pomme|Je mange une pomme.
écouter|0|quelqu'un|J'écoute la radio.
regarder|0|un film|Nous regardons un film.
acheter|0|du pain|J'achète du pain.
jouer|à|le football|Ils jouent au football.
étudier|0|le français|J'étudie le français.
arriver|à|la gare|On arrive à la gare à midi.
commencer|0|un livre|Je commence un nouveau livre.
s'appeler|-||Je m'appelle Anne.
demander|à|quelqu'un|Je demande le prix à la vendeuse.
chercher|0|ses clés|Je cherche mes clés.
trouver|0|un travail|Elle a trouvé un travail.
préférer|0|le thé|Je préfère le thé.
se lever|-||Je me lève à sept heures.
s'habiller|-||Il s'habille vite.
penser|à|quelqu'un|Je pense à mes parents.
payer|0|l'addition|Je paie l'addition.
rentrer|à|la maison|Je rentre à la maison.
remplir|0|un verre|Il remplit le verre.
grandir|-||Les enfants grandissent vite.
réussir|0,à|un examen|Elle a réussi son examen.
rougir|-||Il rougit facilement.
grossir|-||Le chat grossit en hiver.
obéir|à|quelqu'un|Le chien obéit à son maître.
boire|0|de l'eau|Je bois de l'eau.
lire|0|un livre|Je lis un livre.
écrire|à|quelqu'un|J'écris à mon ami.
partir|de|la maison|Je pars de la maison à huit heures.
sortir|de|le bureau|Elle sort du bureau à six heures.
dormir|-||Je dors bien ici.
attendre|0|quelqu'un|J'attends le bus.
entendre|0|un bruit|J'entends un bruit.
répondre|à|quelqu'un|Je réponds à mon collègue.
vendre|0|une voiture|Il vend sa voiture.
comprendre|0|la question|Je comprends la question.
apprendre|0|le français|J'apprends le français.
connaître|0|quelqu'un|Je connais ce quartier.
ouvrir|0|la porte|J'ouvre la porte.
descendre|de|le train|Nous descendons du train ici.
oublier|0|ses clés|J'ai oublié mes clés.
voyager|-||Nous voyageons souvent.
envoyer|0|un message|J'envoie un message à Paul.
essayer|0|une robe|Je vais essayer cette robe.
rencontrer|0|quelqu'un|J'ai rencontré ma voisine au marché.
raconter|0|une histoire|Elle raconte une histoire aux enfants.
espérer|0|une réponse|J'espère une réponse demain.
tomber|-||Il est tombé dans la rue.
rester|à|la maison|Je reste à la maison ce soir.
monter|0|l'escalier|Elle monte l'escalier.
se promener|-||On se promène au bord de la mer.
changer|de,0|avis|J'ai changé d'avis.
nettoyer|0|la cuisine|Je nettoie la cuisine.
jeter|0|un papier|Il jette le papier à la poubelle.
expliquer|0|la règle|Elle explique la règle à la classe.
se coucher|-||Je me couche tard.
passer|0|une heure|J'ai passé une heure au parc.
se dépêcher|de|partir|Dépêche-toi de partir.
inviter|0|quelqu'un|J'invite mes amis.
réfléchir|à|un problème|Je réfléchis à ta question.
maigrir|-||Il a maigri cet été.
vieillir|-||Mon chien vieillit.
guérir|de|une maladie|Elle a guéri de sa grippe.
punir|0|quelqu'un|Le professeur punit l'élève.
applaudir|0|quelqu'un|Le public applaudit les acteurs.
ralentir|-||La voiture ralentit.
nourrir|0|le chat|Je nourris le chat.
perdre|0|ses clés|J'ai perdu mon téléphone.
rendre|à|quelqu'un|Je rends le livre à Marie.
devenir|0|médecin|Elle est devenue médecin.
revenir|de|les vacances|Nous revenons des vacances.
tenir|0|la porte|Il tient la porte.
servir|0|un café|Le serveur sert un café.
sentir|0|une odeur|Je sens une bonne odeur.
offrir|à|quelqu'un|J'offre des fleurs à ma mère.
découvrir|0|une ville|Nous découvrons la ville.
recevoir|0|un cadeau|J'ai reçu un cadeau.
croire|0,à|une histoire|Je crois ton histoire.
vivre|à|Lyon|Elle vit à Lyon.
suivre|0|quelqu'un|Je suis le guide.
courir|-||Je cours le dimanche.
conduire|0|une voiture|Elle conduit une petite voiture.
permettre|à|quelqu'un|Je permets à mon fils de sortir.
promettre|à|quelqu'un|J'ai promis à ma fille un vélo.
rire|de|une blague|On rit de sa blague.
s'asseoir|-||Je m'assois près de la fenêtre.
falloir|0|du temps|Il faut du temps.
naître|-||Elle est née en mai.
mourir|de|faim|Je meurs de faim.
traduire|0|un texte|Je traduis un texte.
se souvenir|de|quelqu'un|Je me souviens de mon premier voyage.
améliorer|0|son accent|Je veux améliorer mon accent.
organiser|0|une fête|Nous organisons une fête.
gérer|0|une équipe|Elle gère une petite équipe.
partager|0|un repas|Nous partageons un repas.
proposer|à|quelqu'un|Je propose un café à mon invité.
remplacer|0|quelqu'un|Il remplace un collègue.
développer|0|une idée|Je développe mon idée.
éviter|0|les problèmes|J'évite les heures de pointe.
refuser|0|une offre|Elle a refusé l'offre.
conseiller|à|quelqu'un (to do something)|Je conseille à mon ami de partir.
emmener|0|quelqu'un|J'emmène ma fille à l'école.
répéter|0|une phrase|Je répète la phrase.
se rappeler|0|un nom|Je me rappelle son nom.
s'inquiéter|de|un problème|Elle s'inquiète de ce retard.
s'ennuyer|-||Je m'ennuie le dimanche.
considérer|0|une option|On considère cette option.
encourager|0|quelqu'un|J'encourage mon équipe.
annoncer|0|une nouvelle|Il annonce la nouvelle à sa famille.
établir|0|un plan|Nous établissons un plan.
investir|0|de l'argent|Il investit son argent.
agir|-||Il faut agir vite.
avertir|0|quelqu'un|J'avertis le voisin.
réagir|à|une critique|Il réagit à la critique.
fournir|0|une preuve|Elle fournit une preuve.
définir|0|un objectif|Nous définissons un objectif.
élargir|0|la route|On élargit la route.
franchir|0|une limite|Il a franchi la limite.
craindre|0|le froid|Je crains le froid.
éteindre|0|la lumière|J'éteins la lumière.
peindre|0|un mur|Elle peint le mur en bleu.
rejoindre|0|quelqu'un|Je rejoins mes amis au café.
produire|0|du vin|La région produit du vin.
construire|0|une maison|Ils construisent une maison.
détruire|0|un bâtiment|Le feu a détruit le bâtiment.
décrire|0|une image|Je décris l'image.
s'inscrire|à|un cours|Je m'inscris à un cours de danse.
obtenir|0|un diplôme|Elle a obtenu son diplôme.
maintenir|0|une décision|Il maintient sa décision.
paraître|-||Il paraît fatigué.
reconnaître|0|quelqu'un|Je reconnais cette voix.
disparaître|-||Le chat a disparu.
apercevoir|0|quelqu'un|J'aperçois la mer.
surprendre|0|quelqu'un|Sa réponse m'a surpris.
admettre|0|une erreur|J'admets mon erreur.
se plaindre|de|le bruit|Il se plaint du bruit.
battre|0|un adversaire|Elle a battu son adversaire.
plaire|à|quelqu'un|Ce film plaît à ma sœur.
poursuivre|0|ses études|Il poursuit ses études.
défendre|0|une idée|Je défends mon idée.
mentir|à|quelqu'un|Il a menti à son chef.
se taire|-||Tais-toi, s'il te plaît.
valoir|0|dix euros|Ce livre vaut dix euros.
privilégier|0|la qualité|Nous privilégions la qualité.
renouveler|0|un contrat|Elle renouvelle son contrat.
engendrer|0|des problèmes|Le retard engendre des problèmes.
exiger|0|une réponse|J'exige une réponse.
nuancer|0|ses propos|Il nuance ses propos.
céder|à|la pression|Elle ne cède pas à la pression.
appuyer|0|une demande|Il appuie ma demande.
souligner|0|un problème|Je souligne ce problème.
démontrer|0|une théorie|Elle démontre sa théorie.
se méfier|de|quelqu'un|Je me méfie de lui.
remédier|à|un problème|On remédie au problème.
révéler|0|un secret|Il a révélé le secret.
renoncer|à|un projet|Je renonce à ce projet.
projeter|0|un voyage|Nous projetons un voyage.
négliger|0|sa santé|Il néglige sa santé.
susciter|0|des questions|Ce livre suscite des questions.
s'efforcer|de|comprendre|Je m'efforce de comprendre.
approfondir|0|un sujet|Nous approfondissons le sujet.
aboutir|à|un accord|La réunion aboutit à un accord.
enrichir|0|son vocabulaire|J'enrichis mon vocabulaire.
subir|0|une perte|L'entreprise a subi une perte.
garantir|0|un résultat|Je garantis le résultat.
accomplir|0|une tâche|Elle accomplit sa tâche.
assouplir|0|une règle|On assouplit la règle.
convertir|0|un fichier|Je convertis le fichier.
convaincre|0|quelqu'un|J'ai convaincu mon chef.
vaincre|0|sa peur|Elle a vaincu sa peur.
résoudre|0|un problème|Nous résolvons le problème.
conclure|0|un accord|Ils concluent un accord.
exclure|0|quelqu'un|On n'exclut personne.
acquérir|0|une compétence|J'acquiers une compétence.
conquérir|0|un marché|Ils ont conquis le marché.
concevoir|0|un produit|Elle conçoit un produit.
percevoir|0|une différence|Je perçois une différence.
décevoir|0|quelqu'un|Il a déçu ses parents.
soumettre|0|un projet|Je soumets le projet à la directrice.
transmettre|0|un message|Je transmets le message à l'équipe.
atteindre|0|un objectif|Nous atteignons notre objectif.
contraindre|0|quelqu'un|La loi contraint les entreprises.
restreindre|0|l'accès|On restreint l'accès.
soutenir|0|quelqu'un|Je soutiens mon collègue.
contenir|0|du sucre|Ce jus contient du sucre.
entreprendre|0|des travaux|Ils entreprennent des travaux.
s'abstenir|de|voter|Il s'abstient de voter.
fuir|0|le danger|Elle fuit le danger.
élire|0|un président|Nous élisons un président.
interdire|à|quelqu'un (to do something)|J'interdis à mon fils de fumer.
nuire|à|la santé|Le bruit nuit à la santé.
émettre|0|un doute|J'émets un doute.
ressentir|0|de la joie|Je ressens de la joie.
interrompre|0|quelqu'un|Il interrompt son collègue.
prévoir|0|un voyage|Nous prévoyons un voyage.
louer|0|un appartement|Nous louons un appartement.
empêcher|0|quelqu'un|La pluie empêche les enfants de sortir.
embaucher|0|quelqu'un|L'usine embauche dix personnes.
déménager|-||Nous déménageons en mars.
se rendre compte|de|une erreur|Je me rends compte de mon erreur.
entraîner|0|des changements|La crise entraîne des changements.
aborder|0|un sujet|Nous abordons ce sujet demain.
remettre en question|0|une habitude|Il remet en question ses habitudes.
s'épanouir|-||Elle s'épanouit dans son travail.
mettre en œuvre|0|un plan|Le maire met en œuvre un plan.
prioriser|0|une demande|Il faut prioriser cette demande.
livrer|0|un colis|Nous livrons le colis jeudi.
lancer|0|un produit|Nous lançons le produit en mai.
mesurer|0|un résultat|On mesure le résultat.
valider|0|un budget|Elle a validé le budget.
trancher|0|une question|Il faut trancher cette question.
repousser|0|une date|Nous avons repoussé la date.
recueillir|0|des avis|Nous recueillons des avis.
déployer|0|une version|L'équipe déploie la version.
itérer|-||Nous itérons chaque semaine.`;
const OBJ = {};
for (const l of OBJ_RAW.trim().split('\n')) { const [v, a, cue, ex] = l.split('|'); OBJ[v] = { a:a.split(','), cue, ex }; }
const PREPS = [['0', 'nothing'], ['à', 'à'], ['de', 'de'], ['-', 'it takes no object']];

// adjective: feminine | place beside the noun (before, after, either)
const ADJ = { petit:'petite|before', grand:'grande|before', beau:'belle|before', nouveau:'nouvelle|before', froid:'froide|after', chaud:'chaude|after', facile:'facile|after',
  lourd:'lourde|after', 'léger':'légère|after', sale:'sale|either', propre:'propre|either', heureux:'heureuse|after', 'fatigué':'fatiguée|after', gentil:'gentille|either',
  inquiet:'inquiète|after', 'déçu':'déçue|after', efficace:'efficace|after', fier:'fière|after', moindre:'moindre|before', durable:'durable|after', 'néfaste':'néfaste|after',
  incontournable:'incontournable|after', pertinent:'pertinente|after', 'éphémère':'éphémère|after' };
const ADJ_PLACES = [['before', 'before the noun'], ['after', 'after the noun']];
// adverb: place in a sentence such as "j'ai … mangé" (middle = before the participle, edge = start or end)
const ADV = { toujours:'middle', "aujourd'hui":'edge', demain:'edge', hier:'edge', beaucoup:'middle', souvent:'middle', 'bientôt':'middle', 'déjà':'middle', presque:'middle',
  cependant:'either', pourtant:'either', 'plutôt':'middle', surtout:'middle', davantage:'either', 'désormais':'either', 'néanmoins':'either', auparavant:'either', notamment:'either' };
const ADV_PLACES = [['middle', 'in the middle: j’ai … mangé'], ['edge', 'at the start or the end']];

// what Claude returns for a word worth keeping
const ITEM = '{"w":"dictionary form, without an article","k":"m or f for a noun, v, adj, adv, or p for a phrase","m":["1 to 3 short English meanings"],"level":"A1, A2, B1 or B2: where it is normally learned","ex":"a short correct French sentence with it","ex_en":"that sentence in English","fem":"adjectives only: feminine form","place":"adjectives: before, after or either (beside the noun); adverbs: middle (between auxiliary and participle), edge (start or end) or either","prep":"verbs only: 0 if its object follows directly, à, de, or - if it takes no object","obj":"verbs with an object only: a typical object, such as quelqu\'un"}';
