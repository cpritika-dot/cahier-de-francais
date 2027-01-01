// One entry per line: word | kind | accepted meanings (separated by /) | example sentence
// kind: m = masculine noun, f = feminine noun, v = verb, a = adjective or adverb, p = phrase
const WORDS_RAW = {
A1: `
maison|f|house/home|La maison est très grande.
école|f|school|L'école commence à huit heures.
livre|m|book|Je lis un livre intéressant.
voiture|f|car|Ma voiture est rouge.
pain|m|bread|J'achète du pain le matin.
eau|f|water|Je voudrais de l'eau, s'il vous plaît.
ami|m|friend|Mon ami habite à Lyon.
famille|f|family|Ma famille est petite.
chien|m|dog|Le chien dort dans le jardin.
chat|m|cat|Le chat est sur la chaise.
fille|f|girl/daughter|La fille joue dans le parc.
garçon|m|boy|Le garçon mange une pomme.
femme|f|woman/wife|Cette femme est médecin.
homme|m|man|L'homme porte un chapeau.
jour|m|day|Quel jour sommes-nous ?
nuit|f|night|La nuit est calme.
semaine|f|week|Je travaille cinq jours par semaine.
année|f|year|L'année commence en janvier.
ville|f|city/town|Paris est une belle ville.
rue|f|street/road|J'habite dans cette rue.
pays|m|country|La France est un beau pays.
travail|m|work/job|Mon travail est intéressant.
argent|m|money/silver|Je n'ai pas d'argent.
temps|m|time/weather|Je n'ai pas le temps aujourd'hui.
heure|f|hour/time/o'clock|Le train part dans une heure.
table|f|table|Le livre est sur la table.
porte|f|door|Ferme la porte, s'il te plaît.
fenêtre|f|window|La fenêtre est ouverte.
chambre|f|bedroom/room|Ma chambre est au premier étage.
cuisine|f|kitchen/cooking/cuisine|Il prépare le dîner dans la cuisine.
pomme|f|apple|Je mange une pomme.
fromage|m|cheese|J'aime le fromage français.
viande|f|meat|Elle ne mange pas de viande.
poisson|m|fish|Nous mangeons du poisson le vendredi.
lait|m|milk|Il boit du lait chaud.
café|m|coffee/cafe|Je prends un café sans sucre.
gare|f|train station/station/railway station|La gare est près d'ici.
billet|m|ticket/banknote/note|J'ai un billet pour Paris.
frère|m|brother|Mon frère a dix ans.
sœur|f|sister|Ma sœur s'appelle Julie.
main|f|hand|Lave-toi les mains.
tête|f|head|J'ai mal à la tête.
soleil|m|sun|Le soleil brille aujourd'hui.
pluie|f|rain|Je n'aime pas la pluie.
vêtement|m|garment/piece of clothing/clothing/clothes|Ce vêtement est trop petit.
chaussure|f|shoe|J'ai perdu une chaussure.
numéro|m|number|Quel est ton numéro de téléphone ?
magasin|m|shop/store|Le magasin ferme à dix-neuf heures.
petit|a|small/little/short|J'ai un petit appartement.
grand|a|big/tall/large/great|Mon père est grand.
beau|a|beautiful/handsome/nice/lovely|Il fait beau aujourd'hui.
nouveau|a|new|J'ai un nouveau téléphone.
froid|a|cold|Le café est froid.
chaud|a|hot/warm|Il fait chaud en été.
facile|a|easy|Cet exercice est facile.
toujours|a|always/still|Il est toujours en retard.
aujourd'hui|a|today|Aujourd'hui, je reste à la maison.
demain|a|tomorrow|Demain, nous allons à la plage.
hier|a|yesterday|Hier, j'ai mangé au restaurant.
beaucoup|a|a lot/many/much/lots|J'ai beaucoup de travail.
acheter|v|to buy/purchase|Je vais acheter du pain.
manger|v|to eat|Nous mangeons à midi.
parler|v|to speak/talk|Je parle un peu français.
dormir|v|to sleep|Les enfants dorment déjà.
écouter|v|to listen/listen to|J'écoute de la musique.
Comment ça va ?|p|how are you/how is it going/how's it going/how are things|Salut Marc, comment ça va ?
Je voudrais|p|I would like/I'd like|Je voudrais un café, s'il vous plaît.
S'il vous plaît|p|please|L'addition, s'il vous plaît.
Je ne comprends pas|p|I don't understand/I do not understand|Pardon, je ne comprends pas la question.
Où est ?|p|where is/where's|Où est la gare, s'il vous plaît ?
C'est combien ?|p|how much is it/how much is this/how much does it cost/how much|C'est combien, cette chemise ?
Je m'appelle|p|my name is/I am called/I'm called|Bonjour, je m'appelle Anne.
J'ai faim|p|I am hungry/I'm hungry|J'ai faim, on mange ?
Bonne journée|p|have a good day/have a nice day/good day|Au revoir et bonne journée !
À bientôt|p|see you soon|Merci pour tout, à bientôt !
Il y a|p|there is/there are/ago|Il y a un parc près de chez moi.
Je suis désolé|p|I am sorry/I'm sorry|Je suis désolé, je suis en retard.
station de métro|f|metro station/underground station/subway station|La station de métro est à cinq minutes.
arrêt de bus|m|bus stop|L'arrêt de bus est devant la banque.
carte bancaire|f|bank card/debit card/credit card|Je paie par carte bancaire.
salle de bains|f|bathroom|La salle de bains est au premier étage.
petit déjeuner|m|breakfast|Je prends mon petit déjeuner à sept heures.
pomme de terre|f|potato|J'achète des pommes de terre au marché.
salle de réunion|f|meeting room|La salle de réunion est au bout du couloir.
adresse mail|f|email address|Quelle est votre adresse mail ?
mot de passe|m|password|J'ai oublié mon mot de passe.
emploi du temps|m|timetable/schedule|Mon emploi du temps est chargé cette semaine.
pause déjeuner|f|lunch break|On se voit pendant la pause déjeuner ?
`,
A2: `
voyage|m|trip/journey/travel|Notre voyage en Italie était génial.
valise|f|suitcase|Ma valise est trop lourde.
vol|m|flight/theft|Le vol pour Rome est annulé.
bagage|m|luggage/piece of luggage/baggage/bag|J'ai un seul bagage.
plage|f|beach|Nous passons la journée à la plage.
quartier|m|neighbourhood/neighborhood/district/area|Mon quartier est très calme.
voisin|m|neighbour/neighbor|Notre voisin joue du piano.
immeuble|m|building/apartment building/block of flats|Il y a six étages dans cet immeuble.
loyer|m|rent|Le loyer est trop cher.
clé|f|key|J'ai oublié ma clé.
meuble|m|piece of furniture/furniture|Ce meuble est en bois.
escalier|m|stairs/staircase|Prenez l'escalier à droite.
santé|f|health|Le sport est bon pour la santé.
médicament|m|medicine/medication/drug|Prends ce médicament après le repas.
rendez-vous|m|appointment/meeting/date|J'ai un rendez-vous chez le dentiste.
fièvre|f|fever|Il a de la fièvre depuis hier.
cadeau|m|gift/present|J'ai acheté un cadeau pour ma mère.
fête|f|party/celebration/holiday/festival|La fête commence à vingt heures.
anniversaire|m|birthday/anniversary|C'est mon anniversaire demain.
souvenir|m|memory/souvenir|C'est un très bon souvenir.
métier|m|job/profession/occupation/trade|Quel est votre métier ?
bureau|m|office/desk|Elle arrive au bureau à neuf heures.
réunion|f|meeting|La réunion dure une heure.
entreprise|f|company/business/firm|Cette entreprise emploie cent personnes.
collègue|m|colleague/coworker/co-worker|Mon collègue est en vacances.
journal|m|newspaper/diary/journal|Il lit le journal tous les matins.
histoire|f|story/history|Raconte-moi une histoire.
chanson|f|song|Cette chanson me rend heureux.
prix|m|price/prize|Le prix a augmenté.
monnaie|f|change/currency/coins|Vous avez de la monnaie ?
soirée|f|evening/party|Nous avons passé une bonne soirée.
forêt|f|forest|Nous marchons dans la forêt.
montagne|f|mountain|En hiver, je vais à la montagne.
mer|f|sea|La mer est froide en avril.
nuage|m|cloud|Il n'y a pas un nuage dans le ciel.
arbre|m|tree|L'oiseau est dans l'arbre.
repas|m|meal|Le repas est prêt.
légume|m|vegetable|La carotte est un légume.
recette|f|recipe|Cette recette est très simple.
goût|m|taste/flavour/flavor|Cette soupe a un goût bizarre.
erreur|f|mistake/error|J'ai fait une erreur.
réponse|f|answer/reply/response|Je ne connais pas la réponse.
langue|f|language/tongue|Le français est une belle langue.
chance|f|luck|Tu as de la chance !
peur|f|fear|La peur du noir est normale.
retard|m|delay/lateness|Le train a dix minutes de retard.
lourd|a|heavy|Ce sac est lourd.
léger|a|light|Je préfère un repas léger.
sale|a|dirty|La cuisine est sale.
propre|a|clean/own|Ma chambre est propre.
heureux|a|happy|Elle est heureuse de te voir.
fatigué|a|tired|Je suis fatigué ce soir.
gentil|a|kind/nice|Votre fils est très gentil.
souvent|a|often|Je vais souvent au cinéma.
bientôt|a|soon|Les vacances arrivent bientôt.
déjà|a|already|J'ai déjà mangé.
presque|a|almost/nearly|Il est presque midi.
oublier|v|to forget|N'oublie pas ton parapluie.
rencontrer|v|to meet/encounter|J'ai rencontré Paul à Nice.
essayer|v|to try/try on|Je vais essayer cette robe.
louer|v|to rent/hire|Nous louons un appartement.
réussir|v|to succeed/pass/manage|Elle a réussi son examen.
apprendre|v|to learn/teach|J'apprends le français.
perdre|v|to lose/waste|J'ai perdu mes clés.
J'ai besoin de|p|I need/I have need of|J'ai besoin de repos.
Ça me plaît|p|I like it/it pleases me/I like that|Cette ville, ça me plaît beaucoup.
Tout de suite|p|right away/immediately/straight away/at once|J'arrive tout de suite.
En retard|p|late|Dépêche-toi, on est en retard !
Ça dépend|p|it depends/that depends|Ça dépend du prix.
De temps en temps|p|from time to time/now and then/occasionally/once in a while|Je cours de temps en temps.
Avoir envie de|p|to want to/to feel like/want/feel like|J'ai envie de dormir.
Bon courage|p|good luck/hang in there|Bon courage pour ton examen !
Ne t'inquiète pas|p|don't worry/do not worry|Ne t'inquiète pas, tout va bien.
Il y a deux ans|p|two years ago|J'ai déménagé il y a deux ans.
Tant pis|p|too bad/never mind/oh well|Il pleut, tant pis, on sort quand même.
Je suis en train de|p|I am in the middle of/I'm in the middle of/I am busy/I am currently|Je suis en train de cuisiner.
rendez-vous médical|m|medical appointment/doctor's appointment|J'ai un rendez-vous médical à seize heures.
carte d'identité|f|identity card/ID card|N'oublie pas ta carte d'identité.
carte de transport|f|travel card/transport card|Je recharge ma carte de transport chaque mois.
heure de pointe|f|rush hour|Le métro est plein aux heures de pointe.
aller-retour|m|return ticket/round trip|Un aller-retour pour Lyon, s'il vous plaît.
photocopieuse|f|photocopier|La photocopieuse est encore en panne.
imprimante|f|printer|L'imprimante n'a plus de papier.
clé USB|f|USB stick/USB key|Le fichier est sur la clé USB.
pièce jointe|f|attachment|Vous trouverez le document en pièce jointe.
télétravail|m|remote work/working from home|Je suis en télétravail le vendredi.
heures supplémentaires|f|overtime|Elle fait des heures supplémentaires en décembre.
fiche de paie|f|payslip/pay slip|Je reçois ma fiche de paie en fin de mois.
congés payés|m|paid leave/paid holiday|J'ai encore dix jours de congés payés.
arrêt maladie|m|sick leave|Il est en arrêt maladie depuis lundi.
machine à café|f|coffee machine|On discute souvent près de la machine à café.
offre d'emploi|f|job offer/job ad|J'ai répondu à une offre d'emploi.
entretien d'embauche|m|job interview|Mon entretien d'embauche est jeudi matin.
lettre de motivation|f|cover letter|Ma lettre de motivation fait une page.
site web|m|website|Le site web ne marche pas ce matin.
moyen de transport|m|means of transport|Quel est ton moyen de transport préféré ?
grande surface|f|supermarket/superstore|Les grandes surfaces ferment à vingt et une heures.
courrier électronique|m|email|J'ai envoyé un courrier électronique au client.
`,
B1: `
environnement|m|environment|Il faut protéger l'environnement.
avis|m|opinion/view/notice|À mon avis, c'est une bonne idée.
connaissance|f|knowledge/acquaintance|Il a une bonne connaissance du sujet.
compétence|f|skill/competence/ability|La patience est une compétence utile.
entretien|m|interview/maintenance|J'ai un entretien d'embauche lundi.
chômage|m|unemployment|Le chômage a baissé cette année.
salaire|m|salary/wage/pay|Son salaire a augmenté.
formation|f|training/course/education|Cette formation dure trois mois.
stage|m|internship/work placement/placement|Elle fait un stage dans une banque.
diplôme|m|degree/diploma/qualification|Il a obtenu son diplôme en juin.
comportement|m|behaviour/behavior|Son comportement a changé.
relation|f|relationship/relation|Leur relation est excellente.
confiance|f|trust/confidence|J'ai confiance en toi.
espoir|m|hope|Il ne faut pas perdre espoir.
colère|f|anger|Sa colère est vite passée.
honte|f|shame|Il a honte de son erreur.
bonheur|m|happiness|L'argent ne fait pas le bonheur.
mensonge|m|lie|C'est un mensonge !
vérité|f|truth|Dis-moi la vérité.
droit|m|right/law|Tu as le droit de refuser.
loi|f|law|La nouvelle loi entre en vigueur demain.
société|f|society/company|La société évolue rapidement.
pouvoir|m|power|Le pouvoir de cette équipe est limité.
citoyen|m|citizen|Chaque citoyen peut voter.
logement|m|housing/accommodation/dwelling|Il cherche un logement à Paris.
déchet|m|waste/piece of waste/rubbish/garbage/trash|Ce déchet se recycle.
énergie|f|energy|Cette maison consomme peu d'énergie.
réchauffement|m|warming|Le réchauffement climatique inquiète les jeunes.
moyen|m|means/way|Le vélo est un moyen de transport.
but|m|goal/aim/purpose|Mon but est de parler couramment.
choix|m|choice|Je n'ai pas le choix.
conseil|m|advice/piece of advice/council/tip|Merci pour ton conseil.
résultat|m|result/outcome|Le résultat est surprenant.
début|m|beginning/start|Le début du film est lent.
fin|f|end/ending|J'ai pleuré à la fin.
changement|m|change|Ce changement est nécessaire.
développement|m|development|Le développement du pays est rapide.
échec|m|failure|Un échec peut être utile.
succès|m|success/hit|Le film a eu un grand succès.
étape|f|step/stage|C'est la première étape du projet.
publicité|f|advertising/advertisement/ad/commercial|Il y a trop de publicité à la télé.
émission|f|programme/program/show/broadcast/emission|Cette émission passe le dimanche.
habitude|f|habit|C'est une mauvaise habitude.
foule|f|crowd|Je n'aime pas la foule.
bruit|m|noise|Le bruit m'empêche de dormir.
manque|m|lack/shortage|Le manque de sommeil est dangereux.
inquiet|a|worried/anxious|Ses parents sont inquiets.
déçu|a|disappointed|Je suis déçu du résultat.
efficace|a|effective/efficient|Ce traitement est efficace.
fier|a|proud|Je suis fier de toi.
cependant|a|however/yet|Il est tard ; cependant, je continue.
pourtant|a|yet/however/and yet/though|Il est malade, pourtant il travaille.
plutôt|a|rather/quite/instead|Je suis plutôt d'accord.
surtout|a|especially/above all/mostly|J'aime surtout le jazz.
améliorer|v|to improve|Je veux améliorer mon accent.
éviter|v|to avoid|Évitez les heures de pointe.
partager|v|to share|Nous partageons un bureau.
empêcher|v|to prevent/stop|La pluie nous empêche de sortir.
convaincre|v|to convince/persuade|Il a convaincu son chef.
embaucher|v|to hire/recruit/employ|L'usine embauche dix personnes.
déménager|v|to move/move house|Nous déménageons en mars.
se plaindre|v|to complain|Il se plaint toujours du bruit.
se rendre compte|v|to realise/realize/become aware|Je me rends compte de mon erreur.
À mon avis|p|in my opinion|À mon avis, tu as raison.
En revanche|p|on the other hand/however/by contrast/in contrast|Il est lent ; en revanche, il est précis.
Quand même|p|anyway/still/all the same/even so|Il pleut, mais je sors quand même.
Ça vaut la peine|p|it's worth it/it is worth it/it's worthwhile/it is worthwhile|Visite ce musée, ça vaut la peine.
J'en ai marre|p|I'm fed up/I am fed up/I'm sick of it/I've had enough|J'en ai marre de ce bruit.
Tenir compte de|p|to take into account/to consider/take account of|Il faut tenir compte de la météo.
Se mettre d'accord|p|to agree/to come to an agreement/reach an agreement|Nous devons nous mettre d'accord sur la date.
Au lieu de|p|instead of|Il joue au lieu de travailler.
Dès que possible|p|as soon as possible|Répondez-moi dès que possible.
Faire exprès|p|to do on purpose/to do it on purpose/do something on purpose|Pardon, je n'ai pas fait exprès.
Être au courant|p|to be aware/to know about/to be informed/be in the know|Tu es au courant de la nouvelle ?
Avoir du mal à|p|to have trouble/to have difficulty/to struggle to/find it hard to|J'ai du mal à me concentrer.
compte rendu|m|minutes/report/meeting notes|Qui rédige le compte rendu de la réunion ?
ordre du jour|m|agenda|L'ordre du jour contient trois sujets.
visioconférence|f|video call/video conference|La visioconférence commence dans cinq minutes.
réunion d'équipe|f|team meeting|La réunion d'équipe a lieu le mardi.
ressources humaines|f|human resources|Contactez les ressources humaines pour vos congés.
période d'essai|f|probation period/trial period|Ma période d'essai dure trois mois.
CDI|m|permanent contract|Elle a enfin signé un CDI.
CDD|m|fixed-term contract/temporary contract|Mon CDD se termine en juin.
charge de travail|f|workload|Notre charge de travail augmente avant Noël.
date limite|f|deadline|La date limite est fixée au quinze mars.
poste de travail|m|workstation|Chaque poste de travail a deux écrans.
note de frais|f|expense report/expense claim|J'envoie ma note de frais demain.
chef de projet|m|project manager|Le chef de projet présente le planning.
service client|m|customer service|Le service client répond en deux heures.
bon de commande|m|purchase order/order form|Il manque la signature sur le bon de commande.
devis|m|quote/estimate|Le devis est moins cher que prévu.
moteur de recherche|m|search engine|Je tape la question dans un moteur de recherche.
réseau social|m|social network|Ce réseau social est très utilisé au travail.
covoiturage|m|carpooling/car sharing|Je fais du covoiturage avec deux collègues.
piste cyclable|f|cycle path/bike lane|Il y a une piste cyclable jusqu'au bureau.
état des lieux|m|inventory of fixtures/property inspection/current situation|On fait l'état des lieux samedi.
partager son écran|p|to share one's screen/share your screen|Je peux partager mon écran ?
Prendre des notes|p|to take notes|Je vais prendre des notes pendant la réunion.
Prendre la parole|p|to speak/to take the floor|Elle prend la parole en premier.
Poser un congé|p|to request leave/to take a day off|Je voudrais poser un congé lundi.
`,
B2: `
enjeu|m|issue/stake/challenge/what is at stake|Le climat est un enjeu majeur.
atout|m|asset/advantage/strength|Parler deux langues est un atout.
défi|m|challenge|C'est un défi difficile à relever.
démarche|f|approach/step/process|Votre démarche est courageuse.
croissance|f|growth|La croissance économique ralentit.
baisse|f|drop/decrease/decline/fall|On observe une baisse des ventes.
hausse|f|rise/increase|La hausse des prix inquiète les ménages.
dette|f|debt|La dette publique augmente.
bénéfice|m|profit/benefit|Le bénéfice a doublé en un an.
impôt|m|tax|Cet impôt touche les plus riches.
pénurie|f|shortage|Il y a une pénurie de logements.
inégalité|f|inequality|L'inégalité des salaires persiste.
préjugé|m|prejudice/bias|Ce préjugé est très répandu.
tolérance|f|tolerance|La tolérance s'apprend tôt.
mondialisation|f|globalisation/globalization|La mondialisation a transformé le commerce.
main-d'œuvre|f|labour/workforce/labor/manpower|La main-d'œuvre qualifiée manque.
pouvoir d'achat|m|purchasing power/buying power|Le pouvoir d'achat a diminué.
patrimoine|m|heritage/assets/patrimony|Ce château appartient au patrimoine national.
témoignage|m|testimony/account/testimonial|Son témoignage a ému le public.
preuve|f|proof/evidence|Il n'y a aucune preuve.
hypothèse|f|hypothesis/assumption|Cette hypothèse reste à vérifier.
point de vue|m|point of view/viewpoint/opinion|Je comprends ton point de vue.
polémique|f|controversy|Ses propos ont créé une polémique.
débat|m|debate/discussion|Le débat a duré trois heures.
compromis|m|compromise|Ils ont trouvé un compromis.
engagement|m|commitment/involvement|Son engagement est sincère.
épanouissement|m|fulfilment/fulfillment/blossoming/flourishing|Le travail contribue à son épanouissement.
bien-être|m|well-being/wellbeing/wellness|Le bien-être des salariés compte.
épuisement|m|exhaustion/burnout/depletion|Il souffre d'épuisement professionnel.
moindre|a|least/lesser/slightest|Je n'ai pas la moindre idée.
ampleur|f|scale/extent/magnitude/scope|On ignore l'ampleur des dégâts.
écart|m|gap/difference/discrepancy|L'écart entre les deux groupes se réduit.
seuil|m|threshold|Il vit sous le seuil de pauvreté.
tendance|f|trend/tendency|La tendance est à la baisse.
essor|m|boom/rapid growth/rise/expansion|Le télétravail est en plein essor.
déclin|m|decline|Cette industrie est en déclin.
frein|m|brake/obstacle/hindrance|Le coût est un frein à l'achat.
levier|m|lever/leverage|L'éducation est un levier de progrès.
contrainte|f|constraint|Le budget est une contrainte importante.
bouleversement|m|upheaval/disruption/major change|Internet a été un vrai bouleversement.
conséquence|f|consequence|Chaque décision a une conséquence.
étendue|f|extent/expanse/range/scope|L'étendue de ses connaissances est impressionnante.
lacune|f|gap/shortcoming/deficiency|Le rapport présente une lacune.
rigueur|f|rigour/rigor/strictness/thoroughness|Ce métier demande de la rigueur.
esprit critique|m|critical thinking/critical mind|L'école développe l'esprit critique.
durable|a|sustainable/lasting/durable|Nous cherchons une solution durable.
néfaste|a|harmful/detrimental|Le tabac est néfaste pour la santé.
incontournable|a|unavoidable/essential/must-see/key|Ce musée est incontournable.
pertinent|a|relevant/pertinent|Votre remarque est pertinente.
éphémère|a|short-lived/ephemeral/fleeting|Le succès est parfois éphémère.
davantage|a|more|Il faut investir davantage.
désormais|a|from now on/now/henceforth|Désormais, tout se fait en ligne.
néanmoins|a|nevertheless/nonetheless/however|C'est cher ; néanmoins, je l'achète.
auparavant|a|before/previously/beforehand|Auparavant, elle vivait à Lille.
notamment|a|notably/in particular/especially|J'aime les fruits, notamment les cerises.
souligner|v|to emphasise/emphasize/underline/stress/highlight|Il souligne l'importance du dialogue.
susciter|v|to arouse/provoke/spark/generate|Ce livre suscite beaucoup de questions.
entraîner|v|to lead to/cause/train/bring about|La crise entraîne des licenciements.
aborder|v|to address/tackle/approach|Nous allons aborder ce sujet demain.
nuire|v|to harm/damage|Le bruit nuit à la concentration.
remettre en question|v|to question/call into question/challenge|Il faut remettre en question ces habitudes.
s'épanouir|v|to flourish/blossom/thrive/be fulfilled|Elle s'épanouit dans son travail.
mettre en œuvre|v|to implement/carry out/put into practice|Le maire met en œuvre un nouveau plan.
Il s'agit de|p|it is about/it's about/it is a matter of/it concerns|Il s'agit d'un problème sérieux.
Dans la mesure où|p|insofar as/to the extent that/inasmuch as/given that|J'accepte dans la mesure où c'est utile.
En fin de compte|p|in the end/ultimately/at the end of the day/all things considered|En fin de compte, il avait raison.
D'une part, d'autre part|p|on the one hand, on the other hand/on one hand, on the other/on the one hand on the other|D'une part c'est cher, d'autre part c'est loin.
Faire face à|p|to face/to cope with/to face up to/deal with|Nous devons faire face à la crise.
Il n'en reste pas moins que|p|the fact remains that/nevertheless/it is nonetheless true that|Il n'en reste pas moins que le risque existe.
Se rendre à l'évidence|p|to face facts/to face the facts/to accept the obvious|Il faut se rendre à l'évidence : c'est fini.
Quoi qu'il en soit|p|in any case/be that as it may/whatever the case/anyway|Quoi qu'il en soit, nous partons demain.
Prendre du recul|p|to step back/to take a step back/get some perspective|Il faut prendre du recul avant de décider.
Mettre l'accent sur|p|to emphasise/to emphasize/to stress/to focus on/put the emphasis on|L'école met l'accent sur les langues.
À court terme|p|in the short term/short term/short-term|À court terme, cela suffit.
Être censé|p|to be supposed to/be meant to|Tu es censé être au travail.
appel d'offres|m|call for tenders/request for proposals/tender|Nous répondons à un appel d'offres public.
prestataire|m|service provider/contractor|Le prestataire a livré avec une semaine de retard.
entretien annuel|m|annual review/performance review|Mon entretien annuel s'est bien passé.
gestion du temps|f|time management|La gestion du temps est mon point faible.
mise au point|f|clarification/fine-tuning/focus|Une mise au point s'impose avec le fournisseur.
prise de décision|f|decision-making|La prise de décision est trop lente ici.
retour sur investissement|m|return on investment/ROI|Le retour sur investissement est visible en un an.
valeur ajoutée|f|added value|Quelle est la valeur ajoutée de cet outil ?
savoir-faire|m|know-how/expertise|L'entreprise est connue pour son savoir-faire.
porte-parole|m|spokesperson|Le porte-parole répond aux journalistes.
effet secondaire|m|side effect|Ce changement a eu un effet secondaire inattendu.
Animer une réunion|p|to run a meeting/to lead a meeting/to chair a meeting|C'est moi qui anime la réunion demain.
Faire un point|p|to have a catch-up/to take stock/to review progress|On fait un point jeudi matin ?
Arriver à échéance|p|to expire/to fall due|Le contrat arrive à échéance en mai.
vie privée|f|private life/privacy|Je sépare le travail et ma vie privée.
`,
PM: `
feuille de route|f|roadmap/road map|La feuille de route est validée pour le trimestre.
produit|m|product|Notre produit s'adresse aux petites entreprises.
utilisateur|m|user|L'utilisateur clique sur le bouton bleu.
client|m|customer/client|Le client attend une réponse avant vendredi.
besoin|m|need|Nous avons identifié un besoin réel.
fonctionnalité|f|feature/functionality|Cette fonctionnalité sort la semaine prochaine.
objectif|m|goal/objective/target|Notre objectif est de réduire l'attrition.
échéance|f|deadline/due date|L'échéance est fixée au 15 mars.
délai|m|time limit/deadline/lead time/timeframe/delay|Le délai est trop court.
livrable|m|deliverable|Le premier livrable est prêt.
lancement|m|launch|Le lancement est prévu en septembre.
mise en production|f|release/deployment/production release/go-live/going live|La mise en production a lieu mardi.
mise à jour|f|update|La mise à jour corrige trois bugs.
version|f|version/release|La nouvelle version est plus rapide.
équipe|f|team|L'équipe se réunit chaque matin.
partie prenante|f|stakeholder|Chaque partie prenante doit valider le plan.
développeur|m|developer|Le développeur a corrigé le problème.
concepteur|m|designer|Le concepteur prépare les maquettes.
maquette|f|mockup/mock-up/wireframe/model|La maquette montre le nouvel écran.
cahier des charges|m|specifications/requirements document/spec/requirements/specification|Le cahier des charges décrit le projet.
exigence|f|requirement/demand|Cette exigence n'est pas prioritaire.
récit utilisateur|m|user story|Ce récit utilisateur est trop long.
carnet de produit|m|product backlog/backlog|Nous trions le carnet de produit chaque lundi.
priorité|f|priority|La sécurité est notre priorité.
tableau de bord|m|dashboard|Le tableau de bord affiche les ventes.
indicateur|m|indicator/metric/KPI|Cet indicateur mesure la satisfaction.
taux de conversion|m|conversion rate|Le taux de conversion a gagné deux points.
taux d'attrition|m|churn rate/churn/attrition rate|Le taux d'attrition baisse enfin.
fidélisation|f|retention/customer retention/loyalty|La fidélisation coûte moins cher que l'acquisition.
chiffre d'affaires|m|revenue/turnover/sales|Le chiffre d'affaires progresse de 10 %.
marché|m|market|Le marché européen est très concurrentiel.
concurrent|m|competitor|Un concurrent propose déjà cette option.
part de marché|f|market share|Notre part de marché augmente.
étude de marché|f|market research/market study|L'étude de marché confirme la demande.
sondage|m|survey/poll|Le sondage a reçu 400 réponses.
retour|m|feedback/return|Merci pour votre retour sur le prototype.
essai|m|trial/test/attempt|L'essai gratuit dure quatorze jours.
abonnement|m|subscription|L'abonnement coûte dix euros par mois.
parcours|m|journey/path/flow|Le parcours d'inscription est trop long.
interface|f|interface|L'interface est simple et claire.
écran|m|screen|Cet écran contient trop d'informations.
donnée|f|data/piece of data/datum/data point|Chaque donnée est chiffrée.
bogue|m|bug|Ce bogue bloque le paiement.
dette technique|f|technical debt/tech debt|La dette technique ralentit l'équipe.
ressource|f|resource|Il nous manque une ressource pour finir.
risque|m|risk|Le risque principal est le retard.
périmètre|m|scope/perimeter|Le périmètre du projet a changé.
planification|f|planning/scheduling|La planification du sprint dure deux heures.
bilan|m|review/assessment/retrospective/balance sheet|Nous ferons le bilan en fin de trimestre.
proposition de valeur|f|value proposition|La proposition de valeur doit être claire.
prioriser|v|to prioritise/prioritize|Il faut prioriser les demandes des clients.
livrer|v|to deliver/ship|Nous livrons la fonctionnalité jeudi.
lancer|v|to launch/start/throw|Nous lançons le produit en mai.
mesurer|v|to measure|On mesure l'impact après deux semaines.
valider|v|to approve/validate/confirm|La directrice a validé le budget.
trancher|v|to decide/make a decision/settle|Il faut trancher avant ce soir.
repousser|v|to postpone/push back/delay|Nous avons repoussé le lancement.
recueillir|v|to collect/gather|Nous recueillons les avis des utilisateurs.
déployer|v|to deploy/roll out|L'équipe déploie la version ce matin.
itérer|v|to iterate|Nous itérons à partir des retours.
Faire le point|p|to take stock/to catch up/to review the situation/check in|On fait le point demain matin ?
Respecter les délais|p|to meet deadlines/to meet the deadlines/to stick to the schedule/to be on time/meet the deadline|Nous devons respecter les délais.
Mettre en place|p|to set up/to put in place/to implement|Nous mettons en place un nouveau processus.
Prendre du retard|p|to fall behind/to get behind schedule/to fall behind schedule/run late|Le projet a pris du retard.
À l'ordre du jour|p|on the agenda|Le budget est à l'ordre du jour.
Répondre à un besoin|p|to meet a need/to address a need/to answer a need|Cette option répond à un besoin réel.
En cours de développement|p|in development/under development/being developed|La version mobile est en cours de développement.
Revoir à la baisse|p|to revise downwards/to scale back/to lower/revise down/revise downward|Nous avons revu nos objectifs à la baisse.
Tenir au courant|p|to keep informed/to keep posted/to keep in the loop/keep updated|Je vous tiens au courant de l'avancement.
Donner son feu vert|p|to give the green light/to give the go-ahead/give one's approval|La direction a donné son feu vert.
Être en mesure de|p|to be able to/to be in a position to|Nous sommes en mesure de livrer vendredi.
Je reviens vers vous|p|I will get back to you/I'll get back to you|Je reviens vers vous d'ici la fin de semaine.
réunion produit|f|product meeting/PM meeting|La réunion produit commence à dix heures.
réunion de lancement|f|kick-off meeting/kickoff|La réunion de lancement réunit toutes les équipes.
réunion quotidienne|f|daily stand-up/daily meeting|La réunion quotidienne dure quinze minutes.
rétrospective|f|retrospective/retro|La rétrospective a lieu à la fin du sprint.
revue de sprint|f|sprint review|On montre la fonctionnalité pendant la revue de sprint.
chef de produit|m|product manager|Le chef de produit décide des priorités.
démo|f|demo|La démo est prévue vendredi après-midi.
jalon|m|milestone|Le prochain jalon est fixé au premier juin.
prototype|m|prototype|Nous testons le prototype avec dix clients.
test utilisateur|m|user test/usability test|Les tests utilisateurs ont révélé deux problèmes.
entretien utilisateur|m|user interview|J'ai mené cinq entretiens utilisateurs.
expérience utilisateur|f|user experience/UX|L'expérience utilisateur doit rester simple.
cas d'usage|m|use case|Ce cas d'usage concerne les nouveaux clients.
point de friction|m|pain point/friction point|Le paiement reste le principal point de friction.
critère d'acceptation|m|acceptance criterion/acceptance criteria|Chaque ticket a ses critères d'acceptation.
hypothèse à valider|f|hypothesis to validate|Notre hypothèse à valider est écrite ici.
charge estimée|f|estimated effort/effort estimate|La charge estimée est de trois jours.
dépendance technique|f|technical dependency|Une dépendance technique bloque l'équipe.
base de données|f|database|La base de données contient deux millions de lignes.
panier moyen|m|average basket/average order value|Le panier moyen a augmenté de cinq euros.
taux de rétention|m|retention rate|Le taux de rétention progresse chaque mois.
segment de clientèle|m|customer segment|Ce segment de clientèle préfère l'application mobile.
positionnement|m|positioning|Le positionnement du produit est encore flou.
tarification|f|pricing|La tarification change au premier janvier.
essai gratuit|m|free trial|L'essai gratuit dure quatorze jours.
arbitrage|m|trade-off/decision between options|Il faut faire un arbitrage entre qualité et délai.
prise en main|f|onboarding/getting started|La prise en main est très rapide.
correctif|m|fix/patch|Le correctif sera en ligne ce soir.
retour en arrière|m|rollback/step back|Un retour en arrière est possible à tout moment.
cadrage|m|scoping/framing|La phase de cadrage dure deux semaines.
`};
const WORDS = {};
for (const lv in WORDS_RAW) WORDS[lv] = WORDS_RAW[lv].trim().split('\n').map(l => {
  const [w, k, m, ex] = l.split('|'); return { w, k, m: m.split('/'), ex };
});
