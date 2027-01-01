/* What comes first in the word tests, and what is left out.
   THEMES: words of the level lists that come first, by situation. NEW: entries added for these situations, one per line:
   level | theme (a key of THEME) | word | kind | accepted meanings | example | example in English | feminine of an adjective, or a typical object of a verb
   DROP: ranked words that are never asked (not needed at work, in an interview or in daily life). A word in THEMES is always kept. */
const THEME = { work:'Work', iv:'PM interview', pm:'Product work', out:'Directions and transport', shop:'Shops and restaurants', home:'Home and repairs', me:'Small talk and how I feel' };
const FIRST = ['iv', 'work', 'pm', 'shop', 'out', 'home', 'me']; // situations take turns inside each part of a test
const JOB = ['work', 'iv', 'pm']; // a quarter of each test: workplace, interviews and product work
// level of the product words that are not in the ranking; the others go where they rank
const PM_LEVEL = { A2:`mise à jour;développeur;utilisateur;fonctionnalité;réunion produit;démo;essai gratuit;chef de produit;bogue;Je reviens vers vous;interface;valider;indicateur`.split(';'),
  B1:`feuille de route;livrable;mise en production;partie prenante;concepteur;cahier des charges;récit utilisateur;carnet de produit;tableau de bord;taux de conversion;chiffre d'affaires;étude de marché;part de marché;planification;prioriser;déployer;Faire le point;Respecter les délais;Mettre en place;Prendre du retard;À l'ordre du jour;Répondre à un besoin;En cours de développement;Tenir au courant;Donner son feu vert;réunion de lancement;réunion quotidienne;rétrospective;revue de sprint;test utilisateur;entretien utilisateur;expérience utilisateur;cas d'usage;jalon;prototype;base de données;panier moyen;correctif;taux de rétention;tarification`.split(';') };
