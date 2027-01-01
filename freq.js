/* The 9,000 most used French words, most used first, one per line:
   word | kind | feminine (= when the same) | word family | verb group and flags | meaning | what a verb needs before its object (0 nothing, à, de, - no object)
   A line without a meaning is a word kept out of the lists: rare in everyday talk or at work (hunting, war, religion, literary words...).
   It stays here so that the ranks of the other words do not move. Clear the meaning to take a word out, write one to bring it back.
   kind: m f noun, x noun for either gender, v verb, a adjective, d adverb, g small word (pronoun, preposition, number...)
   Ranking, genders, feminines and part of the families come from Lexique 3.83 (New & Pallier, lexique.org), CC BY-SA 4.0:
   70% film subtitles, 30% books, by lemma. This file is shared under the same licence. The choice of everyday words and the meanings were added by Claude. */
const FREQ_RAW = `
de|g||1||of / from
être|v||2|3|to be
je|g||3||I
ne|d||4||not (with pas)
avoir|v||5|3|to have
pas|d||6||not
et|g||7||and
le|g||8||the (masc.)
à|g||9||to / at / in
il|g||10||he / it
un|g||11||a / an
tu|g||12||you (informal)
vous|g||13||you (formal / plural)
aller|v||14|3e|to go
faire|v||15|3|to do / to make
ça|g||16||that / it
pour|g||17||for
en|g||18||in / by / made of
qui|g||19||who
dans|g||20||in
dire|v||21|3|to say
elle|g||22||she / it
mais|g||23||but
me|g||24||me / myself
pouvoir|v||25|3|can / to be able to
ce|g||26||this / that
nous|g||27||we
plus|d||28||more
vouloir|v||29|3|to want
se|g||30||himself / herself / themselves
que|g||31||that / what
avec|g||32||with
savoir|v||33|3|to know (a fact)
bien|d||34||well / good
voir|v||35|3|to see
mon|g||36||my
sur|g||37||on
non|d||38||no
moi|g||39||me (stressed)
te|g||40||you / yourself
tout|g||41||all / every
lui|g||42||him / to him / to her
devoir|v||43|3|must / to have to
comme|g||44||as / like / since
son|g||45||his / her / its
oui|d||46||yes
venir|v||47|3e|to come
par|g||48||by / through
où|d||49||where
rien|g||50||nothing
toi|g||51||you (stressed)
ou|g||52||or
ici|d||53||here
là|d||54||there
prendre|v||55|3|to take
si|g||56||if
suivre|v||57|3|to follow
quand|g||58||when
parler|v||59|1|to speak
chose|f||60||thing
alors|d||61||so / then
falloir|v||62|3o|to be necessary / to have to|0
croire|v||63|3|to believe
votre|g||64||your (formal / plural)
très|d||65||very
aimer|v||66|1|to like / to love
passer|v||67|1b|to pass / to spend (time)
aussi|d||68||also / too
sans|g||69||without
bon|a|bonne|34||good
penser|v||70|1|to think
ton|g||71||your (informal)
encore|d||72||again / still
jamais|d||73||never
petit|a|petite|74||small
trouver|v||75|1|to find
homme|m||76||man
laisser|v||77|1|to leave / to let
deux|g||78||2
attendre|v||79|3|to wait (for)
quoi|g||80||what
jour|m||81||day
regarder|v||82|1|to watch / to look at
donner|v||83|1|to give
temps|m||84||time / weather
arriver|v||85|1e|to arrive / to happen
toujours|d||86||always / still
même|a|=|87||same / even
femme|f||88||woman / wife
mettre|v||89|3|to put
pourquoi|d||90||why
fois|f||91||time (occasion: one time)
vie|f||92||life
appeler|v||93|12|to call
rester|v||94|1e|to stay
peu|d||95||little / few
demander|v||96|1|to ask
partir|v||97|3e|to leave
notre|g||98||our
est-ce que|d||99||marks a question
seul|a|seule|100||alone / only
maintenant|d||101||now
connaître|v||102|3|to know (a person / place)
peut-être|d||103||maybe
père|m||104||father
trop|d||105||too / too much
arrêter|v||106|1|to stop
grand|a|grande|107||big / tall
an|m||108||year (with numbers: 3 ans)
autre|a|=|109||other
comprendre|v||55|3|to understand
sortir|v||110|3b|to go out
monde|m||111||world / people
chez|g||112||at (someone's place)
quelque|g||113||some / a few
sûr|a|sûre|114||sure / safe
heure|f||115||hour / time (o'clock)
fille|f||116||daughter / girl
vraiment|d||117||really
mourir|v||118|3e|to die
enfant|m||119||child
entendre|v||79|3|to hear
main|f||120||hand
mère|f||121||mother
tuer|v||122|1
comment|d||123||how
vrai|a|vraie|117||true
déjà|d||124||already
après|g||125||after
œil|m||126||eye
beau|a|belle|127||beautiful (bel before vowel)
chercher|v||128|1|to look for
nuit|f||129||night
ami|m||130||friend
besoin|m||131||need
monsieur|m||132||gentleman / Mr
tête|f||133||head
voilà|g||134||there is / there you go
maison|f||135||house / home
sentir|v||136|3|to feel / to smell
coup|m||137||blow / knock
revenir|v||47|3e|to come back
accord|m||138||agreement
beaucoup|d||139||a lot / much
mieux|d||140||better
tenir|v||101|3|to hold
soir|m||141||evening
cela|g||142||that / this
donc|g||143||so / therefore
essayer|v||144|1y|to try
moins|d||145||less
air|m||146||air / look
avant|g||147||before
quel|g||148||which / what
gens|m||149||people
sous|g||150||under
aider|v||151|1|to help
nom|m||152||name / noun
finir|v||153|2|to finish
entre|g||154||between
moment|m||155||moment
juste|a|=|156||fair / right / tight
depuis|g||157||since / for
jouer|v||158|1|to play
personne|g||159||nobody
rendre|v||160|3|to give back / to make (+ adj)
perdre|v||161|3|to lose
vivre|v||92|3|to live
peur|f||162||fear
parce que|g||163||because
quelqu'un|g||164||someone
devenir|v||165|3e|to become
plaire|v||166|3|to please / to appeal|à
premier|a|première|167||first
trois|g||168||3
ni|g||169||nor / neither
mort|f||118||death
rentrer|v||170|1b|to go home / to return
quelques|g||171||a few / some
vite|d||172||quickly
vers|g||173||towards / around
dont|g||174||of which / whose
amour|m||175||love
ouvrir|v||176|3|to open
entrer|v||177|1b|to enter
commencer|v||178|1|to start
puis|d||179||then
oublier|v||180|1|to forget
écouter|v||181|1|to listen (to)
dernier|a|dernière|182||last
mal|d||115||badly
maman|f||183||mum / mom
raison|f||184||reason
porte|f||185||door
argent|m||186||money
tomber|v||187|1e|to fall
bonjour|m||188||hello / good morning
manger|v||189|1|to eat
assez|d||190||enough / quite
fils|m||191||son
tirer|v||192|1|to pull / to shoot
tant|d||193||so much / so many
contre|g||194||against
travailler|v||195|1|to work
fait|m||15||fact
problème|m||196||problem
question|f||197||question
voiture|f||198||car
ouais|d||199||yeah (casual)
jeune|a|=|200||young
idée|f||201||idea
côté|m||202||side
porter|v||185|1|to carry / to wear
changer|v||203|1|to change
mot|m||204||word
histoire|f||205||story / history
eux|g||206||them (stressed)
pendant|g||207||during / for
devant|g||208||in front of
marcher|v||209|1|to walk / to work (function)
dormir|v||210|3|to sleep
eau|f||211||water
travail|m||195||work / job
famille|f||212||family
affaire|f||213||matter / deal / business
place|f||214||square / seat / space
vieux|a|vieille|215||old (vieil before vowel)
tard|d||216||late
asseoir|v||217|3|to sit down / to seat|0
terre|f||218||earth / ground
demain|d||219||tomorrow
frère|m||220||brother
payer|v||221|1y|to pay
année|f||108||year
sembler|v||222|1|to seem
retrouver|v||75|1|to find again / to meet up with
apprendre|v||55|3|to learn
occuper|v||223|1|to occupy / to keep busy|0
leur|g||224||their
chambre|f||225||bedroom
boire|v||226|3|to drink
corps|m||227||body
chaque|g||228||each
enfin|d||229||finally / well...
écrire|v||230|3|to write
répondre|v||231|3|to answer
monter|v||232|1b|to go up
seulement|d||233||only
garder|v||82|1|to keep
ville|f||234||city / town
montrer|v||235|1|to show
matin|m||236||morning
part|f||97||share / part
mois|m||237||month
loin|d||238||far
car|g||239||because (written)
combien|d||240||how much / how many
envoyer|v||241|1|to send
longtemps|d||242||a long time
servir|v||243|3|to serve
minute|f||244||minute
aujourd'hui|d||245||today
excuser|v||246|1|to excuse|0
pied|m||247||foot
lire|v||248|3|to read
chance|f||249||luck / chance
truc|m||250||thing / thingy (casual)
gros|a|grosse|251||big / fat
type|m||252||type / guy (casual)
quitter|v||253|1|to leave (a place / person)
cœur|m||254||heart
ainsi|d||255||thus / so
souvenir|m||256||memory / souvenir
rue|f||257||street
madame|f||258||Mrs / madam
suite|f||259||continuation / next
sang|m||260||blood
voix|f||261||voice
poser|v||262|1|to put down / to ask (a question)
fou|a|folle|263||crazy (fol before vowel)
continuer|v||264|1|to continue
celui|g||265||the one
visage|m||266||face
presque|d||267||almost
train|m||268||train
semaine|f||269||week
cas|m||270||case
guerre|f||271||war
gagner|v||272|1|to win / to earn
peine|f||273||trouble / sorrow / sentence
retourner|v||274|1b|to go back / to turn over
rappeler|v||93|12|to call back / to remind|0
plein|a|pleine|275||full
prêt|a|prête|276||ready
raconter|v||277|1|to tell (a story)
tourner|v||274|1|to turn
descendre|v||278|3b|to go down
garçon|m||279||boy
point|m||280||point
espérer|v||281|1é|to hope
prier|v||282|1|to pray / to beg|0
bras|m||283||arm
mec|m||284||guy (slang)
nouveau|a|=|285||new (nouvel before vowel)
lever|v||286|1è|to raise / to lift
long|a|longue|287||long
acheter|v||288|1è|to buy
toucher|v||289|1|to touch / to receive (money)
noir|a|noire|290||black
façon|f||291||way / manner
fin|f||153||end
mauvais|a|mauvaise|292||bad
manquer|v||293|1|to miss / to lack
jeter|v||294|12|to throw (away)
instant|m||295||moment / instant
feu|m||296||fire / traffic light
ceux|g||297||those / the ones
importer|v||185|1|to matter / to import|à
plutôt|d||298||rather
heureux|a|heureuse|115||happy
lit|m||299||bed
tour|m||300||turn / tour
envie|f||301||desire / want
fermer|v||302|1|to close
rencontrer|v||303|1|to meet
livre|m||304||book
voici|g||305||here is / here are
ordre|m||306||order
emmener|v||307|1è|to take (a person somewhere)
mari|m||308||husband
ensemble|d||309||together
compter|v||310|1|to count / to intend
gars|m||311||guy
paraître|v||312|3|to seem
là-bas|d||313||over there
police|f||314||police
valoir|v||315|3|to be worth|0
pays|m||316||country
salut|m||317||hi / bye
désoler|v||318|1|to upset / to sadden|0
blanc|a|blanche|319||white
cause|f||320||cause
chien|m||321||dog
expliquer|v||322|1|to explain
suffire|v||323|3|to be enough|à
force|f||324||strength / force
décider|v||325|1|to decide
bout|m||326||end / bit
imaginer|v||327|1|to imagine
lieu|m||328||place
chef|x||329||boss / chef
possible|a|=|262||possible
papa|m||330||dad
route|f||331||road
agir|v||332|2|to act|-
genre|m||333||kind / type / gender
sauver|v||334|1|to save / to rescue|0
recevoir|v||335|3|to receive
reste|m||94||rest / remainder
plaisir|m||166||pleasure
film|m||336||film
cacher|v||337|1|to hide
désolé|a|désolée|318||sorry
partie|f||97||part
table|f||338||table
bouger|v||339|1|to move|0
battre|v||340|3|to beat|0
apporter|v||185|1|to bring (a thing)
joli|a|jolie|341||pretty
droit|m||342||right / law
rire|v||343|3|to laugh
revoir|m||344||goodbye (au revoir)
endroit|m||345||place / spot
ailleurs|d||346||elsewhere
voler|v||347|1|to fly / to steal
parfois|d||348||sometimes
verre|m||349||glass
surtout|d||350||especially
ciel|m||351||sky
reprendre|v||55|3|to resume / to take back
quatre|g||352||4
docteur|m||353
fond|m||354||bottom / background
celle|g||355||the one / that one
pièce|f||356||room / coin / piece
offrir|v||357|3|to offer / to give (a gift)
école|f||358||school
arme|f||359
soleil|m||360||sun
important|a|importante|185||important
lettre|f||361||letter
coucher|v||362|1|to put to bed|0
nouvelle|f||285||piece of news
jeu|m||158||game
hier|d||363||yesterday
fort|a|forte|324||strong / loud
cher|a|chère|364||expensive / dear
pleurer|v||365|1|to cry
dès|g||366||from / as soon as
courir|v||254|3|to run
souvent|d||367||often
pauvre|a|=|368||poor
meilleur|a|meilleure|369||better / best
doute|m||370||doubt
bientôt|d||371||soon
pourtant|d||372||yet / however
cinq|g||373||5
près|d||374||close / near
tellement|d||375||so / so much
autant|d||376||as much
derrière|g||377||behind
sœur|f||378||sister
vérité|f||117||truth
aucun|g||379||no / not any
lumière|f||380||light
propre|a|=|381||clean / own
permettre|v||89|3|to allow
journée|f||81||day (the whole day)
parent|m||382||parent
dur|a|dure|383||hard
compte|m||310||account
photo|f||384||photo
pousser|v||385|1|to push / to grow
service|m||386||service / department
esprit|m||387||mind / spirit
marier|v||388|1|to marry|0
d'abord|d||389||first
vendre|v||390|3|to sell
sorte|f||110||kind / sort
silence|m||391||silence
âge|m||392||age
disparaître|v||312|3|to disappear
bois|m||393||wood
regard|m||82||look / gaze
inquiéter|v||394|1é|to worry|0
autour|d||395||around
face|f||396||face / side
préparer|v||397|1|to prepare
café|m||398||coffee / café
état|m||399||state / condition
reconnaître|v||102|3|to recognise
cheveu|m||400||hair
préférer|v||401|1é|to prefer
frapper|v||402|1|to hit / to knock
remettre|v||89|3|to put back / to hand in / to postpone|0
conduire|v||403|3|to drive
bureau|m||404||office / desk
amener|v||307|1è|to bring (a person)
réveiller|v||405|1|to wake up|0
promettre|v||89|3|to promise
choisir|v||406|2|to choose
accepter|v||407|1|to accept
dehors|d||408||outside
général|a|générale|409||general
mur|m||410||wall
chemin|m||411||path / way
présenter|v||412|1|to present / to introduce
gentil|a|gentille|413||kind / nice
chanter|v||414|1|to sing
rouge|a|=|415||red
roi|m||416
crier|v||417|1|to shout
ramener|v||307|1è|to bring back|0
partout|d||418||everywhere
cours|m||254||class / course / lesson
musique|f||419||music
boulot|m||420||job / work (casual)
mer|f||421||sea
couper|v||422|1|to cut
ressembler|v||423|1|to look like / to resemble|à
content|a|contente|424||happy / pleased
bruit|m||425||noise
taire|v||426|3
rêve|m||427||dream
adorer|v||428|1|to love / to adore
attention|f||79||attention
bouche|f||429||mouth
bébé|m||430||baby
sens|m||431||meaning / sense / direction
fenêtre|f||432||window
faute|f||433||mistake / fault
refuser|v||434|1|to refuse
salle|f||435||room / hall
lâcher|v||436|1|to let go / to drop
découvrir|v||437|3|to discover
jambe|f||438||leg
dix|g||439||10
papier|m||440||paper
mentir|v||387|3|to lie
retour|m||300||feedback / return
âme|f||441
libre|a|=|442||free / available
enlever|v||286|1è|to take off / to remove
cheval|m||400||horse
numéro|m||443||number (phone / house)
sinon|g||444||otherwise / or else
ignorer|v||445|1|to not know / to ignore|0
copain|m||446||friend / boyfriend
confiance|f||447||trust / confidence
téléphone|m||448||phone
approcher|v||449|1|to approach / to bring closer
facile|a|=|450||easy
simple|a|=|451||simple
difficile|a|=|452||difficult
mariage|m||388||wedding / marriage
utiliser|v||453|1|to use
ensuite|d||454||then / next
casser|v||455|1|to break
exister|v||456|1|to exist|-
aide|f||457||help
sac|m||458||bag
effet|m||459||effect
patron|m||460||boss
embrasser|v||461|1|to kiss / to hug
pareil|a|pareille|462||the same / alike
froid|a|froide|463||cold
fête|f||464||party / holiday
rapport|m||185||report
journal|m||81||newspaper / diary
doigt|m||465||finger
empêcher|v||466|1|to prevent
maître|m||194
amuser|v||467|1|to amuse / to entertain|0
carte|f||468||menu / card / map
capitaine|m||469
dos|m||470||back
intéresser|v||471|1|to interest|0
tromper|v||472|1|to deceive / to mislead|0
sale|a|=|473||dirty
malade|a|=|115||ill / sick
clair|a|claire|474||clear / light
paix|f||475||peace
calmer|v||476|1|to calm down|0
prochain|a|prochaine|477||next
plan|m||478||map (city) / plan
terminer|v||479|1|to finish
drôle|a|=|480||funny
coin|m||481||corner
flic|m||482
six|g||483||6
tôt|d||484||early
réussir|v||485|2|to succeed
exactement|d||486||exactly
répéter|v||487|1é|to repeat / to rehearse
jurer|v||488|1|to swear|0
voyage|m||489||trip
hôtel|m||490||hotel
grave|d||491||totally (slang: grave bien)
certain|a|certaine|492||certain / some
oncle|m||493||uncle
sauter|v||494|1|to jump
milieu|m||495||middle / environment
parole|f||496||word / speech
seigneur|m||497
avancer|v||498|1|to move forward / to progress
prison|f||55||prison
rêver|v||499|1|to dream
bord|m||500||edge / side
président|m||501||president
espèce|f||502||cash (en espèces) / species
danser|v||503|1|to dance
seconde|f||504||second
habiter|v||505|1|to live (reside)
dame|f||506||lady
différent|a|différente|507||different
début|m||508||beginning
chacun|g||509||each one
prix|m||510||price / prize
médecin|m||511||doctor
honneur|m||512
gueule|f||513||face / mouth (informal)
vent|m||514||wind
travers|m||515
français|m||516||French (language)
arbre|m||517||tree
bonsoir|m||518||good evening
fleur|f||519||flower
forme|f||520||shape / form
faux|a|fausse|521||false / wrong
peau|f||522||skin
couleur|f||523||colour
naître|v||102|3e|to be born|-
avis|m||524||opinion / review
sourire|v||343|3|to smile
or|g||525||now / yet (formal)
abandonner|v||526|1|to give up / to abandon|0
bas|a|basse|527||low
sujet|m||528||subject / topic
impossible|a|=|262||impossible
sûrement|d||529||surely / probably
souffrir|v||530|3|to suffer|de
vivant|a|vivante|92||alive / lively
habitude|f||505||habit
armée|f||531
craindre|v||532|3|to fear|0
maintenir|v||101|3|to maintain / to keep|0
soldat|m||533
image|f||327||picture / image
balle|f||534||ball / bullet
assurer|v||535|1|to ensure / to assure|0
avion|m||536||plane
protéger|v||537|1é|to protect
prévenir|v||47|3|to warn / to let know
propos|m||262
faim|f||538||hunger
bateau|m||539||boat
debout|d||540||standing / up
bleu|a|bleue|541||blue
ligne|f||542||line
tranquille|a|=|543||quiet / calm
mener|v||307|1è|to lead|0
doucement|d||544||gently / slowly / softly
pardonner|v||83|1|to forgive|à
traverser|v||515|1|to cross
super|a|=|209||great (invariable)
village|m||545||village
peuple|m||546||people / nation
scène|f||547||stage / scene
geste|m||548||gesture / movement
groupe|m||549||group
oser|v||550|1|to dare
impression|f||412||impression / printing
oreille|f||551||ear
hôpital|m||552||hospital
camp|m||553
épaule|f||554||shoulder
ceci|g||555||this
brûler|v||556|1|to burn|0
humain|a|humaine|76||human
réfléchir|v||557|2|to think (carefully) / to reflect
rejoindre|v||558|3|to join
plusieurs|g||559||several
normal|a|normale|560||normal
situation|f||561||situation
bizarre|a|=|562||strange / weird
garde|x||82||guard / custody
haut|a|haute|563||high
inviter|v||564|1|to invite
échapper|v||565|1|to escape|à
signe|m||566||sign
doux|a|douce|544||soft / mild / gentle
nez|m||567||nose
vue|f||35||view / sight
détester|v||568|1|to hate
chat|m||569||cat
triste|a|=|570||sad
arranger|v||571|1|to arrange / to sort out|0
pierre|f||572||stone
détruire|v||573|3|to destroy|0
intérieur|m||574||inside / interior
bonheur|m||115||happiness
robe|f||575||dress
million|m||576||million
cadeau|m||577||gift
exemple|m||578||example
supposer|v||262|1|to suppose
client|m||579||client / customer
erreur|f||580||error / mistake
retard|m||581||delay
boîte|f||582||box / company (casual)
lancer|v||583|1|to launch
cuisine|f||584||kitchen / cooking
déranger|v||585|1|to disturb / to bother|0
courant|m||254||current / power
ombre|f||586||shade / shadow
couvrir|v||437|3|to cover|0
charger|v||587|1|to charge / to load
équipe|f||588||team
secret|m||589||secret
sauf|g||590||except
cesser|v||591|1|to stop / to cease|de
épouser|v||592|1
accompagner|v||593|1|to accompany
sentiment|m||136||feeling
risquer|v||594|1|to risk
parmi|g||595||among
visite|f||35||visit
simplement|d||451||simply
prince|m||596
remarquer|v||597|1|to notice
dollar|m||598||dollar
loi|f||599||law
passé|a|passée|67||past / last (la semaine passée)
ennemi|m||600
installer|v||601|1|to install
complètement|d||602||completely
remonter|v||232|1b|to go back up|0
manière|f||603||way / manner
serrer|v||604|1|to tighten / to squeeze|0
réponse|f||231||answer
jardin|m||605||garden
ancien|a|ancienne|606||former / old
joie|f||607||joy
entier|a|entière|608||whole / entire
honte|f||609||shame
clé|f||610||key
filer|v||611|1|to dash off / to slip away|0
génial|a|géniale|612||great / brilliant
sérieux|a|sérieuse|613||serious
lorsque|g||614||when (formal)
obliger|v||615|1|to force / to oblige
trou|m||616||hole
remercier|v||617|1|to thank
gosse|x||618||kid
attraper|v||619|1|to catch
cour|f||620||courtyard / court
dessus|d||621||on top / above
preuve|f||622||proof / evidence
choix|m||406||choice
message|m||623||message
soirée|f||141||evening / party
ajouter|v||624|1|to add
éviter|v||625|1|to avoid
agent|m||626||agent / officer
fumer|v||627|1|to smoke|0
apercevoir|v||628|3|to notice / to catch sight of|0
vin|m||629||wine
tenter|v||101|1|to try / to tempt|0
traiter|v||630|1|to treat / to process|0
odeur|f||631||smell
lui-même|g||632||himself / itself
retenir|v||101|3|to hold back / to remember|0
lèvre|f||633||lip
glisser|v||634|1|to slide / to slip
amoureux|a|amoureuse|175||in love
chaud|a|chaude|635||hot / warm
rouler|v||636|1|to drive / to roll|0
appel|m||93||call
reposer|v||262|1|to rest / to put back|0
étrange|a|=|637||strange
sécurité|f||638||security / safety
attaquer|v||639|1|to attack|0
gauche|f||640||left
moyen|m||641||means / way
moi-même|g||642||myself
selon|g||643||according to
avocat|m||644||lawyer / avocado
malgré|g||645||despite
vérifier|v||646|1|to check
dent|f||647||tooth
calme|a|=|476||calm / quiet
époque|f||648||era / time
accident|m||649||accident
tante|f||650||aunt
dégager|v||651|1|to clear / to free|0
présent|m||412||present
église|f||652||church
oiseau|m||653||bird
victime|f||654||victim
professeur|m||655||teacher
classe|f||656||class / classroom
terrible|a|=|657||terrible / terrific (casual)
colonel|m||658
pire|a|=|659||worse / worst
vide|a|=|660||empty
crime|m||661
conseil|m||662||advice / council
langue|f||663||language / tongue
lequel|g||664||which one
pensée|f||70||thought
intérêt|m||574||interest
obtenir|v||101|3|to get / to obtain|0
retirer|v||192|1|to withdraw / to take out
blesser|v||665|1|to injure / to hurt
dangereux|a|dangereuse|666||dangerous
signer|v||566|1|to sign
nu|a|nue|667||naked / bare
poste|m||668||job / position
regretter|v||669|1|to regret / to be sorry|0
discuter|v||670|1|to discuss
liberté|f||442||freedom
avenir|m||671||future
proposer|v||262|1|to suggest / to propose
dépêcher|v||672|1|to hurry / to send|0
départ|m||97||departure / start
été|m||673||summer
emporter|v||185|1|to take away
deviner|v||674|1|to guess
supporter|v||185|1|to bear / to put up with|0
souhaiter|v||675|1|to wish / to hope|0
mériter|v||676|1|to deserve
recommencer|v||178|1|to start again
fric|m||677||cash / dough (informal)
camarade|x||678
tendre|v||79|3|to hold out / to stretch|0
appartenir|v||679|3|to belong|à
respirer|v||680|1|to breathe
au-dessus|d||681||above
grâce|g||682||thanks / grace
gouvernement|m||683||government
appartement|m||684||flat / apartment
mouvement|m||685||movement
marche|f||209||walk / step
goût|m||686||taste
traîner|v||268|1|to drag / to hang around|0
bête|a|=|687||stupid / silly
durer|v||688|1|to last
dîner|m||689||dinner
télé|f||690||TV
défendre|v||691|3|to defend / to forbid
grand-père|m||692||grandfather
absolument|d||693||absolutely
diable|m||694
tel|a|=|695||such
mille|g||696||1,000 (never takes -s)
atteindre|v||697|3|to reach / to achieve
contraire|m||698||opposite
surprise|f||55||surprise
animal|m||699||animal
puisque|g||700||since (obvious reason)
douter|v||370|1|to doubt
compagnie|f||701||company
douleur|f||702||pain
rendez-vous|m||703||appointment / meeting
cigarette|f||704||cigarette
vert|a|verte|705||green
capable|a|=|706||able / capable
quartier|m||707||neighbourhood
grand-mère|f||708||grandmother
sonner|v||709|1|to ring|0
séparer|v||710|1|to separate
baisser|v||527|1|to lower / to drop
annoncer|v||711|1|to announce
partager|v||712|1|to share
pain|m||713||bread
cousin|m||714||cousin
poche|f||715||pocket
beauté|f||127||beauty
cri|m||716||shout / cry
apparaître|v||312|3|to appear
art|m||717||art
colère|f||718||anger
sol|m||719||floor / ground
hors|g||720||out of / outside
prouver|v||721|1|to prove|0
santé|f||722||health
prévoir|v||35|3|to plan / to foresee
billet|m||723||ticket / banknote
meurtre|m||724
rôle|m||725||role
passage|m||67||passage / way through
poursuivre|v||57|3|to continue / to pursue|0
ficher|v||726|1|to do (informal) / to file|0
bain|m||727||bath
soudain|d||728||suddenly
fuir|v||729|3|to flee / to leak
bande|f||194||group / gang / strip
droite|f||730||right
front|m||731||forehead
genou|m||732||knee
régler|v||733|1é|to pay / to settle / to adjust|0
gamin|m||734||kid
ressentir|v||136|3|to feel|0
engager|v||735|1|to hire / to commit|0
créer|v||736|1|to create
moitié|f||737||half
mémoire|f||738||memory
surveiller|v||405|1|to watch / to monitor|0
neuf|g||739||9
espoir|m||281||hope
ventre|m||390||stomach / belly
fil|m||740||thread / wire
morceau|m||741||piece
dimanche|m||742||Sunday
course|f||254||race / errand
occasion|f||743||opportunity / occasion
surprendre|v||55|3|to surprise|0
action|f||744||action / share (stock)
enfer|m||745
profiter|v||746|1|to take advantage / to enjoy|de
diriger|v||747|1|to lead / to manage
mission|f||89||assignment / mission
moindre|a|=|748||slightest / lesser
glace|f||749||ice cream / ice / mirror
chanson|f||414||song
poisson|m||750||fish
île|f||751||island
allumer|v||752|1|to switch on / to light
lieutenant|m||753
avance|f||498||advance / lead
but|m||754||goal / aim
danger|m||666||danger
sec|a|sèche|755||dry
laver|v||756|1|to wash
machine|f||757||machine
fier|a|fière|758||proud
coûter|v||759|1|to cost
étonner|v||760|1|to surprise / to astonish|0
exact|a|exacte|486||exact
vacance|f||761||holidays / vacancy
vol|m||762||flight / theft
présence|f||412||presence / attendance
est|m||763||east
larme|f||764||tear
champ|m||765||field
inutile|a|=|453||useless / pointless
avouer|v||766|1|to admit / to confess
arracher|v||767|1
siècle|m||768||century
virer|v||769|1|to fire / to transfer (money)|0
celui-là|g||770||that one
léger|a|légère|771||light (weight)
huit|g||772||8
société|f||773||company / society
mêler|v||774|1|to mix / to involve|0
riche|a|=|775||rich
bouteille|f||776||bottle
radio|f||777||radio
ferme|f||302||farm
hasard|m||778||chance / luck
nature|f||779||nature
pitié|f||780||pity
effort|m||781||effort
soin|m||782||care
tas|m||783||pile / heap
marché|m||209||market
cent|g||784||100
règle|f||733||rule / ruler
ennui|m||785||boredom / trouble
courage|m||254||courage
recherche|f||128||research / search
mademoiselle|f||786||Miss
énorme|a|=|787||huge
pote|m||788||mate / buddy (casual)
vêtement|m||789||garment / piece of clothing / clothes
magnifique|a|=|790||magnificent
idiot|m||791||idiot
dossier|m||792||folder / file (case)
projet|m||294||project
couler|v||523|1|to flow / to sink|-
prêter|v||793|1|to lend
fatiguer|v||794|1|to tire|0
mètre|m||795||metre
objet|m||796||object
héros|m||797||hero
entrée|f||177||starter / entrance
plaisanter|v||166|1|to joke|-
pluie|f||798||rain
sept|g||799||7
éloigner|v||800|1|to move away|0
bière|f||801||beer
commander|v||802|1|to order
contact|m||803||contact
chaussure|f||804||shoe
juger|v||805|1|to judge
relation|f||806||relationship
coller|v||807|1|to stick / to paste|0
expérience|f||808||experience / experiment
pur|a|pure|809||pure
cinéma|m||810||cinema
spécial|a|spéciale|811||special
campagne|f||812||countryside / campaign
montagne|f||813||mountain
système|m||814||system
forcer|v||324|1|to force|0
ouvert|a|ouverte|176||open
malheur|m||115||misfortune
libérer|v||442|1é|to free / to release|0
placer|v||214|1|to place / to put|0
merveilleux|a|merveilleuse|815||wonderful / marvellous
élever|v||286|1è|to raise / to bring up|0
repartir|v||97|3e|to leave again / to set off again|-
apprécier|v||816|1|to appreciate / to enjoy|0
remplir|v||275|2|to fill / to fill in
escalier|m||817||stairs
note|f||818||note / grade / bill
américain|a|américaine|819||American
combat|m||340
vingt|g||820||20
justement|d||156||precisely / just so
désir|m||821||desire / wish
pont|m||822||bridge
adresse|f||823||address
saisir|v||824|2|to grab / to enter (data)|0
appuyer|v||825|1|to press
aussitôt|d||826||right away / immediately
détail|m||827||detail
trace|f||828||trace / mark
témoin|m||829||witness
accrocher|v||830|1|to hang up / to catch|0
frais|a|fraîche|831||fresh / cool
entraîner|v||268|1|to train / to lead to|0
bar|m||832||bar
sommeil|m||210||sleep
causer|v||320|1|to cause|0
lentement|d||833||slowly
cou|m||834||neck
dedans|d||835||inside
écraser|v||836|1|to crush / to run over|0
lendemain|m||837||the next day
centre|m||838||centre
fixer|v||839|1|to fix / to set|0
relever|v||286|1è|to raise / to pick up / to notice|0
livrer|v||304|1|to deliver / to ship
arrière|m||840||back / rear
se moquer|v||841|1|to make fun / to not care|de
chapeau|m||842||hat
banque|f||843||bank
observer|v||844|1|to observe / to watch|0
décision|f||325||decision
désirer|v||821|1|to want / to desire|0
maladie|f||115||illness
opération|f||845||operation
lourd|a|lourde|846||heavy
conversation|f||847||conversation
tort|m||848||wrong / fault
direction|f||849||management / direction
métier|m||850||profession / trade
acteur|m||744||actor
voisin|m||851||neighbour
excellent|a|excellente|852||excellent
risque|m||594||risk
proche|a|=|449||near / close
chaise|f||853||chair
second|a|seconde|504||second
plaindre|v||854|3|to pity / to feel sorry for|0
éteindre|v||855|3|to switch off
rater|v||856|1|to miss / to fail|0
taper|v||857|1|to type / to hit|0
construire|v||858|3|to build
importance|f||185||importance
parvenir|v||47|3e|to manage / to reach|à
étoile|f||859||star
lune|f||860||moon
récupérer|v||861|1é|to get back / to pick up / to recover|0
feuille|f||862||sheet / leaf
réalité|f||863||reality
officier|m||864
téléphoner|v||448|1|to phone / to call|à
mesure|f||865||measure / measurement
chaleur|f||635||heat
page|f||866||page
position|f||262||position
enfermer|v||867|1|to lock up / to shut in|0
vaisseau|m||868
magasin|m||869||shop
tableau|m||338||table / board / painting
parier|v||870|1|to bet
anniversaire|m||108||birthday / anniversary
toit|m||871||roof
allemand|a|allemande|872||German
thé|m||873||tea
gêner|v||409|1|to bother / to embarrass|0
signifier|v||566|1|to mean
étranger|m||637||foreigner / abroad
court|a|courte|874||short
étage|m||875||floor / storey
ennuyer|v||876|1|to bore / to annoy|0
profond|a|profonde|877||deep
secours|m||878||help / rescue
compris|a|comprise|879||included / understood
ange|m||880
pleuvoir|v||798|3o|to rain|-
attirer|v||192|1|to attract|0
habiller|v||881|1|to dress|0
marquer|v||597|1|to mark / to score|0
interdire|v||21|3|to forbid
former|v||520|1|to train / to form|0
foi|f||882
spectacle|m||883||show
sympa|a|=|884||nice / friendly (casual)
réaliser|v||863|1|to carry out / to achieve
lait|m||885||milk
voie|f||886||lane / track / way
là-haut|d||887||up there
fer|m||888||iron
gris|a|grise|889||grey
condition|f||403||condition
sombre|a|=|890||dark
herbe|f||891||grass
probablement|d||892||probably
juge|m||893||judge
représenter|v||412|1|to represent|0
plage|f||894||beach
époux|m||895
anglais|m||896||English (language)
militaire|a|=|897||military
ravir|v||898|2
terrain|m||218||land / ground / pitch
joue|f||899||cheek
éclater|v||900|1|to burst / to break out|-
incroyable|a|=|63||incredible / unbelievable
là-dedans|d||901||in there
chasser|v||902|1|to hunt / to chase away|0
parti|m||97||party (political)
grandir|v||107|2|to grow up
étudier|v||903|1|to study
membre|m||904||member
inventer|v||905|1|to invent / to make up|0
taxi|m||906||taxi
rapporter|v||185|1|to bring back / to report|0
pencher|v||907|1|to lean / to tilt|0
stupide|a|=|908||stupid
forêt|f||909||forest
côte|f||910||coast / rib / slope
paquet|m||911||packet / parcel
bonne|f||912
chemise|f||411||shirt
débarrasser|v||913|1|to clear / to get rid of|0
presser|v||412|1|to press / to hurry|0
salon|m||914||trade show / living room
hésiter|v||915|1|to hesitate
personnel|a|personnelle|159||personal
toilette|f||916||toilet / wash
blague|f||917||joke
phrase|f||918||sentence
liste|f||919||list
destin|m||920
demande|f||96||request / demand
espace|m||921||space
reculer|v||922|1|to move back / to step back|-
hiver|m||923||winter
briser|v||924|1|to break|0
œuvre|f||925||work (of art)
intéressant|a|intéressante|471||interesting
acte|m||926||act / deed
repas|m||67||meal
nord|m||927||north
accorder|v||138|1|to grant / to match|0
s'enfuir|v||928|3
camion|m||929||lorry / truck
nécessaire|a|=|930||necessary
directeur|m||849||director
valise|f||931||suitcase
ridicule|a|=|932||ridiculous
celles|g||933||those / the ones
bosser|v||934|1|to work (casual)
sein|m||935
certainement|d||492||certainly
laisse|f||77
couteau|m||759||knife
chair|f||936
solution|f||937||solution
intention|f||938||intention
conscience|f||939||awareness / conscience
considérer|v||940|1é|to consider
nourrir|v||941|2|to feed|0
sortie|f||110||exit / outing / release
déposer|v||262|1|to drop off / to put down|0
cependant|d||942||however
respecter|v||943|1|to respect|0
promener|v||307|1è|to walk / to take for a walk|0
endormir|v||210|3|to put to sleep|0
rapide|a|=|944||fast
allonger|v||945|1|to lengthen / to stretch out|0
produire|v||946|3|to produce
volonté|f||29||will / willpower
information|f||520||information (les infos = the news)
remplacer|v||947|1|to replace
réparer|v||397|1|to repair
folie|f||263||madness
gare|f||948||train station
base|f||949||base / basis
inspecteur|m||950
horrible|a|=|951||horrible
posséder|v||952|1é
entendu|a|entendue|79||agreed / understood
voleur|m||347||thief
piquer|v||953|1|to sting / to pinch (steal)|0
éprouver|v||954|1|to feel / to experience|0
pomme|f||955||apple
bombe|f||956
enfance|f||119||childhood
renvoyer|v||957|1|to send back / to dismiss|0
parfait|a|parfaite|958||perfect
couple|m||959||couple
désormais|d||960||from now on
arrivée|f||85||arrival
déjeuner|m||961||lunch
attacher|v||962|1|to tie / to attach|0
dommage|m||963||pity / damage
ranger|v||585|1|to tidy up
soit|g||964||either / or
celui-ci|g||965||this one
club|m||966||club
national|a|nationale|967||national
commandant|m||802
convaincre|v||968|3|to convince
dépasser|v||67|1|to exceed / to overtake
mine|f||969
sacré|a|sacrée|970
mensonge|m||971||lie
ministre|x||972||minister
troupe|f||973
dépendre|v||974|3|to depend|de
horreur|f||975
taille|f||827||size / waist / height
parfaitement|d||958||perfectly
foule|f||976||crowd
enterrer|v||218|1
résultat|m||977||result
ramasser|v||978|1|to pick up / to gather|0
attaque|f||639||attack
refaire|v||15|3|to redo / to do again|0
souci|m||979||worry / concern
interroger|v||980|1|to question / to ask|0
admettre|v||89|3|to admit|0
mignon|a|mignonne|981||cute
survivre|v||92|3|to survive|à
unique|a|=|982||unique / only
château|m||569||castle
costume|m||983||suit / costume
miracle|m||984||miracle
différence|f||507||difference
cerveau|m||985||brain
contrôle|m||986||control / check
immédiatement|d||987||immediately
trembler|v||988|1|to shake / to tremble
monstre|m||989
saluer|v||990|1|to greet
neige|f||991||snow
nettoyer|v||992|1|to clean
arrêt|m||106||stop (bus)
couloir|m||523||corridor / hallway
nombre|m||993||number (quantity)
respect|m||943||respect
reine|f||994
chasse|f||902
tandis que|g||995||while / whereas
défense|f||996||defence / ban
déclarer|v||997|1|to declare / to state|0
soulever|v||286|1è|to lift / to raise|0
intelligent|a|intelligente|998||intelligent
public|a|publique|999||public
adresser|v||823|1|to address / to send|0
poids|m||1000||weight
fusil|m||1001
nommer|v||1002|1|to name / to appoint|0
naturel|a|naturelle|779||natural
menacer|v||1003|1|to threaten|0
zone|f||1004||area / zone
charmant|a|charmante|1005||charming
entourer|v||1006|1|to surround|0
connaissance|f||102||knowledge / acquaintance
poil|m||1007||hair / fur
titre|m||1008||title / headline
ben|m||1009
excuse|f||246||excuse / apology
davantage|d||1010||more
crise|f||1011||crisis
passion|f||67||passion
confier|v||447|1|to entrust / to confide|0
étude|f||903||study / research
poitrine|f||1012
hurler|v||1013|1
finalement|d||153||in the end
prêtre|m||793
patte|f||1014
restaurant|m||1015||restaurant
concerner|v||1016|1|to concern|0
planète|f||1017||planet
cadavre|m||1018
insister|v||1019|1|to insist
planter|v||1017|1|to plant / to crash (computer)|0
justice|f||1020||justice
rencontre|f||1021||meeting / encounter
haïr|v||1022|3
théâtre|m||1023||theatre
appareil|m||1024||device / appliance
rare|a|=|1025||rare
vache|f||1026||cow
nombreux|a|nombreuse|993||numerous / many
peindre|v||1027|3|to paint
convenir|v||47|3|to suit / to be suitable
contrôler|v||986|1|to check / to control|0
coincer|v||1028|1|to jam / to wedge|0
sort|m||1029
amitié|f||130||friendship
usine|f||1030||factory
auprès|g||1031||with / close to
souffle|m||1032||breath
étendre|v||79|3|to spread out / to extend|0
accuser|v||1033|1|to accuse|0
démon|m||1034
songer|v||1035|1
piste|f||1036
tueur|m||1037
deuxième|a|=|1038||second (2nd)
renoncer|v||1039|1|to give up|à
somme|f||1040||sum / amount
manteau|m||1041||coat
balancer|v||1042|1|to swing / to throw out|0
gâteau|m||1043||cake
formidable|a|=|1044||great / wonderful
plonger|v||1045|1|to dive / to plunge
montre|f||232||watch
réunion|f||1046||meeting
personnage|m||159||character
secouer|v||1047|1|to shake|0
parfaire|v||15|3
politique|f||1048||politics / policy
autrefois|d||1049||in the past
supplier|v||1050|1
demeurer|v||1051|1|to remain|-
pantalon|m||1052||trousers
enfoncer|v||1053|1|to push in|0
jaune|a|=|1054||yellow
transformer|v||520|1|to transform
organiser|v||1055|1|to organise
gorge|f||1056||throat
méchant|a|méchante|1057||mean / nasty
pendre|v||974|3|to hang|0
valeur|f||1058||value
arrivé|a|arrivée|85
caisse|f||1059||till / checkout / crate
match|m||1060||match
source|f||1061||source / spring
immense|a|=|1062||huge
environ|d||1063||about / approximately
pardon|m||1064||sorry / forgiveness
enquête|f||1065||survey / investigation
autrement|d||109||otherwise / differently
fruit|m||1066||fruit
existence|f||456||existence
sable|m||1067||sand
elle-même|g||1068||herself / itself
soigner|v||1069|1|to treat / to look after
queue|f||1070||queue / tail
danse|f||503||dance
marre|d||1071||fed up
réunir|v||1046|2|to bring together
figure|f||1072||face / figure
aventure|f||1073||adventure
article|m||1074||article
censé|a|censée|1075||supposed (to)
honnête|a|=|1076||honest
évidemment|d||1077||obviously
patient|a|patiente|1078||patient
autorité|f||1079||authority
lors|d||1080||at the time
lampe|f||1081||lamp
nerveux|a|nerveuse|1082||nervous
violence|f||1083||violence
mordre|v||1084|3|to bite|0
lunette|f||1085||glasses / telescope
bataille|f||1086
jeunesse|f||200||youth
abattre|v||340|3
cool|a|=|1087||cool
celle-là|g||1088||that one
vitesse|f||1089||speed
rose|a|=|1090||pink
amant|m||1091
événement|m||1092||event
niveau|m||1093||level
obéir|v||1094|2|to obey|à
trésor|m||1095
large|a|=|1096||wide (NOT "large")
drogue|f||1097||drug
trahir|v||1098|2
tombe|f||187
prétendre|v||79|3|to claim|0
midi|m||1099||midday / noon
guère|d||271||hardly / scarcely
port|m||1100||port / harbour
écarter|v||1101|1|to spread / to rule out|0
discours|m||1102||speech
souffler|v||1032|1|to blow / to breathe out
veste|f||1103||jacket
dessiner|v||1104|1|to draw
exploser|v||1105|1|to explode|-
assassin|m||1106
soi|g||1107||oneself
énerver|v||1108|1|to annoy / to irritate|0
rompre|v||1109|3|to break / to break up
avaler|v||1110|1|to swallow|0
briller|v||1111|1|to shine|-
viande|f||1112||meat
vif|a|vive|1113||lively / bright
presse|f||412||press
toile|f||916||canvas / web
superbe|a|=|1114||superb / gorgeous
fantôme|m||1115
chaîne|f||1116||chain / channel
dingue|a|=|1117||crazy
celle-ci|g||1118||this one
commettre|v||89|3|to commit|0
vu|a|vue|1119||given / seen
terme|m||479||term / end
condamner|v||1120|1
nuage|m||1121||cloud
malheureux|a|malheureuse|115||unhappy / unfortunate
fauteuil|m||1122||armchair
urgence|f||1123||emergency (les urgences = A&E)
faillir|v||1124||to almost do (something)|0
cellule|f||1125
curieux|a|curieuse|1126||curious
également|d||1127||also / equally
succès|m||1128||success
fouiller|v||1129|1|to search / to rummage through|0
samedi|m||1130||Saturday
quinze|g||1131||15
durant|g||1132||during
naissance|f||102||birth
leçon|f||1133||lesson
félicitation|f||1134||congratulations
os|m||1135||bone
rigoler|v||1136|1|to laugh / to joke|-
victoire|f||1137||victory
chauffeur|m||1138||driver
prononcer|v||1139|1|to pronounce
soutenir|v||101|3|to support|0
heureusement|d||1140||fortunately
faible|a|=|1141||weak
rat|m||1142
admirer|v||1143|1|to admire|0
élève|x||286||pupil / student
croiser|v||1144|1|to pass / to cross|0
perdu|a|perdue|161||lost
fiancé|m||1145||fiancé / engaged
résister|v||1146|1|to resist|à
exprimer|v||1147|1|to express|0
vider|v||660|1|to empty
couverture|f||437||blanket / cover
repos|m||262||rest
coupable|a|=|422||guilty
œuf|m||1148||egg
don|m||1149||gift / donation
unité|f||1150||unit / unity
fabriquer|v||1151|1|to make / to manufacture|0
adieu|m||1152||farewell
louer|v||1153|1|to rent / to praise
exiger|v||1154|1|to demand
dresser|v||1155|1
talent|m||1156||talent
programme|m||1157||programme / schedule
artiste|m||1158||artist
puissant|a|puissante|25||powerful
joindre|v||558|3|to reach / to attach|0
sorcier|m||1159
murmurer|v||1160|1
génie|m||612||genius / engineering
croix|f||1144
cesse|f||1161
indiquer|v||1162|1|to indicate
alcool|m||1163||alcohol
contrat|m||1164||contract
nul|a|nulle|1165||rubbish / no good
immeuble|m||1166||building (flats)
joyeux|a|joyeuse|607||happy / cheerful
faîte|m||1167
examen|m||1168||exam
aile|f||1169||wing
goûter|v||686|1|to taste
corde|f||138||rope
univers|m||1170||universe
lycée|m||1171||high school
effacer|v||1172|1|to erase / to delete|0
commissaire|x||1173
utile|a|=|453||useful
caméra|f||1174||camera (video)
déplacer|v||214|1|to move / to reschedule|0
révéler|v||1175|1é|to reveal|0
peinture|f||1176||paint / painting
combattre|v||340|3
enchanté|a|enchantée|1177||delighted / pleased to meet you
rassurer|v||535|1|to reassure|0
distance|f||1178||distance
parfum|m||1179||perfume / flavour
nourriture|f||941||food
précis|a|précise|510||precise
examiner|v||1180|1|to examine|0
poussière|f||385||dust
immobile|a|=|1181||still / motionless
achever|v||1182|1è|to complete
test|m||1183||test
flamme|f||1184
guérir|v||271|2|to heal / to cure
code|m||1185||code
commun|a|commune|1186||common / shared
trait|m||630||line / feature
voyager|v||489|1|to travel
gâcher|v||1187|1|to spoil / to waste|0
puissance|f||25||power
visiter|v||35|1|to visit (a place)
assister|v||1188|1|to attend|à
imposer|v||262|1|to impose|0
to|m||1189
gloire|x||1190
lier|v||248|1
boule|f||420||ball / scoop
demi|a|demie|1191||half
bouffer|v||1192|1|to eat (informal)|0
bénir|v||1193|2
résoudre|v||1194|3|to solve
passe|f||1195||pass
disposer|v||262|1|to have available / to arrange|de
retraite|f||630||retirement
imbécile|x||1196||idiot / fool
plat|m||1197||dish / main course
compagnon|m||701
marque|f||597||brand / mark
comte|m||1198
pénétrer|v||1199|1é
réel|a|réelle|1200||real / actual
veiller|v||405|1|to stay up / to make sure|à
quart|m||707||quarter
humeur|f||1201||mood
millier|m||1202||about a thousand
fâcher|v||1203|1|to make angry|0
procès|m||1204||trial / lawsuit
roman|m||1205||novel
miroir|m||1206||mirror
énergie|f||1207||energy
blessure|f||665||injury / wound
social|a|sociale|773||social
double|m||1208||double
apparemment|d||1209||apparently
fortune|f||1210||fortune
agréable|a|=|1211||pleasant
débrouiller|v||1212|1|to sort out / to untangle|0
haine|f||1213||hatred
goutte|f||686||drop
absence|f||1214||absence
moteur|m||1215||engine / motor
accueillir|v||1216|3|to welcome|0
responsable|m||1217||manager / person in charge
rideau|m||1218||curtain
contenir|v||101|3|to contain|0
aise|f||1219||ease / comfort
veille|f||405||the day before
prisonnier|m||1220
rattraper|v||619|1|to catch up|0
bus|m||1221||bus
provoquer|v||1222|1|to cause / to provoke|0
rechercher|v||128|1|to look for / to search for|0
troisième|a|=|1223||third (3rd)
infirmier|m||1224||nurse
aube|f||1225
jaloux|a|jalouse|1226||jealous
interrompre|v||1109|3|to interrupt|0
aveugle|a|=|1227||blind
contenter|v||424|1|to satisfy|0
égal|a|égale|1228||equal
inquiet|a|inquiète|1229||worried
éclairer|v||474|1|to light up|0
branche|f||1230||branch / field
palais|m||1231
réserver|v||1232|1|to book
sous-titrage|m||1233
étudiant|m||903||student
détendre|v||79|3|to relax|0
qualité|f||1234||quality
blond|a|blonde|1235||blond
verser|v||1236|1|to pour / to pay|0
môme|x||1237||kid (informal)
siège|m||1238||seat / head office
péché|m||672
étouffer|v||1239|1
printemps|m||1240||spring
enceinte|a|=|1241||pregnant
mode|f||1242||fashion
peser|v||1000|1è|to weigh|0
dessin|m||1243||drawing
sou|m||1244||penny / money (plural)
série|f||613||series
vision|f||35||vision / eyesight
véritable|a|=|1245||real / genuine
principal|a|principale|1246||main
perte|f||161||loss
rapidement|d||944||quickly
changement|m||203||change
hauteur|f||563||height
saison|f||824||season
lapin|m||1247||rabbit
rang|m||1248||row / rank
subir|v||1249|2|to undergo / to suffer|0
franc|m||516
vague|f||1250||wave
majesté|f||1251
russe|a|=|1252||Russian
opinion|f||1253||opinion
limite|f||1254||limit
fonctionner|v||1255|1|to work / to function
crâne|m||1256
agiter|v||1257|1|to shake / to wave|0
invité|m||1258||guest
trente|g||1259||30
brillant|a|brillante|1111||bright / brilliant
chasseur|m||902
collègue|m||1260||colleague
brusquement|d||1261
creuser|v||1262|1|to dig|0
uniforme|m||1263||uniform
sage|a|=|1264||well-behaved / wise
attente|f||79||wait / expectation
prière|f||1265
lien|m||1266||link
style|m||1267||style
pâle|a|=|1268||pale
échanger|v||203|1|to exchange|0
expression|f||1269||expression
attitude|f||1270||attitude
poulet|m||1271||chicken
carrière|f||1272||career
ordonner|v||1273|1|to order|0
coffre|m||1274||boot (car) / chest / safe
naturellement|d||1275||naturally
frontière|f||731||border
affreux|a|affreuse|1276||awful
émotion|f||1277||emotion
habituer|v||505|1|to get (someone) used to|0
parc|m||1278||park
disque|m||1279||record / disk
tache|f||1280||stain
explication|f||322||explanation
caresser|v||1281|1
bouton|m||1282||button / spot
bêtise|f||1283||stupid thing / nonsense
kilomètre|m||795||kilometre
rivière|f||1284||river
botte|f||1285||boot
remuer|v||1286|1|to stir / to move|0
propriétaire|x||1287||owner / landlord
minuit|m||244||midnight
refermer|v||302|1|to close again|0
établir|v||1288|2|to establish / to draw up|0
coupe|f||422||cut / cup
élément|m||1289||element / item
date|f||1290||date
région|f||1291||region
drap|m||1292||sheet
masse|f||1293||mass
toi-même|g||1294||yourself
rayon|m||1295||department (shop) / shelf / ray
participer|v||1296|1|to take part / to participate|à
suivant|a|suivante|57||following / next
week-end|m||1297||weekend
charge|f||587||load / responsibility
céder|v||1298|1é|to give way / to give in
pot|m||1299||pot / jar / drink
choc|m||1300||shock
poule|f||1271||hen
punir|v||1301|2|to punish|0
noter|v||1302|1|to note / to grade
cimetière|m||1303
souffrance|f||530
abri|m||1304||shelter
colline|f||1305
faveur|f||1306||favour
éternel|a|éternelle|1307
malin|a|maligne|1308||clever / crafty
poing|m||1309||fist
tâche|f||1280||task
secrétaire|x||589||secretary
mince|a|=|1310||thin / slim
mystère|m||1311||mystery
flingue|m||1312
viser|v||35|1|to aim for / to target|0
effrayer|v||1313|1y|to frighten|0
repousser|v||385|1|to push back / to postpone|0
fournir|v||1314|2|to supply / to provide|0
responsabilité|f||1315||responsibility
éclat|m||900
maîtresse|f||1316
inconnu|a|inconnue|1317||unknown
réduire|v||1318|3|to reduce
lointain|a|lointaine|1319
solitude|f||1320||loneliness / solitude
signal|m||566||signal
loup|m||1321
conclure|v||1322|3|to conclude
promesse|f||89||promise
fatigué|a|fatiguée|794||tired
menace|f||1003||threat
pointe|f||1323||point / tip
déchirer|v||1324|1|to tear|0
innocent|a|innocente|1325||innocent
mise|f||89
portrait|m||1326||portrait
fumée|f||1327||smoke
épais|a|épaisse|1328||thick
vitre|f||1329||window pane
disputer|v||1330|1|to argue / to compete for
empreinte|f||1331
sérieusement|d||1332||seriously
accomplir|v||1333|2|to accomplish
gaz|m||1334||gas
rapprocher|v||449|1|to bring closer|0
rassembler|v||1335|1|to gather
soupe|f||1336||soup
bloquer|v||1337|1|to block / to jam|0
mets|m||1338
imagination|f||327||imagination
cauchemar|m||1339||nightmare
trottoir|m||1340||pavement
journaliste|m||81||journalist
démarrer|v||1341|1|to start|0
venger|v||1342|1
foncer|v||1255|1
cuir|m||1343||leather
origine|f||1344||origin
sauvage|a|=|334||wild
complet|a|complète|602||complete / full
particulier|a|particulière|1345||particular / private
paysan|m||1346
vélo|m||1347||bike
détacher|v||1280|1
concentrer|v||1348|1|to concentrate|0
bref|a|brève|1349||brief / in short
cracher|v||1350|1
boutique|f||1282||small shop
lundi|m||1351||Monday
envers|g||1352
sourd|a|sourde|1353||deaf
stop|m||1354||stop
angoisse|f||1355||anxiety
raser|v||1356|1|to shave|0
porc|m||1357||pork
médicament|m||1358||medicine
shérif|m||1359
franchement|d||1360||honestly / frankly
surface|f||1361||surface / area
centaine|f||1362||about a hundred
conseiller|v||662|1|to advise
université|f||1170||university
violent|a|violente|1083||violent
soif|f||1363||thirst
esclave|x||1364
évident|a|évidente|1365||obvious
avertir|v||1366|2|to warn / to notify|0
claquer|v||1367|1
piger|v||1368|1|to get it (informal)|0
créature|f||736
douceur|f||544||softness / gentleness
circonstance|f||1369||circumstance
principe|m||1246||principle
informer|v||520|1|to inform
franchir|v||1360|2
venu|a|venue|47
empire|m||1370
échange|m||203||exchange / conversation
identifier|v||1371|1
pression|f||412||pressure / draught beer
cave|f||1372||cellar
prof|x||1373||teacher (informal)
prudent|a|prudente|1374||careful / cautious
lutter|v||1375|1|to fight / to struggle
science|f||1376||science
douche|f||1377||shower
tapis|m||1378||rug / carpet
voiler|v||1379|1
pis|d||1380
piège|m||1381||trap
célèbre|a|=|1382||famous
sucre|m||1383||sugar
comité|m||1384||committee
chocolat|m||1385||chocolate
rond|a|ronde|1386||round
ouvrier|m||176||worker
brave|a|=|1387||nice / brave
essence|f||1388||petrol / gas
inspirer|v||1389|1|to inspire / to breathe in|0
charme|m||1005||charm
privé|a|privée|1390||private
barbe|f||1391||beard
par-dessus|g||1392
masque|m||1393||mask
supérieur|a|supérieure|209||upper / superior
extraordinaire|a|=|1394||extraordinary
quai|m||1395||platform / quay
tribunal|m||1396||court
gardien|m||82||caretaker / guard
confirmer|v||1397|1|to confirm
désert|m||1398||desert
fermé|a|fermée|302||closed
écrivain|m||230||writer
décrire|v||1399|3|to describe|0
race|f||1400
assiette|f||1401||plate
caractère|m||1402||personality / character
champagne|m||1403||champagne
paradis|m||1404||paradise
lac|m||1405||lake
singe|m||1406||monkey
identité|f||1371||identity
patience|f||1078||patience
nation|f||967||nation
cercle|m||1407||circle
là-dessus|d||1408||on that / about that
entreprise|f||1409||company
révolution|f||1410||revolution
mouche|f||1411||fly
certes|d||1412||admittedly / certainly
emprunter|v||1413|1|to borrow
maudit|a|maudite|1414
concert|m||1415||concert
prise|f||55||plug / socket
distinguer|v||1416|1|to distinguish / to make out|0
annuler|v||1417|1|to cancel
au-delà|d||1418||beyond
furieux|a|furieuse|1419||furious
malheureusement|d||1140||unfortunately
cruel|a|cruelle|1420||cruel
vain|a|vaine|1421
puer|v||1422|1|to stink|0
saigner|v||260|1|to bleed|-
baigner|v||1423|1|to bathe|0
territoire|m||218||territory
assurance|f||535||insurance
mai|m||1424||May
marié|a|mariée|388||married
chant|m||414||singing / song
lent|a|lente|1425||slow
fêter|v||1426|1|to celebrate|0
noyer|v||1427|1|to drown|0
fuite|f||1428||leak / escape
silencieux|a|silencieuse|391||silent / quiet
inscrire|v||1429|3|to register / to write down|0
rejeter|v||294|12|to reject|0
épée|f||1430
période|f||1431||period
ménage|m||1432||housework
clef|f||1433||key
directement|d||849||directly
navire|m||1434
grand-chose|g||1435||much (pas grand-chose)
gaffe|f||1436||blunder
emploi|m||1437||job / employment
sensible|a|=|1438||sensitive
policier|m||314||police officer
bâtiment|m||1439||building
étroit|a|étroite|1440||narrow
fièvre|f||1441||fever
épreuve|f||1442||test / ordeal
réagir|v||332|2|to react|à
canon|m||1443
réserve|f||1232||stock / reserve
nerf|m||1444||nerve
tarder|v||581|1|to delay / to take a long time|à
régner|v||1445|1é
évoquer|v||1446|1|to mention / to bring up|0
grimper|v||1447|1|to climb|0
pistolet|m||1448
chute|f||1449||fall
affirmer|v||1450|1|to state / to claim|0
facilement|d||450||easily
meuble|m||1166||piece of furniture
cuisse|f||584||thigh
mystérieux|a|mystérieuse|1451
décevoir|v||1452|3|to disappoint|0
douze|g||1453||12
ordure|f||1454
total|m||1455||total
brun|a|brune|1456||brown / dark-haired
priver|v||1390|1|to deprive|0
surgir|v||1457|2
tendresse|f||1458||tenderness
terrasse|f||1459||terrace
noble|a|=|1460
foyer|m||296||home / household
réclamer|v||1461|1|to demand / to ask for|0
ballon|m||1462||ball / balloon
envahir|v||1463|2|to invade|0
se méfier|v||1464|1|to be wary|de
matière|f||1465||material / subject
empereur|m||1466
impliquer|v||1467|1|to involve / to imply|0
italien|a|italienne|1468||Italian
employé|m||1437||employee
armer|v||1469|1
parcourir|v||254|3|to travel through / to skim|0
pointer|v||280|1|to point / to clock in|0
enseigner|v||1470|1|to teach
cogner|v||1471|1|to bang / to hit|0
fleuve|m||1472||river
s'envoler|v||1473|1
repasser|v||67|1|to iron / to come back|0
filmer|v||1474|1|to film|0
revolver|m||1475
délicieux|a|délicieuse|1476||delicious
champion|m||765||champion
auteur|m||1477||author
chiffre|m||1478||number / figure
précieux|a|précieuse|510||precious
satisfaire|v||1479|3|to satisfy|0
fameux|a|fameuse|1480
pilote|x||1481||pilot / driver
domaine|m||1482||field / area
nager|v||1432|1|to swim
serpent|m||1483||snake
voile|x||1379||sail / veil
exécuter|v||1484|1
bal|m||1485
buter|v||508|1
whisky|m||1486
lutte|f||1487||struggle / fight
vaste|a|=|1488||vast
com|m||1489||communications (short form)
plume|f||1490||feather
marrant|a|marrante|1491||funny
éveiller|v||1492|1
renverser|v||1493|1|to knock over / to spill|0
incapable|a|=|706||unable
manque|m||293||lack
recouvrir|v||437|3
commandement|m||802
paysage|m||1494||landscape
serviette|f||243||towel / napkin
zéro|g||1495||0
vendredi|m||1496||Friday
embêter|v||1497|1|to annoy / to bother|0
précipiter|v||1498|1
repérer|v||1499|1é|to spot|0
barrer|v||1500|1
plateau|m||1501||tray / plateau
embarquer|v||1502|1|to board / to load|0
chagrin|m||1503||sorrow
modèle|m||1504||model / template
gant|m||1505||glove
poème|m||1506||poem
digne|a|=|1507
débarquer|v||1502|1|to land / to turn up|0
cochon|m||1508||pig
affronter|v||731|1|to face|0
plaque|f||1509||plate / sheet
promenade|f||307||walk
tir|m||1510||shot / shooting
flotter|v||1511|1
activité|f||1512||activity
bagage|m||1513||luggage
rythme|m||1514||rhythm / pace
station|f||1515||station (metro)
opérer|v||845|1é|to operate|0
roue|f||1516||wheel
solide|a|=|1517||solid / strong
obscur|a|obscure|1518
mesurer|v||1519|1|to measure
bague|f||1520||ring
fidèle|a|=|1521||faithful / loyal
suggérer|v||1522|1é|to suggest|0
ongle|m||1523||nail
contacter|v||803|1|to contact|0
monnaie|f||1524||change (coins) / currency
accès|m||1525||access
religion|f||1526||religion
signaler|v||566|1|to report / to point out|0
manche|f||742||sleeve
ouest|m||1527||west
maigre|a|=|1528||thin / lean
épuiser|v||1529|1|to exhaust|0
transporter|v||185|1|to carry / to transport|0
réaction|f||744||reaction
offre|f||357||offer
échouer|v||1530|1|to fail
illusion|f||1531
habit|m||505
poupée|f||1532||doll
exciter|v||1533|1
répandre|v||1534|3
commande|f||802||order
enregistrer|v||1535|1|to save / to record
semblant|m||222||pretence (faire semblant)
permission|f||89||permission
employer|v||1437|1
chou|m||1536||cabbage / sweetie
raccrocher|v||830|1|to hang up|0
confondre|v||1537|3|to confuse / to mix up|0
autoriser|v||1079|1|to authorise / to allow|0
banc|m||1538||bench
lecture|f||248||reading
produit|m||946||product
criminel|m||661
huile|f||1539||oil
reprocher|v||449|1|to blame|0
fatigue|f||794||tiredness
misère|f||1540||poverty / misery
continue|a|=|264
ordinateur|m||1394||computer
possibilité|f||262||possibility
sport|m||1541||sport
texte|m||1542||text
prénom|m||1543||first name
figurer|v||1544|1|to appear / to be listed|0
unir|v||1046|2
menteur|m||387||liar
parer|v||397|1
théorie|f||1545||theory
approche|f||449||approach
allée|f||14||path / aisle
assistant|m||1188||assistant
jouir|v||158|2
vaincre|v||1546|3
augmenter|v||1547|1|to increase
urgent|a|urgente|1548||urgent
allure|f||1549
exposer|v||262|1|to display / to explain|0
futur|a|future|1550||future
fromage|m||1551||cheese
échec|m||1552||failure (les échecs = chess)
conserver|v||1553|1|to keep / to preserve|0
invisible|a|=|35||invisible
péter|v||487|1é
désigner|v||566|1|to refer to / to appoint|0
bagnole|f||1554||car (informal)
pressé|a|pressée|412||in a hurry
apparence|f||1555||appearance
avantage|m||1556||advantage
appliquer|v||1557|1|to apply|0
délicat|a|délicate|1558||delicate / tricky
rumeur|f||1559||rumour
raisonnable|a|=|184||reasonable
hâte|f||1560||haste / hurry
fonction|f||1255||function / role
élevé|a|élevée|286||high
cible|f||1561||target
instrument|m||1562||instrument
totalement|d||1455||totally
vôtre|g||1563||yours
poète|m||1564
décrocher|v||1565|1|to pick up (phone) / to land (a job)|0
magique|a|=|1566||magic / magical
angle|m||896||angle / corner
pompe|f||1567||pump
boue|f||1568||mud
discussion|f||1569||discussion
curé|m||1570
opposer|v||1571|1|to oppose|0
gai|a|gaie|1572||cheerful
soupirer|v||1336|1
statue|f||1515||statue
détourner|v||274|1
sommet|m||1573||top / summit
quelquefois|d||1574||sometimes
organisation|f||1055||organisation
dénoncer|v||1575|1|to denounce / to report|0
dépenser|v||70|1|to spend (money)
vœu|m||1576||wish
britannique|a|=|1577||British
comporter|v||185|1|to include / to involve|0
ceinture|f||1578||belt
cabinet|m||1579||practice / office
sueur|f||1580||sweat
estimer|v||1581|1|to estimate
intervenir|v||47|3e|to intervene / to step in
épargner|v||1582|1|to save / to spare|0
sergent|m||1583
etc|d||1584||and so on
concours|m||1585||competition / competitive exam
résistance|f||1146||resistance
amusant|a|amusante|467||funny / fun
pêche|f||672||peach / fishing
assassiner|v||1106|1
horizon|m||1586||horizon
sensation|f||1438||feeling / sensation
dominer|v||1587|1
bibliothèque|f||1588||library / bookcase
curiosité|f||1126||curiosity
linge|m||1589||laundry / linen
égard|m||1590
studio|m||1591||studio flat
divin|a|divine|1592
océan|m||1593||ocean
net|a|nette|1594||clear / net
craquer|v||1595|1|to crack / to give in|-
explosion|f||1105||explosion
crainte|f||1596||fear
cérémonie|f||1597||ceremony
difficulté|f||1598||difficulty
émission|f||89||TV / radio programme
comparer|v||1599|1|to compare
aéroport|m||1600||airport
joueur|m||158||player
bouge|m||339
gonfler|v||1601|1|to inflate / to swell|0
crédit|m||63||credit / loan
plante|f||1017||plant
absurde|a|=|1602||absurd
déménager|v||1432|1|to move (house)
estomac|m||1603||stomach
auto|f||1604||car
volontiers|d||1605||gladly / willingly
sécher|v||755|1é|to dry / to skip (class)|0
vierge|a|=|1606
télévision|f||1607||television (la télé)
séance|f||1608||session / showing
forcément|d||324||necessarily / inevitably
génération|f||409||generation
royaume|m||416
exagérer|v||1609|1é|to exaggerate|0
demi-heure|f||1610||half hour
médical|a|médicale|1611||medical
redresser|v||1155|1|to straighten / to turn around|0
tasse|f||1612||cup
matériel|m||1613||equipment / hardware
canard|m||1614||duck
régime|m||1615||diet
ascenseur|m||1616||lift / elevator
enterrement|m||218
moche|a|=|1617||ugly
peintre|x||1176||painter
atelier|m||1618||workshop
chèque|m||1619||cheque
cage|f||1620||cage
placard|m||214||cupboard
contempler|v||1621|1
moderne|a|=|1622||modern
jeudi|m||1623||Thursday
retomber|v||187|1e
sud|m||1624||south
vomir|v||1625|2|to vomit|0
poudre|f||1626||powder
portable|m||185||mobile phone / laptop
sel|m||1627||salt
mouiller|v||1628|1|to wet|0
guider|v||1629|1|to guide|0
extérieur|m||1630||outside / exterior
grille|f||1631
pourvoir|v||35|3
aimable|a|=|66||kind / pleasant
citoyen|m||1632||citizen
métro|m||1633||underground / metro
plier|v||166|1|to fold / to bend|0
patrie|f||460
vous-même|g||1634||yourself
dévorer|v||1635|1
drapeau|m||1636||flag
fini|a|finie|1637||finished
électrique|a|=|1638||electric
vente|f||390||sale
paire|f||1639||pair
volant|m||1640||steering wheel
tenue|f||101||outfit
piano|m||1641||piano
automne|m||1642||autumn
publier|v||1643|1|to publish|0
garage|m||1644||garage
vengeance|f||1342
armé|a|armée|1469
tuyau|m||1645
transmettre|v||89|3|to pass on / to forward|0
silhouette|f||1646
méthode|f||1647||method
persuader|v||1648|1|to persuade|0
pré|m||1649
traitement|m||630||treatment / processing
obscurité|f||1518||darkness
cinquante|g||1650||50
merveille|f||815
officiel|a|officielle|864||official
rage|f||1651
essuyer|v||1652|1|to wipe|0
vieillard|m||215
impressionner|v||1653|1|to impress|0
juin|m||1654||June
allié|m||1655
instruction|f||1656||instruction
fragile|a|=|1657||fragile
exprès|d||1269||on purpose
témoigner|v||829|1
séjour|m||1658||stay / living room
gras|a|grasse|1659||fatty / greasy
carton|m||468||cardboard box
secteur|m||1660||sector
pile|f||1661||battery / pile
constater|v||1662|1|to notice / to observe|0
royal|a|royale|416
adulte|m||1663||adult
cassette|f||1664
essai|m||1665||trial / test
tradition|f||1666||tradition
vêtir|v||789|3
cabine|f||1579||cabin / cubicle
lion|m||1667
usage|m||1668||use
partenaire|m||1669||partner
nier|v||1670|1|to deny|0
marchand|m||1671||shopkeeper / merchant
veine|f||1672||vein / luck
garer|v||1644|1|to park
blessé|m||665||injured person
culture|f||1673||culture
comédie|f||1674||comedy
défaut|m||1675||fault / defect
ôter|v||1676|1|to remove|0
ruine|f||1677||ruin
insulter|v||1678|1|to insult|0
soupçonner|v||1679|1|to suspect|0
septembre|m||1680||September
boucler|v||1681|1|to buckle / to finish off|0
consacrer|v||1682|1|to devote|0
sain|a|=|1683||healthy
cloche|f||1684||bell
chauffer|v||1138|1|to heat
jouet|m||158||toy
courrier|m||254||mail / post
composer|v||262|1|to dial / to compose|0
exercice|m||1685||exercise
intelligence|f||998||intelligence
col|m||1686||collar
sacrifier|v||970|1
disposition|f||262||arrangement / disposal
légèrement|d||771||slightly
sacrifice|m||1687
entièrement|d||608||entirely
vieillir|v||215|2|to get old
tristesse|f||570||sadness
tantôt|d||650
vertu|f||1688
déshabiller|v||881|1
conséquence|f||1689||consequence
lueur|f||1690
afin de|g||1691||in order to
culotte|f||1692||pants / knickers
maire|m||1693||mayor
central|a|centrale|838||central
accent|m||1694||accent
humide|a|=|1695||damp / humid
danseur|m||503||dancer
couche|f||362||layer / nappy
soulager|v||1696|1|to relieve|0
liaison|f||1697||link / connection
suspect|m||1698||suspect
jupe|f||1699||skirt
frotter|v||1700|1|to rub|0
compliqué|a|compliquée|602||complicated
redevenir|v||165|3e|to become again|0
consulter|v||1701|1|to consult / to look up|0
jugement|m||1702
jadis|d||1703
récit|m||1533||story / account
tabac|m||1704||tobacco / tobacconist's
août|m||1705||August
rocher|m||1706||rock
bloc|m||1707||block / pad
minuscule|a|=|1708||tiny
assis|a|assise|1709||sitting / seated
se soucier|v||979|1|to worry / to care|de
bourrer|v||1710|1|to stuff|0
muet|a|muette|1711
file|f||1712||line / queue / lane
profondément|d||877||deeply
courageux|a|courageuse|254||brave
percer|v||1713|1
humanité|f||76
éliminer|v||1714|1|to eliminate|0
fondre|v||1715|3|to melt|-
écran|m||1716||screen
messe|f||1717
physique|a|=|1718||physical
soumettre|v||89|3|to submit|0
saloperie|f||1719
lâche|a|=|436
métal|m||1720||metal
exercer|v||1721|1
généreux|a|généreuse|409||generous
moto|f||1722||motorbike
coude|m||1723||elbow
colonne|f||658
étaler|v||1724|1|to spread|0
poignée|f||1309||handle / handful
pause|f||1725||break
direct|a|directe|849||direct / live
taule|f||1726
degré|m||1727||degree
voter|v||1728|1|to vote
douloureux|a|douloureuse|1729||painful
filet|m||1730||net / fillet
incident|m||1731||incident
entretenir|v||101|3|to maintain / to look after|0
tempête|f||1732||storm
âgé|a|âgée|1733||old / elderly
puce|f||1734||chip / flea
baron|m||1735
kilo|m||1736||kilo
user|v||1737|1|to wear out|0
musée|m||1738||museum
talon|m||1739||heel
habituel|a|habituelle|505||usual
populaire|a|=|546||popular / working-class
mortel|a|mortelle|118
étonnant|a|étonnante|760||surprising
langage|m||663||language
civil|a|civile|1740||civil / civilian
fichu|a|fichue|726
troubler|v||1741|1|to disturb|0
hausser|v||1742|1|to raise|0
ambulance|f||1743||ambulance
cravate|f||1744||tie
ordinaire|a|=|1394||ordinary
soie|f||1745||silk
appétit|m||1746||appetite
prétexte|m||1542||excuse / pretext
uniquement|d||982||only
veuf|m||1747||widower
imiter|v||1748|1|to imitate|0
gendarme|m||1749||police officer (gendarme)
espion|m||1750
commerce|m||1751||trade / shop
asile|m||1752
sacrer|v||970|1
juillet|m||1753||July
protection|f||1754||protection
orage|m||1755||storm
constituer|v||1756|1|to make up / to set up|0
menton|m||387||chin
luxe|m||1757||luxury
blé|m||1758||wheat
ours|m||1759||bear
pourrir|v||1760|2
jus|m||1761||juice
salade|f||1762||salad / lettuce
fréquenter|v||1763|1|to spend time with / to go to often|0
magie|f||1764
légende|f||1765||legend / caption
torturer|v||1766|1
éducation|f||1767||education / upbringing
préféré|a|préférée|401||favourite
chinois|a|chinoise|1768||Chinese
moustache|f||1769||moustache
procureur|m||1770
raccompagner|v||593|1|to see home / to walk back|0
instinct|m||1771
traître|m||630
union|f||1046||union
pari|m||1772||bet
réjouir|v||158|2|to delight|0
absolu|a|absolue|693||absolute
couronne|f||1773||crown
drame|m||1774||drama / tragedy
commission|f||89||commission / committee
correspondre|v||1775|3|to match / to correspond|à
auparavant|d||1776||before / previously
paupière|f||1777||eyelid
professionnel|a|professionnelle|1778||professional
plafond|m||1779||ceiling
cadre|m||1780||executive / manager / frame
voyou|m||1781
cassé|a|cassée|1782||broken
familier|a|familière|212||familiar / informal
copie|f||1783||copy
salaire|m||1784||salary
éternité|f||1307
désordre|m||306||mess / disorder
document|m||1785||document
division|f||1786||division
fiston|m||1787
rembourser|v||1788|1|to refund / to pay back|0
boucle|f||1681
espagnol|a|espagnole|1789||Spanish
revanche|f||1790
cercueil|m||1791
luire|v||1792|3
cirque|m||1793||circus
souris|f||343||mouse
semblable|a|=|222||similar
extrême|a|=|1794||extreme
véhicule|m||1795||vehicle
propriété|f||1796||property
las|a|lasse|1797||weary
chevalier|m||400
mandat|m||1798
sucer|v||1799|1
barre|f||1800||bar
dette|f||43||debt
fantastique|a|=|1801||fantastic
progrès|m||1802||progress
scandale|m||1803||scandal
moral|a|morale|1804||moral
foie|m||1805||liver
planche|f||1806||board / plank
poubelle|f||1807||bin / trash can
jusque|g||1808
bougie|f||339||candle
crème|f||1809||cream
bâton|m||1810||stick
boulevard|m||1811||boulevard
proposition|f||262||proposal
villa|f||1812
réputation|f||1813||reputation
ticket|m||1814||ticket (metro / bus)
féminin|a|féminine|1815||feminine / female
justifier|v||156|1|to justify|0
divorcer|v||1816|1|to divorce|de
piscine|f||1817||swimming pool
regret|m||669||regret
annonce|f||711||announcement / ad
regagner|v||272|1|to get back to / to win back|0
renseigner|v||1470|1|to inform|0
pouce|m||1818||thumb / inch
approuver|v||1819|1|to approve|0
suspendre|v||1820|3|to hang / to suspend|0
fonder|v||1715|1|to found / to base|0
entretien|m||177||interview / maintenance
tournée|f||274||round / tour
dessous|m||1821||underneath
agence|f||1822||agency / branch
excellence|f||852
atterrir|v||1823|2|to land|-
désespoir|m||281||despair
geler|v||1824|1è|to freeze|0
semer|v||1825|1è
ralentir|v||1826|2|to slow down|0
concevoir|v||1827|3|to design / to conceive|0
réveil|m||405||alarm clock / waking up
conduite|f||403||driving / behaviour
fac|f||1828||uni / university (informal)
rock|m||1829||rock music
enfiler|v||1830|1|to put on / to slip on|0
intime|a|=|1831||intimate / private
mardi|m||1832||Tuesday
labo|m||1833||lab
eux-mêmes|g||1834||themselves
tiroir|m||1835||drawer
tissu|m||1836||fabric
dissimuler|v||1837|1
particulièrement|d||1345||particularly
aspect|m||1838||aspect / appearance
pipe|f||1839||pipe
communiquer|v||1186|1|to communicate|0
envisager|v||1840|1|to consider / to plan|0
muscle|m||1841||muscle
cuire|v||1842|3|to cook (food cooks)
guetter|v||1843|1
compliquer|v||602|1|to complicate|0
diamant|m||1844
siffler|v||1845|1|to whistle
dizaine|f||1846||about ten
serveur|m||243||server (computer) / waiter
cheminée|f||411||chimney / fireplace
ivre|a|=|1847
traduire|v||1848|3|to translate
lame|f||1849||blade
population|f||546||population
balader|v||1850|1|to take for a stroll|0
marrer|v||1341|1|to laugh / to have fun|0
inquiétude|f||394||worry
laid|a|laide|1851||ugly
congé|m||1852||leave / time off
préciser|v||510|1|to specify / to make clear|0
flot|m||1853
permis|m||89||licence / permit
plomb|m||1854
panier|m||1855||basket
motif|m||1856||reason / pattern
gratuit|a|gratuite|1857||free (no cost)
divers|a|diverse|1858||various
bonbon|m||1859||sweet / candy
section|f||1660||section
transport|m||185||transport
passeport|m||1860||passport
job|m||1861||job
chanteur|m||414||singer
discret|a|discrète|1862||discreet
cuisiner|v||584|1|to cook
ouverture|f||176||opening
familial|a|familiale|212||family (related to)
grain|m||1863||grain
serré|a|serrée|1864||tight
loger|v||1865|1|to house / to stay|0
réellement|d||1866||really
chouette|a|=|1867||great / nice
communication|f||1186||communication
tremper|v||1868|1|to soak / to dip|0
bijoux|m||1869
nuque|f||1870||nape of the neck
s'emparer|v||1871|1
s'évanouir|v||1872|2|to faint|-
gouverneur|m||683
décoller|v||807|1|to take off / to unstick|0
panne|f||1873||outage / breakdown
développer|v||1874|1|to develop
atmosphère|f||1875||atmosphere
chapitre|m||842||chapter
cendre|f||1876
écart|m||1101||gap / difference
galerie|f||1877||gallery
incendie|m||1878||fire
alliance|f||1655
s'écrouler|v||1879|1
tailler|v||827|1|to cut / to trim|0
catastrophe|f||1880||disaster
adorable|a|=|428||adorable
s'efforcer|v||1881|1|to try hard|de
envier|v||301|1|to envy|0
armoire|f||1882||wardrobe
habitant|m||505||inhabitant
conférence|f||447||conference / talk
déborder|v||1883|1|to overflow / to be snowed under|de
musical|a|musicale|419||musical
conviction|f||1884
écriture|f||230||writing / handwriting
bâtir|v||1439|2|to build|0
sincère|a|=|1885||sincere
avenue|f||671||avenue
citer|v||1533|1|to quote / to name|0
anneau|m||1886
plaisanterie|f||166||joke
déclaration|f||997||statement / declaration
nôtre|g||1887||ours
grouiller|v||1888|1|to swarm / to hurry up|0
déclencher|v||1889|1|to trigger / to set off|0
écoute|f||1890
aiguille|f||1891||needle
doré|a|dorée|1892
vilain|a|vilaine|1893
gérer|v||548|1é|to manage
canal|m||1894||canal / channel
neveu|m||1895||nephew
otage|m||1896
idéal|a|idéale|1897||ideal
individu|m||1898||individual
médecine|f||511||medicine (field)
vallée|f||1899||valley
puits|m||1529||well
ressortir|v||110|3b|to go out again / to stand out|-
renseignement|m||1470||information
incliner|v||1900|1
communauté|f||1901||community
longuement|d||287
tordre|v||1902|3|to twist|0
glacé|a|glacée|749||icy / iced
vampire|m||1903
dignité|f||1507
acier|m||1904||steel
tracer|v||828|1|to draw / to trace|0
consoler|v||1905|1|to comfort|0
règlement|m||733||rules / payment
gratter|v||1857|1|to scratch|0
analyse|f||1906||analysis
évidence|f||1365||obvious fact
rein|m||1907
monseigneur|m||1908
abruti|m||1909
collier|m||1910||necklace
poésie|f||1564
bol|m||1911||bowl
poignet|m||1309||wrist
magazine|m||1912||magazine
honorer|v||1913|1
dé|m||1914
paille|f||1915
ambassadeur|m||1916
dérouler|v||636|1|to unroll / to take place|0
marin|m||421||sailor
faiblesse|f||1141||weakness
mouton|m||1917||sheep
comportement|m||185||behaviour
balayer|v||1918|1y|to sweep|0
opéra|m||1919||opera
flotte|f||1511
pilule|f||1920||pill
reflet|m||1921||reflection
certitude|f||1922
dit|a|dite|1923
planquer|v||1924|1
barque|f||1502
hôte|m||1925||host / guest
fixe|a|=|1926||fixed
télégramme|m||1927
couvent|m||1928
divorce|m||1816||divorce
étrangler|v||1929|1
cabane|f||1930||hut / cabin
adopter|v||1931|1|to adopt|0
tension|f||1932||tension / blood pressure
collection|f||1933||collection
casque|m||1934||helmet / headset
décor|m||1935||decor / set
onze|g||1936||11
distraire|v||1937|3|to distract / to entertain|0
local|a|locale|328||local
portée|f||185||reach / scope
tente|f||101||tent
pourri|a|pourrie|1760||rotten
four|m||1938||oven
balcon|m||1939||balcony
visiteur|m||35||visitor
cigare|m||704
délivrer|v||304|1
libération|f||442
précisément|d||510||precisely
emplir|v||1940|2
échelle|f||1941||ladder / scale
rive|f||1942
équilibre|m||1943||balance
absent|a|absente|1944||absent / away
chacune|g||1945||each one
rarement|d||1946||rarely
pub|f||1947||ad / advert
ténèbres|f||1948
exécution|f||1484
récemment|d||1949||recently
destiner|v||920|1|to intend|0
portier|m||185
sexy|a|=|1950
outil|m||1951||tool
tentative|f||1952||attempt
connu|a|connue|1317||known / well-known
meurtrier|m||1953
octobre|m||1954||October
guide|x||1629||guide
enveloppe|f||1955||envelope
international|a|internationale|967||international
profondeur|f||877||depth
entreprendre|v||55|3|to undertake|0
mouillé|a|mouillée|1628||wet
endormi|a|endormie|210||asleep
formule|f||1956||formula / set menu
canapé|m||1957||sofa
équipage|m||588||crew
grève|f||1958||strike
cuisinier|m||584||cook
panique|f||1959||panic
cancer|m||1960||cancer
renfort|m||1961||backup / reinforcement
contrer|v||698|1
relâcher|v||436|1
économie|f||1962||economy / savings
timide|a|=|1963||shy
beurre|m||1964||butter
matinée|f||236||morning
brique|f||1965||brick
pâte|f||1966||dough / pasta
encourager|v||254|1|to encourage|0
rougir|v||415|2|to blush
grange|f||1967
confus|a|confuse|1968||confused / embarrassed
portefeuille|m||1969||wallet
affecter|v||1970|1|to affect / to assign|0
garantir|v||1971|2|to guarantee|0
quarante|g||1972||40
profil|m||1973||profile
vaguement|d||1250||vaguely
suffisamment|d||1974||enough / sufficiently
mercredi|m||1975||Wednesday
romantique|a|=|1976||romantic
carnet|m||1977||notebook
mépriser|v||55|1
seuil|m||1978
bavarder|v||1979|1|to chat
terreur|f||1980
aborder|v||1981|1|to approach / to bring up (a topic)|0
virus|m||1982||virus
découper|v||422|1|to cut up|0
quiconque|g||1983
moine|m||1984
voyageur|m||489||traveller / passenger
protester|v||1985|1|to protest
situer|v||561|1|to locate|0
oignon|m||1986||onion
liquide|m||1987||liquid / cash
exception|f||1988||exception
cap|m||1989||course / milestone
manifester|v||1990|1|to show / to demonstrate
coiffer|v||1991|1|to do (someone's) hair|0
caillou|m||1992||pebble
foot|m||1993||football / soccer
trahison|f||1098
clairement|d||474||clearly
heurter|v||1994|1|to hit / to bump into|0
final|a|finale|153||final
plainte|f||1995||complaint
tomate|f||1996||tomato
comptoir|m||310||counter
affection|f||1970||affection
serment|m||1997
ingénieur|m||1998||engineer
fierté|f||1999||pride
cité|f||2000||housing estate / city
bonté|f||34||kindness
mouchoir|m||1411||tissue / handkerchief
disparition|f||2001||disappearance
facture|f||2002||invoice / bill
écho|m||2003||echo
détective|x||2004
féliciter|v||1134|1|to congratulate|0
sourcil|m||2005||eyebrow
casquette|f||1934||cap
circuler|v||2006|1|to move / to run (transport)|-
éclair|m||474||flash of lightning / éclair
issue|f||2007||exit / outcome
donne|x||2008
chaussette|f||804||sock
racine|f||2009||root
quotidien|a|quotidienne|81||daily
tube|m||2010||tube / hit song
demi-tour|m||2011||U-turn
indice|m||1162||clue / index
adjudant|m||2012
ennuyeux|a|ennuyeuse|876||boring / annoying
défaire|v||15|3|to undo / to unpack|0
abuser|v||2013|1|to overdo / to abuse|de
pente|f||2014||slope
célébrer|v||1382|1é|to celebrate|0
invitation|f||564||invitation
riz|m||2015||rice
noce|f||2016
empoisonner|v||2017|1
améliorer|v||2018|1|to improve
brûlant|a|brûlante|556||burning hot
régulier|a|régulière|2019||regular
recommander|v||802|1|to recommend
séduire|v||2020|3|to charm / to win over|0
pension|f||70||pension / boarding
carreau|m||2021||tile / window pane
brouillard|m||1212||fog
photographie|f||2022||photograph / photography
douer|v||2023|1
dégoûter|v||686|1|to disgust|0
religieux|a|religieuse|1526||religious
étape|f||2024||step / stage
assaut|m||2025
orgueil|m||2026
fumier|m||2027
poumon|m||2028||lung
araignée|f||2029||spider
führer|m||2030
tendu|a|tendue|79||tense
réchauffer|v||1138|1|to warm up / to reheat|0
marbre|m||2031||marble
ceux-là|g||2032||those ones
chic|a|=|2033||smart / stylish
info|f||2034||news / piece of info
suffisant|a|suffisante|2035||sufficient
normalement|d||560||normally / supposedly
précaution|f||2036||precaution
chérir|v||2037|2
flanc|m||2038
introduire|v||2039|3|to introduce / to insert|0
version|f||1236||version
soupçon|m||2040
canne|f||2041||cane
clou|m||2042||nail (metal)
cavalier|m||400
ruiner|v||1677|1
intact|a|intacte|2043
préoccuper|v||223|1|to worry / to concern|0
occupé|a|occupée|223||busy
dalle|f||2044
pénible|a|=|2045||tiresome / hard
émouvoir|v||2046|3
tunnel|m||2047||tunnel
bible|f||2048
plaie|f||166
autorisation|f||1079||authorisation / permission
personnalité|f||159||personality
emballer|v||534|1|to wrap / to thrill|0
demeure|f||2049
phare|m||2050||headlight / lighthouse
bouleverser|v||2051|1|to upset / to turn upside down|0
bouquin|m||2052||book (informal)
baraque|f||2053
boucher|v||429|1|to block / to plug|0
bourse|f||2054||grant / stock exchange
exceptionnel|a|exceptionnelle|2055||exceptional
épisode|m||2056||episode
bouquet|m||2052||bunch of flowers
légume|m||2057||vegetable
enchanter|v||414|1
bagarre|f||2058
province|f||2059||province
envelopper|v||1955|1
abîmer|v||2060|1|to damage|0
sauce|f||2061||sauce
découverte|f||2062||discovery
suprême|a|=|2063
passager|m||2064||passenger
doubler|v||1208|1|to overtake / to double|0
arrestation|f||106
soulier|m||2065
reconnaissance|f||102||gratitude / recognition
satisfaction|f||2066||satisfaction
distribuer|v||2067|1|to hand out / to distribute|0
profit|m||746||profit / benefit
poison|m||750
gémir|v||2068|2
percevoir|v||2069|3|to perceive / to receive (money)|0
signature|f||2070||signature
production|f||946||production
ministère|m||2071||ministry
for|m||2072
brutal|a|brutale|2073
avril|m||2074||April
dialogue|m||2075||dialogue
cueillir|v||1216|3|to pick|0
bienvenue|f||2076||welcome
vase|m||2077||vase
catholique|a|=|2078||Catholic
vendeur|m||390||salesperson
élan|m||2079
amer|a|amère|2080||bitter
défiler|v||611|1|to scroll / to parade|-
piéger|v||1381|1é
personnellement|d||2081||personally
grec|a|grecque|2082||Greek
capitale|f||2083||capital city
procurer|v||1770|1|to get / to provide|0
tranquillement|d||543||quietly / calmly
solitaire|a|=|1320||lonely / solitary
dépit|m||2084
touriste|m||2085||tourist
administration|f||2086||administration
orange|a|=|2087||orange (invariable)
réception|f||335||reception / receipt
pose|f||2088||pose / fitting
raide|a|=|2089||stiff / steep
façade|f||2090||front / façade
revue|f||2091||magazine / review
possession|f||2092
damoiseau|m||2093
allumette|f||752||match
classique|a|=|656||classic / classical
témoignage|m||829||testimony / account
proie|f||2094
marquis|m||597
reconnaissant|a|reconnaissante|102||grateful
pizza|f||2095||pizza
jalousie|f||2096||jealousy
aspirer|v||2097|1|to suck up / to aspire|0
savon|m||2098||soap
pratiquer|v||2099|1|to practise
humour|m||2100||humour
surveillance|f||405||supervision / monitoring
temple|m||2101
salir|v||2102|2|to dirty|0
plaquer|v||1509|1|to dump (informal) / to press against|0
jaillir|v||2103|2
littérature|f||2104||literature
wagon|m||2105||carriage / wagon
associé|m||2106||partner / associate
effondrer|v||2107|1|to collapse / to break down|0
lumineux|a|lumineuse|2108||bright / luminous
robot|m||2109||robot
objectif|m||796||objective / goal
creux|m||2110||hollow / quiet period
boisson|f||226||drink
modeste|a|=|2111||modest
trouille|f||2112
fourrer|v||2113|1
ambition|f||2114||ambition
isoler|v||2115|1|to insulate / to isolate|0
mélanger|v||2116|1|to mix
réciter|v||1533|1
panneau|m||2117||sign / board
essentiel|a|essentielle|1388||essential
injuste|a|=|156||unfair
dater|v||2118|1|to date
serviteur|m||243
influence|f||2119||influence
crayon|m||2120||pencil
miel|m||2121||honey
procéder|v||2122|1é|to proceed / to carry out
lécher|v||2123|1é
spécialiste|x||811||specialist
vidéo|f||2124||video
dose|f||2125||dose
donnée|f||2126||data point (les données = data)
clinique|f||2127||clinic
trouble|m||1741||disorder / confusion
ronger|v||2128|1
récompense|f||2129||reward
entraînement|m||268||training / practice
projeter|v||294|12|to plan / to project|0
oreiller|m||551||pillow
brancher|v||1230|1|to plug in
redescendre|v||278|3b|to go back down|0
précéder|v||1298|1é|to come before|0
pli|m||2130||fold / crease
volet|m||2131||shutter / section
actuel|a|actuelle|2132||current (NOT "actual")
milliard|m||2133||billion
char|m||2134
préserver|v||2135|1|to protect / to preserve|0
mater|v||1613|1
draguer|v||2136|1|to chat up / to flirt with|0
reparler|v||59|1|to talk again|de
démolir|v||2137|2
coiffeur|m||1991||hairdresser
compliment|m||602||compliment
hommage|m||2138
concierge|x||2139||caretaker / concierge
applaudir|v||2140|2|to applaud|0
apaiser|v||2141|1|to soothe|0
insecte|m||1660||insect
accusation|f||1033
sous-titre|m||1008||subtitle
bandit|m||194
accélérer|v||2142|1é|to speed up|0
deuil|m||2143||mourning
flèche|f||557||arrow
capacité|f||2144||ability / capacity
construction|f||858||construction / building
négocier|v||2145|1|to negotiate
thème|m||2146||theme / topic
promis|m||89||promised
bousculer|v||2147|1|to jostle / to shake up|0
photographe|x||2022||photographer
gré|m||2148||liking / will
mémé|f||2149||granny
bonhomme|m||2150||fellow / little man
réflexion|f||557||thought / remark
brume|f||2151
pigeon|m||2152||pigeon
loge|f||2153
soupir|m||1336
régiment|m||1291
vaisselle|f||2154||dishes / washing-up
élection|f||248||election
mars|m||2155||March
médaille|f||2156||medal
stylo|m||2157||pen
communiste|a|=|1186
respiration|f||680||breathing
tâcher|v||1280|1
mélange|m||2116||mixture / blend
reproduire|v||946|3|to reproduce / to happen again|0
mèche|f||1057||lock of hair
paisible|a|=|2158
massacrer|v||2159|1
réfléchi|a|réfléchie|557||thoughtful
orchestre|m||2160||orchestra
redouter|v||370|1
oublie|f||180
scénario|m||2161||script / scenario
fillette|f||116
géant|a|géante|2162||giant
perspective|f||2163||prospect / perspective
saleté|f||2164
collège|m||1260||middle school
symbole|m||2165||symbol
mépris|m||55||contempt
tiède|a|=|2166||lukewarm
mental|a|mentale|387||mental
misérable|a|=|1540
désastre|m||2167
cingler|v||2168|1
soutien|m||2169||support
novembre|m||2170||November
effrayant|a|effrayante|1313||frightening
chèvre|f||400||goat
sympathique|a|=|2171||nice / friendly
racheter|v||288|1è|to buy back / to buy out|0
commentaire|m||2172||comment
fabuleux|a|fabuleuse|2173||fabulous
roux|a|rousse|2174||red-haired
sagesse|f||2175
surpris|a|surprise|55||surprised
chapelle|f||2176
aérien|a|aérienne|146
hanche|f||2177||hip
conclusion|f||1322||conclusion
correct|a|correcte|2178||correct / decent
critique|f||1011||criticism / review
richesse|f||775||wealth
frigo|m||2179||fridge
fan|x||2180||fan
flatter|v||2181|1|to flatter|0
alarme|f||2182||alarm
pasteur|m||2183
chantier|m||414||building site / project
trancher|v||2184|1|to decide / to settle
beau-père|m||2185||father-in-law / stepfather
arroser|v||2186|1|to water|0
réseau|m||2187||network
remords|m||2188
vedette|f||2189
élégant|a|élégante|2190||elegant
duc|m||2191
récent|a|récente|2192||recent
berger|m||2193
parking|m||2194||car park
insupportable|a|=|185||unbearable
conquérir|v||2195|3
quelconque|a|=|2196||any / ordinary
troupeau|m||973
fureur|f||2197
assemblée|f||1335||assembly / meeting
paniquer|v||1959|1|to panic|-
tonne|f||2198||ton
enthousiasme|m||2199||enthusiasm
morale|f||1804||moral / ethics
braquer|v||2200|1
expert|m||2201||expert
laine|f||2202||wool
ancêtre|x||2203
fonds|m||2204||fund / funds
sévère|a|=|2205||strict / severe
calculer|v||2206|1|to calculate
errer|v||2207|1
déguiser|v||2208|1|to dress up / to disguise|0
rigueur|f||2209
âne|m||2210
cardiaque|a|=|2211
humilier|v||2212|1
visible|a|=|35||visible
pêcheur|m||672
saut|m||2213||jump
impatience|f||1078||impatience
combinaison|f||2214||combination / jumpsuit
pêcher|v||672|1|to fish|0
appui|m||2215||support
apparition|f||1555
recueillir|v||1216|3|to collect / to gather|0
marchandise|f||1671||goods
pratiquement|d||2099||practically / almost
attentif|a|attentive|79||attentive / careful
brigade|f||2216
maîtriser|v||1316|1|to master / to control|0
rétablir|v||1288|2|to restore / to re-establish|0
extrêmement|d||1794||extremely
triomphe|m||2217
décembre|m||2218||December
tendance|f||79||trend
remède|m||2219||remedy / cure
représentant|m||412||representative / sales rep
éléphant|m||2220||elephant
dispute|f||2221||argument / row
auberge|f||2222||inn / hostel
reprise|f||55||resumption / recovery
tireur|m||192
barrage|m||2223
évacuer|v||2224|1|to evacuate|0
obstacle|m||2225||obstacle
instituteur|m||2226
tragédie|f||2227
quant|f||2228
tragique|a|=|2229||tragic
apprêter|v||2230|1
cheville|f||2231||ankle
adversaire|x||2232
fatal|a|fatale|2233
piper|v||2234|1
tester|v||568|1|to test
délire|m||248||madness / crazy fun
fasciner|v||2235|1|to fascinate|0
grotte|f||2236
ravissant|a|ravissante|898
as|m||2237
nocturne|a|=|129
rempli|a|remplie|275||full / filled
définitif|a|définitive|153||final / definitive
longueur|f||287||length
relier|v||248|1|to connect / to link|0
chrétien|a|chrétienne|2238
maximum|m||2239||maximum
aviser|v||898|1
descente|f||2240||descent
nœud|m||2241||knot / bow
gueuler|v||513|1
tronc|m||2242
ouvrage|m||176
stade|m||2243||stadium / stage
discipline|f||2244||discipline
janvier|m||2245||January
drôlement|d||480||really / awfully
sentier|m||136||path
vitrine|f||1329||shop window
conscient|a|consciente|939||aware / conscious
hall|m||2246||lobby / hall
surmonter|v||232|1|to overcome|0
jumeau|m||2247||twin
cervelle|f||2248
tire|f||2249
coton|m||2250||cotton
électricité|f||1638||electricity
grossier|a|grossière|251||rude / crude
casier|m||2251||locker / record
prime|f||2252||bonus / premium
coutume|f||2253||custom
soviétique|a|=|2254
autoroute|f||331||motorway / highway
sénateur|m||2255
seize|g||2256||16
clore|v||2257
candidat|m||2258||candidate / applicant
intimité|f||1831||privacy / intimacy
coïncidence|f||2259||coincidence
cuivre|m||2260||copper
efficace|a|=|2261||effective / efficient
splendide|a|=|2262||splendid
déplaire|v||166|3|to displease|à
jury|m||2263||jury / panel
guerrier|m||271
légitime|a|=|2264
pris|a|prise|2265||taken / busy
acquérir|v||2266|3|to acquire|0
replier|v||166|1
pincer|v||2267|1|to pinch|0
consister|v||2268|1|to consist|à
touche|f||289||key (keyboard) / touch
philosophie|f||2269||philosophy
grandeur|f||107
batterie|f||2270||battery (device)
enquêter|v||1065|1
destruction|f||573
papillon|m||2271||butterfly
défoncer|v||1255|1
accueil|m||1216||reception / welcome
douzaine|f||2272||dozen
plancher|m||1806||floor
oubli|m||180||oversight / forgetting
cachet|m||337||tablet / stamp
département|m||97||department
carrefour|m||2273||crossroads
vachement|d||1026||really (informal)
consentir|v||136|3|to agree / to consent|à
mondial|a|mondiale|111||worldwide / global
infini|a|infinie|1637||infinite
perle|f||2274
bataillon|m||1086
massacre|m||1293
imprimer|v||2275|1|to print
marge|f||2276||margin
animer|v||699|1|to lead / to host / to liven up|0
mont|m||2277
pneu|m||2278||tyre
machin|m||757||thing / thingy
laboratoire|m||2279||laboratory
complice|x||2280
civilisation|f||1740||civilisation
plastique|m||2281||plastic
maréchal|m||2282
reçu|m||2283||receipt
vanter|v||2284|1|to praise / to boast about|0
interminable|a|=|479||endless
tranchée|f||2184
coq|m||2285
gentiment|d||2286||kindly
illégal|a|illégale|599||illegal
lot|m||2287||batch / prize
vodka|f||2288
transférer|v||2289|1é|to forward / to transfer
répétition|f||487||rehearsal / repetition
refus|m||434||refusal
plaine|f||1995
vexer|v||2290|1|to offend / to hurt|0
toutefois|d||2291||however (formal)
positif|a|positive|2292||positive
investir|v||2293|2|to invest
faucher|v||2294|1
effectivement|d||2295||indeed / actually
major|x||2296
étirer|v||192|1|to stretch|0
minable|a|=|2297
peste|f||2298
cahier|m||2299||notebook
commissariat|m||2300||police station
manœuvre|x||2301
technique|a|=|2302||technical
navrer|v||2303|1
volontaire|a|=|29||voluntary / deliberate
assommer|v||2304|1
vertige|m||2305||dizziness / vertigo
jusque-là|d||2306||until then / up to there
chariot|m||2307||trolley / cart
pétrole|m||2308||oil (petroleum)
diplôme|m||2309||degree / diploma
confesser|v||2310|1
écouler|v||2311|1
organe|m||1055
nécessité|f||930||necessity
aveu|m||2312
mairie|f||1693||town hall
température|f||2313||temperature
remarque|f||597||remark / comment
humble|a|=|2314||humble
pratique|a|=|2315||practical / handy
tricher|v||2316|1|to cheat|-
nid|m||2317||nest
pro|x||2318||pro / professional
immédiat|a|immédiate|987||immediate
égarer|v||2319|1|to mislay / to lose|0
confortable|a|=|2320||comfortable
bicyclette|f||2321||bicycle
bondir|v||2322|2
prolonger|v||2323|1|to extend|0
comble|m||2324||height (of) / last straw
romain|a|romaine|2325||Roman
top|m||2326||top / great
torture|f||2327
provenir|v||47|3e|to come from|de
combler|v||2324|1|to fill (a gap) / to make up for|0
guitare|f||2328||guitar
vice|m||2329
intervention|f||47||intervention / operation
musicien|m||419||musician
fée|f||2330
choquer|v||2331|1|to shock|0
capturer|v||2332|1
traquer|v||2333|1
impressionnant|a|impressionnante|1653||impressive
matelas|m||2334||mattress
déployer|v||2335|1
jungle|f||2336
indifférence|f||507
admirable|a|=|1143
engagement|m||735||commitment
fendre|v||691|3
calcul|m||2206||calculation
charité|f||2307
loyer|m||2337||rent
hippo|m||2338
débattre|v||340|3|to debate / to discuss
chuchoter|v||2339|1|to whisper|0
tronche|f||2340
supprimer|v||2341|1|to delete
banal|a|banale|2342||commonplace / ordinary
agneau|m||2343
valet|m||2344
scientifique|a|=|2345||scientific
beau-frère|m||2346||brother-in-law
ramper|v||2347|1
échantillon|m||2348||sample
démocratie|f||2349||democracy
ordonnance|f||1273||prescription
quoique|g||2350||although
grenier|m||2351||attic
conflit|m||2352||conflict
occupation|f||223||occupation / activity
impatient|a|impatiente|1078||impatient
démarche|f||209||step / process / approach
charbon|m||2353
conte|m||424||tale
amical|a|amicale|130||friendly
associer|v||2106|1|to associate / to combine|0
tonnerre|m||2354
désespérer|v||281|1é|to despair
velours|m||2355
défi|m||2356||challenge
pipi|m||2357
accoucher|v||2358|1|to give birth|de
blouse|f||2359
fonctionnaire|x||1255||civil servant
saucisse|f||2360||sausage
câble|m||2361||cable
mamie|f||2362||grandma
griller|v||1631|1|to grill / to toast|0
déterminer|v||479|1|to determine|0
rude|a|=|2363||harsh / tough
formation|f||520||training
mentionner|v||2364|1|to mention|0
ultime|a|=|2365
publicité|f||999||advert (la pub)
négatif|a|négative|2366||negative
légal|a|légale|599||legal
logique|a|=|2367||logical
nuire|v||2368|3|to harm|à
congrès|m||2369||conference / congress
dimension|f||2370||dimension / size
engueuler|v||2371|1|to tell off (informal)|0
agacer|v||2372|1|to annoy|0
onde|f||2373
vapeur|x||2374
caresse|f||1281
trône|m||2375
jet|m||2376
encre|f||2377||ink
limiter|v||2378|1|to limit|0
hocher|v||2379|1|to nod|0
choper|v||2380|1
définitivement|d||2381||for good / permanently
lance|f||583
bœuf|m||2382||beef
tribu|f||2383
sinistre|a|=|2384
violon|m||1083
ski|m||2385||skiing / ski
tonton|m||2386||uncle (informal)
entamer|v||2387|1|to start / to begin|0
buisson|m||2388
marteau|m||2389||hammer
seau|m||2390||bucket
ruelle|f||257
excitant|a|excitante|1533||exciting
aligner|v||542|1|to align
revivre|v||92|3
dragon|m||2136
désagréable|a|=|1211||unpleasant
tousser|v||2391|1|to cough|-
brute|f||2073
innocence|f||1325
sincèrement|d||1885||sincerely
chirurgien|m||2392||surgeon
concernant|g||2393||concerning / about
assumer|v||2394|1|to take responsibility for|0
création|f||736||creation
convoquer|v||2395|1|to summon / to call in|0
album|m||2396||album
reproche|m||449||criticism / reproach
abriter|v||2397|1
foudre|x||2398
corriger|v||2399|1|to fix / to correct
gang|m||2400
historique|a|=|2401||historical / historic
délai|m||2402||deadline / time frame
ressusciter|v||2403|1
site|m||2404||website
cachette|f||337
honteux|a|honteuse|609
patate|f||2405||potato / spud
alerte|f||2406||alert / warning
vocation|f||2407
modifier|v||2408|1|to modify
pognon|m||2409||dough / cash (informal)
original|a|originale|1344||original
barrière|f||2410||barrier / gate
bec|m||2411
appart|m||684||flat / apartment (informal)
absorber|v||2412|1|to absorb|0
dégoût|m||686
patrouille|f||2413
baignoire|f||1423||bathtub
venue|f||47||coming / arrival
tigre|m||2414
remarquable|a|=|597||remarkable
sympathie|f||2171||liking / sympathy
expédier|v||2415|1|to send / to dispatch|0
psy|x||2416||therapist (informal)
bisou|m||2417||kiss
sirène|f||2418
aigu|a|aiguë|2419
tailleur|m||827||tailor / women's suit
adapter|v||2420|1|to adapt|0
baleine|f||2421
abbé|m||2422
dérober|v||2423|1
dégoûtant|a|dégoûtante|686||disgusting
tolérer|v||2424|1é|to tolerate|0
assistance|f||1188||help / audience
dessert|m||2425||dessert
probable|a|=|2426||likely / probable
obus|m||2427
résonner|v||709|1
défier|v||2428|1|to challenge|0
boiter|v||582|1
couvert|m||437||cutlery / place setting
accusé|m||1033
centimètre|m||2429||centimetre
succéder|v||2430|1é
basculer|v||2431|1|to switch / to tip over|-
abandonné|a|abandonnée|526
figer|v||2432|1
aîné|m||2433||eldest child / elder brother
transparent|a|transparente|2434||transparent
foire|f||2435||fair
disperser|v||2436|1
change|m||203||exchange (money)
vivement|d||2437||I can't wait for / strongly
japonais|a|japonaise|2438||Japanese
crépuscule|m||2439
anéantir|v||2440|2
micro|m||2441||microphone
analyser|v||1906|1|to analyse
amateur|x||2442||amateur / enthusiast
démissionner|v||2443|1|to resign
mâle|m||2444
admiration|f||1143||admiration
border|v||1883|1
déboucher|v||429|1|to unblock / to uncork|0
actuellement|d||2445||currently (NOT "actually")
indispensable|a|=|2446||essential
s'évader|v||2447|1
ruse|f||2448
offenser|v||2449|1
cerf|m||2450
balai|m||2451
tambour|m||2452
camionnette|f||929||van
gronder|v||2453|1|to scold|0
ronde|f||2454
portail|m||2455||gate / portal
ressource|f||1061||resource
fraîcheur|f||2456||freshness / coolness
chœur|m||2457
quantité|f||2228||quantity
ruban|m||2458||ribbon
selle|f||2459
trafic|m||2460||traffic
volume|m||2461||volume
atroce|a|=|2462
facteur|m||2002||postman / factor
dégât|m||2463||damage
paume|f||2464
caporal|m||2465
exposition|f||262||exhibition
réussite|f||485||success
mûr|a|mûre|2466||ripe / mature
petit-fils|m||2467||grandson
spirituel|a|spirituelle|2468
dépôt|m||2469||deposit / warehouse
serrure|f||2470||lock
attentat|m||2471
disponible|a|=|2221||available
querelle|f||2472
munition|f||2473
bourgeois|m||2474
recette|f||2475||recipe / revenue
affiche|f||2476||poster
fermeture|f||302||closing / closure
do|m||2477
coupé|a|coupée|422||cut
exclure|v||2478|3|to exclude / to rule out|0
domicile|m||2479||home (address)
soigneusement|d||2480||carefully
cicatrice|f||2481
glacer|v||749|1
indépendance|f||974||independence
malédiction|f||2482
graver|v||491|1
gage|m||2483
fontaine|f||2484||fountain
fringue|f||2485
toast|m||2486||toast
sapin|m||2487||fir tree / Christmas tree
cristal|m||2488
espérance|f||281
banlieue|f||2489||suburbs
intense|a|=|2490||intense
litre|m||2491||litre
retarder|v||581|1|to delay|0
ardeur|f||2492
engin|m||2493
mousse|f||2494||foam / mousse
terriblement|d||2495||terribly
fidélité|f||1521||loyalty
audience|f||2496||audience / hearing
tsar|m||2497
obligation|f||615||obligation
promotion|f||2498||promotion / special offer
noix|f||2499||walnut / nut
allusion|f||1549||allusion / hint
ruisseau|m||2500
domestique|a|=|2501||domestic / household
dix-huit|g||2502||18
maillot|m||2503||jersey / swimsuit
mis|a|=|2504
sous-sol|m||2505||basement
pouls|m||2506
mâchoire|f||757
grimace|f||2507||grimace / funny face
privilège|m||2508||privilege
anonyme|a|=|2509||anonymous
rédiger|v||2510|1|to write / to draft
renforcer|v||2511|1|to strengthen|0
merder|v||2512|1
tablier|m||338||apron
précédent|a|précédente|1298||previous
basket|f||2513||trainer / sneaker / basketball
blouson|m||2359||jacket
impôt|m||2514||tax
botter|v||2515|1
négliger|v||2516|1|to neglect|0
frisson|m||2517
maquiller|v||2518|1|to put make-up on|0
hanter|v||2519|1
monstrueux|a|monstrueuse|2520
haleine|f||2521
lisse|a|=|2522||smooth
syndicat|m||2523||trade union
lasser|v||2524|1
brusque|a|=|1261||abrupt / sudden
marée|f||2525||tide
habillé|a|habillée|881||dressed
ardent|a|ardente|2526
dentiste|x||647||dentist
technologie|f||2527||technology
clarté|f||474||clarity / brightness
coudre|v||1723|3|to sew|0
infiniment|d||1637||infinitely
nain|m||2528
tournage|m||274||filming / shoot
paroi|f||2529
défaite|f||15||defeat
aura|f||2530
spectateur|m||2531
procédure|f||2122||procedure
terroriste|x||2532
longer|v||287|1
février|m||2533||February
hisser|v||2534|1
biscuit|m||2535||biscuit / cookie
bouffe|f||1192||food (slang)
carré|m||2536||square
poursuite|f||2537
adolescent|m||2538||teenager (ado)
hostile|a|=|2539
régulièrement|d||2019||regularly
saoul|a|saoule|2540
routine|f||331||routine
rupture|f||2541||break-up / break
objection|f||796
bouclier|m||1681
industrie|f||2542||industry
larguer|v||1096|1
classer|v||656|1|to file / to rank|0
horloge|f||2543||clock
vulgaire|a|=|2544||vulgar
nouer|v||2545|1
bracelet|m||2546||bracelet
réalisateur|m||863
héritage|m||2547||inheritance / heritage
se réfugier|v||2548|1
soi-même|g||2549||oneself
tourmenter|v||2085|1
débat|m||340||debate
détour|m||300||detour
tarte|f||2550||tart / pie
crochet|m||2551
largement|d||1096||widely / easily
cran|m||2552
convoi|m||2553
hériter|v||2547|1|to inherit|de
conducteur|m||403||driver
compromettre|v||2554|3
révolte|f||1410
indifférent|a|indifférente|507||indifferent
irriter|v||2555|1|to irritate|0
casino|m||2556
menu|m||2557||set menu
désespéré|a|désespérée|281||desperate
argument|m||2558||argument / point
lecteur|m||248||reader / player
relire|v||248|3|to reread / to proofread|0
confusion|f||447||confusion
subtil|a|subtile|2559||subtle
livraison|f||304||delivery
pompier|m||1567||firefighter
malaise|m||1219||faintness / unease
ambiance|f||2114||atmosphere / mood
commercial|a|commerciale|1751||commercial
insulte|f||2560||insult
diviser|v||2561|1|to divide
détenir|v||101|3|to hold / to own|0
sublime|a|=|2562||sublime
golf|m||2563||golf
déesse|f||2564
contraindre|v||2565|3
précision|f||510||accuracy / detail
coiffure|f||1991||hairstyle
expédition|f||2415||dispatch / expedition
grenade|f||2351
visiblement|d||35||clearly / visibly
punition|f||1301||punishment
phase|f||2566||phase
sieur|m||2567
graine|f||1863||seed
excès|m||2568||excess
décorer|v||1935|1|to decorate|0
économique|a|=|1962||economic / economical
borne|f||2569||terminal / charging point
naïf|a|naïve|2570||naive
pull|m||2571||jumper / sweater
brisé|a|brisée|924
confession|f||2310
établissement|m||1288||establishment / institution
invention|f||905||invention
office|m||864||office / bureau
décidément|d||325||really / definitely
rajouter|v||624|1|to add (more)|0
carrément|d||2572||totally / absolutely
gâter|v||2573|1|to spoil|0
frangin|m||2574||brother (informal)
tennis|m||2575||tennis
effectuer|v||459|1|to carry out|0
élire|v||248|3|to elect|0
achat|m||2576||purchase
missile|m||2577
caché|a|cachée|337||hidden
psychiatre|x||2578
tremblement|m||988
logement|m||2579||housing / accommodation
circulation|f||2006||traffic
attarder|v||2580|1|to linger / to delay
murmure|m||2581
vote|m||2582||vote
attribuer|v||2583|1|to assign / to award|0
graisse|f||2584||fat / grease
délit|m||2585
pavillon|m||2586
colonie|f||658
grossir|v||251|2|to put on weight / to grow
baptiser|v||2587|1
mannequin|x||2588
prophète|m||2589
enchaîner|v||2590|1|to follow on with / to link|0
plaider|v||2591|1
néant|m||2592
interdit|a|interdite|21||forbidden
bac|m||2593||baccalaureate / tub
inattendu|a|inattendue|79||unexpected
détresse|f||2594
çà|d||2595
émettre|v||89|3
délirer|v||2596|1
brosse|f||2597||brush
slip|m||2598||underpants / briefs
majorité|f||2296||majority
représentation|f||412||performance / representation
institution|f||2226||institution
pelle|f||2599
cognac|m||2600
caprice|m||2601||whim / tantrum
timbre|m||2602||stamp
fiche|f||726||form / card / sheet
baser|v||2603|1|to base|0
cerner|v||2604|1
enfantin|a|enfantine|119
contrarier|v||2605|1|to upset / to annoy|0
édition|f||2606||edition / publishing
passant|m||2607||passer-by
massif|a|massive|1293
fourrure|f||2113
profession|f||655||profession
progresser|v||1802|1|to make progress
émerger|v||2608|1
phénomène|m||2609||phenomenon
agressif|a|agressive|2610||aggressive
écrit|m||230||written document
mou|a|=|2611||soft (texture)
mérite|m||2612||merit
football|m||2613
afficher|v||2476|1|to display / to put up|0
ère|f||2614
champignon|m||765||mushroom
héritier|m||2547
business|m||2615||business
association|f||2106||association / charity
abandon|m||2616||giving up / abandonment
ivrogne|x||2617
certificat|m||2618||certificate
taureau|m||2619
redoutable|a|=|370
saute|f||494
briquet|m||1965||lighter
surprenant|a|surprenante|2620||surprising
go|m||2621
grogner|v||2622|1
sonnette|f||709||doorbell
pin|m||2623
boy|m||2624
équipement|m||588||equipment
quête|f||2625
orner|v||2626|1
brouiller|v||1212|1|to blur / to scramble|0
vital|a|vitale|92||vital
aimé|a|aimée|2627
ironie|f||2628||irony
fouet|m||2629
aboutir|v||2630|2|to lead to / to succeed|à
tentation|f||101||temptation
insensé|a|insensée|1438
refuge|m||2548
maquillage|m||2518||make-up
entasser|v||2631|1
are|m||2632
bonnet|m||2633
séparation|f||710||separation
fraise|f||831||strawberry
tranche|f||2184||slice / bracket
interne|a|=|967||internal
sanglot|m||260
nucléaire|a|=|2634
rail|m||2635||rail
européen|a|européenne|2636||European
banquette|f||843
manifestation|f||1990
palier|m||2637||landing / level / stage
postal|a|postale|668||postal
mitrailleur|m||2638
immobiliser|v||1181|1
photographier|v||2022|1|to photograph|0
malentendu|m||79||misunderstanding
brûlé|a|brûlée|556||burnt
hypothèse|f||2639||hypothesis / assumption
quatorze|g||2640||14
disparu|a|disparue|2001||missing / disappeared
révélation|f||1175||revelation
stopper|v||2641|1|to stop|0
trinquer|v||2642|1|to clink glasses|à
réplique|f||166||reply / line (in a play)
municipal|a|municipale|2643||municipal
travailleur|a|travailleuse|195||hard-working
faculté|f||2644
corne|f||2645
survivant|m||92
rasoir|m||2646||razor
enregistrement|m||1535||recording / registration
louper|v||2647|1|to miss (informal)|0
casse|x||2648
piqûre|f||953||injection / sting
complicité|f||2280
cultiver|v||2649|1|to grow / to cultivate|0
buffet|m||2650||buffet / sideboard
hache|f||2651
index|m||2652
honorable|a|=|1913
artillerie|f||2653
ambassade|f||1916
caserne|f||2654
sentimental|a|sentimentale|136
traité|m||630
miette|f||2655||crumb
fossé|m||2656
afin que|g||2657||so that
renifler|v||2658|1
interrogatoire|m||2659
tempe|f||1732
actif|a|active|2660||active
volé|a|volée|2661||stolen
uni|a|unie|2662||united / plain (colour)
barreau|m||2663
treize|g||2664||13
marine|a|=|421
doué|a|douée|2665||gifted / talented
initiative|f||2666||initiative
charrette|f||2307
sieste|f||2667||nap
spécialement|d||811||specially / especially
hâter|v||2668|1
autobus|m||2669||bus
veau|m||2670||veal / calf
moulin|m||2671
oxygène|m||2672||oxygen
frein|m||2673||brake
triompher|v||2217|1
souple|a|=|2674||flexible / supple
record|m||2675||record
multiplier|v||2676|1|to multiply|0
sonore|a|=|2677||sound (related to) / loud
clan|m||2678
énormément|d||787||enormously / a lot
ampoule|f||2679||light bulb / blister
flipper|v||2680|1|to freak out (informal)|-
parisien|a|parisienne|2681||Parisian
bassin|m||2682||pool / pelvis
clouer|v||2683|1
roche|f||1706||rock
innombrable|a|=|993
enfouir|v||2684|2
ressort|m||110||spring (metal)
poignarder|v||1309|1
bond|m||2685
supplémentaire|a|=|1050||additional / extra
kidnapper|v||2686|1
chaos|m||2687||chaos
coca|m||2688||Coke
embaucher|v||2689|1|to hire
foirer|v||2435|1|to mess up (informal)|0
violet|a|violette|1083||purple
pyjama|m||2690||pyjamas
périr|v||2691|2
vigne|f||2692||vine
piétiner|v||2693|1
évoluer|v||2694|1|to evolve / to change
vingt-cinq|g||2695||twenty-five
baie|f||2696||bay / berry
hélicoptère|m||2697||helicopter
citron|m||2698||lemon
agression|f||2610||assault / aggression
sabot|m||2699
chameau|m||2700
magicien|m||2701
maladroit|a|maladroite|2702||clumsy
crête|f||2703
inscription|f||2704||registration / enrolment
pape|m||2705
obséder|v||2706|1é
nièce|f||2707||niece
activer|v||1512|1|to activate / to speed up|0
ficelle|f||2708||string
divan|m||2709
servant|m||243
majeur|a|majeure|2296||major
quatrième|a|=|2710||fourth
inférieur|a|inférieure|2711||lower / inferior
maternel|a|maternelle|121||maternal
bourreau|m||1710
fiancer|v||1145|1
implorer|v||2712|1
climat|m||2713||climate
tombeau|m||187
nappe|f||2714||tablecloth
frôler|v||2715|1
économiser|v||1962|1|to save (money)
coucou|m||2716
gêne|f||2717||embarrassment / discomfort
pince|f||2267||pliers / clip
producteur|m||946||producer
détenu|m||101
teint|m||2718
répugnant|a|répugnante|2719
sanglant|a|sanglante|260
glorieux|a|glorieuse|2720
ménager|v||1432|1|to spare / to handle carefully|0
encombrer|v||2721|1|to clutter|0
manivelle|f||2722
chêne|m||2723
vibrer|v||2724|1|to vibrate|-
crapaud|m||2725
coupure|f||422||cut / power cut
destination|f||920||destination
célibataire|a|=|2726||single
décharger|v||587|1|to unload / to discharge|0
antenne|f||2727||aerial / antenna
bulle|f||2728||bubble
permanent|a|permanente|2729||permanent
étoffe|f||2730
provision|f||2731||supplies / shopping
s'agenouiller|v||2732|1
durée|f||2733||length / duration
indépendant|a|=|974||independent / freelance
ricaner|v||2734|1
explorer|v||2735|1|to explore|0
bistrot|m||2736||bistro / café
inspiration|f||1389||inspiration
cirer|v||2737|1
jambon|m||438||ham
flou|a|floue|2738||blurred / vague
refléter|v||1921|1é|to reflect|0
entrevoir|v||35|3
guise|f||2739
rouiller|v||2740|1
baver|v||2741|1
crisper|v||2742|1
fourmi|f||2743
bienvenu|m||2076
soi-disant|a|=|2744||so-called
funèbre|a|=|2745
contourner|v||274|1|to get around / to bypass|0
député|m||2746||member of parliament
gentillesse|f||413||kindness
inconscient|a|inconsciente|939||unconscious / reckless
fouetter|v||2629|1
substance|f||2747
généralement|d||409||generally
feindre|v||2748|3
financier|a|financière|2749||financial
menotte|f||2750
illuminer|v||2751|1
bidon|m||2752||can / fake (informal)
cuit|a|cuite|2753||cooked
vouer|v||43|1
outre|f||2754||besides / in addition to
parcours|m||2755||route / journey
étonnement|m||760
accumuler|v||2756|1|to accumulate|0
perfection|f||2757||perfection
impérial|a|impériale|2758
monument|m||2759||monument
planer|v||1017|1
zoo|m||2760||zoo
remise|f||89||discount / handing over
piloter|v||2761|1|to steer / to pilot|0
levé|a|levée|286||up / raised
gravité|f||491||seriousness / gravity
manipuler|v||2762|1|to handle / to manipulate|0
diminuer|v||2763|1|to decrease
interpréter|v||2764|1é|to interpret|0
flanquer|v||2765|1
épouvantable|a|=|2766||dreadful
constamment|d||2767||constantly
trajet|m||2768||journey / commute
repenser|v||70|1|to rethink / to think again|à
gravement|d||491||seriously
refiler|v||611|1|to pass on (informal)|0
pan|m||2769
pleur|m||365
gentleman|m||2770
brandir|v||2771|2
cinglé|m||2168
état-major|m||2772||management team / staff (military)
autel|m||2773
abîme|m||2060
pharmacie|f||2774||pharmacy
chômage|m||2775||unemployment
décès|m||2776||death
oublié|a|oubliée|180||forgotten
droguer|v||1097|1
forteresse|f||2777
femelle|f||2778
favori|a|favorite|1306||favourite
coma|m||2779
décharge|f||587
encaisser|v||2780|1|to cash / to take (a blow)|0
ras|a|rase|2781
casserole|f||2782||saucepan
gênant|a|gênante|2783||embarrassing / annoying
odieux|a|odieuse|2784
affoler|v||2785|1
polonais|a|polonaise|2786||Polish
falaise|f||2787||cliff
emménager|v||2788|1|to move in
farce|f||2789
diffuser|v||2790|1|to broadcast / to circulate|0
exploit|m||1105||feat / achievement
rampe|f||2347||handrail / ramp
flûte|f||2791
fédéral|a|fédérale|2792
jeton|m||2793||token
accabler|v||2794|1
inquiétant|a|inquiétante|394||worrying
après-demain|d||2795||the day after tomorrow
rouvrir|v||176|3|to reopen|0
altesse|f||2796
thèse|f||2797
agresser|v||2610|1|to assault|0
voire|d||2798||or even
bénédiction|f||2799
ciseau|m||2800||scissors / chisel
harceler|v||2801|1è|to harass / to pester|0
délice|m||1476||delight
supermarché|m||209||supermarket
observation|f||844||observation / remark
haricot|m||2802||bean
ride|f||2803||wrinkle
rancune|f||2804||grudge
tripe|f||2805
bombarder|v||956|1
extrémité|f||1794||end / tip
caravane|f||2806||caravan
haie|f||2807||hedge
gaieté|f||2808
dentelle|f||2809
isolé|a|isolée|2115||isolated
inévitable|a|=|625||inevitable
manie|f||603||habit / quirk
identique|a|=|1371||identical
sonnerie|f||2810||ringtone / bell
fâché|a|fâchée|1203||angry / cross
narine|f||2811||nostril
malle|f||2812
fusiller|v||1001|1
étendue|f||79
ronfler|v||2813|1|to snore|-
testament|m||2814
pavé|m||2815||cobblestone
foin|m||2816
souligner|v||2817|1|to underline / to stress|0
multiple|a|=|2676||multiple
gorgée|f||1056||sip
banane|f||2818||banana
cocktail|m||2819||cocktail
liquider|v||1987|1
défilé|m||611||parade / fashion show
rôder|v||2820|1
parapluie|m||2821||umbrella
redonner|v||83|1|to give back / to give again|0
circuit|m||2822||circuit / tour
clandestin|a|clandestine|2823
dévoiler|v||1379|1|to unveil / to reveal|0
philosophe|x||2269
intimider|v||2824|1
considération|f||940||consideration
revers|m||2825||setback / backhand
chevelure|f||400
bousiller|v||2826|1|to wreck (informal)|0
requin|m||2625||shark
artistique|a|=|2827||artistic
discrètement|d||1862||discreetly
pâté|m||2828||pâté
frémir|v||2829|2
arrangement|m||571||arrangement
satellite|m||2830||satellite
chiffon|m||1478||cloth / rag
exploiter|v||1105|1|to make use of / to exploit|0
sabre|m||2831
refroidir|v||463|2|to cool down|0
survie|f||92
élégance|f||2190||elegance
culpabilité|f||2832||guilt
effleurer|v||2833|1
poignard|m||1309
spécialité|f||811||speciality
reportage|m||185||news report
extraire|v||2834|3|to extract|0
fantaisie|f||2835||imagination / whim
réflexe|m||557||reflex
priorité|f||2836||priority
bouffée|f||1192
agrandir|v||2837|2|to enlarge / to expand|0
éclaircir|v||2838|2|to clarify / to lighten|0
empirer|v||2839|1|to get worse|-
évolution|f||2694||development / evolution
polir|v||2840|2
rouleau|m||636||roll
faciliter|v||450|1|to make easier|0
fermier|m||302
soûl|a|soûle|2841
accéder|v||2842|1é|to access / to reach|à
coussin|m||714||cushion
combattant|m||340
engloutir|v||2843|2
étiquette|f||2844||label
registre|m||1535||register
intuition|f||2845||intuition
souhait|m||675||wish
loyal|a|loyale|2846
gaspiller|v||2847|1|to waste|0
tordu|a|tordue|1902||twisted
honnêtement|d||2848||honestly
localiser|v||328|1|to locate|0
forger|v||2849|1
authentique|a|=|2850||authentic
académie|f||2851
griffe|f||2852
insinuer|v||2853|1|to insinuate|0
cafard|m||2854||cockroach / the blues
souriant|a|souriante|343||smiling / cheerful
fusée|f||2855
pou|m||2856
alibi|m||2857||alibi
clope|f||2858||cigarette (informal)
budget|m||2859||budget
parquet|m||2860||wooden floor
poire|f||2861||pear
intriguer|v||2862|1
soulagement|m||1696||relief
poster|v||668|1|to post|0
confiture|f||447||jam
fascinant|a|fascinante|2235||fascinating
loisir|m||2863||hobby / leisure
évasion|f||2864
dépression|f||412||depression
capter|v||2865|1|to pick up / to get (signal)|0
mark|m||2866
payé|a|payée|2867||paid
évêque|m||2868
prescrire|v||2869|3|to prescribe|0
pois|m||2870||pea / polka dot
vainqueur|m||1546||winner
team|m||2871
fosse|f||2872
susciter|v||2873|1|to arouse / to give rise to|0
peignoir|m||2874||dressing gown
pathétique|a|=|2875||pathetic
mineur|a|mineure|2876||minor
choisi|a|choisie|406
baisse|f||527||fall (en baisse = falling)
téléphonique|a|=|448||telephone (related to)
sous-marin|m||421
destinée|f||920
gigantesque|a|=|2877||gigantic
agitation|f||1257
antique|a|=|2878
bénéfice|m||2879||profit / benefit
déception|f||1452||disappointment
revêtir|v||789|3
paralyser|v||2880|1|to paralyse|0
farine|f||2881||flour
ciment|m||2882||cement
strict|a|stricte|2883||strict
exquis|a|exquise|2884
voûte|f||2885
remporter|v||2886|1|to win / to take away|0
frappe|f||402||typing / strike
flaque|f||2887
bombardement|m||956
récolter|v||2888|1|to harvest / to collect|0
politesse|f||1048||politeness
habile|a|=|881||skilful
confidence|f||2889
cathédrale|f||2890
sombrer|v||2891|1
perruque|f||2892
convertir|v||2893|2|to convert|0
éditeur|m||2606||publisher / editor
continent|m||424||continent
harmonie|f||2894||harmony
ignorance|f||445||ignorance
ralenti|m||1826||slow motion
étang|m||2895||pond
hangar|m||2896||shed / warehouse
patienter|v||1078|1|to wait|-
retentir|v||2897|2
têtu|a|têtue|133||stubborn
obligé|a|obligée|615||obliged
robinet|m||2898||tap
résumer|v||2899|1|to summarise|0
sursauter|v||494|1
scrupule|m||2900
tabasser|v||2901|1
dicter|v||2482|1|to dictate|0
avertissement|m||1366||warning
discrétion|f||2902||discretion
récolte|f||807||harvest
pudeur|f||2903
hésitation|f||915||hesitation
légion|f||2904
péril|m||2905
poêle|f||2906||frying pan
thérapie|f||2907||therapy
dessein|m||2908
fusillade|f||1001
songe|m||1035
soixante|g||2909||60
pointu|a|pointue|280||pointed / sharp
parrain|m||2910
prudence|f||1374||caution / care
brin|m||2911
imaginaire|a|=|327||imaginary
orteil|m||2912||toe
tacher|v||1280|1|to stain|0
naviguer|v||2913|1|to browse / to sail|-
assassinat|m||2914
réconcilier|v||2915|1|to reconcile|0
bille|f||2916||marble / ball
grenouille|f||2917||frog
gifler|v||2918|1|to slap|0
hurlement|m||1013
obsession|f||2919||obsession
condamné|m||1120
officiellement|d||2920||officially
critiquer|v||2921|1|to criticise|0
messager|m||2922
valable|a|=|315||valid
récompenser|v||2129|1|to reward|0
contenu|m||101||content / contents
référence|f||2923||reference
petit-déjeuner|m||2924||breakfast
proclamer|v||2925|1
inspecter|v||950|1|to inspect|0
battement|m||340
métallique|a|=|1720||metallic
symptôme|m||2926||symptom
au-dessous|d||2927||below
semelle|f||2928||sole (shoe)
tatouage|m||2929||tattoo
baguette|f||1520||baguette
commencement|m||178
corvée|f||2930||chore
bijou|m||2931||jewel / piece of jewellery
raisin|m||184||grape
mule|f||2932
audace|f||2933||boldness
dramatique|a|=|1774||dramatic / terrible
lard|m||2934
vanité|f||2935
bouillir|v||2936|3|to boil
humiliation|f||2212
bouchon|m||429||traffic jam / cork / cap
définir|v||153|2|to define|0
attentivement|d||2937||carefully / attentively
leader|m||2938||leader
crabe|m||2939||crab
entrepôt|m||2940||warehouse
miser|v||1540|1|to bet / to count (on)
ébranler|v||2941|1
locataire|x||2942||tenant
rafraîchir|v||2943|2|to refresh / to cool|0
correctement|d||2178||correctly / properly
contribuer|v||2944|1|to contribute|à
épingle|f||2945||pin
ignoble|a|=|2946
orbite|f||2947
traditionnel|a|traditionnelle|2948||traditional
étonné|a|étonnée|760||surprised
dealer|m||2949
chanceux|a|chanceuse|249||lucky
dépouiller|v||2950|1
éponge|f||2951||sponge
abeille|f||2952||bee
accourir|v||254|3b
pénombre|f||2953
perturber|v||2954|1|to disrupt|0
confort|m||2320||comfort
chargé|a|chargée|587||loaded / busy
gagnant|m||272||winner
inhabituel|a|inhabituelle|505||unusual
indigne|a|=|1507
souiller|v||2955|1
féroce|a|=|2956||fierce
architecte|x||2957||architect
compassion|f||2958
flacon|m||2959||small bottle
barbier|m||1391
contrairement|d||2960||unlike / contrary
passionner|v||2961|1|to fascinate|0
satisfait|a|satisfaite|2962||satisfied
complot|m||602
tige|f||2963||stem / rod
croûte|f||2964||crust
paye|f||2965||pay / wages
damer|v||2966|1
pacte|m||2967
torche|f||2968
quitte|a|=|253||even / quits
incertain|a|incertaine|492||uncertain
option|f||2969||option
judiciaire|a|=|2970
processus|m||2971||process
décoration|f||1935||decoration
tâter|v||2972|1
égorger|v||2973|1
inonder|v||2974|1|to flood|0
chialer|v||2975|1|to cry (informal)|-
dissiper|v||2976|1
gangster|m||2977
débuter|v||508|1|to start / to begin
oie|f||2978
règne|m||1445
morgue|f||2979
aveugler|v||1227|1
béton|m||2980||concrete
élargir|v||1096|2|to widen / to broaden|0
raisonner|v||184|1
flinguer|v||1312|1
république|f||2981||republic
pelouse|f||2982||lawn
questionner|v||2983|1
bruyant|a|bruyante|2984||noisy
billard|m||2985
latin|m||2986
rite|m||2987
archive|f||2988||archive
nostalgie|f||2989||nostalgia
scolaire|a|=|2990||school (related to)
square|m||2991||small public garden
renaître|v||102|3
intellectuel|a|intellectuelle|2992||intellectual
luisant|a|luisante|2993
recours|m||254||recourse / appeal
traînée|f||268
renouveler|v||2994|12a|to renew|0
épaisseur|f||1328||thickness
freiner|v||2673|1|to brake / to slow down|0
fondation|f||1715||foundation
cérébral|a|cérébrale|2995
peupler|v||546|1
solennel|a|solennelle|2996
concentration|f||1348||concentration
boxe|f||2997||boxing
claque|f||1367||slap
conquête|f||2998
empoigner|v||2999|1
redire|v||21|3|to say again|0
constant|a|constante|3000||constant
clos|a|close|3001
signification|f||566||meaning
amertume|f||3002
peiner|v||273|1
trompette|f||472||trumpet
salive|f||3003||saliva
buste|m||3004
manuscrit|m||3005
endurer|v||3006|1
convenable|a|=|47||suitable / decent
opportunité|f||3007||opportunity
encadrer|v||1780|1|to supervise / to mentor
stratégie|f||3008||strategy
migraine|f||3009||migraine
autopsie|f||3010
tracasser|v||3011|1|to worry / to bother|0
ya|m||3012
potion|f||3013
incompréhensible|a|=|3014||incomprehensible
convention|f||47||agreement / convention
torse|m||3015||chest
démonstration|f||3016||demonstration / demo
rivage|m||3017
mafia|f||3018
culot|m||1692||nerve / cheek (informal)
invoquer|v||3019|1
mécanique|a|=|3020||mechanical
renier|v||1670|1
expulser|v||3021|1
bouc|m||3022
brutalement|d||2073
by|m||3023
provisoire|a|=|2731||temporary / provisional
audition|f||2496||hearing / audition
enrichir|v||3024|2|to enrich|0
pureté|f||3025
terrifiant|a|terrifiante|3026||terrifying
berceau|m||3027
épave|f||3028
résidence|f||3029||residence
estime|f||1581||esteem / respect
description|f||3030||description
transfert|m||3031||transfer
cliché|m||3032||cliché / snapshot
chirurgie|f||2392||surgery
dévisager|v||3033|1
addition|f||3034||bill (restaurant)
s'acharner|v||3035|1|to keep at it / to persist
garantie|f||1971||guarantee / warranty
s'accroupir|v||3036|2|to squat down|-
caoutchouc|m||3037||rubber
condoléance|f||3038||condolences
arc|m||3039
foulard|m||976||scarf
abaisser|v||3040|1|to lower|0
comté|m||1198
manier|v||603|1
donné|a|donnée|3041
tiers|m||3042||third (fraction)
séduisant|a|séduisante|2020||attractive
barman|m||3043||barman / bartender
bosse|f||3044||bump / dent
embarrasser|v||3045|1|to embarrass|0
balance|f||1042||scales
ver|m||3046||worm
trousse|f||3047||pencil case / kit
exigence|f||1154||requirement
galer|m||1877
cruauté|f||3048
rabbin|m||3049
bail|m||3050||lease
régaler|v||3051|1|to treat (to a good meal)|0
tourment|m||2085
capital|a|capitale|2083||capital / crucial
infliger|v||3052|1
résigner|v||566|1
ail|m||3053||garlic
compartiment|m||3054||compartment
gilet|m||3055||cardigan / waistcoat
impuissant|a|impuissante|25||powerless
nan|m||3056||nope (informal)
favorable|a|=|1306||favourable
toubib|m||3057||doctor (informal)
déçu|a|déçue|3058||disappointed
aboyer|v||3059|1|to bark|-
masculin|a|masculine|3060||masculine / male
révolutionnaire|a|=|1410||revolutionary
chimique|a|=|3061||chemical
manège|m||3062
physiquement|d||3063||physically
maudire|v||1414|3
poker|m||3064
transmission|f||3065||transmission
espionner|v||1750|1
exemplaire|m||578||copy
écolier|m||358||schoolchild
calendrier|m||3066||calendar / schedule
pacha|m||3067
précédemment|d||3068||previously
consommer|v||3069|1|to consume / to use|0
cire|f||3070||wax
cuillère|f||3071||spoon
infernal|a|infernale|3072||infernal / unbearable
écurie|f||3073
injustice|f||1020||injustice
ciné|m||3074||cinema (informal)
coopérer|v||845|1é|to cooperate
transpirer|v||3075|1|to sweat|-
taux|m||3076||rate
terrestre|a|=|1394
fichier|m||726||file
emplacement|m||3077||location / site
gémissement|m||2068
éblouir|v||3078|2
artificiel|a|artificielle|3079||artificial
horaire|m||3080||schedule / timetable
crêpe|f||3081||pancake
commode|a|=|3082||convenient / handy
clin|m||3083||wink
pétrin|m||3084
librement|d||442||freely
démontrer|v||235|1|to demonstrate / to prove|0
pourboire|m||3085||tip
chaussée|f||804||road surface
déposition|f||262
sifflet|m||1845||whistle
pansement|m||3086||plaster / bandage
virage|m||769||bend / turn
lessive|f||3087||laundry / washing powder
homicide|m||3088
complexe|a|=|3089||complex
pinceau|m||2267||paintbrush
éternellement|d||3090||eternally
déprimer|v||3091|1|to depress / to feel down|0
éclatant|a|éclatante|900
avérer|v||3092|1é|to turn out|0
rayer|v||3093|1y|to scratch / to cross out|0
planque|f||1924
couché|a|couchée|362||lying down / in bed
pépé|m||3094||grandpa
étagère|f||875||shelf
embrouiller|v||1212|1|to confuse / to muddle|0
plâtre|m||1501||plaster / cast
ballet|m||3095||ballet
bercer|v||3027|1
ruer|v||3096|1
bizarrement|d||562||strangely
minimum|m||3097||minimum
se repentir|v||3098|3
couvercle|m||3099||lid
scotch|m||3100||sticky tape
tournant|m||274||turning point
mallette|f||2812
installation|f||601||installation / facilities
blâmer|v||3101|1
aggraver|v||3102|1|to make worse|0
boxeur|m||3103
mœurs|f||3104
maths|f||3105||maths
colle|f||3106||glue
camper|v||3107|1|to camp|-
dix-sept|g||3108||17
stérile|a|=|3109
pressentiment|m||412
notaire|m||3110||notary
calmement|d||476||calmly
rangée|f||585||row
automobile|f||3111||car
simplicité|f||3112||simplicity
cavalerie|f||400
structure|f||3113||structure
exil|m||3114
sottise|f||3115
stable|a|=|295||stable
bétail|m||3116
dédier|v||3117|1|to dedicate|0
mourant|a|mourante|118
déchaîner|v||3118|1
colis|m||3119||parcel
engendrer|v||3120|1
consigne|f||3121||instruction / left-luggage office
allumé|a|allumée|752||on / lit
croisé|a|croisée|1144||crossed
brosser|v||2597|1|to brush|0
fourgon|m||3122
prédire|v||21|3|to predict|0
advenir|v||47|3e
fracas|m||3123
invasion|f||3124
considérable|a|=|940||considerable
catégorie|f||3125||category
énigme|f||3126||riddle / puzzle
puant|a|puante|3127
tremblant|a|tremblante|988
passionnant|a|passionnante|2961||exciting / fascinating
attendrir|v||3128|2
masquer|v||1393|1|to hide / to mask|0
alerter|v||3129|1|to alert|0
fourchette|f||3130||fork
clientèle|f||579||customers / clientele
couronner|v||1773|1
quarantaine|f||3131||about forty / quarantine
coco|x||3132
porteur|m||185
fantasme|m||3133
hôtesse|f||3134||hostess / receptionist
mendiant|m||3135
cru|a|crue|3136||raw
jumelle|f||3137
nettement|d||3138||clearly / much
gêné|a|gênée|3139||embarrassed
stupeur|f||3140
croissant|m||1144||croissant
développement|m||1874||development
prairie|f||3141
lover|v||3142|1
steak|m||3143||steak
méditer|v||3144|1|to meditate|-
étincelle|f||3145||spark
feuillage|m||862
automatique|a|=|3146||automatic
pécher|v||672|1é
caution|f||2036||deposit / guarantee
encercler|v||3147|1
poli|a|polie|3148||polite
autrui|g||3149||other people
brûlure|f||556||burn
enflammer|v||3150|1
cil|m||3151||eyelash
faufiler|v||3152|1
inspection|f||950||inspection
banquier|m||843||banker
dernièrement|d||182||lately / recently
disciple|x||2244
rançon|f||3153
notion|f||3154||notion / basic knowledge
caler|v||3155|1|to stall / to wedge / to fix (a date)|0
ci|d||3156
finance|f||2749||finance
souper|v||1336|1
amiral|m||3157
renard|m||3158||fox
chantage|m||414||blackmail
sitôt|d||3159||as soon as
élite|f||3160||elite
conséquent|a|conséquente|1689||consistent / substantial
look|m||3161||look / style
culte|m||1673
secondaire|a|=|504||secondary
biche|f||3162
réparation|f||397||repair
aigle|x||3163
occidental|a|occidentale|3164
squelette|m||3165||skeleton
peloton|m||3166
violemment|d||3167||violently
sportif|a|sportive|1541||sporty / athletic
épier|v||3168|1
injure|f||3169||insult
rhum|m||3170||rum
solaire|a|=|360||solar
suer|v||3171|1|to sweat|-
préférence|f||401||preference
copier|v||1783|1|to copy|0
funérailles|f||3172||funeral
jardinier|m||605||gardener
écureuil|m||3173||squirrel
suggestion|f||1522||suggestion
natal|a|natale|102||native / home (town)
frite|f||3174||chip / French fry
rendu|a|rendue|160
déchiffrer|v||3175|1|to decipher|0
artifice|m||3079
orphelin|m||3176
sensé|a|sensée|1438
licence|f||3177||bachelor's degree / licence
cortège|m||3178
bronze|m||3179
adjoint|m||3180||deputy / assistant
indigner|v||1507|1
conserve|f||1553||tinned food / canned food
mélancolie|f||3181
confidentiel|a|confidentielle|2889||confidential
touchant|a|touchante|289||touching
trêve|f||3182
girl|f||3183
universel|a|universelle|1170||universal
muraille|f||3184
roulant|a|roulante|636
bazar|m||3185||mess / shambles (informal)
rabattre|v||340|3
négociation|f||2145||negotiation
mélancolique|a|=|3181
rempart|m||3186
survenir|v||47|3e|to occur / to happen|-
égoïste|a|=|3187||selfish
spatial|a|spatiale|3188
acide|m||3189||acid / sour
radar|m||3190||radar / speed camera
gibier|m||3191
louche|a|=|3192||shady / suspicious
noblesse|f||1460
correspondance|f||1775||connection (train) / correspondence
correction|f||2178||correction
proprement|d||1796||properly / cleanly
singulier|a|singulière|3193
avancé|a|avancée|498||advanced
crocodile|m||3194||crocodile
marais|m||3195
rituel|m||3196||ritual
sur-le-champ|d||3197||right away
contaminer|v||3198|1
montant|m||232||amount
organisme|m||1055||organisation / body
présentation|f||412||presentation
décourager|v||3199|1|to discourage|0
composition|f||262||composition
longue|f||287
escorter|v||3200|1
affectueux|a|affectueuse|1970||affectionate
excessif|a|excessive|2568||excessive
châtiment|m||569
pétard|m||3201
escalader|v||3202|1
peigne|m||2874||comb
pauvreté|f||368||poverty
impasse|f||1195||dead end / deadlock
tombé|a|tombée|187
infection|f||3203||infection
amende|f||3204||fine
feuilleter|v||862|12a
case|f||3205||box (to tick) / compartment
savant|a|savante|33
monté|a|montée|232||set up / mounted
chevet|m||400
environnement|m||1063||environment
fragment|m||3206
mi|m||3207
primitif|a|primitive|2252
rencard|m||3208||date (informal)
peso|m||3209
pyramide|f||3210
gouverner|v||683|1|to govern|0
concession|f||3211||concession / dealership
sûreté|f||529||safety
gifle|f||2918||slap
naguère|d||3212
déchiré|a|déchirée|1324||torn
cm|m||3213||cm (centimetre)
ivresse|f||3214
collectif|a|collective|3215||collective
commerçant|m||1751||shopkeeper
gracieux|a|gracieuse|3216
peint|a|peinte|1176||painted
galaxie|f||3217
aspirine|f||2097||aspirin
permanence|f||2729||duty / on-call service
impeccable|a|=|3218||perfect / spotless
splendeur|f||3219
courber|v||3220|1
rebelle|x||3221
cape|f||3222
piller|v||3223|1
sensibilité|f||1438||sensitivity
irrésistible|a|=|3224||irresistible
commenter|v||3225|1|to comment on|0
gitan|m||3226
insignifiant|a|insignifiante|3227||insignificant
vaurien|m||3228
émouvant|a|émouvante|2046||moving
enlacer|v||3229|1
inoffensif|a|inoffensive|2449
épidémie|f||3230||epidemic
joint|m||3231||joint / seal
tripoter|v||2805|1
grincer|v||3232|1
marron|a|=|3233||brown (invariable)
compétition|f||310||competition
gratitude|f||1857||gratitude
explosif|m||1105
masser|v||3234|1
cadet|m||3235||younger brother / youngest
préfet|m||401
escroc|m||3236||crook
tué|a|tuée|3237
vulnérable|a|=|3238||vulnerable
crevette|f||3239||prawn / shrimp
escargot|m||3240||snail
resto|m||3241||restaurant (informal)
détecter|v||2004|1|to detect|0
fréquence|f||1763||frequency
apparent|a|apparente|1555||apparent
diabolique|a|=|3242
enlèvement|m||286
qualifier|v||1234|1|to describe / to qualify|0
attrape|f||619
faubourg|m||3243
hérétique|x||3244
socialiste|a|=|773||socialist
grotesque|a|=|3245
épine|f||3246
contrôleur|m||986||ticket inspector / controller
comparaison|f||1599||comparison
rex|m||3247
près de|g||3248||near
vieillesse|f||215||old age
écharpe|f||3249||scarf
comédien|m||1674||actor
jument|f||3250
t-shirt|m||3251||T-shirt
générosité|f||3252||generosity
infâme|a|=|3253
caverne|f||3254
infecter|v||3203|1|to infect|0
réservoir|m||1232||tank
financer|v||2749|1|to fund
râler|v||3255|1|to moan / to grumble|-
tabouret|m||3256||stool
sordide|a|=|3257
aviation|f||3258
compléter|v||602|1é|to complete|0
lézard|m||3259
subitement|d||3260
insolite|a|=|3261||unusual
vestiaire|m||1103||changing room / cloakroom
reconstituer|v||1756|1
stress|m||3262||stress
miséricorde|f||3263
fleurir|v||519|2
intervalle|m||3264||interval
applaudissement|m||2140||applause
prêcher|v||3265|1
enrouler|v||3266|1|to roll up|0
instruire|v||1656|3|to teach / to instruct|0
verdict|m||3267
fortement|d||2777||strongly
excitation|f||1533||excitement
psychologique|a|=|3268||psychological
élancer|v||3269|1
douteux|a|douteuse|370||doubtful
intégrer|v||3270|1é|to integrate / to onboard
agonie|f||3271
massage|m||3234||massage
frissonner|v||3272|1
jean|m||3273||jeans
cinquième|a|=|3274||fifth
navette|f||3275||shuttle
improviser|v||3276|1|to improvise|0
corbeille|f||3277||basket / recycle bin
éclairé|a|éclairée|474||lit / enlightened
nuance|f||3278||nuance / shade
bravo|m||3279||well done
soda|m||3280||fizzy drink / soda
résolu|a|résolue|937
cligner|v||3281|1
débris|m||3282
emprisonner|v||3283|1
fardeau|m||3284
notamment|d||3285||notably / in particular
jazz|m||3286||jazz
présumer|v||3287|1|to presume|0
dépense|f||70||expense / spending
juré|m||3288
épicerie|f||3289||grocery shop
s'obstiner|v||3290|1
effrayé|a|effrayée|1313
cote|f||3291||rating / popularity
perpétuel|a|perpétuelle|3292
inciter|v||1533|1|to encourage / to prompt|0
lenteur|f||833||slowness
blaguer|v||917|1|to joke|-
réconforter|v||2320|1|to comfort|0
flamber|v||3293|1
nausée|f||3294||nausea
consumer|v||3295|1
épanouir|v||3296|2|to blossom / to make fulfilled|0
karma|m||3297
anormal|a|anormale|3298||abnormal
flairer|v||3299|1
steppe|f||3300
navré|a|navrée|2303
courbe|f||3220||curve
poteau|m||3301||post
croyance|f||63||belief
média|m||3302||media
retrait|m||630||withdrawal
pousse|f||385||shoot (plant)
pilier|m||3303||pillar
vingtaine|f||3304||about twenty
relais|m||806||relay
exaspérer|v||3305|1é
sifflement|m||1845
attraction|f||192||attraction
entrailles|f||3306
psychiatrique|a|=|3307
mythe|m||3308||myth
pâtisserie|f||3309||cake shop / pastry
menaçant|a|menaçante|1003||threatening
loyauté|f||3310
décisif|a|décisive|325
ironique|a|=|2628||ironic
cycle|m||3311||cycle
coquille|f||3312||shell / typo
rebord|m||500||ledge / edge
hémorragie|f||3313
carotte|f||3314||carrot
palmier|m||3315
résolution|f||937||resolution
chaleureux|a|chaleureuse|635||warm / friendly
base-ball|m||3316
cendrier|m||3317||ashtray
parasite|m||3318
convaincu|a|convaincue|968||convinced
constitution|f||1756
touché|a|touchée|289||touched
cloison|f||3319||partition
croquer|v||3320|1|to crunch / to bite into|0
préparation|f||397||preparation
africain|a|africaine|3321||African
solde|m||3322||balance / sales
égout|m||3323
pic|m||3324
déshonorer|v||1913|1
comique|a|=|3325||comic / funny
fente|f||3326
lavabo|m||3327||washbasin
centrale|f||838||power station
impact|m||3328||impact
entraîneur|m||268||coach / trainer
reconstruire|v||858|3|to rebuild|0
communion|f||1186
grippe|f||3329||flu
dinde|f||3330||turkey
lis|m||3331
dortoir|m||3332||dormitory
condamnation|f||1120
blanchir|v||319|2
clôture|f||3333
rhume|m||3334||cold (illness)
terrifier|v||3335|1
surnom|m||1002||nickname
maquereau|m||3336||mackerel
éventuel|a|éventuelle|3337||possible / potential
tutoyer|v||3338|1|to use "tu" with|0
raté|m||3339
dérisoire|a|=|3340
typique|a|=|3341||typical
brise|f||924
chauve|a|=|3342||bald
projecteur|m||3343||projector / spotlight
moyenne|f||641||average
méfiance|f||1464||distrust
écarté|a|écartée|3344
chandelle|f||3345
bouchée|f||429||mouthful
intéressé|a|intéressée|574||interested
dépêche|f||672
sculpture|f||3346||sculpture
cygne|m||3347
embarras|m||3045||embarrassment
quasiment|d||3348||almost / practically
bien-aimé|m||3349
tourbillon|m||3350
égalité|f||1127||equality / tie
tank|m||3351
flash|m||3352||flash
pirate|m||3353
passionné|a|passionnée|2961||passionate
collaboration|f||3354||collaboration
rentrée|f||170||back to school / return to work
avide|a|=|3355
souterrain|a|souterraine|3356||underground
éteint|a|éteinte|3357||off / switched off
dirigeant|m||747||leader / executive
moquette|f||841||fitted carpet
sanguin|a|sanguine|3358
confronter|v||3359|1|to confront|0
humidité|f||1695||humidity / damp
avant-hier|d||3360||the day before yesterday
cordon|m||138
intrigue|f||2862
caleçon|m||3361||boxer shorts
littéraire|a|=|3362||literary
pellicule|f||3363
verrou|m||3364||bolt / lock
tasser|v||3365|1|to pack down|0
saouler|v||2540|1|to get on (someone's) nerves / to get drunk|0
forcé|a|forcée|324||forced
coque|f||3366||shell / phone case
matinal|a|matinale|236||morning (person) / early
lustre|m||3367
revenu|a|revenue|47
balade|f||1850||stroll / ride
porche|m||3368
formulaire|m||1956||form
réfugié|m||2548||refugee
abord|m||1981
craie|f||3369||chalk
pressentir|v||412|3
combine|f||240||trick / scheme
verrouiller|v||3370|1|to lock|0
sermon|m||1997
savourer|v||3371|1|to savour|0
carnaval|m||3372||carnival
contredire|v||21|3|to contradict|0
ais|m||3373
insensible|a|=|1438||insensitive
agripper|v||3374|1
cierge|m||3375
pieux|a|pieuse|3376
trébucher|v||3377|1|to trip / to stumble
équiper|v||588|1|to equip|0
infirmerie|f||1224||sick bay
saler|v||1627|1|to salt|0
étreindre|v||3378|3
émerveiller|v||815|1
rassurant|a|rassurante|535||reassuring
partisan|m||3379||supporter
lacet|m||3380||shoelace
vigueur|f||3381
lanterne|f||3382
oriental|a|orientale|3383
hostilité|f||2539||hostility
escorte|f||3384
incarner|v||3385|1
hallucination|f||3386
recul|m||922||perspective / decline
restaurer|v||1015|1|to restore|0
gerber|v||3387|1
susceptible|a|=|3388||touchy / likely (to)
mâcher|v||757|1|to chew|0
faillite|f||1124||bankruptcy
persister|v||3389|1|to persist|à
basque|a|=|3390
différemment|d||3391||differently
imprévisible|a|=|35||unpredictable
blues|m||3392
extraterrestre|x||1394||alien
sérénité|f||3393||serenity
influencer|v||3394|1|to influence|0
ferraille|f||3395
dessécher|v||755|1é
mijoter|v||3396|1|to simmer / to cook up|0
nettoyage|m||992||cleaning
étrangement|d||637||strangely
mobile|a|=|1181||mobile
culturel|a|culturelle|1673||cultural
opposition|f||1571||opposition
clocher|v||1684|1
abominable|a|=|3397
pitoyable|a|=|780
chatouiller|v||3398|1|to tickle|0
froc|m||3399
neutre|a|=|3400||neutral
manoir|m||3401
gérant|m||3402||manager
proximité|f||3403||closeness / proximity
tôle|f||3404
toux|f||3405||cough
formuler|v||1956|1|to word / to formulate|0
pesant|a|pesante|3406
douane|f||3407||customs
médiocre|a|=|3408||mediocre
traversée|f||515||crossing
démonter|v||232|1|to take apart|0
dorénavant|d||3409||from now on
vacarme|m||3410
machinalement|d||3411||mechanically / without thinking
détachement|m||1280
compréhension|f||3412||understanding
manuel|m||120||manual / textbook
gym|f||3413||gym / exercise
sentence|f||136
quasi|d||3348||almost
subit|a|subite|3260
esclavage|m||1364
bavard|a|bavarde|1979||talkative
melon|m||3414||melon
formalité|f||520||formality
duel|m||3415||duel
moule|x||2671||mussel / mould
recruter|v||3416|1|to recruit|0
apprenti|m||2230||apprentice
librairie|f||442||bookshop
mégot|m||3417
immobilité|f||1181
ému|a|émue|3418||moved / touched
obscène|a|=|3419
alimenter|v||3420|1|to feed / to supply|0
placé|a|placée|214
nonne|f||3421
réapparaître|v||312|3|to reappear|-
concept|m||3422||concept
détente|f||101||relaxation
futé|a|futée|3423
couture|f||759||sewing / seam
animé|a|animée|699||lively / animated
brebis|f||3424
matelot|m||3425
affaiblir|v||3426|2|to weaken|0
traduction|f||1848||translation
tyran|m||3427
mouette|f||3428||seagull
atterrissage|m||218||landing
pécheur|m||672
purifier|v||3429|1
distraction|f||1937||distraction / entertainment
fût|m||3430
pique|x||953
cure|f||3431||treatment / cure
hymne|m||3432||anthem
motel|m||3433||motel
littéralement|d||3434||literally
industriel|a|industrielle|2542||industrial
néanmoins|d||3435||nevertheless
calibre|m||3436
déplacement|m||214||business trip / movement
gravir|v||491|2
respectable|a|=|943||respectable
honnêteté|f||3437||honesty
grade|m||3438||rank
démission|f||89||resignation
coter|v||3439|1
rafale|f||3440
évaluer|v||3441|1|to assess / to evaluate|0
impitoyable|a|=|780
sauvetage|m||334||rescue
parade|f||1404
festival|m||3442||festival
vibration|f||2724||vibration
cartouche|f||3443||cartridge
atomique|a|=|3444
chargement|m||587||loading / load
paresseux|a|paresseuse|3445||lazy
sursaut|m||494
broder|v||3446|1
sentinelle|f||3447
digérer|v||3448|1é|to digest|0
sournois|a|sournoise|3449
arbitre|x||3450||referee
beignet|m||3451||doughnut / fritter
puzzle|m||3452||jigsaw puzzle
embrouille|f||1212||mix-up / shady business
excité|a|excitée|3453||excited
collaborer|v||3354|1|to collaborate / to work together
pendule|f||3454||clock
martial|a|martiale|2389
euro|m||3455||euro
berge|f||2193
fibre|f||3456||fibre
fouille|f||1129
épuisé|a|épuisée|1529||exhausted / sold out
sot|a|sotte|3457
usé|a|usée|3458||worn out
sanglier|m||260
éclairage|m||474||lighting
prestige|m||3459
réviser|v||35|1|to revise
bâiller|v||3460|1|to yawn|-
ravin|m||3461
déchet|m||1324||waste / rubbish
insolent|a|insolente|3261||insolent / cheeky
terroriser|v||2532|1
étreinte|f||3462
dauphin|m||3463||dolphin
glacial|a|glaciale|749||freezing / icy
serein|a|sereine|3464||serene / calm
us|m||3465
nourrice|f||941
loulou|m||3466
lancement|m||583||launch
idole|f||3467
glaçon|m||749||ice cube
inouï|a|inouïe|3468
déserter|v||1398|1
costaud|a|costaude|3469||sturdy / strong
radical|a|radicale|3470||radical
opposé|a|opposée|1571||opposite / opposed
revendre|v||390|3|to resell|0
éduquer|v||1767|1|to educate / to bring up|0
méchanceté|f||3471||nastiness
décéder|v||1298|1ée|to pass away|-
scie|f||3472
lamentable|a|=|3473||pathetic / appalling
requête|f||2625||request / query
déduire|v||3474|3|to deduct / to deduce|0
séquence|f||3475
andouille|f||3476
voisinage|m||851||neighbourhood / neighbours
portant|a|portante|185
enseignement|m||1470||teaching / education
inclure|v||1900|3|to include|0
météo|f||3477||weather forecast
impuissance|f||25
omelette|f||3478||omelette
application|f||1557||app / application
enseigne|f||1470||sign / store brand
rez-de-chaussée|m||3479||ground floor
céleste|a|=|3480
infiltrer|v||3481|1
agité|a|agitée|1257||restless / rough
menthe|f||3482||mint
prodige|m||3483
injection|f||3484||injection
rhabiller|v||881|1
tonneau|m||3485
cerise|f||3486||cherry
gouffre|m||3487
centime|m||2429||cent
vingt-quatre|g||3488||twenty-four
locomotive|f||3489
soutien-gorge|m||3490||bra
secousse|f||3491||jolt / tremor
héroïque|a|=|3492
bulletin|m||3493||bulletin / report / payslip
maigrir|v||3494|2|to lose weight
neiger|v||991|1o|to snow|-
plongée|f||1045||diving
surfer|v||3495|1|to surf
valse|f||3496
réaliste|a|=|863||realistic
charrier|v||2307|1
ressemblance|f||423||resemblance
zinc|m||3497
inverser|v||1236|1|to reverse / to swap|0
assuré|a|assurée|3498||insured / confident
gaiement|d||2808||cheerfully
relief|m||3499
vis|f||3500
battu|a|battue|340
championnat|m||3501||championship
corbeau|m||3502||crow
égyptien|a|égyptienne|3503||Egyptian
solliciter|v||3504|1|to request / to ask for|0
supplice|m||3505
triangle|m||896||triangle
zèle|m||3506
marmite|f||3507
morne|a|=|3508
pèlerin|m||3509
mexicain|a|mexicaine|3510||Mexican
collaborateur|m||3354||colleague / team member
galon|m||3511
tartine|f||2550||slice of bread and butter
indulgence|f||3512
torrent|m||3513
décréter|v||1399|1é
dune|f||3514
clairière|f||474
risqué|a|risquée|594||risky
souche|f||3515
consolation|f||1905
cantine|f||3516||canteen
psychopathe|x||3517
étable|f||1288
vermine|f||3518
humilité|f||2212
minus|m||3519
crotte|f||3520
passerelle|f||3521
suisse|a|suissesse|3522||Swiss
réussi|a|réussie|485||successful
subsister|v||3523|1
soucieux|a|soucieuse|979||concerned / worried
besogne|f||3524
tranquillité|f||543||peace and quiet
viril|a|virile|3525
cargaison|f||3526
bêtement|d||3527||stupidly
ridiculiser|v||932|1
meuf|f||3528||girl / girlfriend (slang)
sang-froid|m||3529||composure / calm
coquin|m||3366
enrager|v||3530|1
altitude|f||3531||altitude
mare|f||3532
portugais|m||3533||Portuguese (language) / Portuguese (person)
cascade|f||3534
montée|f||232||rise / climb
soudainement|d||728||suddenly
touffe|f||3535
éloigné|a|éloignée|800||distant / remote
entrouvrir|v||3536|3
imprégner|v||3537|1é
fauve|m||3538
ajuster|v||3539|1|to adjust|0
gus|m||3540
préjugé|m||3541||prejudice
prodigieux|a|prodigieuse|3483
loterie|f||3542||lottery
monture|f||232
rame|f||3543||train (metro) / oar
fréquent|a|fréquente|1763||frequent
conception|f||3422||design
arrêté|a|arrêtée|3544||stopped
miner|v||3545|1|to undermine|0
perroquet|m||3546
roulette|f||636
architecture|f||3547||architecture
trouer|v||3548|1
difficilement|d||452||with difficulty
accompli|a|accomplie|1333||accomplished
globe|m||3549||globe
autographe|m||3550
propagande|f||3551||propaganda
perche|f||3552||pole / perch
bilan|m||3553||assessment / balance sheet
révolter|v||3554|1|to revolt / to outrage|0
baptême|m||3555||christening
paie|f||3556
présider|v||501|1|to chair / to preside over|0
fur et à mesure|m||865
paternel|a|paternelle|104||paternal
sirop|m||3557||syrup
édifice|m||3558
halte|f||3559||stop / break
moineau|m||1984
émeute|f||3560
rincer|v||3561|1|to rinse|0
cambriolage|m||3562||burglary
scier|v||3563|1
écume|f||3564
déplier|v||166|1|to unfold|0
hold-up|m||3565
croître|v||3566||to grow / to increase|-
débarquement|m||1502
moustique|m||3567||mosquito
olive|f||3568||olive
dissoudre|v||3569|3
chantonner|v||3570|1
répliquer|v||3571|1
grossesse|f||251||pregnancy
ressaisir|v||3572|2
désarmer|v||1469|1
dynamite|f||3573
délicatesse|f||1558||tact / delicacy
fusion|f||434||merger
salé|a|salée|1627||salty
gendre|m||3574||son-in-law
manager|m||3575||manager
dériver|v||1942|1
yankee|x||3576
delà|d||3577
délégué|m||2904||delegate / representative
ingrat|a|ingrate|3578||ungrateful
psychologie|f||3268||psychology
puiser|v||25|1
képi|m||3579
franchise|f||1360||frankness / excess (insurance)
dorer|v||3580|1
chauve-souris|f||3581
rimer|v||3582|1
chevaucher|v||3583|1
relatif|a|relative|806||relative
bingo|m||3584
trophée|m||3585||trophy
colombe|f||3586
brailler|v||3587|1
vaillant|a|vaillante|3588
rival|m||3589||rival
brouhaha|m||3590
immortel|a|immortelle|118
bled|m||3591
poussiéreux|a|poussiéreuse|385
connecter|v||3592|1|to connect|0
défunt|m||3593
élémentaire|a|=|1289||basic / elementary
inconvénient|m||3594||disadvantage / drawback
générateur|m||409||generator
submerger|v||3595|1
froisser|v||3596|1|to crease / to offend|0
brigadier|m||3597
perron|m||3598
biberon|m||3599
maïs|m||3600||sweetcorn
coureur|m||254
évier|m||3601||kitchen sink
contour|m||3602||outline
distributeur|m||2067||vending machine / cash machine / distributor
inverse|m||1236||opposite / reverse
intolérable|a|=|2424||intolerable
distingué|a|distinguée|1416
radieux|a|radieuse|3603
créateur|m||736||creator / designer
talus|m||3604
crasse|f||3605
plaisant|a|plaisante|166||pleasant
stock|m||3606||stock / inventory
isolement|m||2115||isolation
fasciste|a|=|2235
shooter|v||3607|1
raisonnement|m||184||reasoning
mécanicien|m||3608||mechanic
mécanisme|m||3020||mechanism
yacht|m||3609
orienter|v||3383|1|to guide / to direct|0
ruisseler|v||2500|12a
propager|v||3610|1
tempérament|m||3611||temperament
trentaine|f||3612||about thirty
recommandation|f||802||recommendation
deal|m||3613
rêverie|f||499
conjugal|a|conjugale|3614
grandiose|a|=|3615
obligatoire|a|=|3616||compulsory
fracture|f||3617||fracture
répugner|v||2719|1
gonflé|a|gonflée|1601||swollen / inflated
comptable|x||310||accountant
là-dessous|d||3618||under there
incruster|v||3619|1
raidir|v||2089|2
coordonnée|f||2126||contact details
délégation|f||2904||delegation
requérir|v||2625|3
scruter|v||3620|1
temporaire|a|=|84||temporary
éventail|m||3621
armure|f||3622
succomber|v||3623|1
malsain|a|malsaine|1683
reconduire|v||403|3|to renew / to drive back|0
gravier|m||491
tendrement|d||1458
rendormir|v||3624|3
terne|a|=|967
indication|f||1162||directions / indication
acheteur|m||288||buyer
figue|f||1072||fig
épatant|a|épatante|3625
répit|m||3626
provocation|f||1222||provocation
volée|f||3627
farouche|a|=|3628
protestation|f||1985
lassitude|f||3629
vice-président|m||3630
mile|m||3631
issu|a|issue|3632
musulman|m||3633
devise|f||3634
trafiquer|v||3635|1
revoilà|g||134
morsure|f||3636
érotique|a|=|3637
tout-puissant|a|toute-puissante|3638
triple|a|=|3639||triple
galoper|v||3640|1|to gallop|-
hystérique|a|=|3641
offense|f||2449
visa|m||3642||visa
souverain|m||3643
fourneau|m||1314
dénicher|v||3644|1|to unearth / to find|0
durement|d||2733||harshly
successif|a|successive|1128||successive
cacahuète|f||3645||peanut
faille|f||1124||flaw / loophole
interprétation|f||2764||interpretation
saveur|f||3646||flavour
confrère|m||447
chef-d'œuvre|m||3647
foncé|a|foncée|1255||dark (colour)
round|m||3648||round
allongé|a|allongée|945||lying down
limonade|f||3649
grouper|v||549|1|to group|0
intituler|v||3650|1|to title / to entitle|0
poussin|m||385
metteur|m||89
sculpter|v||3346|1
organisé|a|organisée|1055||organised
remplaçant|m||947||substitute / replacement
secrètement|d||589||secretly
adolescence|f||2538||adolescence
poutre|f||3651
intensité|f||2490||intensity
compromis|m||3652||compromise
tricoter|v||3653|1|to knit|0
farcir|v||2789|2
compétent|a|compétente|310||competent
veston|m||1103
tumeur|f||3654
donneur|m||83||donor
turc|a|turque|3655||Turkish
vicieux|a|vicieuse|3656
trac|m||3657||stage fright / nerves
butin|m||3658
biais|m||3659||bias / means
sceller|v||3660|1
couver|v||1928|1
mitraillette|f||2638
moue|f||3661
cortex|m||3662
lesbien|a|lesbienne|3663
épater|v||3625|1|to amaze (informal)|0
s'absenter|v||1944|1|to be away / to step out|-
désespérément|d||281||desperately
politicien|m||3664||politician
galop|m||3640
somptueux|a|somptueuse|3665
boulanger|m||713||baker
rallumer|v||752|1|to switch back on|0
baise|f||527
dévaler|v||3666|1
mat|m||3667
trouvé|a|trouvée|75
manifestement|d||1990||obviously
boyau|m||3668
alentour|m||3669
sensuel|a|sensuelle|1438
musette|f||3670
charmer|v||1005|1|to charm|0
souffrant|a|souffrante|530||unwell
rappel|m||93||reminder / callback
itinéraire|m||3671||route
ravi|a|ravie|3672||delighted
fiction|f||3673||fiction
superstition|f||3674||superstition
aurore|f||3675
frire|v||3676||to fry|0
vaccin|m||3677||vaccine
trajectoire|f||3678
compatriote|x||3679
génétique|a|=|3680||genetic
conférer|v||447|1é
effraction|f||3681
fondamental|a|fondamentale|3682||fundamental
exaucer|v||3683|1
extase|f||3684
reporter|v||185|1|to postpone
roc|m||3685
scanner|m||3686||scanner / CT scan
harem|m||3687
répondeur|m||231
stand|m||3688||stand / booth
fiançailles|f||3689||engagement
proportion|f||3690||proportion
labyrinthe|m||3691
pascal|a|pascale|3692
dodo|m||3693||sleep / beddy-byes
truand|m||3694
conjurer|v||3695|1
bouillie|f||2936
rajeunir|v||200|2|to look younger / to rejuvenate|0
statut|m||3696||status
paroisse|f||3697
exterminer|v||3698|1
compenser|v||2129|1|to make up for / to compensate|0
contracter|v||3699|1|to contract / to take out (a loan)|0
légiste|x||3700
elles-mêmes|g||3701
exhiber|v||3702|1
engouffrer|v||3703|1
confiant|a|confiante|447||confident
piaule|f||3704
crapule|f||3705
investissement|m||2293||investment
diplomatique|a|=|3706||diplomatic
distribution|f||2067||distribution / delivery
stupéfait|a|stupéfaite|3707||stunned
augmentation|f||1547||pay rise / increase
prélever|v||286|1è|to take / to debit|0
bûche|f||3708||log / Christmas log
protecteur|a|protectrice|1754
urine|f||3709
empiler|v||3710|1|to stack|0
bouder|v||3711|1|to sulk|0
sangloter|v||260|1
héberger|v||3712|1|to host
facilité|f||450||ease / facility
clochard|m||1684
ève|f||3713
séparé|a|séparée|3714||separate / separated
indignation|f||1507||indignation
relax|a|=|3715
stage|m||3716||internship / training course
détailler|v||827|1|to detail|0
brune|f||3717
grands-parents|m||3718||grandparents
lucide|a|=|3719||clear-sighted
égaré|a|égarée|2319||lost / stray
lambeau|m||3720
illustre|a|=|3721
mac|m||3722
rauque|a|=|3723
étalon|m||1724
canot|m||3724
contester|v||3725|1|to dispute / to challenge|0
carcasse|f||3726
surcroît|m||3727
pédal|m||3728
pignon|m||3729
rassemblement|m||1335||gathering
agresseur|m||2610
resserrer|v||3730|1|to tighten|0
lisière|f||3731
ring|m||3732
interprète|x||2764||interpreter / performer
citation|f||1533||quote / quotation
affairer|v||213|1
taupe|f||3733
célébrité|f||1382||celebrity
gluant|a|gluante|3734
arnaque|f||3735||scam
moite|a|=|737||clammy / sticky
allergique|a|=|3736||allergic
pervers|a|perverse|3737
fade|a|=|3738||bland / dull
lâcheté|f||436||cowardice
gendarmerie|f||1749||police station (gendarmerie)
plantation|f||1017
parage|m||397
bannir|v||3739|2
agenda|m||3740||diary / calendar
tuile|f||3741||tile / bit of bad luck
escadron|m||3742
planifier|v||1017|1|to plan
purée|f||3025||mashed potato
braquage|m||2200
daigner|v||3743|1
tango|m||3744||tango
communisme|m||1186
diagnostic|m||3745||diagnosis
formel|a|formelle|520||formal
abus|m||3746||abuse / excess
appât|m||3747
protocole|m||3748||protocol
croyable|a|=|63
parallèle|a|=|3749||parallel
démasquer|v||1393|1
bourg|m||3750
mondain|a|mondaine|3751
astre|m||2167
argile|f||3752
filtrer|v||3481|1|to filter|0
s'exclamer|v||3753|1|to exclaim|-
miraculeux|a|miraculeuse|3754
martyr|m||3755
porcelaine|f||3756
embarrassant|a|embarrassante|3045||embarrassing
gentilhomme|m||3757
modestie|f||3758||modesty
offensive|f||2449
scandaleux|a|scandaleuse|1803||scandalous
gène|m||3759
vagabond|m||3760
décliner|v||3083|1|to decline|0
pionnier|m||3761||pioneer
coulisse|f||3762||backstage / wings
furtif|a|furtive|3763
hospitalité|f||3764||hospitality
effroi|m||3765
flirter|v||3766|1|to flirt
angoisser|v||1355|1
boulette|f||420||meatball / blunder
pleurnicher|v||3767|1
fabrique|f||1151||factory
biologique|a|=|3768||organic / biological
sauveur|m||334
rêveur|a|rêveuse|499||dreamy
silencieusement|d||3769||silently
dope|x||3770
strictement|d||2883||strictly
libéré|a|libérée|3771
gober|v||3772|1
pondre|v||231|3|to lay (eggs) / to come up with|0
accommoder|v||3773|1
out|a|=|3774
voulu|a|voulue|29
cadence|f||3775||pace / rate
tarif|m||3776||price / rate
boum|m||3777||party (teenagers) / bang
commando|m||3778
min|m||3779
vis-à-vis|g||3780
tournoi|m||3781||tournament
préoccupation|f||223||concern
colonial|a|coloniale|658
seringue|f||3782||syringe
spaghetti|m||3783||spaghetti
noyau|m||3784||core / stone (fruit)
accroître|v||3785||to increase|0
munir|v||3786|2|to equip / to provide|0
inoubliable|a|=|180||unforgettable
s'abstenir|v||101|3|to abstain / to refrain|de
mousson|f||2494
laser|m||3787||laser
monastère|m||3788
affamé|a|affamée|538||starving
raclée|f||3789
arrondir|v||3790|2|to round (up / down)|0
consul|m||3791
psychologue|x||3268||psychologist
effroyable|a|=|3765||appalling
mauve|a|=|292||mauve
rallier|v||1655|1
tapoter|v||3792|1|to tap / to pat|0
inhumain|a|inhumaine|76
cookie|m||3793||cookie
anxieux|a|anxieuse|3794||anxious
dégonfler|v||1601|1|to deflate|0
craquement|m||1595
maléfique|a|=|3795
détaché|a|détachée|1280||detached
gagné|a|gagnée|272||won
bip|m||3796||beep
roseau|m||3797
sexualité|f||3798
antérieur|a|antérieure|3799
bretelle|f||3800||strap / slip road
ravitaillement|m||3801
affamer|v||538|1
gaver|v||3802|1
acquitter|v||3803|1|to pay / to acquit|0
cargo|m||3804
intercepter|v||3805|1
électronique|a|=|1638||electronic
logis|m||3806
accentuer|v||1694|1|to emphasise|0
fatigant|a|fatigante|794||tiring
détention|f||101
coopération|f||845||cooperation
lentille|f||3807||lens / lentil
relativement|d||3808||relatively
remerciement|m||617||thanks
complication|f||602||complication
indiscret|a|indiscrète|1862||indiscreet / nosy
procession|f||1204
interpeller|v||3809|1
palace|m||3810
poilu|a|poilue|3811
tactique|f||3812||tactics
sobre|a|=|3813||sober / simple
restant|m||94
impulsion|f||3814||impulse / boost
rédaction|f||3815||writing / editorial team
rouble|m||3816
artère|f||3817||artery
mollet|m||3818||calf (leg)
irréel|a|irréelle|1200
détecteur|m||2004
volupté|f||3819
injecter|v||3484|1
secourir|v||3820|3
punk|x||3821
compétence|f||310||skill
lourdement|d||846
crack|m||3822
vertical|a|verticale|3823||vertical
communiqué|m||1186||press release
concurrence|f||3824||competition
gerbe|f||3387
verger|m||3825||orchard
aplatir|v||3826|2
bâche|f||3827
relancer|v||583|1|to follow up / to chase
naval|a|navale|3828
simuler|v||3829|1|to simulate / to fake|0
programmer|v||1157|1|to schedule / to program|0
corruption|f||3830||corruption
consultation|f||1701||consultation / appointment
démerder|v||2512|1
gin|m||3831
ramer|v||3832|1|to row / to struggle|-
gain|m||3833||gain / saving
attaché|a|attachée|962||attached
surpasser|v||67|1
serre|f||3834||greenhouse
caviar|m||3835
superficiel|a|superficielle|3836||superficial
insu|m||3837
nage|f||3838||swimming
monotone|a|=|3839||monotonous
coté|a|cotée|3840
pige|f||3841
ambitieux|a|ambitieuse|2114||ambitious
infanterie|f||3842
aisance|f||3843||ease
remarier|v||388|1|to remarry|0
visuel|a|visuelle|3844||visual
débloquer|v||1337|1|to unblock / to unlock|0
lycéen|m||3845||high-school student
courtoisie|f||3846
garnison|f||3847
paumer|v||2464|1
relève|f||286||relief / next shift
déguster|v||3848|1|to taste / to enjoy|0
déformer|v||520|1|to distort|0
garnir|v||3847|2|to garnish / to fill|0
break|m||3849||break / estate car
maltraiter|v||630|1
approprier|v||3850|1|to appropriate / to take over|0
révérend|m||3851
rizière|f||3852
guérison|f||271||recovery
débiter|v||3853|1|to debit|0
gomme|f||3854||rubber / eraser
morphine|f||3855
caser|v||3856|1|to fit in|0
braiment|m||3857
bourgeoisie|f||2474
cuvette|f||3858||basin / bowl
dispenser|v||3859|1
définition|f||153||definition
carrelage|m||2021||tiling / tiled floor
distrait|a|distraite|3860||absent-minded
survoler|v||347|1|to fly over / to skim through|0
calmant|m||476||painkiller / sedative
exotique|a|=|3861||exotic
bien-être|m||3862||well-being
coffrer|v||1274|1
jouissance|f||3863
adosser|v||3864|1
allier|v||1655|1
repeindre|v||1027|3|to repaint|0
peinard|a|peinarde|273||cushy / relaxed (informal)
périmètre|m||795||scope
expirer|v||3865|1|to expire / to breathe out|0
différer|v||3866|1é|to differ / to postpone
dévouement|m||43
attachement|m||962||attachment
petite-fille|f||3867||granddaughter
assise|f||1709
naufrage|m||3868
administratif|a|administrative|2086||administrative
aventurer|v||3869|1|to venture|0
tampon|m||3870||stamp / tampon
cardinal|m||3871
mobiliser|v||1181|1|to mobilise|0
klaxon|m||3872||car horn
bouillant|a|bouillante|2936||boiling
tortue|f||2327||tortoise / turtle
rebondir|v||2322|2|to bounce back / to rebound
prostitution|f||3873
respectueux|a|respectueuse|943||respectful
rasseoir|v||217
bénéficier|v||2879|1|to benefit|de
adoucir|v||3874|2|to soften|0
envoyé|m||241
purement|d||3025||purely
esquiver|v||3875|1
pianiste|x||3876||pianist
paresse|f||3445||laziness
western|m||3877
décret|m||1399||decree
bestiole|f||3878
nouveauté|f||285||novelty / new product
parlant|a|parlante|59
réforme|f||520||reform
minéral|a|minérale|3545||mineral
né|a|née|3879||born
procédé|m||2122||process
protégé|m||537
trappe|f||3880
chausser|v||804|1
croisière|f||1144||cruise
béret|m||3881
voyant|m||3882||warning light
short|m||3883||shorts
éparpiller|v||3884|1|to scatter|0
esquisser|v||3885|1
opérateur|m||845||operator
saumon|m||3886||salmon
slogan|m||3887||slogan
brèche|f||3888
catalogue|m||3889||catalogue
muter|v||3890|1|to transfer (staff)|0
baby-sitter|f||3891||babysitter
crèche|f||3892||nursery / day care
boucherie|f||429||butcher's shop
doter|v||3893|1
républicain|a|républicaine|3894
soucoupe|f||3895
exaltation|f||3896
bûcher|m||3708
labeur|m||3897
corsage|m||3898
percher|v||3552|1
s'accouder|v||3899|1
galet|m||3900
gramme|m||1927||gram
inculper|v||3901|1
couturier|m||3902||fashion designer
grignoter|v||3903|1|to snack / to nibble|0
identification|f||1371||identification
flottant|a|flottante|1511||floating
collectionner|v||3904|1|to collect|0
sincérité|f||1885||sincerity
immobilier|a|immobilière|1181||property (related to) / real estate
alimentaire|a|=|3420||food (related to)
montage|m||232||editing / assembly
pommette|f||3905
imminent|a|imminente|3906||imminent
satané|a|satanée|3907
rigolo|a|rigolote|3908||funny
nudité|f||3909
autrichien|m||3910||Austrian (person)
méfiant|a|méfiante|1464||wary / distrustful
transpercer|v||3911|1
gâchis|m||1187
brutalité|f||2073
faiblement|d||1141||weakly
atténuer|v||79|1|to ease / to reduce|0
picoler|v||3912|1
suspendu|a|suspendue|1820||hanging / suspended
galant|a|galante|3913||gallant
broyer|v||3914|1
résider|v||3029|1|to live / to reside
limpide|a|=|3915
militant|m||897||activist
toc|a|=|3916
borner|v||2569|1
concurrent|m||3824||competitor
préférable|a|=|401||preferable
vénérer|v||3917|1é
chalet|m||635||chalet
if|m||3918
doucher|v||1377|1|to shower|0
cube|m||3919||cube
ouragan|m||3920
prunelle|f||3921
admirateur|m||1143||admirer
consommation|f||3069||consumption
dispositif|m||262||device / system / measures
démocratique|a|=|2349||democratic
puéril|a|puérile|3922||childish
plate-forme|f||3923||platform
sphère|f||1875||sphere
gaillard|m||3924
irruption|f||3925
blindé|a|blindée|3926
torchon|m||2968||tea towel
microbe|m||3927||germ
bouillon|m||2936||broth / stock
signé|a|signée|566||signed
algue|f||3928||seaweed
pique-nique|m||3929||picnic
immonde|a|=|111||disgusting / foul
confirmation|f||1397||confirmation
décent|a|décente|3930||decent
location|f||3931||rental
socialisme|m||773
manœuvrer|v||3932|1
blême|a|=|3933
volcan|m||3934||volcano
durcir|v||3935|2|to harden|0
succession|f||1128||succession / inheritance
insistance|f||1019||insistence
grappe|f||3936||bunch (grapes)
famine|f||3937
favoriser|v||1306|1|to favour / to encourage|0
blancheur|f||319
posé|a|posée|3938||calm / composed
audacieux|a|audacieuse|2933||daring / bold
remous|m||3939
maquis|m||3336
vautour|m||3940
décidé|a|décidée|325||determined / decided
exalter|v||3896|1
résurrection|f||3941
hamburger|m||3942||hamburger
sous-vêtement|m||789||underwear
crampe|f||3943||cramp
pancarte|f||3944||sign / placard
media|f||3302
tisser|v||3945|1|to weave|0
badge|m||3946||badge
évacuation|f||2224||evacuation
contagieux|a|contagieuse|3947||contagious
errant|a|errante|3948
éblouissant|a|éblouissante|3949||dazzling
aire|f||3950||area / rest area
bavardage|m||1979||chatter
coincé|a|coincée|1028||stuck / uptight
pieu|m||3951
malchance|f||249||bad luck
surnommer|v||1002|1|to nickname|0
assombrir|v||3952|2
sous-estimer|v||1581|1|to underestimate|0
antiquité|f||2878||antique / antiquity
fleuriste|x||519||florist
décollage|m||807||take-off
gaffer|v||3953|1
récréation|f||736||break / playtime
axe|m||3954||axis / main road
lugubre|a|=|3955
armistice|m||3956
enthousiaste|a|=|3957||enthusiastic
taquiner|v||3958|1|to tease|0
tract|m||3959||leaflet
artisan|m||3960||craftsman / tradesman
pion|m||3961
cabaret|m||3962
poindre|v||3963|3
gouttière|f||686||gutter
atout|m||3964||asset / advantage
pâlir|v||3965|2|to turn pale|-
mesdemoiselles|f||3966||young ladies
aïeul|m||3967
piquet|m||953
minou|m||3968
marionnette|f||3969
plisser|v||3970|1
reproduction|f||946||reproduction
traite|f||630||repayment / instalment
emmerde|f||3971
anecdote|f||3972||anecdote
assurément|d||535
ardoise|f||3973
contradiction|f||3974||contradiction
grondement|m||2453
accouchement|m||2358||childbirth
tiré|a|tirée|3975
raccourci|m||3976||shortcut
repère|m||104||landmark / reference point
méditation|f||3144||meditation
conduit|m||403
rectangle|m||3977||rectangle
ravager|v||3978|1
gel|m||3979||frost / gel
gratuitement|d||3980||for free
incertitude|f||1922||uncertainty
conter|v||424|1
fourré|m||2113
dictionnaire|m||3981||dictionary
tournoyer|v||3982|1
entourage|m||1006||circle (family and friends)
hypocrite|a|=|1011||hypocritical
bourré|a|bourrée|1710||packed / drunk (informal)
interlocuteur|m||3983||contact person / person you are speaking to
olivier|m||3568||olive tree
apocalypse|f||3984
commune|f||1186||town / municipality
variété|f||3985||variety
languir|v||663|2
fâcheux|a|fâcheuse|1203||unfortunate / annoying
suspecter|v||1698|1
bise|f||3986||kiss (on the cheek)
poliment|d||3987||politely
dû|a|due|3988||due / owed
racaille|f||3989
sucré|a|sucrée|1383||sweet
brut|a|brute|3990||gross / raw
recoin|m||481
chauffage|m||1138||heating
discerner|v||3991|1
bronzer|v||3179|1|to tan|-
nommé|a|nommée|3992
plombier|m||1854||plumber
intermédiaire|x||3993||intermediary / go-between
kiosque|m||3994||kiosk / newsstand
spontané|a|spontanée|3995||spontaneous
stratégique|a|=|3008||strategic
gelée|f||3996
pisse|f||3997
annuel|a|annuelle|3998||annual
grillé|a|grillée|1631||grilled / toasted
illustrer|v||3999|1|to illustrate|0
armement|m||531
partage|m||97||sharing
nullement|d||4000||not at all
marmonner|v||4001|1|to mumble|0
projection|f||3343||projection / screening
rigide|a|=|4002||rigid
claire|f||474
ragot|m||4003
tricot|m||3653||knitting / jumper
suffoquer|v||4004|1|to suffocate|-
aisément|d||4005||easily
gamelle|f||4006||lunch box
maîtrise|f||1316||mastery / command
reparaître|v||312|3
chimie|f||3061||chemistry
élu|m||4007||elected official
tenu|a|tenue|101
maniaque|x||4008||fussy person / maniac
cash|d||4009||cash / straight out
enfreindre|v||4010|3
trempé|a|trempée|1868||soaked
débrancher|v||1230|1|to unplug|0
parcelle|f||4011
aliment|m||3420||food / foodstuff
réconfort|m||2320||comfort
volontairement|d||4012||voluntarily / on purpose
barbare|x||4013
offrande|f||4014
orphelinat|m||4015
incroyablement|d||4016||incredibly
frayer|v||4017|1y
carabine|f||4018
fabrication|f||1151||manufacture / making
stresser|v||3262|1|to stress (out)|0
delta|m||4019
titi|m||4020
vocabulaire|m||4021||vocabulary
enchère|f||414||auction / bid
recoudre|v||1723|3
kit|m||4022||kit
broncher|v||4023|1
sardine|f||4024||sardine
pa|f||4025
ranch|m||4026
réprimer|v||4027|1
individuel|a|individuelle|1898||individual
anxiété|f||3794||anxiety
diplomate|x||3706
allégresse|f||4028
boulangerie|f||713||bakery
entre-temps|d||4029
confisquer|v||4030|1|to confiscate|0
entente|f||4031||agreement / understanding
madone|f||4032
cynique|a|=|4033||cynical
suspension|f||4034||suspension
redoubler|v||1208|1|to repeat a year / to redouble|0
irresponsable|a|=|4035||irresponsible
feutre|m||4036||felt-tip pen
ex-femme|f||4037||ex-wife
chapelet|m||842
envoi|m||4038||sending / shipment
transition|f||4039||transition
réciproque|a|=|4040||mutual
saboter|v||2699|1|to sabotage|0
alimentation|f||3420||diet / food
faucon|m||4041
cramponner|v||4042|1
vil|a|vile|4043
guichet|m||4044||ticket counter / desk
institut|m||4045||institute
grue|f||4046||crane
amusement|m||467
mouvant|a|mouvante|685
chemisier|m||411||blouse
promouvoir|v||2498|3|to promote|0
châle|m||635
déraper|v||4047|1|to skid / to get out of hand|-
mélodie|f||4048||tune / melody
sécheresse|f||755||drought / dryness
bide|m||4049
inaccessible|a|=|1525||inaccessible
curieusement|d||4050||strangely / curiously
roulement|m||636
fiable|a|=|4051||reliable
mouvoir|v||685
palper|v||4052|1
crosse|f||4053
dévoué|a|dévouée|43||devoted
drogué|m||1097
attirant|a|attirante|192||attractive
entrevue|f||35||meeting / interview
extra|a|=|1394||great / extra
devancer|v||4054|1|to get ahead of|0
léguer|v||2904|1é
rédacteur|m||3815||editor / writer
désarroi|m||4055
mutation|f||3890||transfer (job) / change
imitation|f||1748||imitation
amigo|m||4056
vaciller|v||4057|1
coach|m||4058||coach
préfecture|f||4059||prefecture (admin office)
griffer|v||2852|1|to scratch|0
chercheur|m||128||researcher
compteur|m||310||meter / counter
caissier|m||1059||cashier
assaillir|v||4060|3
initier|v||4061|1|to initiate / to introduce (to)|0
apéritif|m||4062||pre-dinner drink
ouïr|v||4063
aménager|v||4064|1|to fit out / to convert|0
canaille|f||4065
méprendre|v||55|3
loto|m||4066||lottery
excepté|g||4067||except
froncer|v||4068|1
primaire|a|=|2252||primary
compréhensif|a|compréhensive|3014||understanding
habituellement|d||4069||usually
tombée|f||187||fall (of the night)
perdant|m||161||loser
puanteur|f||4070
utilité|f||453||usefulness
renaissance|f||102
ascension|f||1616||ascent / rise
magner|v||790|1
légendaire|a|=|1765
lièvre|m||4071
pourriture|f||1760
bluffer|v||4072|1
mûrir|v||4073|2|to ripen / to mature|-
cambrioler|v||3562|1
module|m||4074||module
tenace|a|=|4075
rattacher|v||962|1
avorter|v||4076|1
braise|f||4077
hideux|a|hideuse|4078
lacs|m||4079
museau|m||4080
commis|m||4081
huître|f||4082||oyster
claquement|m||1367
pagaille|f||4083||mess / chaos
tourné|a|tournée|274
découvert|m||4084||overdraft
entraver|v||4085|1
hutte|f||4086
paperasse|f||4087||paperwork
vitré|a|vitrée|1329
civilisé|a|civilisée|1740||civilised
impatienter|v||1078|1|to make impatient|0
papy|m||4088||grandad
homard|m||4089||lobster
sida|m||4090
gorille|m||4091
rosée|f||4092
ancre|f||4093
entrain|m||268
éclipser|v||4094|1
inventaire|m||905||inventory
alourdir|v||4095|2|to weigh down|0
spectre|m||2531
fumé|a|fumée|4096||smoked
papi|m||4097||grandad
fugue|f||4098
tic|m||4099||tic / habit
combiner|v||240|1|to combine|0
insomnie|f||4100||insomnia
câlin|m||4101||cuddle / hug
robuste|a|=|4102
épicier|m||3289||grocer
peseta|f||4103
fracasser|v||3123|1
raie|f||4104
éplucher|v||4105|1|to peel / to go through carefully|0
pomper|v||1567|1
prétention|f||4106||claim / salary expectations
radiation|f||3603
distinction|f||4107||distinction
emballage|m||534||packaging
sofa|m||4108||sofa
enjamber|v||4109|1
se blottir|v||4110|2
desserrer|v||604|1|to loosen|0
envahisseur|m||1463
astiquer|v||4111|1
dévouer|v||43|1
corridor|m||4112
bribe|f||4113
pare-brise|m||4114||windscreen
inerte|a|=|4115
mouchard|m||1411
infime|a|=|4116
retenue|f||101
s'empresser|v||4117|1
louis|m||4118
tressaillir|v||4119|3
initiale|f||4061||initial
exploitation|f||1105||operation / exploitation
soûler|v||2065|1
fouler|v||976|1
recoucher|v||362|1|to go back to bed|0
vipère|f||4120
amorcer|v||4121|1|to start / to begin|0
rouquin|m||4122
imperceptible|a|=|4123
déguisement|m||2208||fancy dress / disguise
meeting|m||4124||rally / meeting
traumatisme|m||4125
barbelé|m||1391
bourre|x||1710
déverser|v||1236|1
exigeant|a|exigeante|1154||demanding
coquillage|m||3312||seashell
transformation|f||520||transformation
parlement|m||59||parliament
hygiène|f||4126||hygiene
gazon|m||4127||lawn
vigoureux|a|vigoureuse|4128
gymnastique|f||4129||gymnastics
totalité|f||1455||whole / entirety
réglo|a|=|4130
se vautrer|v||4131|1
fausser|v||4132|1
chips|f||4133||crisps / potato chips
répartir|v||97|2|to distribute / to share out|0
mécontent|a|mécontente|4134||dissatisfied
mentalement|d||387||mentally
imperméable|m||4135||raincoat / waterproof
quinzaine|f||4136||fortnight / about fifteen
sainteté|f||4137
étalage|m||1724||display
instable|a|=|295||unstable
pioche|f||4138
mystique|a|=|1311
accro|a|=|3785||hooked / addicted
alias|d||4139
passif|a|passive|4140||passive
gicler|v||4141|1
frisé|a|frisée|2517||curly
sanctuaire|m||4142
dévaliser|v||3666|1
abolir|v||4143|2
glissant|a|glissante|634||slippery
hyper|d||4144||super / really
scintiller|v||4145|1
azur|m||4146
thune|f||4147
petit-enfant|m||4148
trotter|v||1340|1
propice|a|=|4149
prétentieux|a|prétentieuse|4150||pretentious
semence|f||4151
capsule|f||4152
funeste|a|=|4153
motard|m||4154
dense|a|=|4155||dense
batte|f||4156
désobéir|v||1094|2|to disobey|à
ration|f||4157
bocal|m||4158||jar
flagrant|a|flagrante|4159||blatant
tituber|v||4160|1
trier|v||4161|1|to sort|0
truite|f||4162||trout
carnage|m||1977
écorcher|v||4163|1
affaler|v||4164|1
incessant|a|incessante|4165
broche|f||4166||brooch / skewer
habitué|m||505||regular customer
arrogant|a|arrogante|4167||arrogant
émaner|v||4168|1
réduit|a|réduite|1318||reduced
gourmand|a|gourmande|4169||greedy / fond of food
technicien|m||4170||technician
vernis|m||4171||varnish / nail polish
par-ci|d||163
dépourvoir|v||35
efficacité|f||2261||effectiveness / efficiency
ronce|f||4172
lignée|f||542
somnifère|m||4173
pétale|m||4174
accessoire|m||1525||accessory
boxer|v||4175|1
diversion|f||1236
rade|f||4176
amasser|v||978|1
actualité|f||2132||news / current events
cochonnerie|f||4177||junk / mess
prudemment|d||4178||carefully
croupe|f||4179
fléau|m||4180
administrateur|m||2086||administrator / director
raffiné|a|raffinée|4181
administrer|v||2086|1|to administer / to manage|0
rentré|a|=|4182
refrain|m||4183
enfler|v||4184|1
baseball|m||3316||baseball
insolence|f||3261
déterrer|v||4185|1
trompe|f||472
victorieux|a|victorieuse|4186
écorce|f||4187
étincelant|a|étincelante|4188
sacrément|d||970
festin|m||4189
banquet|m||843
continu|a|=|424
fraude|f||4190||fraud
pensionnaire|x||4191
max|m||4192||max
tablette|f||338||tablet
insigne|m||566
débutant|m||508||beginner
poussée|f||385||push / surge
apprivoiser|v||4193|1
fermement|d||302||firmly
tardif|a|tardive|581||late
lisser|v||4194|1
inaudible|a|=|4195
perplexe|a|=|4196
follement|d||4197
chandail|m||4198
assoupir|v||4199|2
averse|f||4200||shower (rain)
débauche|f||4201
thanksgiving|m||4202
indéfiniment|d||4203
replonger|v||1045|1
corrompre|v||4204|3
aviateur|m||3258
belge|a|=|4205||Belgian
imposteur|m||262
rapidité|f||944||speed
assembler|v||1335|1|to assemble|0
cuiller|f||3071
toutou|m||4206
sixième|a|=|4207||sixth
saccager|v||4208|1
moelle|f||4209
prophétie|f||2589
district|m||4210
bûcheron|m||3708
incendier|v||1878|1|to set fire to|0
ranimer|v||699|1
trafiquant|m||3635
hautement|d||563
dressé|a|dressée|1155
mulet|m||4211
mendier|v||3135|1
médium|m||4212
purger|v||4213|1
participation|f||1296||participation
croisade|f||1144
mention|f||387||mention / distinction (exam)
alternative|f||4214||alternative
sculpteur|m||3346||sculptor
pantoufle|f||4215
smoking|m||4216||dinner jacket
égaler|v||1127|1|to equal|0
pharmacien|m||2774||pharmacist
contraste|m||194||contrast
radiateur|m||3603||radiator
braguette|f||4217||fly (trousers)
chiot|m||4218
liqueur|f||4219||liqueur
monumental|a|monumentale|2759
flux|m||4220
présidence|f||501||presidency
charnel|a|charnelle|4221
hiérarchie|f||4222||hierarchy / management
secte|f||1660
fraternité|f||220
hypocrisie|f||1011
frayeur|f||4017||fright
godasse|f||4223
orientation|f||3383||guidance / direction
réveillon|m||405||New Year's Eve / Christmas Eve dinner
ghetto|m||4224
peloter|v||3166|1
tumulte|m||4225
dégringoler|v||4226|1
embuscade|f||4227
thon|m||4228||tuna
haut-parleur|m||4229||loudspeaker
dureté|f||2733
salutation|f||317
crasseux|a|crasseuse|3605
hardi|a|hardie|4230
légèreté|f||771||lightness
fable|f||4231
abondance|f||4232
blasphème|m||4233
chignon|m||4234
tracteur|m||828||tractor
aquarium|m||4235||aquarium
déceler|v||4236|1è
ensevelir|v||4237|2
crève|f||3239
pourchasser|v||4238|1
pleinement|d||275||fully
articuler|v||4239|1|to pronounce clearly / to articulate|0
taillis|m||827
affranchir|v||4240|2
approbation|f||4241||approval
piment|m||4242||chilli
vitamine|f||4243||vitamin
rétrécir|v||4244|2|to shrink|0
sursis|m||4245
poivre|m||4246||pepper
solidarité|f||1517||solidarity
filon|m||4247
enivrer|v||4248|1
pédale|f||3728||pedal
rudement|d||4249
tristement|d||570||sadly
troublé|a|troublée|1741
brigand|m||4250
campus|m||4251
frange|f||2574
costard|m||4252||suit (informal)
lié|a|liée|4253
limace|f||4254
tapisserie|f||1378
tribune|f||1396||stand (stadium) / opinion column
régir|v||1291|2
réservé|a|réservée|1232||reserved / booked
racler|v||3789|1
sonde|f||4255
virgule|f||4256||comma
tram|m||4257
cale|f||4258
nombril|m||4259||belly button
habileté|f||881
néné|m||4260
rayonner|v||1295|1
crash|m||4261
cachot|m||337
charogne|f||4262
décapiter|v||4263|1
timidité|f||1963||shyness
humiliant|a|humiliante|2212||humiliating
vertueux|a|vertueuse|1688
sachet|m||4264||sachet / small bag
dot|f||4265
proverbe|m||4266||proverb
occupant|m||223
distant|a|distante|1178||distant
intrus|m||4267
fraction|f||4268||fraction
dénouer|v||2545|1
maçon|m||4269||builder / bricklayer
chuter|v||1449|1|to fall / to drop
crinière|f||4270
iris|m||4271
orgue|m||4272||organ (instrument)
techniquement|d||4273||technically
rappliquer|v||1557|1
spécimen|m||4274
capot|m||4275||bonnet / hood (car)
largeur|f||1096||width
goudron|m||4276
solo|m||4277||solo
dédaigner|v||3743|1
finale|f||153||final
taverne|f||4278
bricoler|v||4279|1|to do DIY / to tinker with|0
moniteur|m||4280||instructor / monitor
lagune|f||4281
ligoter|v||4282|1
arnaquer|v||3735|1|to rip off / to scam|0
aspiration|f||2097
pépin|m||4283
septième|a|=|4284||seventh
relevé|a|relevée|286
souder|v||4285|1
fumant|a|fumante|4286
merveilleusement|d||4287
bordure|f||1883||border / edge
enjeu|m||4288||stake / issue
grillage|m||1631||wire fence
hérisser|v||4289|1
résulter|v||4290|1|to result|de
fournisseur|m||1314||supplier / vendor
store|m||4291||blind
dix-neuf|g||4292||19
gouvernante|f||4293
astronaute|x||4294
script|m||4295||script
sécuriser|v||638|1|to secure
battant|m||4296
suédois|a|suédoise|4297||Swedish
norme|f||560||standard
saper|v||4298|1
pet|m||4299
rectifier|v||4300|1|to correct|0
distinct|a|distincte|4107||distinct
inaperçu|a|inaperçue|4301
lucidité|f||3719
parfumé|a|parfumée|1179||scented / flavoured
gamme|f||4302||range (products)
similaire|a|=|4303||similar
fermeté|f||302||firmness
vigilant|a|vigilante|4304||vigilant / watchful
alléger|v||4305|1é|to lighten|0
éveillé|a|éveillée|1492||awake
athlète|x||4306||athlete
noircir|v||4307|2
veinard|m||1672
glacier|m||749
troublant|a|troublante|1741
guet|m||4308
évènement|m||1092||event
statistique|f||4309||statistic
assassiné|a|assassinée|1106
nécessairement|d||4310||necessarily
peluche|f||4311||soft toy
neutraliser|v||4312|1
fouiner|v||4313|1
fugitif|m||4314
sève|f||4315
intendant|m||4316
imprévu|a|imprévue|35||unexpected
chronique|f||4317||column / chronic
greffe|x||4318
licencier|v||3177|1|to lay off / to fire
ignorant|a|ignorante|445||ignorant
séduction|f||2020
fatalité|f||2233
magnétique|a|=|790
divertissement|m||4319||entertainment
se lamenter|v||3473|1
croc|m||4320
arcade|f||4321
spectaculaire|a|=|4322||spectacular
idiotie|f||791
nounou|f||4323||nanny
motiver|v||1856|1|to motivate|0
majestueux|a|majestueuse|4324
implacable|a|=|4325
exclusif|a|exclusive|4326||exclusive
tournure|f||274||turn (of phrase)
patiemment|d||4327||patiently
concret|a|concrète|4328||concrete / practical
torpeur|f||4329
varier|v||3985|1|to vary
écrasé|a|écrasée|836
croyant|a|croyante|63||religious
appréhender|v||4330|1|to dread / to grasp|0
performance|f||4331||performance
démoniaque|a|=|4332
transparence|f||2434||transparency
marraine|f||4333||godmother
futile|a|=|4334||trivial / pointless
obstination|f||3290
miniature|f||4335
utilisation|f||453||use / usage
pogne|f||2409
signor|m||4336
conspiration|f||4337
abstrait|a|abstraite|4338||abstract
se spécialiser|v||4339|1|to specialise
exclusivement|d||4340||exclusively
pantin|m||1052
inachevé|a|inachevée|1182
lavage|m||756||washing
acquiescer|v||4341|1
mi-voix|f||4342
maintien|m||4343||keeping / maintenance
estrade|f||4344
ravisseur|m||898
potentiel|m||4345||potential
martyre|x||4346
piaillement|m||4347
e-mail|m||4348||email
moisson|f||4349||harvest
agricole|a|=|4350||agricultural
bredouiller|v||4351|1
restituer|v||4352|1|to return / to give back|0
défenseur|m||996||defender
fraternel|a|fraternelle|220
planté|a|plantée|1017
déballer|v||4353|1|to unpack / to unwrap|0
routier|a|routière|331||road (related to)
raciste|a|=|4354||racist
sagement|d||4355||wisely / quietly
jetée|f||4356
néon|m||4357||strip light / neon
mi-chemin|m||4358||halfway
conforme|a|=|520||compliant / consistent
hockey|m||4359||hockey
platane|m||4360
onduler|v||4361|1
symbolique|a|=|2165||symbolic
ambigu|a|ambiguë|4362||ambiguous
flocon|m||4363||flake
vestibule|m||4364
chômeur|m||2775||unemployed person
géomètre|x||795
visser|v||4365|1|to screw (in)|0
paiement|m||221||payment
boulet|m||420
lingerie|f||1589||lingerie
lieue|f||4366
cartable|m||468||school bag
obéissance|f||4367
parapet|m||4368
éloge|m||4369||praise
chaton|m||569
impassible|a|=|1195
coloré|a|colorée|4370||colourful
défoncé|a|défoncée|1255
miche|f||4371
métamorphose|f||4372
avortement|m||4076
imprudent|a|imprudente|1374
ovale|a|=|4373||oval
ample|a|=|4374||loose / ample
carburant|m||4375||fuel
svp|d||4376||please (short form)
supposition|f||262||assumption
argenté|a|argentée|4377
crisser|v||1011|1
matos|m||4378
limité|a|limitée|1254||limited
obsèques|f||4379||funeral
pair|m||4380
tueuse|f||4381
finesse|f||4382
portion|f||185||portion
irlandais|a|irlandaise|4383||Irish
rigolade|f||1136
notre-dame|f||4384
rangé|a|rangée|585||tidy
assigner|v||4385|1
aisé|a|aisée|4386||well-off / easy
dupe|a|=|4387
juron|m||4388
opium|m||4389
syllabe|f||4390||syllable
ferveur|f||4391
gaulois|m||4392
indulgent|a|indulgente|3512
apprentissage|m||55||learning / apprenticeship
frêle|a|=|4393
loque|f||4394
choir|v||4395
stimuler|v||4396|1|to stimulate|0
tirage|m||192||draw / print run
fanfare|f||4397
satin|m||4398
parachute|m||4399||parachute
soumission|f||89
vêtu|a|vêtue|4400||dressed
batteur|m||340||drummer / whisk
contribution|f||2944||contribution
inexplicable|a|=|322||inexplicable
divertir|v||4319|2|to entertain|0
persécuter|v||4401|1
immaculé|a|immaculée|4402
se recroqueviller|v||4403|1
comptabilité|f||310||accounting
tarer|v||4404|1
exclamation|f||3753
tilleul|m||4405
prévision|f||35||forecast
revient|m||35||cost price
teinte|f||4406
infect|a|infecte|3203
coffre-fort|m||4407||safe
multicolore|a|=|4408
contradictoire|a|=|4409||contradictory
niche|f||3644||niche / kennel
pupille|x||4410
abréger|v||4411|1é|to shorten|0
bouleversé|a|bouleversée|2051||deeply upset
flatteur|a|flatteuse|2181
parfumer|v||1179|1|to flavour / to perfume|0
affût|m||4412
écaille|f||4413
bourdonner|v||4414|1
avant-bras|m||4415||forearm
hibou|m||4416
trente-cinq|g||4417||thirty-five
verbe|m||4418||verb
infant|m||3842
juridique|a|=|4419||legal
véranda|f||4420||conservatory
atteint|a|atteinte|4421||reached / affected
capricieux|a|capricieuse|2601||temperamental / moody
los|m||4422
laurier|m||4423
premièrement|d||167||firstly
emmerdeur|m||3971
docile|a|=|4424
maquette|f||3336||mock-up / wireframe
recrue|f||736||recruit
arche|f||2988||arch
liasse|f||4425||wad / bundle
osciller|v||4426|1
préparatif|m||4427||preparations
qualifié|a|qualifiée|1234||qualified
score|m||4428||score
anarchie|f||4429
involontaire|a|=|29||unintentional
égoïsme|m||4430||selfishness
arête|f||4431||fish bone
intrusion|f||4432
poisse|f||750
bourdonnement|m||4414
balbutier|v||4433|1
chargeur|m||587||charger
vocal|a|vocale|261||vocal
digue|f||4434
approprié|a|appropriée|3850||appropriate
fissure|f||4435||crack
mollo|d||4436
convaincant|a|convaincante|968||convincing
déferler|v||4437|1
hollandais|a|hollandaise|4438||Dutch
foudroyer|v||4439|1
austère|a|=|4440
doyen|m||4441
déluge|m||4442
hot-dog|m||4443
principalement|d||1246||mainly
privilégié|a|privilégiée|2508||privileged
hospitaliser|v||4444|1
vortex|m||4445
pétrir|v||3084|2
soyeux|a|soyeuse|4446
nouille|f||4447
invraisemblable|a|=|222||unlikely / incredible
collant|m||4448||tights / sticky
exposé|m||262||presentation / talk
annuaire|m||3998||directory
dure|f||4449
éclabousser|v||4450|1|to splash|0
lande|f||4451
patin|m||4452
sérail|m||4453
palme|f||3315
calomnie|f||4454
gazer|v||4455|1
improbable|a|=|2426||unlikely
livreur|m||304||delivery person
libéral|a|libérale|442
marqué|a|marquée|597||marked
échauffer|v||4456|1|to warm up|0
moralité|f||1804
nationalité|f||967||nationality
maestro|m||4457
simplifier|v||451|1|to simplify
boueux|a|boueuse|4458
trot|m||4459
engourdir|v||4460|2
usure|f||4461||wear and tear
bobine|f||4462||reel / coil
mirage|m||4463
satisfaisant|a|satisfaisante|1479||satisfactory
escale|f||817||stopover
paillasse|x||1915
étroitement|d||1440||closely
courtois|a|courtoise|3846||courteous
œillet|m||4464
pochette|f||715||folder / sleeve
épouvante|f||2766
métaphore|f||4465
réglé|a|réglée|733||settled / paid
samba|f||4466
autocar|m||4467||coach (bus)
guêpe|f||4468||wasp
relâche|f||436||day off / break
veillée|f||405
natte|f||4469
dictature|f||4470
opaque|a|=|4471||opaque
chavirer|v||4472|1
tropical|a|tropicale|4473||tropical
terrorisme|m||2532||terrorism
triomphant|a|triomphante|2217
archevêque|m||4474
buée|f||4475||condensation / steam
consentement|m||136||consent
soigné|a|soignée|1069||neat / carefully done
hagard|a|hagarde|4476
importuner|v||4477|1
bride|f||4478
cocotte|f||4479
grommeler|v||4480|12a
faner|v||4481|1|to wilt|0
dérailler|v||4482|1
hospice|m||4483
palpiter|v||4052|1
tortiller|v||4484|1
truquer|v||4485|1
bridge|m||4486
boudin|m||3711
prétendu|a|prétendue|79||so-called
moutarde|f||1917||mustard
sillage|m||4487
outrage|m||2754||insult / outrage
pénal|a|pénale|273
défait|a|défaite|15
arpenter|v||4488|1
détendu|a|détendue|79||relaxed
interrogation|f||980||question / test
sacoche|f||4489||bag / satchel
damner|v||4490|1
soprano|x||4491
flambeau|m||3293
fresque|f||4492
insouciant|a|insouciante|4493
villageois|m||4494
poétique|a|=|1564||poetic
morue|f||4495
barbecue|m||4496||barbecue
cache|m||337||cache / cover
endommager|v||4497|1|to damage|0
granit|m||4498
bagarrer|v||2058|1|to fight|0
décomposer|v||262|1|to break down|0
chausson|m||804||slipper / turnover (pastry)
compact|a|compacte|4499||compact
caïd|m||4500
surnaturel|a|surnaturelle|779
indécis|a|indécise|3930||undecided / indecisive
publicitaire|a|=|999||advertising (related to)
partition|f||97||sheet music
attendu|a|attendue|79||expected
fondateur|m||1715||founder
bandage|m||194||bandage
impénétrable|a|=|1199
enveloppé|a|enveloppée|1955
romancier|m||4501
édifier|v||4502|1
attache|f||962||clip / fastener
penché|a|penchée|907
pâtissier|m||3309||pastry chef
supplément|m||1050||extra charge / supplement
morveux|m||4503
caniveau|m||4504
paisiblement|d||4505||peacefully
interdiction|f||4506||ban
figé|a|figée|4507
optimiste|a|=|4508||optimistic
roulé|a|roulée|636||rolled
zèbre|m||4509
antécédent|m||4510
pèlerinage|m||3509
faisceau|m||4511
moisir|v||4349|2|to go mouldy|-
nourri|a|nourrie|941
sillon|m||4512
tinter|v||4513|1
provenance|f||47||origin
terminal|m||479||terminal
tapir|v||4514
proviseur|m||2731||head teacher (lycée)
malice|f||4515
matériau|m||4516||material
shopping|m||4517||shopping
comprimé|m||4518||tablet / pill
pulvériser|v||4519|1
piler|v||4520|1
déplorer|v||365|1|to deplore|0
rayure|f||4521||stripe / scratch
irrégulier|a|irrégulière|2019||irregular
torpille|f||4522
cavaler|v||400|1
intestin|m||4523
supériorité|f||209||superiority
crevé|a|=|3239
horde|f||4524
sabotage|m||2699
légalement|d||599||legally
initial|a|initiale|4061||initial
horizontal|a|horizontale|4525||horizontal
épice|f||3289||spice
étui|m||4526||case / cover
conservatoire|m||4527
jupon|m||4528
modeler|v||1504|1è
intégrité|f||3270||integrity
morbide|a|=|4529
potage|m||4530||soup
incomparable|a|=|1599||incomparable
râle|m||4531
surplus|m||4532||surplus
coursier|m||254||courier
forestier|a|forestière|4533
cime|f||4534
hublot|m||4535
aspirateur|m||2097
indic|m||1162
auditeur|m||2496
rubrique|f||4536||section / heading
duper|v||4537|1
guignol|m||4538
nécessiter|v||930|1|to require|0
barricade|f||4539
traducteur|m||1848||translator
jeep|f||4540
étinceler|v||4188|12a
terrer|v||4185|1
rechange|m||203||spare (de rechange)
mesquin|a|mesquine|4541
délicatement|d||1558||delicately
homosexualité|f||4542
marteler|v||2389|1è
carriole|f||4543
classé|a|classée|656
géographie|f||4544||geography
manif|f||4545||demonstration (informal)
sollicitude|f||3504
croquis|m||3320||sketch
effectif|m||459||workforce / headcount
bafouiller|v||4546|1
crouler|v||4547|1
distraitement|d||3860
fiévreux|a|fiévreuse|4548
riposter|v||4549|1
suivi|m||57||follow-up / monitoring
camoufler|v||4550|1
messire|m||4551
clochette|f||1684
antibiotique|m||4552||antibiotic
fascination|f||2235
vanne|f||4553
nuée|f||4554
réduction|f||1318||discount / reduction
croissance|f||1144||growth
gâchette|f||1187
sous-titrer|v||1233|1|to subtitle|0
embaumer|v||4555|1
mosquée|f||4556
cramer|v||4557|1
israélien|a|israélienne|4558
orthographe|f||4559||spelling
clodo|m||4560
magistrat|m||4561
cavale|f||400
impur|a|impure|4562
ronflement|m||2813||snoring
partant|a|partante|97||up for it (informal)
déménagement|m||1432||house move / office move
noël|m||4563||Christmas
va-et-vient|m||4564||coming and going
verdure|f||4565
acceptable|a|=|407||acceptable
pâleur|f||4566
regrouper|v||549|1|to group together|0
friser|v||2517|1
immuable|a|=|4567
soviet|m||2254
affaisser|v||4568|1
sensationnel|a|sensationnelle|1438||sensational
affolé|a|affolée|2785
altérer|v||4569|1é|to alter / to spoil|0
convier|v||4570|1|to invite|0
sceau|m||4571
encens|m||4572
fredonner|v||4573|1
haleter|v||4574|1è
embarquement|m||1502||boarding
fleuri|a|fleurie|519
pacifique|a|=|4575
âpre|a|=|4576
bégayer|v||4577|1y
insuffisant|a|insuffisante|2035||insufficient
éjecter|v||4578|1|to eject|0
sélection|f||4579||selection
compensation|f||2129||compensation
punaise|f||4580||drawing pin / bedbug
sorcellerie|f||4581
lunaire|a|=|860
renversé|a|renversée|1493
syndrome|m||4582
dévotion|f||43
marécage|m||4583
égratignure|f||4584
tatouer|v||2929|1
mime|m||4585
scoop|m||4586
tapisser|v||1378|1
kidnapping|m||4587
virée|f||4588||trip / outing
ferré|a|ferrée|4589
entrepreneur|m||55||entrepreneur
au-dehors|d||4590
consigner|v||3121|1
coriace|a|=|4591
trimer|v||4592|1
atteler|v||4593|12a
relaxer|v||3715|1|to relax|0
parenthèse|f||4594||bracket / parenthesis
virginité|f||4595
pourcentage|m||4596||percentage
dégainer|v||4597|1
rafler|v||4598|1
grimacer|v||2507|1
attrait|m||4599||appeal / attraction
prodiguer|v||3483|1
successeur|m||1128||successor
doublure|f||1208
démentir|v||387|3|to deny|0
louange|f||4600
multitude|f||4601
recharger|v||587|1|to recharge / to reload|0
charitable|a|=|2307
mât|m||4602
îlot|m||4603
aiguiser|v||4604|1
luxueux|a|luxueuse|4605
sierra|f||4606
débarras|m||913||storage room / good riddance
invincible|a|=|4607||invincible
métropole|f||4608
compréhensible|a|=|3014||understandable
inséparable|a|=|710||inseparable
brasserie|f||4609||brasserie / brewery
compositeur|m||262||composer
millénaire|m||4610
osier|m||4611
prompt|a|prompte|4612
crissement|m||1011
dérive|f||1942
rouille|f||2740||rust
pétrifier|v||3084|1
ulcère|m||4613
affliger|v||4614|1
blaireau|m||4615
effacé|a|effacée|1172
junkie|m||4616
oblique|a|=|4617
station-service|f||4618||petrol station
impératrice|f||2758
complaisance|f||602
orgueilleux|a|orgueilleuse|2026
repli|m||166
sommer|v||4619|1
émotionnel|a|émotionnelle|1277||emotional
bourbon|m||4620
hésitant|a|hésitante|915||hesitant
anguille|f||4621
clamer|v||1461|1
gravure|f||491||engraving
vainement|d||4622
au-devant|d||4623
avare|a|=|4624||stingy / miserly
aventurier|m||3869
osseux|a|osseuse|4625
gratis|d||1857||free of charge
val|m||4626
calvaire|m||4627
impérieux|a|impérieuse|2758
tunique|f||4628
affirmatif|a|affirmative|1450||affirmative
senteur|f||136
rôti|m||4629||roast
levier|m||4630||lever
particule|f||1345
surf|m||4631||surfing
publiquement|d||4632||publicly
imprimerie|f||2275||printing house
fixement|d||4633
cambrioleur|m||3562||burglar
grisâtre|a|=|4634
ratisser|v||4635|1
successivement|d||4636||in turn / successively
écœurer|v||4637|1
manquant|a|manquante|293||missing
énervé|a|énervée|1108||annoyed
amande|f||4638||almond
cinquantaine|f||4639||about fifty
pommier|m||4640
support|m||185||medium / support
hormis|g||4641
rébellion|f||3221
anatomie|f||4642
emprunt|m||1413||loan
gâté|a|gâtée|4643
observateur|m||844||observer
déplaisant|a|déplaisante|166
parterre|m||97
épingler|v||2945|1
ensoleillé|a|ensoleillée|4644||sunny
crépiter|v||3081|1
grincement|m||3232
klaxonner|v||4645|1|to honk|-
sillonner|v||4646|1
filtre|m||4647||filter
hectare|m||4648
brousse|f||4649
éphémère|a|=|4650||short-lived
millimètre|m||4651||millimetre
parchemin|m||4652
teinter|v||2718|1
extirper|v||4653|1
trèfle|m||4654||clover
overdose|f||4655
traire|v||630|3
grelotter|v||4656|1
appréhension|f||4657
milice|f||4658
circulaire|a|=|2006||circular
fax|m||4659
surcharger|v||587|1|to overload|0
camelote|f||4660
colosse|m||4661
béant|a|béante|4662
forgeron|m||2849
spécifique|a|=|811||specific
excursion|f||4663||trip / excursion
patriote|x||4664
sévir|v||4665|2
jules|m||4666
faiblir|v||1141|2
délaisser|v||77|1|to neglect|0
séparément|d||710||separately
ampleur|f||4374||extent / scale
mutuel|a|mutuelle|4667||mutual
coût|m||4668||cost
défaillance|f||1124
douillet|a|douillette|4669
musclé|a|musclée|1841||muscular
immortalité|f||118
tuteur|m||4670||guardian / supervisor (internship)
internet|m||967||internet
révision|f||35||revision / service (car)
manigancer|v||4671|1
saule|m||4672
yaourt|m||4673||yoghurt
gelé|a|=|4674||frozen
meute|f||4675
côtoyer|v||4676|1|to mix with / to be around|0
embellir|v||4677|2|to make more attractive|0
dégrader|v||4678|1|to deteriorate / to damage|0
brancard|m||4679
défigurer|v||1544|1
guéridon|m||4680
descendant|m||278
embraser|v||461|1
établi|a|établie|1288||established
camping|m||4681||camping / campsite
brioche|f||4682||brioche
bronzé|a|bronzée|3179||tanned
justesse|f||156
réacteur|m||744
fuser|v||434|1
propreté|f||1796||cleanliness
accordéon|m||138||accordion
apôtre|m||4683
stupéfiant|a|stupéfiante|4684
vétérinaire|x||4685||vet
asperger|v||4686|1
livret|m||304||booklet / savings account
baïonnette|f||4687
torcher|v||2968|1
labourer|v||4688|1
ivoire|m||4689
arrogance|f||4167||arrogance
navigation|f||2913||browsing / navigation
chanoine|m||4690
sondage|m||4255||poll / survey
infarctus|m||4691||heart attack
gradé|m||3438
teindre|v||4692|3|to dye|0
abbaye|f||4693
anticiper|v||4694|1|to anticipate
taudis|m||4695
renvoi|m||4696||dismissal / return
amas|m||4697
instinctivement|d||4698
végétation|f||4699
limousin|m||4700
vérification|f||646||check / verification
abattu|a|abattue|340||dejected
séminaire|m||4701||seminar
résumé|m||2899||summary (NOT "résumé"/CV)
directive|f||849||instruction / directive
patauger|v||4702|1
culpabiliser|v||2832|1
recopier|v||1783|1
voyeur|m||4703
saucisson|m||2360||dry sausage
embarrassé|a|embarrassée|4704||embarrassed
affreusement|d||4705
fléchir|v||557|2|to bend / to weaken|0
astuce|f||4706||tip / trick
bungalow|m||4707
soustraire|v||4708|3|to subtract|0
guirlande|f||4709
naïveté|f||4710||naivety
enclos|m||4711
hypnotiser|v||4712|1
frimer|v||4713|1|to show off|-
émeraude|f||4714
bossu|m||4715
penchant|m||907
maternité|f||121||maternity / maternity ward
toxique|a|=|4716||toxic
redemander|v||96|1|to ask again|0
abonnement|m||4717||subscription
ex-mari|m||4718||ex-husband
piquant|a|piquante|953||spicy / hot
pénitence|f||4719
ronronner|v||4720|1
souplesse|f||2674||flexibility
hautain|a|hautaine|4721
courtisan|m||4722
glaise|f||4723
feuilleton|m||862||TV series / soap
rigoureux|a|rigoureuse|4724||rigorous
éprendre|v||55|3
radeau|m||4725
indigène|x||4726
imposant|a|imposante|262||imposing
amour-propre|m||4727||self-esteem
duvet|m||4728
aplomb|m||4729||self-assurance
communal|a|communale|1186
contexte|m||4730||context
naze|a|=|4731
ouvertement|d||176||openly
sonder|v||4255|1|to poll / to sound out|0
omettre|v||4732|3|to omit|0
firme|f||1224||firm / company
arraché|a|arrachée|767
attester|v||4733|1
voûté|a|voûtée|2885
garanti|a|garantie|1971||guaranteed
zombie|m||4734
révérence|f||499
once|f||4735
bruyamment|d||4736||noisily
gala|m||4737||gala
stationner|v||4738|1|to park|0
séjourner|v||4739|1|to stay
attrister|v||4740|1
déjouer|v||158|1
péniblement|d||2045||with difficulty
vaincu|a|vaincue|1546
délibérément|d||442||deliberately
délirant|a|délirante|2596
déserteur|m||1398
embrasse|f||4741
ruminer|v||4742|1
vallon|m||4743
menuisier|m||4744||carpenter / joiner
précipité|a|précipitée|1498
instinctif|a|instinctive|1771
bienveillance|f||4745||kindness / goodwill
bouclé|a|bouclée|1681||curly
stabiliser|v||4746|1|to stabilise|0
tee-shirt|m||4747||T-shirt
asperge|f||4686||asparagus
crucifier|v||4748|1
atteinte|f||4749||damage / attack
balustrade|f||4750
miséricordieux|a|miséricordieuse|3263
bassine|f||4751||basin
terminus|m||4752||last stop
exhaler|v||4753|1
griser|v||4754|1
contrainte|f||2960||constraint
adoptif|a|adoptive|1931
braver|v||1387|1
crac|m||4755
enquêteur|m||1065||investigator
vernir|v||4171|2
grognement|m||2622
eunuque|m||1870
voguer|v||4756|1
détonation|f||4757
passionnément|d||2961
ingénieux|a|ingénieuse|1998
ambulant|a|ambulante|1743
passe-temps|m||4758||hobby
céréale|f||4759||cereal
glauque|a|=|4760
instantanément|d||4761||instantly
âcre|a|=|4762
handicapé|m||4763||disabled person
roupiller|v||4764|1
dansant|a|dansante|503
préservatif|m||2135
volaille|f||4765||poultry
huissier|m||4766
pressant|a|pressante|412
barder|v||4767|1
surveillant|m||405||supervisor / invigilator
hareng|m||4768
retrouvaille|f||4769
bandeau|m||194||headband / banner
ogre|m||4770
quille|f||4771||skittle / keel
violation|f||1083||violation / breach
embouteillage|m||776||traffic jam
bactérie|f||4772||bacterium
veilleuse|f||405
écossais|a|écossaise|4773||Scottish / tartan
chuchotement|m||2339
format|m||4774||format
paradoxe|m||4775||paradox
prune|f||4776||plum / fine (informal)
temporel|a|temporelle|84
mutuellement|d||4777
croisement|m||1144||intersection
contremaître|m||194
réessayer|v||144|1y|to try again|0
motivation|f||1856||motivation
hameau|m||4778
moucher|v||1411|1
posture|f||668||posture
ragoût|m||4779||stew
grossièreté|f||251||rudeness / coarseness
rocheux|a|rocheuse|1706
romanesque|a|=|4780
changé|a|changée|203
antiquaire|x||2878||antique dealer
éponger|v||2951|1
introuvable|a|=|75||nowhere to be found
mentalité|f||387||mentality
échéance|f||4781||due date / deadline
adéquat|a|adéquate|4782||appropriate / suitable
amplifier|v||4374|1|to amplify|0
précipitamment|d||4783
béquille|f||4784
peuplier|m||546
estomper|v||4785|1
épuisement|m||1529||exhaustion
virilité|f||3525
rusé|a|rusée|4786||cunning
informatique|a|=|4787||IT (related to)
vingt-trois|g||4788||twenty-three
mouler|v||2671|1
gymnase|m||4789||sports hall
forge|f||2849
proprio|m||4790||landlord (informal)
chimère|f||3061
vinaigre|m||4791||vinegar
pardessus|m||4792
adoption|f||1931||adoption
pneumonie|f||4793
éternuer|v||1307|1|to sneeze|-
baratin|m||4794
campement|m||3107
sèchement|d||755
froideur|f||463
pôle|m||4795
cornet|m||2645||cone (ice cream)
laideur|f||4796
prospérité|f||4797
documentaire|m||1785||documentary
engagé|a|engagée|735||committed
interruption|f||4798||interruption
saloon|m||4799
vénérable|a|=|3917
mollement|d||4800
ravaler|v||1110|1
fréquentation|f||1763
réfectoire|m||4801||canteen
fonctionnement|m||1255||operation / running
coûteux|a|coûteuse|759||costly
souveraineté|f||3643
allergie|f||3736||allergy
bestiau|m||4802
loucher|v||3192|1
présidentiel|a|présidentielle|501||presidential
trouvaille|f||4769||find
universitaire|a|=|1170||university (related to)
illico|d||4803||right away (informal)
immigration|f||4804||immigration
livide|a|=|4805
adultère|m||1663
dissuader|v||4806|1|to dissuade|0
polka|f||4807
colossal|a|colossale|4661
branché|a|branchée|1230||trendy / plugged in
déprimant|a|déprimante|3091||depressing
désaccord|m||138||disagreement
minorité|f||2876||minority
inacceptable|a|=|407||unacceptable
douanier|m||3407||customs officer
cultivé|a|cultivée|1673||cultured
trompeur|a|trompeuse|472||misleading
dévier|v||4808|1|to divert / to deviate|0
désastreux|a|désastreuse|2167||disastrous
fanatique|x||4809||fanatic
épars|a|éparse|4810
rabaisser|v||3040|1|to belittle|0
mauviette|f||292
lucarne|f||4811
retaper|v||857|1
résignation|f||566
poney|m||4812
pastèque|f||4813||watermelon
maille|f||2503
inimaginable|a|=|327||unimaginable
épouvanter|v||2766|1
plongeur|m||1045
jockey|x||4814
restauration|f||1015||catering / restoration
renfermer|v||4815|1
tâtonner|v||4816|1
gestion|f||548||management
opérationnel|a|opérationnelle|4817||operational
pivoter|v||4818|1
épaissir|v||1328|2
gland|m||4819
tac|m||4820
latte|f||4821
larve|f||4822
par-delà|g||4823
amabilité|f||4824||kindness
eau-de-vie|f||4825
raid|m||4826
théâtral|a|théâtrale|1023
guéri|a|guérie|271
fessée|f||4827
expérimenter|v||4828|1|to experiment
châtier|v||569|1
maladresse|f||823||clumsiness / blunder
aumône|f||4829
affectation|f||1970||assignment / posting
alphabet|m||4830||alphabet
apitoyer|v||4831|1
enragé|a|enragée|3530
hargneux|a|hargneuse|4832
avalanche|f||4833||avalanche
bahut|m||4834
banalité|f||2342||commonplace
douille|f||4669
oppression|f||4835
pourpre|a|=|4836
horriblement|d||4837
implant|m||1017
réintégrer|v||3270|1é
cruellement|d||1420
verbal|a|verbale|4418||verbal
employeur|m||1437||employer
versant|m||1236
réservation|f||1232||booking
joyeusement|d||4838||happily
résistant|a|résistante|1146||hard-wearing / resistant
barbouiller|v||4839|1
figurant|m||1544
remédier|v||2219|1|to put right / to remedy|à
réverbère|m||4840||street lamp
schéma|m||4841||diagram
gobelet|m||3772||cup / paper cup
bafouer|v||4842|1
rôtir|v||4843|2|to roast|0
siéger|v||1238|1é
abattoir|m||340
mimer|v||4844|1|to mime|0
cornichon|m||3644||gherkin
concitoyen|m||4845
fumeur|m||627||smoker
négligence|f||2516||negligence
représaille|m||4846
immensité|f||1062
vertigineux|a|vertigineuse|2305
fabricant|m||4847||manufacturer
inquisition|f||1229
jacques|m||4848
rabbi|m||4849
jeté|a|jetée|4850
paragraphe|m||4851||paragraph
aisselle|f||4852||armpit
trip|m||4853
alarmer|v||2182|1|to alarm|0
entonner|v||4854|1
doctrine|f||4855
déambuler|v||4856|1
relique|f||4857
attribution|f||2583||allocation / assignment
informateur|m||520
abrutir|v||1909|2
désactiver|v||1512|1|to deactivate / to turn off|0
escalade|f||817||climbing / escalation
goulot|m||4858
détonateur|m||4757
météorite|f||4859
borné|a|bornée|2569
colorer|v||4860|1|to colour|0
enterré|a|enterrée|218
bannière|f||4861
bu|a|bue|4862
hoquet|m||4863||hiccups
relayer|v||4864|1y|to relay / to pass on|0
taxe|f||4865||tax
mayonnaise|f||4866||mayonnaise
écœurant|a|écœurante|4637||sickening
ruser|v||1737|1
planning|m||4867||schedule / plan
cigale|f||4868
correspondant|m||1775||pen pal / contact
hérésie|f||3244
biographie|f||4869||biography
moralement|d||1804||morally
ra|m||4870
réalisation|f||863||achievement / production
éventualité|f||3337||possibility
infidèle|a|=|1521||unfaithful
vingt-deux|g||4871||twenty-two
vitrail|m||4872
méga|a|=|4873
solidement|d||1517||firmly
animation|f||699||animation / facilitation
frémissement|m||2829
méticuleux|a|méticuleuse|4874
décamper|v||3107|1
contrée|f||698
esthétique|a|=|4875||aesthetic
meubler|v||1166|1|to furnish|0
citerne|f||4876
trio|m||4877
seigneurie|f||497
malhonnête|a|=|1076||dishonest
divinité|f||1592
poulain|m||4878
arborer|v||4879|1
conditionnel|a|conditionnelle|4880||conditional
fourche|f||3130
ruche|f||4881
précipitation|f||1498
clameur|f||1461
extravagant|a|extravagante|1394
sévèrement|d||2205
précoce|a|=|4882||early
revendiquer|v||390|1|to claim / to demand|0
ballade|f||4883
fiscal|a|fiscale|4884
infaillible|a|=|4885
prometteur|a|prometteuse|89||promising
désapprouver|v||1819|1
antidote|m||4886
respecté|a|respectée|4887
percuter|v||4888|1
orgie|f||4889
inépuisable|a|=|1529
palpitant|a|palpitante|4052
impoli|a|impolie|3148||rude
stupidité|f||908||stupidity
immatriculation|f||4890||registration (vehicle)
porte-bonheur|m||4891||lucky charm
blafard|a|blafarde|4892
déchirant|a|déchirante|1324
bâtisse|f||4893
furie|f||1419
émoi|m||4894
éventrer|v||4895|1
aigre|a|=|4896||sour
maritime|a|=|4897||maritime / seaside
refouler|v||976|1
poivrot|m||4898
absurdité|f||1602
cor|m||4899
flâner|v||4900|1
franco|d||4901
spasme|m||4902
primo|d||4903
irritation|f||2555||irritation
éthique|f||4904||ethics
barbu|a|barbue|1391||bearded
gourer|v||4905|1
hêtre|m||4906
façonner|v||291|1
transaction|f||4907||transaction
mutant|m||4908
vendu|m||390
entrouvert|a|entrouverte|4909
froissé|a|froissée|3596
historien|m||2401||historian
affront|m||731
raccourcir|v||3976|2|to shorten|0
sceptique|a|=|4910||sceptical
broussaille|f||4911
promo|f||2498||promo / special offer / year group
manchette|f||742
repêcher|v||672|1
punch|m||4912
ingrédient|m||4913||ingredient
pensif|a|pensive|70
instruit|a|instruite|1562||educated
fortifier|v||2777|1
enfermé|a|enfermée|867||locked in
traverse|f||515
morose|a|=|4914
atrocité|f||2462
dictateur|m||2482||dictator
dessinateur|m||1104||illustrator / designer
joyau|m||4915
somnoler|v||4916|1
amocher|v||4917|1
extinction|f||4918
chiche|a|=|4919
coupole|f||4920
hormone|f||4921||hormone
meule|f||4922
orchidée|f||4923
terrien|a|terrienne|218
éventuellement|d||4924||possibly / if need be
clean|a|=|4925
tourisme|m||2085||tourism
retrousser|v||4926|1
échine|f||4927
progressivement|d||4928||gradually
délinquant|m||4929
ana|m||4930
coïncider|v||2259|1|to coincide
dédain|m||4931||disdain
péniche|f||4932
gorger|v||1056|1
réconciliation|f||2915||reconciliation
couvre-feu|m||4933
ortie|f||4934
héro|f||4935
antre|m||4936
buté|a|butée|4937
deuxièmement|d||1038||secondly
présage|m||412
infirme|x||1224
lin|m||4938
appelé|m||93
noyé|a|noyée|4939||drowned / swamped
quarante-cinq|g||4940||forty-five
assimiler|v||4941|1|to take in / to assimilate|0
halo|m||4942
cruche|f||4943||jug
blasphémer|v||4233|1é
décimer|v||4944|1
renouer|v||2545|1
publication|f||1643||publication / post
confectionner|v||4945|1
rugir|v||4946|2
ferrer|v||4947|1
rayé|a|rayée|4948
tresser|v||2594|1
craintif|a|craintive|1596
urbain|a|urbaine|4949||urban
domination|f||1587
matricule|x||4950
breton|a|bretonne|4951
foireux|a|foireuse|2435
approfondir|v||4952|2|to go deeper into|0
fard|m||4953
mercerie|f||4954
dégouliner|v||4955|1
encouragement|m||254||encouragement
hystérie|f||3641
venin|m||4956
déchiqueter|v||4957|12a
lésion|f||4958
dérision|f||4959
tisane|f||4960||herbal tea
conformément|d||520
regrettable|a|=|669||regrettable
siffloter|v||1845|1
soixante-dix|g||4961||70 (60 + 10)
arc-en-ciel|m||4962||rainbow
normale|f||560
tolérance|f||2424||tolerance
équivalent|m||4963||equivalent
colocataire|x||4964||flatmate / roommate
avant-garde|f||4965
masqué|a|masquée|1393
métamorphoser|v||4372|1
timidement|d||1963||shyly
boussole|f||4966||compass
crucial|a|cruciale|4748||crucial
charlatan|m||4967
prospère|a|=|4797
supposé|a|supposée|262||supposed
dépens|m||70
originaire|a|=|1344
anesthésie|f||4968||anaesthetic
apte|a|=|4969||fit / able
fragilité|f||1657||fragility
frénésie|f||4970
sautiller|v||4971|1
visqueux|a|visqueuse|4972
violette|f||1083
trauma|m||4973
électoral|a|électorale|248||electoral
ténébreux|a|ténébreuse|4974
pouffer|v||4975|1
anomalie|f||4976
mammouth|m||4977
entonnoir|m||4854||funnel
consulat|m||4978
obstinément|d||3290
vétéran|m||4979
cadran|m||4980
saindoux|m||4981
provisoirement|d||4982||temporarily
bienfaiteur|m||4983
prélèvement|m||286||direct debit / sample
caractéristique|f||4984||feature / characteristic
pulsion|f||3814
arène|f||4985
corse|a|=|3898
trimestre|m||4986||quarter (Q1, Q2...)
informe|a|=|520
salve|f||4987
électeur|m||248||voter
évangile|m||4988
d'emblée|d||4989
gueux|m||4990
collision|f||4991||collision
intonation|f||4992||intonation
girafe|f||4993||giraffe
déboutonner|v||4994|1
côtelette|f||4995
fief|m||4996
connexion|f||4997||connection
handicap|m||4763||disability
organique|a|=|1055
bunker|m||4998
furax|a|=|4999
extrait|m||1394||extract
salement|d||2164
méprisant|a|méprisante|55
ici-bas|d||5000
superflu|a|superflue|5001||superfluous
doctorat|m||5002||PhD
excéder|v||5003|1é
tournevis|m||5004||screwdriver
mutilé|a|mutilée|5005
procès-verbal|m||5006
tap|m||5007
suspense|m||4034||suspense
adhérer|v||5008|1é|to join / to stick / to agree
rugueux|a|rugueuse|5009
carapace|f||5010
prospectus|m||5011||leaflet / flyer
archer|m||2988
élastique|m||5012
déporté|m||5013
laissez-passer|m||5014
replacer|v||214|1|to put back|0
fascisme|m||2235
acclamation|f||1461
boutonner|v||4994|1
reconnu|a|reconnue|1317||recognised
hâtif|a|hâtive|2668
sélectionner|v||5015|1|to select|0
détermination|f||479||determination
autruche|f||5016
nomination|f||5017||appointment (to a post)
basse|f||5018
suture|f||5019||stitches
empocher|v||5020|1
enchantement|m||414||delight / enchantment
inondation|f||2974||flood
romance|x||4501
canyon|m||5021
spontanément|d||3995||spontaneously
halle|f||5022
minutieux|a|minutieuse|244
symboliser|v||2165|1|to symbolise|0
coulée|f||523
argenterie|f||186
arsenal|m||5023
agrément|m||1211||approval / pleasure
froidement|d||463||coldly
rai|m||5024
priser|v||55|1
contemporain|a|contemporaine|5025||contemporary
gourde|f||5026||water bottle
porte-monnaie|m||5027||purse / wallet
humer|v||5028|1
trombe|f||5029
mathématique|f||5030||mathematics
dock|m||5031
raffoler|v||2785|1|to be crazy about|de
vestige|m||5032
restriction|f||5033||restriction
amputer|v||5034|1
scooter|m||5035||scooter
forain|a|foraine|5036
martini|m||2389
enquérir|v||1065|3
rationnel|a|rationnelle|184||rational
équipier|m||588||team member
retraité|m||630||retired person
accoutumer|v||5037|1
patiner|v||4452|1|to skate / to make no progress|-
tranchant|a|tranchante|2184||sharp
corporel|a|corporelle|5038||bodily
léopard|m||5039
talentueux|a|talentueuse|1156||talented
déguerpir|v||5040|2
méchamment|d||5041
clerc|m||5042
confins|m||5043
rapprochement|m||449||reconciliation / link
tombant|a|tombante|187
sultan|m||5044
canette|f||5045||can
casquer|v||1934|1
cratère|m||5046
jucher|v||5047|1
lampadaire|m||5048
unanime|a|=|5049
inaugurer|v||5050|1|to inaugurate / to open|0
alcoolique|x||1163||alcoholic
laiteux|a|laiteuse|5051
barricader|v||5052|1
dépouille|f||2950
nouveau-né|m||5053||newborn
bile|f||5054
houle|f||5055
langouste|f||5056
étouffant|a|étouffante|1239||stifling
ter|d||5057
nuptial|a|nuptiale|5058
patio|m||5059
piété|f||2693
dentaire|a|=|647||dental
engrais|m||2584
fagot|m||5060
rebours|d||5061
réfrigérateur|m||5062||refrigerator
larbin|m||5063
traiteur|m||630||caterer
astucieux|a|astucieuse|4706||clever
ave|m||5064
pharaon|m||5065
par-derrière|g||5066
illustration|f||3999||illustration
cocher|m||1508
constellation|f||5067
hacher|v||2651|1|to chop / to mince|0
journalisme|m||81||journalism
occurrence|f||5068
effondrement|m||2107
mangeur|m||189
maturité|f||5069||maturity
orchestrer|v||5070|1
comploter|v||602|1
dinosaure|m||5071||dinosaur
prestigieux|a|prestigieuse|3459||prestigious
traction|f||828
dépanner|v||5072|1|to help out / to repair|0
froissement|m||3596
insérer|v||5073|1é|to insert|0
éclaireur|m||474
conventionnel|a|conventionnelle|5074||conventional
anodin|a|anodine|5075||trivial / harmless
diligence|f||5076
déléguer|v||2904|1é|to delegate
narguer|v||5077|1
somnambule|x||5078
tact|m||5079||tact
ricanement|m||2734
perquisition|f||5080
divaguer|v||5081|1
retenu|a|retenue|101||held up / selected
sous-officier|m||864
syrien|a|syrienne|5082
cynisme|m||5083
coffret|m||1274||gift box
fraîchement|d||2456
épuisant|a|épuisante|1529||exhausting
envol|m||1473
moqueur|a|moqueuse|841
violoncelle|m||5084
cribler|v||5085|1
rejeté|a|rejetée|4850
affluer|v||5086|1
endosser|v||5087|1
fièrement|d||1999||proudly
cheminer|v||411|1
clément|a|clémente|5088
rogne|f||5089
dérangé|a|dérangée|585||disturbed
restau|m||5090||restaurant (informal)
végétarien|a|végétarienne|5091||vegetarian
bohémien|m||5092
équation|f||5093||equation
baigneur|m||1423
visière|f||35
plongeon|m||1045
dément|a|démente|387
tintement|m||4513
affirmation|f||1450||statement
boiteux|a|boiteuse|582
trôner|v||2375|1
frivole|a|=|5094
frustration|f||5095||frustration
diva|f||5096
dépendance|f||974||dependence / addiction
aptitude|f||5097||aptitude / ability
substituer|v||5098|1|to substitute|0
caveau|m||5099
dru|a|drue|5100
bibelot|m||5101
avancement|m||498||progress / promotion
interner|v||967|1
soutane|f||5102
bacon|m||5103||bacon
indiscrétion|f||2902
empester|v||5104|1
joncher|v||5105|1
moustachu|a|moustachue|1769
transe|f||4039
berner|v||5106|1
fréquemment|d||5107||frequently
global|a|globale|3549||overall / global
inconsciemment|d||5108||unconsciously
rêne|f||5109
trousseau|m||3047
infantile|a|=|5110||childish
nageur|m||1432||swimmer
convenablement|d||5111||properly
entretuer|v||122|1
incrédule|a|=|5112
obsédé|m||2706
bienveillant|a|bienveillante|4745||kind / supportive
ego|m||5113||ego
flanelle|f||5114
équitable|a|=|5115||fair
agressivité|f||2610||aggressiveness
autorisé|a|autorisée|1079||authorised
couchette|f||362
tiédeur|f||2166
ketchup|m||5116||ketchup
durable|a|=|688||sustainable / lasting
plouc|m||5117
black|m||5118
pif|m||5119
truffe|f||5120
cobaye|m||5121
imprudence|f||1374||carelessness
perfectionner|v||5122|1|to improve / to perfect|0
trimballer|v||5123|1
prémonition|f||167
scorpion|m||5124
haletant|a|haletante|4574
cafétéria|f||5125||cafeteria
ralliement|m||1655
enseignant|m||1470||teacher
aristocrate|x||5126
avatar|m||5127
augure|m||5128
trimbaler|v||5129|1
biologie|f||3768||biology
mufle|m||5130
fuyant|a|fuyante|5131
subversif|a|subversive|5132
dangereusement|d||5133||dangerously
comparable|a|=|1599||comparable
menacé|a|menacée|1003
désireux|a|désireuse|821||keen / eager
emprise|f||5134
fourguer|v||3122|1
muer|v||1286|1
pingouin|m||5135
trique|f||5136
gringo|m||5137
référer|v||2923|1é|to refer
incorporer|v||5138|1|to incorporate / to mix in|0
bénit|a|bénite|5139
marronnier|m||5140
brevet|m||5141||patent / certificate
immoral|a|immorale|1804
lave|f||5142
microscope|m||2441||microscope
délier|v||248|1
lavande|f||5143||lavender
tapin|m||5144
tourmenté|a|tourmentée|5145
instaurer|v||5146|1|to introduce / to set up|0
scout|m||5147
éruption|f||5148
lilas|m||5149
suspens|m||4034
sommeiller|v||210|1
terrasser|v||5150|1
originel|a|originelle|1344
engraisser|v||5151|1
injurier|v||5152|1
atome|m||3444||atom
probabilité|f||5153||probability
galette|f||3900||flat cake / savoury pancake
à l'improviste|d||5154||unexpectedly
noisette|f||5155||hazelnut
repaire|m||1639
phoque|m||5156
débouler|v||5157|1
partagé|a|partagée|97||shared / divided
réconfortant|a|réconfortante|2320||comforting
démanger|v||189|1|to itch|0
paumé|m||2464
répertoire|m||5158||directory / contacts
entêter|v||5159|1
milicien|m||4658
standard|a|=|3688||standard
élevage|m||286
tondre|v||5160|3|to mow|0
clairon|m||474
fainéant|m||5161
déchirure|f||1324
pédaler|v||3728|1|to pedal|-
brochure|f||4166||brochure
cafetière|f||5162||coffee maker
combustion|f||5163
cobra|m||5164
communier|v||1186|1
interposer|v||262|1
signalement|m||566
brièvement|d||5165
rameau|m||5166
mousquetaire|m||5167
framboise|f||5168||raspberry
conservateur|a|conservatrice|1553||conservative
contemplation|f||1621
nounours|m||5169
lutz|m||5170
bancaire|a|=|843||bank (related to)
agriculture|f||5171||agriculture
cache-cache|m||5172
éperon|m||5173
déporter|v||185|1
argentin|a|argentine|186||Argentinian
chenille|f||5174
essoufflé|a|essoufflée|5175||out of breath
poisseux|a|poisseuse|750
végétal|a|végétale|4699||plant (related to)
servi|a|servie|243
chourer|v||5176|1
convoiter|v||2553|1
émigrer|v||5177|1
antichambre|f||225
progression|f||1802||progress / progression
shabbat|m||5178
biblique|a|=|2048
consommateur|m||3069||consumer
perfide|a|=|5179
sacrement|m||970
compatir|v||5180|2
insensiblement|d||5181
contrebande|f||194
donjon|m||5182
ensorceler|v||5183|12a
familiarité|f||212||familiarity
mamelon|m||5184
parachutiste|x||4399
héréditaire|a|=|5185
psychique|a|=|5186||psychological
momi|m||5187
écarquiller|v||5188|1
mystérieusement|d||5189
sortilège|m||5190
monologue|m||5191
assortir|v||110|2
déplacé|a|déplacée|214||out of place / inappropriate
dérangement|m||585||trouble / inconvenience
véritablement|d||5192||truly
intensément|d||2490
déclic|m||5193||click / turning point
feuillet|m||862
désinvolture|f||5194
incinérer|v||5195|1é
sanctifier|v||4142|1
abrupt|a|abrupte|5196
arrondissement|m||3790||district (of a city)
insouciance|f||4493
ancestral|a|ancestrale|5197
révolu|a|révolue|1410
capitalisme|m||2083||capitalism
latéral|a|latérale|5198
ravage|m||3978
fertile|a|=|5199
escroquerie|f||5200||fraud / scam
patois|m||5201
chirurgical|a|chirurgicale|5202||surgical
graffiti|m||5203
colon|m||658
sophistiqué|a|sophistiquée|5204||sophisticated
avoine|f||5205
rondin|m||2454
happer|v||5206|1
implanter|v||1017|1|to set up / to establish|0
parloir|m||59
variation|f||3985||variation
accessible|a|=|1525||accessible
carpe|x||5207
pendu|a|pendue|974
mémorable|a|=|738||memorable
netteté|f||5208
cantique|m||3516
concombre|m||5209||cucumber
modification|f||2408||change / modification
perception|f||5210||perception
éminent|a|éminente|5211
joliment|d||5212
profiler|v||1973|1
sérum|m||5213
beige|a|=|5214||beige
bouillonner|v||5215|1
carrosse|m||5216
faïence|f||5217
maussade|a|=|5218
reluquer|v||5219|1
asthme|m||5220||asthma
enclin|a|encline|5221
fonte|f||5222
loup-garou|m||5223
exagéré|a|exagérée|1609||exaggerated / excessive
mutiler|v||5005|1
sniper|m||5224
déshonneur|m||512
saillant|a|saillante|5225
consistance|f||2268||consistency
butte|f||5226
barré|a|barrée|5227
pittoresque|a|=|5228
inlassablement|d||5229
perpétuer|v||5230|1
thorax|m||5231
évaluation|f||3441||assessment / evaluation
manqué|a|manquée|293||missed
méconnaissable|a|=|5232
télécommande|f||5233||remote control
surplomber|v||5234|1
clémence|f||5088
jaunir|v||1054|2
déclin|m||3083||decline
effusion|f||434
plant|m||1017
hélice|f||5235
bienheureux|a|bienheureuse|5236
tramer|v||5237|1
achevé|a|achevée|1182
adaptation|f||2420||adaptation
lobe|m||5238
chaux|f||5239
infraction|f||4268||offence
séducteur|m||2020
catéchisme|m||5240
strip-tease|m||5241
golfe|m||5242||gulf
informé|a|informée|520||informed
reptile|m||5243
télévisé|a|télévisée|1607
respectif|a|respective|943||respective
assouvir|v||5244|2
hameçon|m||5245
cannibale|x||5246
optimisme|m||4508||optimism
redressement|m||1155
sabbat|m||5247
triomphal|a|triomphale|2217
avidité|f||3355
baffe|f||5248
enduire|v||5249|3
mortier|m||118
rebeller|v||3221|1
caricature|f||5250||caricature
dégagé|a|dégagée|651||clear (sky, road)
paralysie|f||2880
incapacité|f||2144||inability
essentiellement|d||5251||mainly / essentially
écarlate|a|=|5252
euphorie|f||5253
placement|m||214||investment
motte|f||5254
énumérer|v||5255|1é|to list|0
amante|f||5256
piètre|a|=|2693
courroux|m||5257
jacter|v||5258|1
magnum|m||5259
meneur|m||307
synagogue|f||5260
porto|m||5261
vessie|f||5262
sicilien|m||5263
bombardier|m||956
sniffer|v||5264|1
recherché|a|recherchée|128||sought-after / wanted
imbiber|v||5265|1
juvénile|a|=|5266
sanction|f||5267||penalty / sanction
épargne|f||1582||savings
parano|a|=|5268||paranoid (informal)
chiner|v||5269|1
compote|f||5270||stewed fruit
croiseur|m||1144
tornade|f||5271
embêtant|a|embêtante|1497||annoying
déguisé|a|déguisée|2208
chaste|a|=|902
alterner|v||5272|1|to alternate|0
belle-fille|f||5273||daughter-in-law / stepdaughter
déchéance|f||1324
espionnage|m||1750
graisser|v||2584|1
essouffler|v||5175|1
chaperon|m||842
dentifrice|m||647||toothpaste
différencier|v||5274|1|to differentiate|0
rebrousser|v||5275|1
resplendir|v||5276|2
vivacité|f||5277
aérer|v||5278|1é|to air (a room)|0
actionner|v||5279|1
médiocrité|f||3408
proférer|v||746|1é
artilleur|m||2653
coéquipier|m||588||teammate
moquerie|f||841
scandaliser|v||5280|1
blockhaus|m||5281
diplômer|v||2309|1
solennellement|d||5282
crucifix|m||5283
étourdir|v||5284|2|to daze / to make dizzy|0
éveil|m||1492
délivrance|f||304
panthère|f||5285
oracle|m||5286
persécution|f||4401
pénitentiaire|a|=|5287
affrontement|m||731
supportable|a|=|185||bearable
promeneur|m||307||walker
frime|f||4713
frémissant|a|frémissante|5288
hausse|f||1742||rise (en hausse = rising)
libraire|x||442||bookseller
confirmé|a|confirmée|1397||experienced / confirmed
contrarié|a|contrariée|2605||upset
flétrir|v||5289|2
vigilance|f||4304||vigilance
bouée|f||5290
convenu|a|convenue|47||agreed
mas|m||5291
tamponner|v||5292|1
calife|m||5293
maladroitement|d||2702
demi-sœur|f||5294||half-sister
coquet|a|coquette|3366
distinctement|d||4107
flair|m||3299
catastrophique|a|=|1880||catastrophic
censure|f||1075||censorship
console|f||1905
dandy|m||5295
réticence|f||5296
abondant|a|abondante|4232||abundant
murer|v||5297|1
cuistot|m||5298
désinfecter|v||3203|1
protestant|a|protestante|1985
respiratoire|a|=|5299||respiratory
capituler|v||5300|1
sarcasme|m||5301
bambou|m||5302
cageot|m||5303
paquebot|m||5304
rivalité|f||3589||rivalry
à tâtons|d||5305
oasis|f||5306
truie|f||4162
évanoui|a|évanouie|1872
investigation|f||5307||investigation
critère|m||1011||criterion
plausible|a|=|5308||plausible
rejet|m||294||rejection
outrager|v||5309|1
tuerie|f||5310
myrtille|f||5311||blueberry
jaunâtre|a|=|5312
sucrerie|f||1383
asphalte|m||5313
bottine|f||5314
indécent|a|indécente|3930
navet|m||3275||turnip / bad film
inconcevable|a|=|1827||inconceivable
olympique|a|=|5315||Olympic
socle|m||5316
vareuse|f||5317
verset|m||1236
aboiement|m||3059
disant|a|=|5318
tribord|m||5319
bienfait|m||4983||benefit
choquant|a|choquante|2331||shocking
sauvegarder|v||5320|1|to save / to back up|0
éloignement|m||800||distance
digital|a|digitale|5321
traîne|f||268
civière|f||5322
monceau|m||5323
ponctuel|a|ponctuelle|5324||punctual / one-off
harcèlement|m||2801||harassment
périlleux|a|périlleuse|2905
idéologie|f||5325||ideology
rigole|f||1136
contraction|f||3699
malfaiteur|m||5326
fortuné|a|fortunée|1210
confusément|d||1968
cinéaste|x||5327||film director
agile|a|=|5328||agile
sauna|m||5329||sauna
démesuré|a|démesurée|5330
fluide|m||5331||smooth / fluid
soufre|m||5332
traîneau|m||268
imperceptiblement|d||5333
nationale|f||967
élaborer|v||5334|1|to draw up / to develop|0
amarrer|v||5335|1
caille|f||5336
caillot|m||5336
inauguration|f||5050||opening / inauguration
grammaire|f||1927||grammar
désinvolte|a|=|5337
florin|m||5338
vingt-six|g||5339||twenty-six
escadrille|f||5340
bruissement|m||5341
humilié|a|humiliée|2212
notoire|a|=|5342
trapu|a|trapue|3880
crédible|a|=|63||credible
énigmatique|a|=|3126
pétition|f||487||petition
suave|a|=|5343
savoureux|a|savoureuse|3371||tasty
brouillé|a|brouillée|1212
cigogne|f||5344
irréprochable|a|=|449||flawless
ouïe|f||5345||hearing
mixte|a|=|5346||mixed
évocation|f||1446
obscurcir|v||5347|2
plonge|f||1045
tif|m||5348
sud-est|m||5349
guidon|m||1629
verdâtre|a|=|5350
clause|f||5351||clause
laborieux|a|laborieuse|5352||laborious
poigne|f||1309
recouvrer|v||437|1
remonte|f||232
session|f||5353||session
polluer|v||5354|1|to pollute|0
chanceler|v||249|12a
retrancher|v||2184|1
développé|a|développée|1874||developed
crypte|f||5355
doc|m||5356
caniche|m||5357
potence|f||5358
prévisible|a|=|35||predictable
photocopie|f||5359||photocopy
dévaster|v||5360|1
torturé|a|torturée|2327
bricole|f||4279||small thing / trifle
exiler|v||5361|1
faune|f||5362||wildlife
automatiquement|d||5363||automatically
nymphe|f||5364
accidentel|a|accidentelle|649||accidental
brocanteur|m||5365
équilibrer|v||5366|1|to balance|0
carrosserie|f||5216
sandwich|m||5367||sandwich
absoudre|v||5368
plénitude|f||5369
privilégier|v||2508|1|to favour / to prioritise|0
sauvagerie|f||5370
concéder|v||5371|1é|to concede|0
dégoter|v||5372|1
unanimité|f||5049||unanimity
lavé|a|lavée|5373
se démener|v||307|1è
panache|m||5374
accueillant|a|accueillante|1216||welcoming
déterminé|a|déterminée|479||determined
vertébral|a|vertébrale|5375
acclamer|v||1461|1
danois|a|danoise|5376
illimité|a|illimitée|1254||unlimited
quatre-vingts|g||5377||80 (4 × 20)
patriotique|a|=|5378
suppliant|a|suppliante|1050
fougère|f||5379
mécano|m||5380
diplomatie|f||3706||diplomacy
gardé|a|gardée|82
rejouer|v||158|1
amnésie|f||5381
gratos|d||5382||free (informal)
aluminium|m||5383||aluminium
boucan|m||5384
téter|v||5385|1é
relent|m||5386
hétéro|a|=|5387
enrôler|v||5388|1
solidaire|a|=|1517||supportive / united
répression|f||412
brouter|v||5389|1
partiel|a|partielle|97||partial
boulon|m||420
brasier|m||4609
dérobé|a|dérobée|2423
strip-teaseur|m||5241
superstitieux|a|superstitieuse|3674||superstitious
détestable|a|=|568
buveur|m||226
randonnée|f||5390||hike
box|m||5391
étouffé|a|=|1239
velu|a|velue|5392
must|m||5393
topo|m||5394
béguin|m||5395
coyote|m||5396
inventeur|m||905
bloqué|a|bloquée|1337||stuck / blocked
caramel|m||5397||caramel
magnétophone|m||5398
mortuaire|a|=|118
marchander|v||1671|1
piaf|m||5399
paître|v||5400
admission|f||89||admission
harmonieux|a|harmonieuse|2894||harmonious
flancher|v||5401|1
glande|f||4819
rétorquer|v||5402|1
trouillard|m||2112
profaner|v||5403|1
carillon|m||5404
cohue|f||5405
fauché|a|fauchée|2294||broke (informal)
railler|v||4482|1
asiatique|a|=|5406
chantant|a|chantante|414
inspiré|a|inspirée|1389||inspired
sanitaire|a|=|722||health (related to) / sanitary
vulgarité|f||2544
opter|v||5407|1|to opt
indemnité|f||5408||compensation / allowance
synthétique|a|=|5409||synthetic
habitation|f||505||home / dwelling
impossibilité|f||262||impossibility
radin|a|radine|5410||stingy (informal)
impardonnable|a|=|83||unforgivable
guitariste|x||5411||guitarist
parenté|f||5412
sauvagement|d||5370
nova|f||5413
évaporer|v||5414|1|to evaporate|0
semestre|m||5415||semester / half-year
biler|v||5416|1
congeler|v||1852|1è|to freeze|0
cyprès|m||5417
enflammé|a|enflammée|3150
tenture|f||101
ancrer|v||4093|1
chouchou|m||5418||favourite / hair scrunchie
convenance|f||47
rital|m||5419
intensif|a|intensive|2490||intensive
acompte|m||5420||deposit / advance payment
foetus|m||5421
diarrhée|f||5422||diarrhoea
mobilier|m||1181||furniture
vomi|m||5423
concentré|a|concentrée|5424||focused / concentrated
orthodoxe|a|=|5425
skier|v||5426|1|to ski|-
guérisseur|m||271
inégal|a|inégale|1228||unequal
entraider|v||5427|1|to help each other|0
macaroni|m||5428||macaroni
ventilateur|m||5429||fan
bagne|m||5430
arquebuse|f||5431
demi-douzaine|f||5432
ravissement|m||898
bouché|a|bouchée|429
châsse|f||902
démocrate|x||2349||democrat
gracier|v||3216|1
bravoure|f||3279
brumeux|a|brumeuse|2151
tonner|v||5433|1
frousse|f||5434
capitulation|f||5300
ériger|v||5435|1
spot|m||5436
urne|f||5437
décence|f||5438
exclusivité|f||4340||exclusive rights
perpétuité|f||5230
tapage|m||857
macabre|a|=|5439
sus|d||5440
bouse|f||5441
embauche|f||2689||hiring
fiole|f||5442
valser|v||3496|1
acharnement|m||3035
avancée|f||498||progress / breakthrough
peigner|v||2874|1
daya|f||5443
arbuste|m||5444
choqué|a|choquée|2331||shocked
frustrer|v||5095|1|to frustrate|0
devinette|f||674||riddle
dérouiller|v||2740|1
perturbé|a|perturbée|2954||disrupted / troubled
chaudière|f||635||boiler
chacal|m||5445
magot|m||5446
vassal|m||5447
confiner|v||447|1
déconcerter|v||5448|1
matraque|f||5449
continuel|a|continuelle|424||continual
apaisant|a|apaisante|2141||soothing
dénuer|v||5450|1
tanière|f||5451
ponctuer|v||5324|1
énergique|a|=|1207||energetic
natation|f||5452||swimming
psychiatrie|f||3307
clique|f||5453
accroupi|a|accroupie|3036
recréer|v||736|1
émerveillement|m||815||wonder
violoniste|x||1083
daim|m||5454
ridé|a|ridée|5455
lorgner|v||5456|1
extraordinairement|d||5457||extraordinarily
zizi|m||5458
redevable|a|=|43
acrobate|x||5459
licenciement|m||3177||redundancy / dismissal
voilé|a|voilée|1379
patriotisme|m||5378
pesanteur|f||5460
épi|m||5461
bison|m||5462
inconscience|f||939
fondement|m||1715||foundation / basis
speed|m||5463
alchimiste|x||5464
instance|f||295||authority / body
mythologie|f||5465
réquisitionner|v||5466|1
articulation|f||4239||joint / structure
prétendant|m||79
échelon|m||1941||level / grade
œuvrer|v||5467|1
nationalisme|m||967
prieur|m||282
nylon|m||5468
raviver|v||5469|1
tanguer|v||5470|1
archéologue|x||5471
estimation|f||1581||estimate
grêle|a|=|5472
indistinct|a|indistincte|4107
fervent|a|fervente|4391
biper|v||5473|1
entracte|m||5474||interval / intermission
gazelle|f||5475
décomposition|f||262
blâme|m||3101
exaltant|a|exaltante|3896
plissé|a|plissée|3970
griffonner|v||5476|1
invite|f||1258
réclame|f||1461
présentable|a|=|412||presentable
chétif|a|chétive|5477
composé|a|composée|262||composed / made up
rossignol|m||5478
toque|f||5479
dégonflé|m||1601
miteux|a|miteuse|5480
tentant|a|tentante|101||tempting
captivité|f||5481
adonner|v||83|1
cellulaire|a|=|1125
délibérer|v||442|1é|to deliberate
plumer|v||1490|1
rêvé|a|rêvée|5482
brindille|f||5483
brouette|f||5484
fixé|a|fixée|5485
loupe|f||2647||magnifying glass
farder|v||3284|1
acquis|a|acquise|2266
chasteté|f||5486
faussement|d||4132
siroter|v||5487|1
fébrile|a|=|5488
vigile|x||4304
créneau|m||5489||time slot / parallel parking
brodé|a|brodée|3446
caca|m||5490
reconstruction|f||858||rebuilding
sanguinaire|a|=|5491
string|m||5492
sédatif|m||5493
raffinement|m||5494
cosmique|a|=|5495
touristique|a|=|2085||tourist (related to)
dôme|m||5496
plaintif|a|plaintive|1995
pus|a|=|5497
amendement|m||3204
abat-jour|m||5498
impensable|a|=|70||unthinkable
pacificateur|m||5499
plombe|f||1854
rageur|a|rageuse|5500
actionnaire|x||5279||shareholder
faisable|a|=|15||feasible
sensualité|f||1438
dépeindre|v||1027|3
merle|m||5501
fané|a|fanée|5502
stocker|v||3606|1|to store|0
sévérité|f||2205||strictness
malfaisant|a|malfaisante|5503
destructeur|a|destructrice|573
décevant|a|décevante|1452||disappointing
aérodrome|m||5504
encombrant|a|encombrante|2721||bulky
aquarelle|f||5505
flasque|a|=|5506
verticale|f||3823||vertical
voilier|m||1379||sailing boat
set|m||5507
soumis|a|soumise|89
raton|m||5508
aimant|a|aimante|5509
friandise|f||5510||sweet / treat
live|a|=|5511||live
maton|m||5512
assécher|v||5513|1é
algérien|a|algérienne|5514||Algerian
baril|m||5515
auréole|f||5516
ternir|v||967|2
ceinturon|m||5517
quarante-huit|g||5518
rime|f||5519
clignoter|v||3281|1|to flash / to blink|-
convulsion|f||5520
symphonie|f||5521
exploration|f||2735||exploration
expo|f||5522||exhibition (informal)
exceller|v||852|1|to excel
pastille|f||5523||lozenge / dot
furieusement|d||5524
clown|m||5525||clown
destiné|a|destinée|920
forfait|m||5526||package / plan (phone)
recoller|v||807|1|to stick back together|0
remplacement|m||947||replacement
indemne|a|=|5408
juteux|a|juteuse|5527
dominant|a|dominante|1587||dominant
gamberger|v||5528|1
varié|a|variée|3985||varied
cloître|m||5529
orateur|m||5530
dictée|f||2482||dictation
maisonnette|f||135
rêche|a|=|5531
pouffiasse|f||4975
déprimé|a|déprimée|3091||depressed
mail|m||5532||email
sauterelle|f||5533
glander|v||4819|1
gîte|x||5534
commère|f||5535||gossip (person)
incomber|v||5536|1|to be the responsibility of|à
insatiable|a|=|5537
bonus|m||5538||bonus
entité|f||608||entity
rebut|m||508
gong|m||5539
remis|a|remise|89
gesticuler|v||5540|1
ornement|m||2626
ressentiment|m||136
écrasant|a|écrasante|836
gui|m||5541
bobard|m||5542
cake|m||5543||fruit cake / loaf cake
millionnaire|a|=|5544||millionaire
exilé|m||5361
vogue|f||4756||fashion
désolation|f||318
esclaffer|v||5545|1
christianisme|m||5546
cirage|m||5547
débit|m||3853||flow / debit
carbone|m||5548
hostie|f||5549
densité|f||4155||density
damné|m||4490
clarifier|v||474|1|to clarify|0
rustique|a|=|5550
épeler|v||5551|12a|to spell
grief|m||5552
poulailler|m||5553
adroit|a|adroite|2702
simulation|f||3829||simulation
chancelier|m||249
maintenance|f||101||maintenance
répugnance|f||2719
vanille|f||5554||vanilla
envergure|f||5555||scale / calibre
adepte|x||5556||fan / follower
demi-frère|m||5557||half-brother
recourir|v||254|3|to resort / to appeal|à
rancœur|f||5558||resentment
marijuana|f||5559
changeant|a|changeante|203||changeable
tarir|v||5560|2
draper|v||1636|1
teinture|f||2718
comparaître|v||312|3
rayonnement|m||1295
espadrille|f||5561
aride|a|=|5562
dégénérer|v||5563|1é
hirsute|a|=|5564
craché|a|crachée|1350
taillé|a|taillée|827
vénitien|a|vénitienne|5565
anarchiste|x||4429
arrondi|a|arrondie|3790
fulgurant|a|fulgurante|5566
rhumatisme|m||5567||rheumatism
acharné|a|acharnée|3035||relentless / hard-working
oranger|m||2087
fossoyeur|m||5568
féminité|f||1815
sucrer|v||1383|1|to sweeten|0
superviser|v||5569|1|to supervise|0
crépitement|m||3081
interrupteur|m||4798||switch
attelage|m||4593
nicher|v||3644|1
su|a|sue|5570
mutisme|m||5571
réchaud|m||5572
brésilien|m||5573
célébration|f||1382||celebration
prolongé|a|prolongée|2323||prolonged
pâturage|m||5574
électricien|m||1638||electrician
chaire|f||5575
nurse|f||5576
propulser|v||5577|1
confrontation|f||3359||confrontation
spécialisé|a|spécialisée|4339||specialised
tome|m||5578
cohérent|a|cohérente|5579||consistent / coherent
leurre|m||5580
politiquement|d||5581||politically
richard|a|=|775
soupçonneux|a|soupçonneuse|1679
spirale|f||2468||spiral
mêlée|f||5582
détromper|v||472|1|to set (someone) straight|0
paillette|f||1915
rétracter|v||5583|1
amélioration|f||2018||improvement
fouine|f||4313
invalide|x||5584
pointure|f||280||shoe size
canari|m||5585
externe|a|=|5586||external
luxure|f||4605
blinder|v||3926|1
hurlant|a|hurlante|1013
gnôle|f||5587
suie|f||5588
yack|m||5589
poulette|f||1271
seconder|v||504|1
élier|v||5590|1
charpentier|m||5591
tricheur|m||2316||cheat
remballer|v||5592|1
parce|d||163
décombre|m||5593
créatif|a|créative|736||creative
tequila|f||5594
décorateur|m||1935||decorator
peler|v||3509|1è|to peel|0
maculer|v||5595|1
denrée|f||5596
contraster|v||5597|1
moelleux|a|moelleuse|4209
alignement|m||542||alignment
réglementaire|a|=|733||regulatory
abomination|f||3397
désarmé|a|désarmée|1469
fouillis|m||1129||mess / jumble
prostituer|v||3873|1
vécu|a|vécue|5598
hilare|a|=|5599
résidu|m||3029||residue
morse|m||3636
tulipe|f||5600||tulip
demeuré|m||2049
sadique|x||5601
bikini|m||5602||bikini
light|a|=|5603
dynastie|f||5604
nonchalant|a|nonchalante|5605
peureux|a|peureuse|5606
jauni|a|jaunie|1054
rivaliser|v||3589|1|to compete
abject|a|abjecte|5607
gaufre|f||5608||waffle
mie|f||5609
strident|a|stridente|5610
bouleversant|a|bouleversante|2051||deeply moving
elfe|m||5611
para|m||5612
sandal|m||5613
tombal|a|tombale|187
intérieurement|d||5614
ligue|f||5615||league
télégraphier|v||5616|1
cycliste|x||3311||cyclist
vitalité|f||92||vitality
adrénaline|f||5617||adrenaline
courtiser|v||874|1
veilleur|m||405
lys|m||5618
justification|f||156||justification
serbe|a|=|5619
tresse|f||2594
venimeux|a|venimeuse|5620
extra-terrestre|x||1394
fautif|a|fautive|433
mercenaire|x||5621
flirt|m||3766||flirting / fling
croupir|v||4179|2
vacant|a|vacante|5622||vacant
assiéger|v||5623|1é
ecstasy|m||5624
navigateur|m||2913
pop-corn|m||5625||popcorn
hors-la-loi|m||5626
turban|m||5627
halluciner|v||3386|1|to not believe one's eyes / to hallucinate|-
noué|a|nouée|5628
cactus|m||5629
refluer|v||1921|1
curer|v||5630|1
illuminé|a|illuminée|2751
préliminaire|a|=|5631||preliminary
obstruction|f||5632
hypnose|f||5633
icône|f||5634||icon
taciturne|a|=|5635
pompiste|x||1567
rotation|f||5636||rotation
séisme|m||5637
cal|m||5638
glaive|m||5639
répété|a|répétée|104
indestructible|a|=|5640
dévêtir|v||789
cylindre|m||5641
ogive|f||5642
bécane|f||5643
inutilement|d||453||needlessly
islam|m||5644
spacieux|a|spacieuse|5645||spacious
tympan|m||5646
cliquetis|m||5647
équivaloir|v||4963||to be equivalent|à
allocation|f||5648||benefit / allowance
humblement|d||2314
rousseur|f||5649
vraisemblablement|d||5650||probably
égayer|v||5651|1y
étriper|v||5652|1
corniche|f||3644
piston|m||1036
corrida|f||5653
hasarder|v||778|1
pope|m||5654
gnome|m||5655
écuyer|m||5656
infamie|f||3253
écriteau|m||230
épouvantail|m||5657
rapatrier|v||5658|1
camer|v||5659|1
patrouiller|v||2413|1
rescapé|m||5660
vibrant|a|vibrante|2724
torride|a|=|5661
bave|f||5662
spéculation|f||5663||speculation
s'extasier|v||3684|1
singulièrement|d||3193
stupéfaction|f||5664
amortir|v||5665|2
cinoche|m||5666
bomber|v||956|1
gaine|f||5667
globule|m||5668
gothique|a|=|5669
abreuver|v||5670|1
hippie|x||5671
insaisissable|a|=|824
saligaud|m||5672
démence|f||5673
protéine|f||5674
prévenu|m||47
saignant|a|saignante|260
aval|m||5675
clergé|m||5676
tare|f||5677
dégueu|a|=|2208
extension|f||5678||extension
inertie|f||5679
régional|a|régionale|1291||regional
agaçant|a|agaçante|2372||annoying
déconseiller|v||662|1|to advise against|0
miauler|v||5680|1|to miaow|-
amen|m||5681
chevreuil|m||5682
adverse|a|=|2232||opposing
diluer|v||5683|1
enclencher|v||5684|1
lépreux|m||5685
compère|m||310
jongler|v||5686|1
simultanément|d||5687||simultaneously
escouade|f||5688
se prosterner|v||5689|1
voluptueux|a|voluptueuse|5690
dédommager|v||5691|1|to compensate|0
superposer|v||5692|1
jasmin|m||5693
capuchon|m||5694
rider|v||5695|1
acquisition|f||2266||acquisition
décalage|m||5696||gap / time difference
collecte|f||1933
bâillonner|v||5697|1
certifier|v||1922|1|to certify|0
tic-tac|m||5698
théologie|f||5699
connaisseur|m||102||connoisseur
conformer|v||520|1|to comply|0
jargon|m||5700||jargon
let|a|=|5701
mitard|m||5702
serpillière|f||5703||floor cloth / mop
puceau|a|pucelle|5704
dormeur|m||210
organisateur|m||1055||organiser
valide|a|=|5584||valid / able-bodied
débâcle|f||5705
ficeler|v||2708|12a
décommander|v||802|1|to cancel|0
rectangulaire|a|=|5706||rectangular
capture|f||2865||capture / screenshot
devanture|f||5707
servitude|f||243
introduction|f||2039||introduction
nervosité|f||1082||nervousness
prématuré|a|prématurée|5708||premature
pupitre|m||5709
généreusement|d||5710||generously
jeûne|m||200
civique|a|=|5711||civic
présentateur|m||412||presenter
satanique|a|=|3907
apeuré|a|apeurée|5712
avant-poste|m||5713
clarinette|f||474||clarinet
confrérie|f||5714
engourdi|a|engourdie|4460
toiture|f||5715||roof / roofing
geôlier|m||5716
tuberculose|f||5717
amnistie|f||5718
horoscope|m||5719||horoscope
répercuter|v||4888|1|to pass on (a cost) / to have an effect|0
fétiche|m||5720
philo|f||5721||philosophy (informal)
accidentellement|d||5722||accidentally
musculaire|a|=|5723||muscular
théoriquement|d||5724||in theory
sous-bois|m||393
citadelle|f||5725
criard|a|criarde|5726
toiser|v||5727|1
entêtement|m||5159
rétablissement|m||1288
accablant|a|accablante|2794
adjudant-chef|m||5728
amorce|f||4121
continuellement|d||5729||continually
illisible|a|=|5730||illegible
accélérateur|m||2142||accelerator
expulsion|f||5731||eviction / expulsion
neveux|m||5732
tranché|a|tranchée|2184
perversion|f||5733
déplorable|a|=|365
gale|f||5734
significatif|a|significative|566||significant
provincial|a|provinciale|2059
avant-guerre|x||5735
saugrenu|a|saugrenue|5736
roumain|a|roumaine|5737
lanière|f||5738
péripétie|f||5739
écu|m||5740
sommier|m||5741
chambouler|v||5742|1|to turn upside down|0
courtier|m||874||broker
bluff|m||4072||bluff
jésuite|m||5743
benne|f||5744
décennie|f||5745||decade
haineux|a|haineuse|1213
cidre|m||5746||cider
coteau|m||5747
perler|v||2274|1
friche|f||5748
défouler|v||976|1|to let off steam|0
oculaire|a|=|126
rayonnant|a|rayonnante|1295
attribut|m||5749||attribute
virtuel|a|virtuelle|5750||virtual
sonate|f||5751
détroit|m||5752||strait
music-hall|m||5753
aveuglement|m||1227
précaire|a|=|510||precarious / insecure
tyrannie|f||3427
thérapeute|x||5754||therapist
honoraire|m||1913||fees
bitume|m||5755
pensant|a|pensante|70
décerner|v||2604|1|to award|0
glissement|m||634||shift / slide
mésange|f||5756
interférence|f||5757||interference
posément|d||5758||calmly
ahuri|a|ahurie|5759
couchant|m||362
foulée|f||976||stride
thermomètre|m||795||thermometer
sire|m||5760
illumination|f||2751
autonomie|f||5761||autonomy / battery life
remorque|f||5762
téméraire|a|=|5763
ping-pong|m||5764||table tennis
tourbillonner|v||5765|1
parlé|a|parlée|59
tumultueux|a|tumultueuse|5766
résigné|a|résignée|566
trempe|f||1868
animateur|m||699||facilitator / host
scintillant|a|scintillante|4145
dilater|v||5767|1
malmener|v||307|1è|to treat roughly|0
ébauche|f||5768||rough draft / outline
haché|a|hachée|2651||minced / chopped
internat|m||5769||boarding school
marmotte|f||3507
collectionneur|m||3904||collector
disgrâce|f||5770
enfanter|v||119|1
potin|m||5771||gossip
logiciel|m||5772||software
occulte|a|=|5773
parasol|m||5774||parasol
troquer|v||5775|1|to swap|0
enthousiasmer|v||2199|1
angoissant|a|angoissante|1355||stressful / distressing
kidnappeur|m||2686
provocant|a|provocante|1222||provocative
réputer|v||1813|1|to be known for|0
`;