const THEMES = {
  work: `travail;travailler;bureau;réunion;collègue;équipe;patron;chef;directeur;employé;emploi;salaire;contrat;congé;client;projet;dossier;tâche;document;fichier;ordinateur;écran;imprimer;mail;e-mail;message;téléphone;téléphoner;appel;numéro;adresse;signature;signer;rapport;résultat;objectif;budget;coût;dépenser;facture;entreprise;société;usine;métier;poste;carrière;stage;formation;compétence;expérience;retraite;chômage;démissionner;démission;embaucher;licencier;recruter;candidat;candidature;gérer;gérant;gestion;organiser;organisation;planning;calendrier;agenda;échéance;délai;retard;avance;reporter;annuler;confirmer;valider;présenter;présentation;expliquer;proposer;proposition;décider;décision;discuter;discussion;négocier;négociation;accord;désaccord;conflit;problème;solution;résoudre;améliorer;amélioration;développer;développement;évaluer;évaluation;vérifier;corriger;modifier;envoyer;recevoir;répondre;transférer;transmettre;joindre;partager;responsable;responsabilité;assistant;secrétaire;stagiaire;ingénieur;comptable;comptabilité;commercial;vendeur;vente;vendre;acheteur;fournisseur;livraison;livrer;commande;commander;stock;produire;produit;production;qualité;norme;sécurité;service;département;siège;agence;bâtiment;étage;ascenseur;cantine;pause;matinée;déplacement;voyage;mission;conférence;séminaire;atelier;formulaire;remplir;procédure;processus;règlement;règle;demande;demander;information;renseignement;donnée;analyse;analyser;calculer;chiffre;pourcentage;augmentation;augmenter;baisse;baisser;réduire;réduction;hausse;priorité;urgent;urgence;important;efficace;efficacité;disponible;occupé;absent;présence;collaborer;collaboration;collaborateur;partenaire;actionnaire;investir;investissement;croissance;concurrence;concurrent;marché;part;stratégie;stratégique;logiciel;application;réseau;connexion;connecter;télécharger;sauvegarder;enregistrer;site;internet;panne;réparer;mot;copie;photocopie;badge;accueil;visiteur;rendez-vous;entretien;suivi;bilan;compte;tableau;liste;noter;note;consigne;instruction;rappel;rappeler;rencontrer;accueillir;remercier;féliciter;excuser;télétravail;horaire;planifier;anticiper;déléguer;relancer;clarifier;résumer;résumé;conclure;conclusion;débat;opinion;avis;suggestion;suggérer;conseil;conseiller;syndicat;grève;assurance;administratif;direction;hiérarchie;manager;management;délégué;effectif;prime;rémunération;embauche;licenciement;prestation;convoquer;participer;assister;participation;intervenir;intervention;superviser;former;apprendre;apprentissage;autonomie;charge;surcharger;stress;pression;sérieux;rapidement;immédiatement;prochain;semaine;lundi;mardi;mercredi;jeudi;vendredi;trimestre;annuel;mensuel;reporting;maintenance;technicien;technique;informatique;électronique;outil;matériel;équipement;installer;installation;créneau;remplacer;remplacement;coordonnée;messagerie;correspondre;brancher;chargeur;batterie;clavier;souris;imprimante;salle de réunion;adresse mail;mot de passe;emploi du temps;pause déjeuner;photocopieuse;imprimante;clé USB;pièce jointe;télétravail;heures supplémentaires;fiche de paie;congés payés;arrêt maladie;machine à café;site web;courrier électronique;compte rendu;ordre du jour;visioconférence;réunion d'équipe;ressources humaines;CDI;CDD;charge de travail;date limite;poste de travail;note de frais;chef de projet;service client;bon de commande;moteur de recherche;réseau social;partager son écran;Prendre des notes;Prendre la parole;Poser un congé;appel d'offres;prestataire;entretien annuel;gestion du temps;mise au point;prise de décision;savoir-faire;Animer une réunion;Faire un point;Arriver à échéance;En retard;Se mettre d'accord;Dès que possible;Être au courant;Tenir compte de;À mon avis;À court terme;mettre en œuvre;remettre en question;point de vue;pertinent`,
  iv: `expérience;parcours;compétence;qualité;défaut;réussite;réussir;échec;échouer;défi;objectif;motiver;motivation;ambition;ambitieux;autonome;équipe;diriger;gérer;mener;lancer;lancement;convaincre;influencer;prioriser;priorité;utilisateur;besoin;fonctionnalité;produit;marché;stratégie;vision;mesurer;indicateur;donnée;hypothèse;tester;test;itérer;apprendre;erreur;leçon;exemple;situation;résultat;impact;décision;choisir;choix;compromis;poste;entreprise;salaire;disponible;préavis;diplôme;études;étude;université;maîtriser;maîtrise;parler;anglais;langue;courant;question;répondre;présenter;expliquer;décrire;raconter;force;faiblesse;passionné;curieux;créatif;rigoureux;organisé;flexible;adapter;adaptation;collaborer;concepteur;développeur;maquette;complexe;simplifier;améliorer;proposer;recommander;recommandation;référence;candidat;candidature;recruter;recruteur;recrutement;employeur;offre;avantage;évoluer;évolution;perspective;culture;valeur;accomplir;réalisation;contribuer;contribution;atteindre;dépasser;initiative;responsabilité;conflit;gestion;feedback;retour;réagir;surmonter;obstacle;concret;chiffre;croissance;budget;délai;livrer;livraison;concurrent;analyser;prise;lien;poser;intéresser;intéressé;correspondre;profil;attente;rejoindre;quitter;changer;raison;offre d'emploi;entretien d'embauche;lettre de motivation;période d'essai;retour sur investissement;valeur ajoutée;prise de décision;mettre en œuvre;Prendre du recul;Faire face à;Mettre l'accent sur;esprit critique;pertinent;incontournable`,
  out: `où;rue;route;droite;gauche;droit;tourner;traverser;continuer;suivre;chercher;trouver;perdre;plan;carte;quartier;centre;place;station;gare;métro;bus;train;taxi;vélo;voiture;arrêt;arrêter;billet;ticket;quai;ligne;direction;correspondance;trajet;retard;prochain;premier;dernier;loin;près;côté;face;derrière;devant;entre;angle;coin;feu;carrefour;rond-point;pont;trottoir;parking;garer;entrée;sortie;étage;escalier;ascenseur;aéroport;avion;vol;bagage;valise;passeport;hôtel;chambre;réserver;réservation;complet;arriver;partir;descendre;monter;prendre;conduire;essence;autoroute;embouteillage;bouchon;circulation;permis;aller;demi-tour;kilomètre;mètre;minute;heure;pied;marcher;plus;lentement;répéter;comprendre;indiquer;adresse;banque;poste;pharmacie;hôpital;supermarché;mairie;commissariat;toilette;ouvert;fermé;guichet;voyageur;contrôleur;destination;horaire;raccourci;itinéraire;station de métro;arrêt de bus;carte de transport;heure de pointe;aller-retour;moyen de transport;Où est ?;covoiturage;piste cyclable;Tout de suite`,
  shop: `magasin;boutique;acheter;prix;payer;coûter;combien;cher;gratuit;réduction;promotion;solde;caisse;caissier;monnaie;argent;carte;espèces;billet;reçu;ticket;sac;taille;pointure;essayer;cabine;échanger;rembourser;vendeur;vendeuse;client;marché;boulangerie;boucherie;épicerie;pain;baguette;croissant;fromage;lait;beurre;œuf;viande;poulet;bœuf;porc;poisson;légume;fruit;pomme;banane;orange;citron;tomate;salade;carotte;oignon;pâte;riz;sucre;sel;poivre;huile;eau;vin;bière;jus;café;thé;restaurant;serveur;menu;plat;entrée;dessert;addition;pourboire;table;réserver;commander;manger;boire;faim;soif;déjeuner;dîner;assiette;verre;couteau;fourchette;cuillère;serviette;chaud;froid;cuit;cru;salé;sucré;épicé;délicieux;goûter;goût;recette;ingrédient;allergique;allergie;végétarien;livraison;emporter;vêtement;chemise;pantalon;robe;chaussure;veste;manteau;pull;jupe;couleur;grand;petit;large;étroit;mesurer;kilo;gramme;litre;morceau;tranche;paquet;boîte;bouteille;garantie;retour;rayon;panier;chariot;sachet;pharmacie;médicament;ordonnance;savon;dentifrice;marque;choix;chocolat;glace;gâteau;soupe;jambon;yaourt;confiture;miel;dose;carte bancaire;C'est combien ?;Je voudrais;J'ai faim;S'il vous plaît;pomme de terre;petit déjeuner;grande surface;Ça me plaît;pouvoir d'achat`,
  home: `maison;appartement;loyer;louer;propriétaire;locataire;clé;serrure;porte;fenêtre;mur;sol;plafond;toit;chambre;cuisine;salon;lavabo;évier;douche;baignoire;toilette;robinet;fuite;eau;électricité;électricien;prise;lampe;ampoule;interrupteur;chauffage;chaudière;panne;casser;cassé;réparer;réparation;réparateur;remplacer;installer;monter;démonter;fixer;percer;trou;meuble;table;chaise;lit;armoire;étagère;placard;tiroir;bois;verre;métal;plastique;plombier;menuisier;artisan;ouvrier;travaux;devis;facture;mesurer;mesure;mètre;centimètre;hauteur;largeur;longueur;épaisseur;outil;marteau;tournevis;vis;visser;colle;peinture;couleur;carrelage;parquet;machine;laver;frigo;four;gaz;ménage;nettoyer;nettoyage;poubelle;balai;déménager;déménagement;emménager;carton;voisin;bruit;gardien;concierge;ascenseur;interphone;assurance;rendez-vous;venir;passer;terminer;garantie;coût;urgence;chantier;volet;rideau;store;peindre;poncer;planche;clou;bricoler;meubler;salle de bains;état des lieux;devis`,
  me: `aller;bien;mal;fatigué;fatigue;sommeil;dormir;réveiller;malade;maladie;douleur;fièvre;tête;ventre;dos;gorge;dent;médecin;dentiste;pharmacie;content;heureux;triste;inquiet;inquiéter;stressé;énervé;calme;faim;soif;chaud;froid;pressé;besoin;envie;aimer;détester;préférer;penser;croire;espérer;savoir;comprendre;oublier;désolé;pardon;merci;bonjour;bonsoir;salut;famille;mari;femme;enfant;fils;fille;frère;sœur;ami;copain;voisin;weekend;week-end;vacance;samedi;dimanche;soir;matin;nuit;aujourd'hui;demain;hier;temps;soleil;pluie;neige;vent;météo;sport;film;musique;livre;cuisine;jardin;repos;reposer;détendre;sortir;rentrer;rester;voir;revoir;inviter;invitation;anniversaire;fête;cadeau;plaisir;dommage;chance;d'accord;peut-être;toujours;souvent;parfois;jamais;vraiment;beaucoup;trop;assez;drôle;rire;sourire;habiter;vivre;travailler;enfance;pays;ville;langue;tousser;rhume;grippe;allergique;blesser;vaccin;sympa;Comment ça va ?;Je ne comprends pas;Je m'appelle;Bonne journée;À bientôt;Je suis désolé;J'ai besoin de;Ça dépend;Avoir envie de;Bon courage;Ne t'inquiète pas;Tant pis;Je suis en train de;rendez-vous médical;carte d'identité;Quand même;J'en ai marre;Avoir du mal à;vie privée`
};
const DROP = new Set(`chatouiller gueule peuple dollar gosse tendre fuir larme champ pitié héros désir désirer lune étoile sombre herbe juge militaire joue chasser stupide briser œuvre folie éprouver survivre château costume miracle trembler charmant entourer poil souffle demeurer pendre figure aventure guère obéir mordre port souffler exploser rompre briller toile superbe durant adieu aile corde univers boule imbécile haine blessure goutte aveugle môme sou lapin franc vague russe agiter creuser uniforme sage pâle poule punir abri malin poing mystère effrayer solitude menace déchirer fumée épais sauvage sourd violent violence angoisse raser lutter lutte barbe masque tribunal désert singe paradis révolution mouche certes furieux cruel puer saigner baigner territoire chant noyer cogner fleuve chute cuisse tendresse envahir serpent voile vaste plume cochon chagrin gant poème plaque tir misère figurer poupée statue sueur horizon océan bague soie blé ours légende couronne moustache cirque las bâton foie détruire garde attaquer attaque victime jurer lèvre désigner dégager ficher traîner bande écraser fouiller coupable drogue prison voleur crime assassin parier plonger fantôme siècle mademoiselle citoyen cheval vache oser sang salir gendarme veuf innocent croix nation cercle magique paysage drapeau ruine culotte galerie obscurité nuque rocher imiter paupière menton raccompagner propriété scandale bougie féminin fonder rock pipe siffler lame laid bijoux s'évanouir envier canal vallée puits tordre acier consoler gratter bol marin mouton opéra cabane décor tente pourri rougir affection sourcil casquette racine araignée marbre canne tunnel phare province vase cueillir catholique amer défiler grec solitaire façade allumette jalousie creux pli flatter mémé pigeon mèche orchestre géant mépris tiède chèvre fabuleux roux hanche morale déguiser pêcher insecte flèche deuil apaiser bonhomme draguer ôter doré glacé conte ivre poumon éclair écho individu cité hausser regagner atterrir désespoir semblant tristesse cheminée gonfler vomir cage sommet dénoncer beau plaisanterie plaisanter mou canard fêter comédie gaffe grimper crainte cérémonie sensation voix comte balle éléphant auberge tragique délire fasciner nœud sentier cuivre splendide pincer papillon civilisation interminable vertige pétrole humble nid romain guitare chuchoter démocratie grenier nuire encre hocher tonton barrière foire vivement gronder ruban sapin fidélité allusion grimace vulgaire marée coudre lisse défaite héritage hériter détenir sublime punition graine naïf gâter frangin slip caprice agressif tentation trinquer miette volé uni autobus veau bassin roche vigne flipper baie agression crête ficelle maternel vibrer bulle explorer député monument zoo gravité épouvantable décès polonais falaise rampe jeton agresser délice ride rancune extrémité caravane haie manie narine ronfler pavé gorgée revers requin pâté satellite élégance fantaisie insinuer cafard alibi clope étang hangar peignoir pathétique gigantesque paralyser ciment récolter habile continent harmonie ignorance récolte hésitation pointu imaginaire orteil bille grenouille gifler obsession inspecter métallique semelle tatouage audace crabe épingle abeille féroce tige croûte inonder chialer béton pelouse nostalgie intellectuel boxe claque trompette salive torse terrifiant s'accroupir caoutchouc condoléance abaisser séduisant bosse embarrasser ver nan aboyer masculin chimique infernal cire clin éternellement ballet rangée étincelle méditer cil caler renard chantage sitôt élite squelette violemment injure rhum funérailles écureuil natal déchiffrer touchant universel radar louche rituel crocodile affectueux peigne pauvreté gifle déchiré peint irrésistible insignifiant gratitude escroc escargot diabolique vieillesse enrouler jazz courbe croyance anormal africain mythe ironique coquille rebord cendrier croquer dinde dortoir surnom maquereau chauve bouchée sculpture verrou tasser saouler craie carnaval savourer trébucher lacet infirmerie partisan hostilité mâcher extraterrestre étrangement duel moule mouette hymne motel grade vibration cartouche beignet pendule bâiller insolent dauphin glacial musicien tricher boue brusque ironie complicité dévoiler séduire bousiller piloter impérial frappe pilier insolite caleçon costaud éduquer méchanceté lamentable soutien-gorge secousse surfer gaiement corbeau égyptien triangle mexicain suisse bêtement meuf portugais altitude rame globe propagande perche baptême paternel halte olive cambriolage croître moustique ingrat trophée rival froisser provocation galoper figue cacahuète tricoter turc épater superstition frire dodo fiançailles rajeunir stupéfait bûche bouder indignation lucide égaré lâcheté moite tango pionnier flirter rêveur silencieusement pondre boum seringue mauve affamé accroître noyau effroyable tapoter bretelle mollet artère verger simuler gomme remarier serre nage peinard tortue paresse s'exclamer autrichien méfiant galant puéril sphère algue volcan crampe tisser moisson éblouissant surnommer antiquité taquiner gouttière pâlir mesdemoiselles emmerde méditation bourré kiosque nullement marmonner tricot suffoquer aisément gamelle incroyablement cynique grue déraper mélodie sécheresse griffer tombée grouiller mûrir homard civilisé papi tic coquillage déguisement frisé prétentieux désobéir broche arrogant frayeur tristement légèreté liqueur braguette sculpteur smoking nombril proverbe chuter orgue fermeté peluche tournure éveillé marraine futile abstrait néon hockey flocon lingerie ovale obsèques irlandais parachute vêtu batteur parfumer avant-bras véranda capricieux arche liasse arête fissure hollandais invraisemblable égoïsme éclabousser bobine courtois guêpe opaque tropical terrorisme buée faner outrage poétique bagarrer indécis paisiblement moisir géographie ronflement punaise invincible rouille gravure avare cambrioleur éphémère klaxonner trèfle excursion embellir accordéon teindre fléchir frimer naïveté amour-propre aplomb bruyamment gala asperge bandeau quille écossais paradoxe ragoût rusé éternuer trouvaille illico fanatique pastèque avalanche banalité mimer réverbère cornichon hoquet biographie écœurant stupidité porte-bonheur aigre barbu irritation dictateur dédain cruche arc-en-ciel boussole collision girafe entonnoir superflu enchantement froidement raffoler patiner hacher dinosaure anodin fièrement infantile lavande atome galette noisette paumé tondre pédaler essoufflé argentin psychique capitalisme golfe énumérer compote supportable promeneur censure navet myrtille inconcevable olympique idéologie sauna laborieux ouïe unanimité faune superstitieux caramel gratos fauché impardonnable guitariste évaporer chouchou macaroni devinette émerveillement extraordinairement grêle loupe sévérité voilier friandise algérien clown pastille dictée commère vogue densité rancœur rhumatisme spirale tricheur résidu tulipe bikini gaufre bouleversant adrénaline flirt halluciner ligue miauler clarinette horoscope détroit cidre bluff expulsion foulée ping-pong malmener potin parasol troquer provocant réputer internat haché interférence pop-corn posément vitalité hormone collectionneur précoce démocrate socialiste électoral électeur masse soudain monstre`.split(' '));
const NEW = `
A1|me|J'ai sommeil|p|I am sleepy/I'm sleepy|J'ai sommeil, je vais me coucher.|I'm sleepy, I'm going to bed.
A1|me|Je suis fatigué|p|I am tired/I'm tired|Je suis fatigué ce soir.|I'm tired this evening.
A1|me|J'ai soif|p|I am thirsty/I'm thirsty|J'ai soif, tu as de l'eau ?|I'm thirsty, do you have some water?
A1|me|J'ai froid|p|I am cold/I'm cold|J'ai froid, je ferme la fenêtre.|I'm cold, I'm closing the window.
A1|me|J'ai mal à la tête|p|I have a headache/my head hurts|J'ai mal à la tête depuis ce matin.|I've had a headache since this morning.
A1|me|Je suis d'accord|p|I agree|Je suis d'accord avec toi.|I agree with you.
A1|me|Je ne sais pas|p|I don't know/I do not know|Je ne sais pas encore.|I don't know yet.
A1|me|Pas de problème|p|no problem|Pas de problème, on y va.|No problem, let's go.
A1|me|À demain|p|see you tomorrow|Merci pour aujourd'hui, à demain !|Thanks for today, see you tomorrow!
A1|out|tout droit|p|straight ahead/straight on|Continuez tout droit jusqu'au feu.|Go straight ahead to the traffic light.
A1|out|à gauche|p|on the left/to the left/left|Tournez à gauche après la banque.|Turn left after the bank.
A1|out|à droite|p|on the right/to the right/right|La gare est à droite.|The station is on the right.
A1|out|en face de|p|opposite/across from|L'arrêt est en face de la mairie.|The stop is opposite the town hall.
A1|out|à côté de|p|next to/beside|Le café est à côté de la gare.|The café is next to the station.
A1|out|Je suis perdu|p|I am lost/I'm lost|Excusez-moi, je suis perdu.|Excuse me, I'm lost.
A1|out|C'est loin d'ici ?|p|is it far from here/is it far|La gare, c'est loin d'ici ?|Is the station far from here?
A1|out|Vous pouvez répéter ?|p|can you repeat/could you repeat that/can you say that again|Pardon, vous pouvez répéter ?|Sorry, can you say that again?
A1|out|Plus lentement|p|more slowly/slower|Plus lentement, s'il vous plaît.|More slowly, please.
A1|shop|L'addition, s'il vous plaît|p|the bill please/the check please|L'addition, s'il vous plaît, nous sommes pressés.|The bill, please, we're in a hurry.
A1|shop|Je vais prendre|p|I will have/I'll have/I will take|Je vais prendre le plat du jour.|I'll have the dish of the day.
A1|shop|carafe d'eau|f|jug of water/carafe of water|Une carafe d'eau, s'il vous plaît.|A jug of tap water, please.
A1|shop|plat du jour|m|dish of the day/today's special|Quel est le plat du jour ?|What is the dish of the day?
A1|shop|à emporter|p|to take away/takeaway/to go|Un café à emporter, s'il vous plaît.|A coffee to take away, please.
A1|shop|sur place|p|to eat in/for here/on site|C'est pour manger sur place.|It's to eat in.
A1|shop|ticket de caisse|m|receipt/till receipt|Vous voulez le ticket de caisse ?|Do you want the receipt?
A1|shop|Je regarde seulement|p|I am just looking/just looking|Merci, je regarde seulement.|Thanks, I'm just looking.
A1|shop|C'est trop cher|p|it's too expensive/that is too expensive|Non merci, c'est trop cher.|No thanks, it's too expensive.
A1|home|Ça ne marche pas|p|it doesn't work/it is not working|Le chauffage, ça ne marche pas.|The heating isn't working.
A1|home|C'est cassé|p|it is broken/it's broken|La porte, c'est cassé.|The door is broken.
A1|home|Vous pouvez venir quand ?|p|when can you come|Pour la réparation, vous pouvez venir quand ?|When can you come for the repair?
A1|home|machine à laver|f|washing machine|La machine à laver est en panne.|The washing machine is broken.
A1|work|Je suis en réunion|p|I am in a meeting/I'm in a meeting|Je suis en réunion jusqu'à midi.|I'm in a meeting until noon.
A1|work|Je travaille dans|p|I work in|Je travaille dans une petite entreprise.|I work in a small company.
A1|work|J'ai une question|p|I have a question|J'ai une question sur le projet.|I have a question about the project.
A1|work|ordinateur portable|m|laptop/laptop computer|Mon ordinateur portable est au bureau.|My laptop is at the office.
A1|work|Je suis en retard|p|I am late/I'm late|Désolé, je suis en retard.|Sorry, I'm late.
A1|iv|Je me présente|p|let me introduce myself/I introduce myself|Bonjour, je me présente, je suis chef de produit.|Hello, let me introduce myself, I'm a product manager.
A1|iv|J'ai cinq ans d'expérience|p|I have five years of experience/I have five years' experience|J'ai cinq ans d'expérience dans ce métier.|I have five years of experience in this job.
A1|iv|Enchanté de vous rencontrer|p|pleased to meet you/nice to meet you|Bonjour madame, enchanté de vous rencontrer.|Hello, pleased to meet you.
A1|iv|Je parle anglais et français|p|I speak English and French|Je parle anglais et français au travail.|I speak English and French at work.
A2|me|Je n'ai pas bien dormi|p|I didn't sleep well/I did not sleep well|Je n'ai pas bien dormi cette nuit.|I didn't sleep well last night.
A2|me|Je ne me sens pas bien|p|I don't feel well/I do not feel well|Je ne me sens pas bien, je rentre chez moi.|I don't feel well, I'm going home.
A2|me|avoir hâte de|p|to look forward to/can't wait to|J'ai hâte de te voir.|I'm looking forward to seeing you.
A2|me|Quoi de neuf ?|p|what's new/what's up|Salut, quoi de neuf ?|Hi, what's new?
A2|me|Ça me va|p|that works for me/that suits me/fine by me|Demain à midi, ça me va.|Tomorrow at noon works for me.
A2|me|Je n'ai pas le temps|p|I don't have time/I do not have time|Désolé, je n'ai pas le temps ce matin.|Sorry, I don't have time this morning.
A2|out|Pour aller à|p|how do I get to/to get to|Pardon, pour aller à la gare ?|Excuse me, how do I get to the station?
A2|out|au bout de la rue|p|at the end of the street|Le parking est au bout de la rue.|The car park is at the end of the street.
A2|out|jusqu'au feu|p|up to the traffic light/as far as the traffic light|Allez jusqu'au feu, puis à droite.|Go up to the traffic light, then right.
A2|out|passage piéton|m|pedestrian crossing/crosswalk|Traversez au passage piéton.|Cross at the pedestrian crossing.
A2|out|C'est à dix minutes à pied|p|it's a ten-minute walk/it is ten minutes on foot|Le musée, c'est à dix minutes à pied.|The museum is a ten-minute walk away.
A2|out|se tromper de|p|to get the wrong/to take the wrong|Je me suis trompé de ligne.|I took the wrong line.
A2|out|prendre la correspondance|p|to change trains/to take the connection|Il faut prendre la correspondance à Châtelet.|You have to change at Châtelet.
A2|shop|Vous l'avez en|p|do you have it in|Vous l'avez en taille quarante ?|Do you have it in size forty?
A2|shop|cabine d'essayage|f|fitting room/changing room|Où sont les cabines d'essayage ?|Where are the fitting rooms?
A2|shop|Je voudrais échanger|p|I would like to exchange/I'd like to exchange|Je voudrais échanger ce pull, il est trop petit.|I'd like to exchange this jumper, it's too small.
A2|shop|sans contact|p|contactless|Je peux payer sans contact ?|Can I pay contactless?
A2|shop|Vous avez une table pour deux ?|p|do you have a table for two|Bonsoir, vous avez une table pour deux ?|Good evening, do you have a table for two?
A2|shop|Je suis allergique à|p|I am allergic to/I'm allergic to|Je suis allergique aux noix.|I'm allergic to nuts.
A2|shop|Qu'est-ce que vous me conseillez ?|p|what do you recommend/what would you recommend|Comme dessert, qu'est-ce que vous me conseillez ?|What do you recommend for dessert?
A2|shop|régler séparément|p|to pay separately/to split the bill|On peut régler séparément ?|Can we pay separately?
A2|shop|Ce n'est pas ce que j'ai commandé|p|this is not what I ordered/that's not what I ordered|Excusez-moi, ce n'est pas ce que j'ai commandé.|Excuse me, this isn't what I ordered.
A2|home|Il y a une fuite|p|there is a leak/there's a leak|Il y a une fuite sous l'évier.|There's a leak under the sink.
A2|home|tomber en panne|p|to break down|La chaudière est tombée en panne hier.|The boiler broke down yesterday.
A2|home|prendre les mesures|p|to take the measurements/to measure up|Le menuisier vient prendre les mesures demain.|The carpenter is coming to measure up tomorrow.
A2|home|poser une étagère|p|to put up a shelf|Vous pouvez poser une étagère ici ?|Can you put up a shelf here?
A2|home|Combien de temps ça prend ?|p|how long does it take|Pour changer la serrure, combien de temps ça prend ?|How long does it take to change the lock?
A2|home|prise électrique|f|socket/power outlet/plug socket|Cette prise électrique ne marche plus.|This socket no longer works.
A2|home|chauffe-eau|m|water heater|Le chauffe-eau fait un bruit bizarre.|The water heater is making a strange noise.
A2|home|réparateur|m|repairman/repairer|Le réparateur passe entre huit heures et midi.|The repairman is coming between eight and noon.
A2|home|poncer|v|to sand/to sand down|Il faut poncer la porte avant de la peindre.|The door has to be sanded before painting it.
A2|work|Je vous tiens au courant|p|I will keep you posted/I'll keep you informed|Je vous tiens au courant demain matin.|I'll keep you posted tomorrow morning.
A2|work|Je m'en occupe|p|I'll take care of it/I'm on it/I'm dealing with it|Pas de souci, je m'en occupe.|No worries, I'll take care of it.
A2|work|à temps plein|p|full time/full-time|Je travaille à temps plein.|I work full time.
A2|work|à temps partiel|p|part time/part-time|Elle travaille à temps partiel.|She works part time.
A2|work|prendre rendez-vous|p|to make an appointment|Je voudrais prendre rendez-vous avec le directeur.|I'd like to make an appointment with the director.
A2|work|laisser un message|p|to leave a message|Vous voulez laisser un message ?|Would you like to leave a message?
A2|work|en ce moment|p|at the moment/right now|En ce moment, je prépare une présentation.|At the moment I'm preparing a presentation.
A2|work|C'est urgent|p|it's urgent/it is urgent|Vous pouvez m'aider ? C'est urgent.|Can you help me? It's urgent.
A2|work|se connecter à|p|to log in to/to connect to|Je n'arrive pas à me connecter à la réunion.|I can't log in to the meeting.
A2|work|recruteur|m|recruiter|Le recruteur m'a appelé ce matin.|The recruiter called me this morning.
A2|iv|Je cherche un poste de|p|I am looking for a job as/I'm looking for a position as|Je cherche un poste de chef de produit.|I'm looking for a position as a product manager.
A2|iv|Actuellement, je travaille chez|p|I currently work at/currently I work for|Actuellement, je travaille chez un éditeur de logiciels.|I currently work at a software company.
A2|iv|Je suis disponible à partir de|p|I am available from/I'm available from|Je suis disponible à partir de mars.|I'm available from March.
A2|iv|points forts|m|strengths/strong points|Quels sont vos points forts ?|What are your strengths?
A2|iv|points faibles|m|weaknesses/weak points|Parlez-moi d'un de vos points faibles.|Tell me about one of your weaknesses.
A2|iv|travailler en équipe|p|to work in a team/to work as a team|J'aime travailler en équipe.|I like working in a team.
A2|iv|Parlez-moi de vous|p|tell me about yourself|Pour commencer, parlez-moi de vous.|To start, tell me about yourself.
A2|iv|recrutement|m|recruitment/hiring|Le recrutement comporte trois étapes.|The hiring process has three stages.
B1|iv|Ce qui m'intéresse, c'est|p|what interests me is|Ce qui m'intéresse, c'est l'impact du produit.|What interests me is the impact of the product.
B1|iv|J'ai été responsable de|p|I was responsible for/I was in charge of|J'ai été responsable d'une application mobile.|I was in charge of a mobile app.
B1|iv|J'ai lancé|p|I launched|J'ai lancé trois produits en deux ans.|I launched three products in two years.
B1|iv|prétentions salariales|f|salary expectations|Quelles sont vos prétentions salariales ?|What are your salary expectations?
B1|iv|préavis|m|notice period/notice|J'ai un préavis de trois mois.|I have a three-month notice period.
B1|iv|réussite professionnelle|f|professional achievement/career achievement|Quelle est votre plus belle réussite professionnelle ?|What is your greatest professional achievement?
B1|iv|gérer les priorités|p|to manage priorities/to prioritise|Comment gérez-vous les priorités ?|How do you manage priorities?
B1|iv|gérer un désaccord|p|to handle a disagreement|J'ai dû gérer un désaccord avec un développeur.|I had to handle a disagreement with a developer.
B1|iv|comprendre les besoins des utilisateurs|p|to understand users' needs/to understand user needs|Je parle aux clients pour comprendre les besoins des utilisateurs.|I talk to customers to understand user needs.
B1|iv|mesurer le succès|p|to measure success|Avec quels indicateurs mesurez-vous le succès ?|Which metrics do you use to measure success?
B1|iv|Par exemple, dans mon dernier poste|p|for example in my last job/for example in my last role|Par exemple, dans mon dernier poste, j'ai réduit les délais.|For example, in my last role, I reduced lead times.
B1|iv|J'ai appris que|p|I learned that|J'ai appris qu'il faut tester plus tôt.|I learned that you have to test earlier.
B1|iv|prochaines étapes|f|next steps|Quelles sont les prochaines étapes du recrutement ?|What are the next steps in the hiring process?
B1|iv|fiche de poste|f|job description|J'ai lu la fiche de poste en détail.|I read the job description in detail.
B1|iv|changer d'entreprise|p|to change companies/to move to another company|Pourquoi voulez-vous changer d'entreprise ?|Why do you want to change companies?
B1|iv|relever un défi|p|to take on a challenge/to rise to a challenge|J'ai envie de relever un nouveau défi.|I want to take on a new challenge.
B1|iv|convaincre la direction|p|to convince management|J'ai dû convaincre la direction avec des chiffres.|I had to convince management with figures.
B1|iv|dire non à une demande|p|to say no to a request|Comment dites-vous non à une demande d'un client ?|How do you say no to a customer's request?
B1|iv|sens de l'écoute|m|listening skills/ability to listen|On dit que j'ai un bon sens de l'écoute.|People say I have good listening skills.
B1|work|Si j'ai bien compris|p|if I understood correctly/if I understand correctly|Si j'ai bien compris, on repousse le lancement.|If I understood correctly, we're postponing the launch.
B1|work|Ça vous convient ?|p|does that suit you/does that work for you|Jeudi à quatorze heures, ça vous convient ?|Does Thursday at two suit you?
B1|work|Je vous coupe|p|sorry to interrupt/I'm interrupting you|Pardon, je vous coupe, j'ai une remarque.|Sorry to interrupt, I have a comment.
B1|work|On manque de temps|p|we are short of time/we're running out of time|On manque de temps, passons au point suivant.|We're short of time, let's move to the next item.
B1|work|décaler une réunion|p|to move a meeting/to reschedule a meeting|On peut décaler la réunion à demain ?|Can we move the meeting to tomorrow?
B1|work|demander une augmentation|p|to ask for a raise/to ask for a pay rise|Je vais demander une augmentation en janvier.|I'm going to ask for a raise in January.
B1|work|donner son avis|p|to give one's opinion/to give your opinion|Chacun peut donner son avis.|Everyone can give their opinion.
B1|work|être débordé|p|to be snowed under/to be swamped/to be overwhelmed|Je suis débordé cette semaine.|I'm swamped this week.
B1|work|vous mettre en copie|p|to copy you in/to cc you/to put you in cc|Je vais vous mettre en copie du mail.|I'll copy you in on the email.
B1|work|partager un document|p|to share a document|Je partage le document avec toute l'équipe.|I'm sharing the document with the whole team.
B1|work|rendre compte de|p|to report on/to give an account of|Je rends compte de l'avancement chaque lundi.|I report on progress every Monday.
B1|work|mettre à jour|p|to update|Tu peux mettre à jour le planning ?|Can you update the schedule?
B1|work|en télétravail|p|working from home/working remotely|Demain, je suis en télétravail.|I'm working from home tomorrow.
B1|out|Vous descendez à la prochaine ?|p|are you getting off at the next stop/are you getting off|Pardon, vous descendez à la prochaine ?|Excuse me, are you getting off at the next stop?
B1|out|rond-point|m|roundabout|Au rond-point, prenez la deuxième sortie.|At the roundabout, take the second exit.
B1|out|faire demi-tour|p|to turn around/to make a U-turn|Il faut faire demi-tour, on a raté la rue.|We have to turn around, we missed the street.
B1|out|dans le coin|p|around here/in the area|Il y a une pharmacie dans le coin ?|Is there a pharmacy around here?
B1|shop|se faire rembourser|p|to get a refund|Je voudrais me faire rembourser ce sac.|I'd like to get a refund for this bag.
B1|shop|faire la queue|p|to queue/to stand in line|On a fait la queue vingt minutes.|We queued for twenty minutes.
B1|shop|en rupture de stock|p|out of stock|Ce modèle est en rupture de stock.|This model is out of stock.
B1|shop|service après-vente|m|after-sales service|Appelez le service après-vente.|Call the after-sales service.
B1|shop|Je voudrais faire une réclamation|p|I would like to make a complaint/I'd like to make a complaint|Bonjour, je voudrais faire une réclamation.|Hello, I'd like to make a complaint.
B1|shop|le tout pour|p|the lot for/all of it for/everything for|Je vous fais le tout pour trente euros.|I'll let you have the lot for thirty euros.
B1|home|faire faire un devis|p|to get a quote/to have a quote done|On va faire faire un devis pour la cuisine.|We're going to get a quote for the kitchen.
B1|home|sur mesure|p|made to measure/custom-made|Je voudrais un placard sur mesure.|I'd like a made-to-measure cupboard.
B1|home|La porte ferme mal|p|the door doesn't close properly/the door does not shut properly|La porte ferme mal depuis l'hiver.|The door hasn't closed properly since the winter.
B1|home|C'est bouché|p|it's blocked/it is blocked|L'évier, c'est bouché depuis hier soir.|The sink has been blocked since last night.
B1|home|couper l'eau|p|to turn off the water/to cut off the water|Il faut couper l'eau avant de réparer.|You have to turn off the water before doing the repair.
B1|home|main d'œuvre comprise|p|labour included/labor included|C'est deux cents euros, main d'œuvre comprise.|It's two hundred euros, labour included.
B1|me|Je tombe de sommeil|p|I can barely keep my eyes open/I'm falling asleep/I'm dead tired|Bonne nuit, je tombe de sommeil.|Good night, I can barely keep my eyes open.
B1|me|Je suis crevé|p|I am exhausted/I'm shattered/I'm knackered|Je suis crevé après cette journée.|I'm shattered after today.
B1|me|Ça me fait plaisir|p|it makes me happy/my pleasure/I'm glad|Ça me fait plaisir de te revoir.|I'm glad to see you again.
B1|me|Ça s'est bien passé|p|it went well|Mon entretien ? Ça s'est bien passé.|My interview? It went well.
B1|me|changer d'avis|p|to change one's mind/to change your mind|J'ai changé d'avis, je viens.|I've changed my mind, I'm coming.
B2|iv|faire preuve de|p|to show/to demonstrate|Il faut faire preuve de souplesse dans ce métier.|You need to show flexibility in this job.
B2|iv|piloter un produit|p|to manage a product/to steer a product/to run a product|J'ai piloté un produit utilisé par un million de personnes.|I ran a product used by a million people.
B2|iv|aligner les parties prenantes|p|to align stakeholders|Mon rôle est d'aligner les parties prenantes.|My role is to align the stakeholders.
B2|iv|s'appuyer sur les données|p|to rely on data/to use data|Je m'appuie sur les données pour décider.|I rely on data to decide.
B2|iv|avec le recul|p|in hindsight/looking back|Avec le recul, j'aurais testé plus tôt.|In hindsight, I would have tested earlier.
B2|iv|faire un compromis|p|to compromise/to make a trade-off|Nous avons fait un compromis entre qualité et délai.|We made a trade-off between quality and time.
B2|iv|tirer des leçons de|p|to learn lessons from/to learn from|J'ai tiré des leçons de cet échec.|I learned lessons from that failure.
B2|iv|prendre en charge|p|to take charge of/to take over/to handle|J'ai pris en charge toute la refonte.|I took charge of the whole redesign.
B2|iv|monter en compétences|p|to build skills/to upskill|Je veux monter en compétences sur les données.|I want to build my data skills.
B2|iv|fourchette de salaire|f|salary range|Quelle est la fourchette de salaire pour ce poste ?|What is the salary range for this position?
B2|iv|adéquation avec le poste|f|fit for the role/fit with the job|L'entretien sert à vérifier l'adéquation avec le poste.|The interview is there to check the fit for the role.
B2|iv|influencer sans autorité|p|to influence without authority|Un chef de produit doit influencer sans autorité.|A product manager has to influence without authority.
B2|iv|étude de cas|f|case study|La deuxième étape est une étude de cas.|The second stage is a case study.
B2|iv|J'ai été amené à|p|I had to/I was required to/I had occasion to|J'ai été amené à gérer une petite équipe.|I had to manage a small team.
B2|iv|arbitrer entre|p|to decide between/to make trade-offs between|Il faut arbitrer entre vitesse et qualité.|You have to make trade-offs between speed and quality.
B2|work|sauf erreur de ma part|p|unless I'm mistaken/if I'm not mistaken|Sauf erreur de ma part, le budget est validé.|Unless I'm mistaken, the budget is approved.
B2|work|mettre de côté|p|to set aside/to put aside|On met ce sujet de côté pour l'instant.|We're setting this topic aside for now.
B2|work|faire remonter|p|to escalate/to report up/to flag|J'ai fait remonter le problème à la direction.|I escalated the problem to management.
B2|work|trouver un terrain d'entente|p|to find common ground/to reach an agreement|Nous avons trouvé un terrain d'entente avec le client.|We found common ground with the client.
B2|work|entrer dans le vif du sujet|p|to get to the heart of the matter/to get to the point|Entrons dans le vif du sujet.|Let's get to the heart of the matter.
B2|work|prendre les devants|p|to take the lead/to be proactive/to act first|Elle a pris les devants et appelé le client.|She was proactive and called the client.
B2|work|poser problème|p|to be a problem/to cause a problem|Ce délai pose problème à l'équipe technique.|This deadline is a problem for the technical team.
B2|work|rupture conventionnelle|f|mutual termination of contract/termination by mutual agreement|Il a négocié une rupture conventionnelle.|He negotiated a termination by mutual agreement.
B2|shop|geste commercial|m|goodwill gesture/discount|Vous pouvez faire un geste commercial ?|Can you offer a goodwill gesture?
B2|home|malfaçon|f|defect/poor workmanship|Il y a une malfaçon sur le parquet.|There is a defect in the wooden floor.
B2|home|revoir le devis|p|to revise the quote/to go over the quote|On peut revoir le devis ensemble ?|Can we go over the quote together?
B2|home|dépannage|m|emergency repair/breakdown service|Le dépannage coûte plus cher le dimanche.|An emergency repair costs more on Sundays.
B2|out|Il y a des travaux sur la ligne|p|there is work on the line/there are works on the line|Prenez le bus, il y a des travaux sur la ligne.|Take the bus, there is work on the line.
B2|me|J'ai un coup de barre|p|I'm suddenly very tired/I've hit a wall/I'm having an energy slump|Après le déjeuner, j'ai un coup de barre.|After lunch I hit an energy slump.
B2|me|avoir la tête ailleurs|p|to have one's mind elsewhere/to be distracted|Désolé, j'ai la tête ailleurs aujourd'hui.|Sorry, my mind is elsewhere today.
A1|me|Merci beaucoup|p|thank you very much/thanks a lot|Merci beaucoup pour votre aide.|Thank you very much for your help.
A1|me|D'accord|p|okay/OK/all right|D'accord, à tout à l'heure.|OK, see you later.
A1|work|clavier|m|keyboard|Mon clavier est en anglais.|My keyboard is in English.
A1|work|télécharger|v|to download|Je télécharge le document.|I'm downloading the document.|un fichier
A1|iv|études|f|studies/education|J'ai fait mes études à Paris.|I studied in Paris.
A1|shop|espèces|f|cash|Vous payez en espèces ou par carte ?|Are you paying in cash or by card?
A2|me|stressé|a|stressed|Je suis stressé avant l'entretien.|I'm stressed before the interview.|stressée
A2|work|stagiaire|m|intern/trainee|Le stagiaire commence lundi.|The intern starts on Monday.
A2|home|travaux|m|building work/renovation work/roadworks|Il y a des travaux dans l'immeuble.|There is building work in the block of flats.
A2|home|percer|v|to drill/to pierce|Il faut percer deux trous dans le mur.|You have to drill two holes in the wall.|un trou
A2|home|vis|f|screw|Il manque une vis pour fixer l'étagère.|A screw is missing to fix the shelf.
A2|home|balai|m|broom|Le balai est dans le placard.|The broom is in the cupboard.
A2|iv|autonome|a|independent/self-reliant|Je suis autonome dans mon travail.|I work independently.|autonome
A2|iv|flexible|a|flexible|Mes horaires sont flexibles.|My hours are flexible.|flexible
A2|iv|candidature|f|job application/application|J'ai envoyé ma candidature hier soir.|I sent my application last night.
B1|work|mensuel|a|monthly|Je prépare le rapport mensuel.|I'm preparing the monthly report.|mensuelle
B1|work|messagerie|f|messaging/voicemail/inbox|J'ai laissé un message sur sa messagerie.|I left a message on his voicemail.
B1|iv|rémunération|f|pay/salary/compensation|La rémunération comprend une prime annuelle.|The pay includes an annual bonus.
B1|home|interphone|m|intercom/entry phone|L'interphone ne marche plus.|The intercom no longer works.
B2|work|prestation|f|service|La prestation est facturée à la journée.|The service is billed by the day.
B2|iv|retour d'expérience|m|lessons learned/feedback from experience|Je vais partager un retour d'expérience sur ce lancement.|I'm going to share the lessons learned from this launch.
A2|work|réunion en ligne|f|online meeting|La réunion en ligne commence à neuf heures.|The online meeting starts at nine.
A2|work|salle d'attente|f|waiting room|Vous pouvez patienter dans la salle d'attente.|You can wait in the waiting room.
A2|work|heure d'arrivée|f|arrival time|Notez votre heure d'arrivée à l'accueil.|Write down your arrival time at reception.
A2|work|jour férié|m|public holiday/bank holiday|Lundi est un jour férié.|Monday is a public holiday.
A2|work|carte de visite|f|business card|Voici ma carte de visite.|Here is my business card.
A2|work|numéro de poste|m|extension number|Quel est votre numéro de poste ?|What is your extension number?
A2|work|boîte mail|f|inbox/mailbox/email inbox|Ma boîte mail est pleine.|My inbox is full.
A2|work|objet du mail|m|subject of the email/email subject|Écrivez la date dans l'objet du mail.|Write the date in the subject of the email.
A2|work|faire une pause|p|to take a break|On fait une pause de dix minutes ?|Shall we take a ten-minute break?
A2|work|être en avance|p|to be early|Je suis en avance, la salle est vide.|I'm early, the room is empty.
A2|work|finir à l'heure|p|to finish on time|On doit finir à l'heure aujourd'hui.|We have to finish on time today.
A2|work|avoir une réunion|p|to have a meeting|J'ai une réunion à quinze heures.|I have a meeting at three.
A2|work|envoyer une invitation|p|to send an invitation/to send an invite|J'envoie une invitation à toute l'équipe.|I'm sending an invite to the whole team.
A2|work|ouvrir un fichier|p|to open a file|Je n'arrive pas à ouvrir le fichier.|I can't open the file.
A2|work|Vous m'entendez ?|p|can you hear me|Bonjour, vous m'entendez ?|Hello, can you hear me?
A2|work|On vous entend mal|p|we can't hear you well/we can barely hear you|Désolé, on vous entend mal.|Sorry, we can't hear you well.
A2|work|couper son micro|p|to mute/to mute oneself/to turn off one's mic|Tu peux couper ton micro ?|Can you mute yourself?
A2|work|Je vous rappelle|p|I'll call you back/I will call you back|Je vous rappelle dans une heure.|I'll call you back in an hour.
A2|work|Je vous écoute|p|I'm listening/go ahead|Allez-y, je vous écoute.|Go ahead, I'm listening.
A2|work|C'est noté|p|noted/got it|D'accord, c'est noté.|OK, noted.
A2|work|Bonne idée|p|good idea|Bonne idée, on essaie demain.|Good idea, let's try tomorrow.
A2|work|avoir raison|p|to be right|Tu as raison, le chiffre est faux.|You're right, the figure is wrong.
A2|work|avoir tort|p|to be wrong|J'ai eu tort de ne pas demander.|I was wrong not to ask.
A2|work|demander de l'aide|p|to ask for help|N'hésite pas à demander de l'aide.|Don't hesitate to ask for help.
A2|work|premier jour|m|first day|C'est mon premier jour dans l'équipe.|It's my first day in the team.
A2|work|nouveau collègue|m|new colleague|Je vous présente notre nouveau collègue.|Let me introduce our new colleague.
A2|work|travail à distance|m|remote work/remote working|Le travail à distance est possible deux jours.|Remote work is possible two days a week.
A2|work|liste de tâches|f|to-do list/task list|Ma liste de tâches est trop longue.|My to-do list is too long.
A2|work|prendre un café|p|to have a coffee/to get a coffee|On prend un café avant la réunion ?|Shall we get a coffee before the meeting?
A2|work|le mois prochain|p|next month|Le projet commence le mois prochain.|The project starts next month.
A2|work|la semaine dernière|p|last week|J'ai vu le client la semaine dernière.|I saw the client last week.
A2|pm|application mobile|f|mobile app/mobile application|Notre application mobile a deux ans.|Our mobile app is two years old.
A2|pm|page d'accueil|f|home page/homepage|La page d'accueil est trop chargée.|The home page is too cluttered.
A2|pm|créer un compte|p|to create an account|L'utilisateur doit créer un compte.|The user has to create an account.
A2|pm|nouvelle version|f|new version|La nouvelle version arrive mardi.|The new version is coming on Tuesday.
A2|pm|avis client|m|customer review/customer feedback|Nous lisons chaque avis client.|We read every customer review.
A2|pm|problème technique|m|technical problem/technical issue|Un problème technique bloque le site.|A technical problem is blocking the site.
A2|pm|date de lancement|f|launch date|La date de lancement est le deux mai.|The launch date is 2 May.
A2|pm|équipe technique|f|technical team/engineering team|L'équipe technique teste le site.|The engineering team is testing the site.
A2|pm|nombre d'utilisateurs|m|number of users|Le nombre d'utilisateurs a doublé.|The number of users has doubled.
A2|pm|poser des questions|p|to ask questions|Je pose des questions aux clients.|I ask customers questions.
A2|pm|trouver une solution|p|to find a solution|Il faut trouver une solution avant vendredi.|We have to find a solution before Friday.
A2|pm|résoudre un problème|p|to solve a problem|On a résolu le problème ensemble.|We solved the problem together.
A2|pm|donner la priorité à|p|to give priority to/to prioritise|On donne la priorité à la sécurité.|We give priority to security.
A2|pm|gagner du temps|p|to save time|Cet outil nous fait gagner du temps.|This tool saves us time.
A2|iv|parcours professionnel|m|career path/professional background|Parlez-moi de votre parcours professionnel.|Tell me about your professional background.
A2|iv|dernier poste|m|last job/last position|Dans mon dernier poste, je gérais une application.|In my last job, I managed an app.
A2|iv|années d'expérience|f|years of experience|J'ai six années d'expérience.|I have six years of experience.
A2|iv|raison du départ|f|reason for leaving|Quelle est la raison de votre départ ?|What is your reason for leaving?
A2|iv|passer un entretien|p|to have an interview/to do an interview|Je passe un entretien demain matin.|I have an interview tomorrow morning.
A2|iv|entretien téléphonique|m|phone interview|L'entretien téléphonique dure vingt minutes.|The phone interview lasts twenty minutes.
A2|iv|Pourquoi ce poste ?|p|why this job/why this position|Pourquoi ce poste vous intéresse ?|Why does this position interest you?
A2|iv|J'aimerais|p|I would like/I'd like|J'aimerais travailler dans votre équipe.|I'd like to work in your team.
A2|iv|Je suis responsable de|p|I am responsible for/I'm in charge of|Je suis responsable de deux produits.|I'm responsible for two products.
A2|iv|Je m'appelle et je travaille comme|p|my name is and I work as|Je m'appelle Alex et je travaille comme chef de produit.|My name is Alex and I work as a product manager.
A2|iv|apprendre vite|p|to learn quickly/to be a fast learner|J'apprends vite et je suis curieux.|I learn quickly and I'm curious.
A2|iv|Avez-vous des questions ?|p|do you have any questions|Avez-vous des questions pour moi ?|Do you have any questions for me?
A2|iv|Merci pour votre temps|p|thank you for your time|Merci pour votre temps, bonne journée.|Thank you for your time, have a good day.
A2|iv|salaire actuel|m|current salary|Je préfère ne pas donner mon salaire actuel.|I prefer not to give my current salary.
A2|iv|taille de l'équipe|f|team size/size of the team|Quelle est la taille de l'équipe ?|What is the size of the team?
A2|shop|moins cher|p|cheaper|Vous avez quelque chose de moins cher ?|Do you have something cheaper?
A2|shop|en promotion|p|on special offer/on sale|Ces chaussures sont en promotion.|These shoes are on special offer.
A2|shop|garder le ticket|p|to keep the receipt|Gardez le ticket pour un échange.|Keep the receipt for an exchange.
A2|shop|date de péremption|f|expiry date/use-by date|Regarde la date de péremption du yaourt.|Look at the expiry date on the yoghurt.
A2|shop|sans sucre|p|sugar-free/without sugar|Un thé sans sucre, s'il vous plaît.|A tea without sugar, please.
A2|shop|bien cuit|p|well done|La viande bien cuite, s'il vous plaît.|The meat well done, please.
A2|shop|Il en reste ?|p|are there any left/is there any left|Du pain complet, il en reste ?|Is there any wholemeal bread left?
A2|out|descendre du bus|p|to get off the bus|Descendez du bus à la mairie.|Get off the bus at the town hall.
A2|out|C'est la bonne direction ?|p|is this the right direction/is this the right way|Pour l'aéroport, c'est la bonne direction ?|Is this the right direction for the airport?
A2|out|train direct|m|direct train|Il y a un train direct à midi.|There is a direct train at noon.
A2|out|billet simple|m|single ticket/one-way ticket|Un billet simple pour Lille, s'il vous plaît.|A one-way ticket to Lille, please.
A2|home|Ça fait du bruit|p|it makes a noise/it's noisy|Le frigo, ça fait du bruit la nuit.|The fridge makes a noise at night.
A2|home|changer l'ampoule|p|to change the light bulb|Il faut changer l'ampoule de l'entrée.|The hall light bulb needs changing.
A2|home|faire les courses|p|to do the shopping/to go shopping|Je fais les courses le samedi.|I do the shopping on Saturdays.
A2|home|faire le ménage|p|to do the housework/to clean the house|On fait le ménage ensemble.|We do the housework together.
A2|home|être livré|p|to be delivered|Le canapé est livré jeudi.|The sofa is being delivered on Thursday.
A2|home|entre midi et deux|p|at lunchtime/between noon and two|Passez entre midi et deux.|Come by at lunchtime.
A2|me|avoir mal au dos|p|to have a backache/to have back pain|J'ai mal au dos depuis hier.|I've had back pain since yesterday.
A2|me|se coucher tôt|p|to go to bed early|Je me couche tôt en semaine.|I go to bed early on weekdays.
A2|me|faire une sieste|p|to take a nap/to have a nap|Je fais une sieste le dimanche.|I take a nap on Sundays.
A2|me|Je suis en forme|p|I feel great/I'm in good shape|Ce matin, je suis en forme.|I feel great this morning.
A2|me|Bon rétablissement|p|get well soon|Repose-toi bien, bon rétablissement !|Rest well, get well soon!
B1|work|réunion hebdomadaire|f|weekly meeting|La réunion hebdomadaire a lieu le lundi.|The weekly meeting takes place on Mondays.
B1|work|point d'avancement|m|progress update/status update|On fait un point d'avancement chaque mercredi.|We do a progress update every Wednesday.
B1|work|plan d'action|m|action plan|Le plan d'action est prêt pour vendredi.|The action plan is ready for Friday.
B1|work|travail d'équipe|m|teamwork|Ce succès est un vrai travail d'équipe.|This success is real teamwork.
B1|work|équilibre entre vie pro et vie perso|m|work-life balance|Je cherche un bon équilibre entre vie pro et vie perso.|I'm looking for a good work-life balance.
B1|work|avantages sociaux|m|benefits/employee benefits|Les avantages sociaux sont intéressants ici.|The benefits are good here.
B1|work|ticket restaurant|m|meal voucher/lunch voucher|Vous avez des tickets restaurant ?|Do you have meal vouchers?
B1|work|mutuelle|f|health insurance/supplementary health insurance|La mutuelle est payée par l'entreprise.|The health insurance is paid by the company.
B1|work|relancer un client|p|to follow up with a client/to chase a client|Je dois relancer un client aujourd'hui.|I have to follow up with a client today.
B1|work|répondre à un mail|p|to reply to an email/to answer an email|Je réponds à ce mail avant midi.|I'll reply to this email before noon.
B1|work|suite à notre échange|p|following our conversation/further to our discussion|Suite à notre échange, voici le document.|Following our conversation, here is the document.
B1|work|Je me permets de|p|I am taking the liberty of/allow me to|Je me permets de vous relancer.|I'm taking the liberty of following up.
B1|work|Cordialement|p|kind regards/best regards/regards|Merci d'avance. Cordialement, Alex.|Thanks in advance. Kind regards, Alex.
B1|work|en pièce jointe|p|attached|Le rapport est en pièce jointe.|The report is attached.
B1|work|prendre une décision|p|to make a decision|Nous devons prendre une décision aujourd'hui.|We have to make a decision today.
B1|work|tenir les délais|p|to meet the deadline/to meet deadlines/to keep to the schedule|On ne va pas tenir les délais.|We're not going to meet the deadline.
B1|work|passer au point suivant|p|to move on to the next item/to move to the next point|On peut passer au point suivant ?|Can we move on to the next item?
B1|work|revenir sur un point|p|to come back to a point/to go back to a point|Je voudrais revenir sur un point.|I'd like to come back to a point.
B1|work|être d'accord avec|p|to agree with|Je ne suis pas d'accord avec cette idée.|I don't agree with this idea.
B1|work|prendre en compte|p|to take into account|Il faut prendre en compte les vacances.|We have to take the holidays into account.
B1|work|avoir un impact sur|p|to have an impact on|Ce retard a un impact sur les ventes.|This delay has an impact on sales.
B1|work|faire une présentation|p|to give a presentation|Je fais une présentation devant la direction.|I'm giving a presentation to management.
B1|work|gérer une équipe|p|to manage a team|Elle gère une équipe de huit personnes.|She manages a team of eight.
B1|work|former un collègue|p|to train a colleague|Je forme un collègue sur cet outil.|I'm training a colleague on this tool.
B1|work|être en congé|p|to be on leave/to be on holiday|Je suis en congé la semaine prochaine.|I'm on leave next week.
B1|work|absence imprévue|f|unexpected absence|Une absence imprévue change le planning.|An unexpected absence changes the schedule.
B1|work|message d'absence|m|out-of-office message|N'oublie pas ton message d'absence.|Don't forget your out-of-office message.
B1|work|échanger avec|p|to talk with/to discuss with/to exchange with|J'ai échangé avec le client hier.|I talked with the client yesterday.
B1|work|en interne|p|internally/in-house|On en parle d'abord en interne.|Let's discuss it internally first.
B1|work|à l'avance|p|in advance|Envoyez le document à l'avance.|Send the document in advance.
B1|work|au plus tard|p|at the latest|Répondez vendredi au plus tard.|Reply by Friday at the latest.
B1|work|comme prévu|p|as planned|Tout avance comme prévu.|Everything is going as planned.
B1|work|pour l'instant|p|for now/for the moment|Pour l'instant, le budget ne change pas.|For now, the budget isn't changing.
B1|pm|besoin client|m|customer need|Tout commence par un besoin client.|Everything starts with a customer need.
B1|pm|retour client|m|customer feedback|Le retour client est très positif.|The customer feedback is very positive.
B1|pm|satisfaction client|f|customer satisfaction|La satisfaction client monte depuis juin.|Customer satisfaction has been rising since June.
B1|pm|taux de satisfaction|m|satisfaction rate|Le taux de satisfaction atteint 90 %.|The satisfaction rate is at 90%.
B1|pm|recherche utilisateur|f|user research|La recherche utilisateur prend deux semaines.|The user research takes two weeks.
B1|pm|vision produit|f|product vision|La vision produit doit tenir en une phrase.|The product vision should fit in one sentence.
B1|pm|stratégie produit|f|product strategy|Je présente la stratégie produit au comité.|I'm presenting the product strategy to the committee.
B1|pm|cycle de vie|m|life cycle/lifecycle|Le cycle de vie du produit dure cinq ans.|The product's life cycle lasts five years.
B1|pm|public cible|m|target audience|Notre public cible a changé.|Our target audience has changed.
B1|pm|avantage concurrentiel|m|competitive advantage|Le prix n'est pas notre avantage concurrentiel.|Price is not our competitive advantage.
B1|pm|priorité haute|f|high priority|Ce bogue est une priorité haute.|This bug is a high priority.
B1|pm|définir les objectifs|p|to define the goals/to set the objectives|On définit les objectifs du trimestre.|We're setting the quarter's objectives.
B1|pm|tester une idée|p|to test an idea|On teste une idée avant de la développer.|We test an idea before developing it.
B1|pm|faire un sondage|p|to run a survey/to do a survey|Nous avons fait un sondage en ligne.|We ran an online survey.
B1|pm|corriger un bogue|p|to fix a bug|Les développeurs corrigent un bogue.|The developers are fixing a bug.
B1|pm|ajouter une fonctionnalité|p|to add a feature|On peut ajouter une fonctionnalité plus tard.|We can add a feature later.
B1|pm|retirer une fonctionnalité|p|to remove a feature|On a retiré une fonctionnalité peu utilisée.|We removed a little-used feature.
B1|pm|analyser les résultats|p|to analyse the results/to analyze the results|Nous analysons les résultats du test.|We're analysing the test results.
B1|pm|suivre les indicateurs|p|to track the metrics/to monitor the metrics|Je suis les indicateurs chaque matin.|I track the metrics every morning.
B1|pm|estimer la charge|p|to estimate the effort/to estimate the workload|Les développeurs estiment la charge.|The developers estimate the effort.
B1|pm|livrer à temps|p|to deliver on time|L'équipe a livré à temps.|The team delivered on time.
B1|pm|repousser le lancement|p|to postpone the launch/to push back the launch|On a dû repousser le lancement d'un mois.|We had to push back the launch by a month.
B1|pm|réduire les coûts|p|to reduce costs/to cut costs|Le nouvel outil réduit les coûts.|The new tool cuts costs.
B1|pm|augmenter les ventes|p|to increase sales|L'essai gratuit augmente les ventes.|The free trial increases sales.
B1|pm|parcours client|m|customer journey|Le parcours client compte quatre étapes.|The customer journey has four steps.
B1|pm|équipe pluridisciplinaire|f|cross-functional team/multidisciplinary team|Je travaille avec une équipe pluridisciplinaire.|I work with a cross-functional team.
B1|pm|mode d'emploi|m|instructions/user guide/instruction manual|Le mode d'emploi est trop long.|The instructions are too long.
B1|pm|plan de test|m|test plan|Le plan de test couvre les cas principaux.|The test plan covers the main cases.
B1|iv|motivation principale|f|main motivation|Ma motivation principale est d'aider les utilisateurs.|My main motivation is to help users.
B1|iv|poste à pourvoir|m|open position/vacancy|Le poste à pourvoir est à Lyon.|The open position is in Lyon.
B1|iv|cabinet de recrutement|m|recruitment agency/recruiting firm|Un cabinet de recrutement m'a contacté.|A recruitment agency contacted me.
B1|iv|deuxième entretien|m|second interview|Le deuxième entretien est avec la directrice.|The second interview is with the director.
B1|iv|mise en situation|f|role play/situational exercise|L'entretien comprend une mise en situation.|The interview includes a role play.
B1|iv|promesse d'embauche|f|job offer letter/promise of employment|J'ai reçu une promesse d'embauche.|I've received a job offer letter.
B1|iv|esprit d'équipe|m|team spirit|On cherche quelqu'un avec un bon esprit d'équipe.|We're looking for someone with good team spirit.
B1|iv|culture d'entreprise|f|company culture|Comment décririez-vous la culture d'entreprise ?|How would you describe the company culture?
B1|iv|possibilités d'évolution|f|opportunities for advancement/career opportunities|Quelles sont les possibilités d'évolution ?|What are the opportunities for advancement?
B1|iv|dans cinq ans|p|in five years|Où vous voyez-vous dans cinq ans ?|Where do you see yourself in five years?
B1|iv|J'ai travaillé avec|p|I worked with/I have worked with|J'ai travaillé avec des équipes à l'étranger.|I've worked with teams abroad.
B1|iv|J'ai décidé de|p|I decided to|J'ai décidé de tester deux versions.|I decided to test two versions.
B1|iv|J'ai réussi à|p|I managed to/I succeeded in|J'ai réussi à réduire les délais.|I managed to reduce lead times.
B1|iv|J'ai rencontré une difficulté|p|I encountered a difficulty/I ran into a problem|J'ai rencontré une difficulté avec le budget.|I ran into a difficulty with the budget.
B1|iv|Le résultat, c'est que|p|the result is that|Le résultat, c'est que les ventes ont augmenté.|The result is that sales went up.
B1|iv|Grâce à ce projet|p|thanks to this project|Grâce à ce projet, j'ai appris à déléguer.|Thanks to this project, I learned to delegate.
B1|iv|Je suis motivé par|p|I am motivated by/I'm motivated by|Je suis motivé par les défis techniques.|I'm motivated by technical challenges.
B1|iv|Je m'intéresse à|p|I am interested in/I'm interested in|Je m'intéresse à votre produit depuis longtemps.|I've been interested in your product for a long time.
B1|iv|Ce que j'aime dans ce métier|p|what I like about this job|Ce que j'aime dans ce métier, c'est la variété.|What I like about this job is the variety.
B1|iv|Pouvez-vous préciser ?|p|can you be more specific/could you clarify|Pouvez-vous préciser votre question ?|Could you clarify your question?
B1|iv|Laissez-moi réfléchir|p|let me think|Bonne question, laissez-moi réfléchir.|Good question, let me think.
B1|iv|être à l'aise avec|p|to be comfortable with|Je suis à l'aise avec les données.|I'm comfortable with data.
B1|iv|travailler sous pression|p|to work under pressure|Savez-vous travailler sous pression ?|Can you work under pressure?
B1|iv|recevoir une critique|p|to receive criticism|J'ai appris à recevoir une critique.|I've learned to take criticism.
B1|iv|négocier son salaire|p|to negotiate one's salary/to negotiate your salary|Il a négocié son salaire avant de signer.|He negotiated his salary before signing.
B1|shop|avoir une remise|p|to get a discount|Je peux avoir une remise ?|Can I get a discount?
B1|shop|bon de réduction|m|discount voucher/coupon|J'ai un bon de réduction de dix euros.|I have a ten-euro voucher.
B1|shop|annuler une réservation|p|to cancel a reservation/to cancel a booking|Je voudrais annuler ma réservation.|I'd like to cancel my booking.
B1|shop|délai de livraison|m|delivery time|Le délai de livraison est de trois jours.|The delivery time is three days.
B1|home|prendre rendez-vous avec un artisan|p|to book a tradesman/to make an appointment with a tradesperson|J'ai pris rendez-vous avec un artisan.|I've made an appointment with a tradesman.
B1|home|fuite d'eau|f|water leak|La fuite d'eau vient du plafond.|The water leak is coming from the ceiling.
B1|home|coupure de courant|f|power cut/power outage|Il y a eu une coupure de courant cette nuit.|There was a power cut last night.
B1|home|remettre en état|p|to repair/to restore|Il faut remettre en état le parquet.|The wooden floor needs restoring.
B1|home|Ça coûterait combien ?|p|how much would it cost|Pour repeindre la chambre, ça coûterait combien ?|How much would it cost to repaint the bedroom?
B1|out|prendre un raccourci|p|to take a shortcut|On peut prendre un raccourci par le parc.|We can take a shortcut through the park.
B1|out|être coincé dans les bouchons|p|to be stuck in traffic|Je suis coincé dans les bouchons.|I'm stuck in traffic.
B1|out|rater son train|p|to miss one's train/to miss your train|J'ai raté mon train de deux minutes.|I missed my train by two minutes.
B1|out|trajet domicile-travail|m|commute|Mon trajet domicile-travail dure une heure.|My commute takes an hour.
B1|me|avoir du sommeil en retard|p|to be behind on sleep/to have a sleep debt|J'ai du sommeil en retard cette semaine.|I'm behind on sleep this week.
B1|me|se sentir mieux|p|to feel better|Je me sens mieux aujourd'hui.|I feel better today.
B1|me|avoir le moral|p|to be in good spirits|Malgré la pluie, j'ai le moral.|Despite the rain, I'm in good spirits.
B1|me|prendre des nouvelles|p|to check in on someone/to ask how someone is|J'appelle pour prendre des nouvelles.|I'm calling to see how you are.
`;
const THOF = {}; // word -> its themes
for (const t in THEMES) for (const w of THEMES[t].split(';')) (THOF[w] ||= []).includes(t) || THOF[w].push(t);
for (const l of NEW.trim().split('\n').filter(Boolean)) {
  const [lv, t, w, k, m, ex, en, x] = l.split('|'), e = { w, k, m:m.split('/'), ex, fresh:true };
  if (k === 'a') e.adj = { f:x, place:'after' };
  if (k === 'v') e.obj = { a:['0'], cue:x, ex, exEn:en };
  (THOF[w] ||= []).includes(t) || THOF[w].push(t); EX_EN[ex] = en; WORDS[lv].push(e);
}
const PM_WORDS = WORDS.PM.map(w => w.w); // the former product manager list is part of the levels
for (const w of WORDS.PM) {
  (THOF[w.w] ||= []).includes('pm') || THOF[w.w].push('pm');
  const same = LEVELS.flatMap(l => WORDS[l]).find(x => x.w === w.w);
  if (same) same.m = [...new Set([...same.m, ...w.m])]; else { w.pm = true; WORDS[Object.keys(PM_LEVEL).find(l => PM_LEVEL[l].includes(w.w)) || 'B2'].push(w); }
}
delete WORDS.PM;
const isJob = w => !!THOF[w]?.some(t => JOB.includes(t));
for (const w in THOF) DROP.delete(w);
function byTheme(list) { // the themed words take turns, an added phrase and a ranked word alternating; the other words follow by use
  const q = {}; for (const t of FIRST) { const mine = list.filter(w => THOF[w.w]?.includes(t)), a = mine.filter(w => !w.rank), b = mine.filter(w => w.rank); q[t] = []; while (a.length || b.length) { if (a.length) q[t].push(a.shift()); if (b.length) q[t].push(b.shift()); } }
  const seen = new Set(), out = []; let left = true;
  while (left) { left = false; for (const t of FIRST) { let w; while ((w = q[t].shift()) && seen.has(w)); if (w) { seen.add(w); out.push(w); left = true; } } }
  return out.concat(list.filter(w => !seen.has(w)));
}
