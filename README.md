# SEDDIK GLADIATOR

Jeu en monde ouvert **100 % tunisien**, jouable dans le navigateur (three.js, site statique sans build).

Seddik « le Gladiateur », ancien lutteur, revient à **Gabès**, une ville côtière inventée du Sahel. El Hadj Mansour a pris La Rouge, la voiture de son père. Seddik reprend sa place dans le quartier : livraisons, louage, taxi, et une cavale pour récupérer La Rouge.

## Chapitre 1 (cette version)
- Ville de Gabès : médina avec remparts, Bab El Bhar et Bab Jedid, minaret, souk avec étals et kilims, Sidi Boulbaba blanc et bleu avec bougainvilliers, centre-ville et place de l'Horloge, corniche, port, phare et barques.
- À pied (marche, course, saut) et au volant : citadines, taxis jaunes, louages blanc et rouge, camionnette d'oranges, mobylette, La Rouge.
- Circulation, piétons qui réagissent en derja (sous-titrés en français), police et niveau de recherche.
- 3 missions : *Brik chaud*, *Le louage de Moncef*, *La cavale de La Rouge*. Service de taxi (T), machmoums de jasmin à ramasser.
- Carte des **24 gouvernorats** (touche N) avec lieux à voir, plat typique et anecdote. Les louages affichent ces destinations.
- Radio Gabès FM (R) : musique générée en direct (darbouka, gamme hijaz).
- Sauvegarde automatique dans le navigateur.

## Commandes
ZQSD / WASD / flèches, Maj courir, Espace saut ou frein à main, F monter/descendre, E parler, H klaxon, R radio, T taxi, M carte, N gouvernorats, P pause. Manette tactile sur téléphone.

## Lancer en local
Servir le dossier avec n'importe quel serveur statique, par exemple `python3 -m http.server`, puis ouvrir `http://localhost:8000`. `?q=bas` force les graphismes économiques.

## Étape 2 — Habitants Mixamo
- 40 habitants (20 en qualité basse) sur les trottoirs près des lieux de Gabès : ce sont tes personnages Mixamo (Remy, Ch02, Ch08, Ch22, Ch26, Ch42), repris de SUPER SEDDIK & JOUD
- Ils discutent et saluent de temps en temps, se tournent vers toi et te font signe quand tu passes à pied, applaudissent ou lèvent les bras quand une voiture passe vite, et s'écartent si elle frôle le trottoir
- Les passants qui marchent et ton héros restent les personnages animés libres de droits : les fichiers Mixamo de marche et de course ne sont pas encore dans le dépôt

## Étape 7 : rendu cinéma, téléphone, météo, vraies personnes

- **Dialogues en mode cinéma** : bandes noires, l'interface s'efface, la caméra passe au-dessus de l'épaule et suit celui qui parle (champ, contrechamp). Les personnages se tournent l'un vers l'autre.
- **Ouverture de l'histoire** : survol de Gabès jusqu'à Seddik, puis le titre « Chapitre 1 · Le retour à Gabès ». Les chapitres 2 et 3 ont aussi leur titre.
- **Téléphone de Seddik** (touche Tab, bouton 📱) : messages des personnages selon l'avancée de l'histoire, liste des missions, passeport des 24 gouvernorats, carte, réglages.
- **Météo selon la région** : grand soleil, nuages, pluie fréquente au nord-ouest (Béja, Jendouba, Le Kef, Siliana), vent de sable au sud (Tozeur, Kébili, Tataouine…). Pluie avec orage, sable avec voile ocre, et le son qui va avec. Elle change toutes les quelques heures du jeu. Pour la forcer : `?meteo=pluie`, `?meteo=sable`, `?meteo=nuages`, `?meteo=soleil`.
- **Vraies personnes Mixamo** : le jeu sait charger des personnes Mixamo animées (marche, course, repos) directement en FBX. Il suffit de déposer les fichiers dans `models/mixamo/` comme l'explique `models/mixamo/LISEZMOI.md`.

## Étape 8 : rendu cinéma et GPS

- **Étalonnage cinéma** (qualité haute) : lumière plus chaude au coucher du soleil, ombres légèrement bleutées, contraste doux, vignette, léger grain. En qualité basse, une vignette simple.
- **Nuages** qui avancent avec le vent, plus nombreux quand il fait gris ou qu'il pleut, teintés d'ocre dans le vent de sable.
- **Routes mouillées** : sous la pluie, la chaussée, les trottoirs et les pavés deviennent plus sombres et brillants, puis sèchent doucement.
- **GPS** : une ligne violette suit les rues jusqu'à l'objectif, sur la mini-carte et la grande carte. Sur la grande carte (M), un clic place un repère ; un second clic dessus l'enlève.

## Étape 9 : radio, garage et voitures abîmées

- **4 stations de radio**, toutes générées en direct (aucun fichier audio) : *Gabès FM* (malouf et darbouka), *Mezoued 98* (zokra et tbal en 6/8), *Rap Tounsi FM* (boom-bap avec un refrain en mode hijaz) et *Stambeli Nuit* (gumbri et chkacheks). Les noms de stations, de morceaux et d’artistes sont inventés. Dans une voiture, **R** passe d’une station à l’autre ; la radio se tait quand Seddik descend.
- **Voitures abîmées** : chaque choc use la voiture. Une jauge sous le compteur montre son état ; le capot fume quand elle souffre, puis le moteur tombe en panne avec de petites flammes. Les dérapages laissent de la fumée de pneus.
- **Garage** (cercle bleu dans le Garage Lamine, point bleu vif sur la carte, touche **E**) : réparer, repeindre en 8 couleurs (Blanc jasmin, Bleu Sidi Bou, Rouge harissa…) et acheter des voitures avec l’argent des missions, dont deux nouveaux modèles originaux : *La Gazelle* (coupé sport) et *Le Sahara* (4x4).
- **Téléphone** : nouvelles apps *Radio* (choisir une station) et *Garage* (faire livrer une de tes voitures dans la rue la plus proche, 10 DT). Tes voitures t’attendent dans le garage de chaque ville.

## Étape 10 : petits boulots

- Nouvelle app **Boulots** dans le téléphone (il faut être sur un scooter ou dans une voiture) :
  - **Livreur de quartier** : 5 commandes à livrer (lablabi, fricassé, bambalouni…) avant qu’elles refroidissent, avec le GPS. Plus tu es rapide, plus le pourboire est gros, et la tournée complète rapporte un bonus.
  - **Contre-la-montre** : un circuit de 10 portes vertes tiré au hasard dans les rues de la ville. Médaille d’or, d’argent ou de bronze, et un record gardé pour chaque ville.
- Un boulot s’arrête tout seul si une mission de l’histoire commence.

## Étape 11 : sauts

- **6 rampes orange par ville**, posées au milieu de rues droites (la circulation passe à côté). Elles sont en orange sur la mini-carte tant que tu ne les as pas sautées.
- Fonce dessus en voiture ou à scooter : la voiture décolle, le temps ralentit un instant, puis elle retombe. Un atterrissage trop dur abîme la voiture.
- Premier saut réussi sur une rampe : **30 DT** et une bannière « Saut réussi k/6 ». Les 6 rampes d’une ville : **150 DT** de plus. Le total de sauts est dans le passeport.

## Étape 12 : mode photo

- Touche **K** (ou 📸 sur écran tactile) : le jeu se fige, l’interface disparaît et la caméra devient libre autour de Seddik (souris pour regarder, ZQSD pour bouger, Espace et Maj pour monter et descendre, molette ou + / − pour zoomer).
- 5 filtres avec les touches **1 à 5** : Naturel, Pellicule chaude, Noir et blanc, Bleu Sidi Bou, Couchant de Tozeur.
- **Entrée** ou le bouton « Enregistrer la photo » télécharge l’image en PNG, avec le filtre et la signature « SEDDIK GLADIATOR · ville ».

## Étape 13 : rendu nouvelle génération

- **Lumière et ciel** : ciel plus bleu et plus profond, soleil plus fort et ombres plus contrastées, brume à distance qui ne mange plus le décor. L’écran titre s’ouvre à l’heure dorée, caméra au-dessus de la Corniche.
- **Reflets vivants** : le ciel est recalculé quand le soleil bouge ; les vitres, les tours et les carrosseries reflètent le vrai ciel (doré au coucher, sombre la nuit).
- **Occlusion ambiante (GTAO)** en qualité haute : ombres de contact sous les voitures, dans les coins et les ruelles (`?ao=0` pour la couper).
- **Relief des façades** : rebords de fenêtres, balcons en fer forgé, climatiseurs, corniches et soubassements ; relief et brillance calculés pour les murs, les pavés, les trottoirs, les portes et l’asphalte. Les vitres sont lisses et brillantes.
- **Les Berges de Gabès** : tours de verre modernes dans le centre-ville (aussi dans les villes du Nord et du Sahel), avec feux rouges clignotants sur les toits.
- **Paysage** : vraies montagnes en relief tout autour de la ville (vertes au nord-ouest, ocre au sud) et oliveraies du Sahel en rangées (palmeraies dans le Sud).
- **Voitures** : peinture vernie (clearcoat) en qualité haute.

## Étape 14 : design nouvelle génération

- **Écran de chargement** façon affiche : coucher de soleil sur Gabès (minaret, coupoles, palmiers, tours des Berges), logo en grand et anecdotes « Le savais-tu ? » qui défilent.
- **Écran titre** : logo SEDDIK / GLADIATOR en dégradé coucher de soleil, menu vertical (Nouvelle partie / Continuer, Commandes, Graphismes) et carte de progression de ta partie (argent, missions, spécialités, gouvernorats).
- **HUD** : radar rectangulaire arrondi, quartier en capitales, argent et vitesse en grands chiffres, objectif en sous-titre en bas de l’écran, aides en haut à gauche, bannières « Mission réussie » sur une bande sombre, chapitres, dialogues, cartes et téléphone aux couleurs du coucher de soleil.
- **Nuit plus crédible** : seules certaines fenêtres sont allumées (lampes chaudes, néons, lueur bleue des télés), bloom plus doux.
- **Polices hébergées avec le jeu** (Cairo, Lalezar, Bebas Neue) : plus besoin de Google Fonts, tout marche hors ligne.

## Étape 15 : l’histoire complète (6 chapitres + épilogue)

Il y a huit ans, Seddik « le Gladiateur », champion de lutte du Sahel, a perdu sa licence après une bagarre au port et a quitté Gabès. Il revient.

1. **Le retour à Gabès** : *Brik chaud*, *Le louage de Moncef*, *La cavale de La Rouge*.
2. **La route des gouvernorats** : la spécialité de 3 gouvernorats, en louage.
3. **La vérité sur Mansour** : *Dans l’ombre de Mansour*, *La course de la Corniche*, *Le jour de vérité*. Mansour tombe… et lâche un nom : les Berges.
4. **Les Berges** (nouveau)
   - *Le chantier des Berges* (Hédi) : infiltration à pied entre deux vigiles, photos des plans de « Gabès Bay », la marina de luxe qui doit raser Sidi Boulbaba et la Corniche, puis fuite devant la police.
   - *En direct de la médina* (Zohra) : nouvelle héroïne, **Yasmine**, journaliste de « Gabès Live ». Conduis en douceur et arrête-toi devant 4 lieux pour qu’elle filme ; les vues et les commentaires défilent. Coup de fil menaçant de Belkhodja.
   - *Les ouvriers de la marina* (Moncef) : 3 ouvriers à mettre à l’abri au garage, avec la police de Belkhodja aux trousses.
5. **Le Colisée** (nouveau)
   - *Le rallye des Berges* (Lamine) : vraie course contre Fares et La Gazelle de Belkhodja, avec écart en mètres en direct. S’il perd, Fares avoue : la bagarre d’il y a huit ans était payée.
   - *Le dernier combat* (Hédi) : combat de lutte au « Colisée », l’entrepôt du port, contre **Hamza « le Tank »** devant la foule. Appuie sur Espace / E (ou touche l’écran) quand l’aiguille est dans la zone verte.
6. **Le jour du jasmin** (nouveau) : course-poursuite contre la Gazelle noire de Belkhodja jusqu’à la route de Tunis ; 5 chocs pour l’arrêter. Arrestation par le commissaire.
- **Épilogue** : une semaine plus tard, fête du jasmin place de l’Horloge avec tous les personnages ; le Gladiateur récupère sa licence et ouvre un club de lutte gratuit au port. Écran de fin et crédits.

Le titre et le téléphone suivent la progression (chapitre en cours, pourcentage de l’histoire, nouveaux messages de Yasmine, d’un « numéro masqué » et de Hamza). Une partie déjà finie reprend au chapitre 4.

## Étape 16 : Gabès, régions, Android et rendu ultra

- **La ville devient Gabès** (قابس), la seule oasis au bord de la mer : souk Jara, la Jara (vieille ville), Sidi Boulbaba, corniche, palmeraies tout autour et montagnes ocre. Gabès est la ville de Seddik sur la carte des 24 gouvernorats (étoile dorée) ; sa spécialité compte dès le premier brik. Le projet de Belkhodja s’appelle maintenant « Gabès Bay » (#SauvonsGabès).
- **Régions jouables**, comme les régions de GTA 6, chacune avec sa carte, son ambiance, sa météo, sa spécialité à livrer, ses rampes et ses contre-la-montre :
  - 🌴 **Oasis de Chenini** : palmeraie à trois étages (palmiers, grenadiers), canaux d’irrigation, murets en toub.
  - 🏜️ **Matmata** : cours troglodytes creusées dans la terre, ghorfas, très hautes montagnes ocre.
  - 🧂 **Chott el Fejej** : croûte de sel, mirages de chaleur, pistes droites pour la vitesse, vents de sable.
  - On y va depuis l’app **Régions** du téléphone ou depuis la station louage (5 DT, retour gratuit).
- **Android** :
  - commandes tactiles refaites : joystick, gros boutons qui changent à pied / en voiture (Action, Monter/Descendre, Sauter/Frein, Courir/Klaxon), barre du haut (Téléphone, Carte, Photo, Radio, Taxi, Pause) ; on touche aussi les touches affichées dans les aides ;
  - plein écran et paysage au lancement, écran « tourne ton téléphone » en portrait ;
  - installable sur l’écran d’accueil (icône, mode hors ligne) ;
  - **application APK** compilée automatiquement par GitHub Actions dans la branche `gladiator-android-builds` (`seddik-gladiator.apk`).
- **Graphismes** : trois niveaux (économie, **moyen** pour les téléphones puissants, **ultra** pour PC), rayons de soleil entre les bâtiments, flou de vitesse au volant, mirage de chaleur dans le Sud, halos de lumière sous les lampadaires la nuit. Le jeu propose tout seul de monter la qualité si l’appareil est rapide.

## Étape 17 : une mission par région et Sidi Boulbaba

- **Mosquée Sidi Boulbaba** à Gabès (quartier de Sidi Boulbaba) : enceinte blanche à créneaux et arcades bleues, salle de prière, coupole verte, minaret carré, fontaine et palmiers.
- Chaque région a maintenant **sa propre mission** (donnée par le cafetier), en plus de la spécialité :
  - 🌴 Chenini, *La récolte des dattes* : 6 cagettes à ramasser à mobylette en 2 min 30.
  - 🏜️ Matmata, *Le guide de Matmata* : promener des touristes en louage de cour troglodyte en cour troglodyte, en douceur.
  - 🧂 Chott el Fejej, *Le mirage du Chott* : course en 4x4 contre « le Mirage » sur la grande boucle du chott.

## Étape 18 : Seddik en personnage Mixamo

- **Nouveau héros** : le personnage Mixamo fourni par Wassim (Ch06 : sweat à capuche noir, casquette, casque audio, baskets) remplace Seddik. Converti du FBX (54 Mo) en GLB optimisé de 2,5 Mo (textures 1024 px en WebP, cils retirés), dans `models/seddik.glb`.
- **Animations transférées** automatiquement au chargement depuis le personnage de base vers son squelette Mixamo (`js/retarget.js`) : repos, marche, course, saut, saut en courant, coup de poing, applaudissements, assis, debout, chute. Toutes les missions (duel de lutte, cinématiques, épilogue) l’utilisent.
- **Art clé façon jaquette GTA** : Seddik en grand sur l’écran titre et l’écran de chargement, avec un halo coucher de soleil.

## Étape 19 — Mouvements Mixamo, véhicules et rues réalistes

- **Seddik bouge avec de vraies captures de mouvement Mixamo** : repos, marche, course, discussion (pendant les dialogues) et danse (fin de l'histoire). Les clips sont dans `models/anims/` (squelettes seuls, sans maillage) et transférés au chargement sur le squelette de Seddik (`retargetClips(..., { mixamo: true })`). La cadence des pas suit la vitesse réelle (pas de glissement). Les passants Quaternius prennent aussi la pose de repos capturée.
- **Carrosseries réalistes** (`js/carbody.js`) : profils latéraux extrudés et biseautés, passages de roues découpés, habitacle en retrait, vitres teintées avec montants, pare-brise et lunette, rétroviseurs, poignées chromées, calandre, plaques tunisiennes noires, phares étirés et feux LED arrière, jantes alliage 5 branches avec disques. Nouvelle **Moto 125** (cadre, réservoir, fourche dorée, carénage, échappement).
- **Rues** : lignes de rive, plaques d'égout, rustines d'asphalte, potelets aux passages piétons, **feux tricolores** à chaque carrefour.

## Étape 20 — Locomotion réaliste, conduite des motos, véhicules modernes

- **Locomotion fluide** : repos, marche et course Mixamo sont mélangés en continu selon la vitesse, avec la même phase de pas (plus de « saut » d'animation, pas de glissement). Inertie (accélération/freinage progressifs), vitesse de rotation limitée (virages plus larges en courant, ralentissement pour un demi-tour) et inclinaison du corps dans les virages.
- **Motos** : vraie pose de pilote (buste penché, mains au guidon, pieds sur les repose-pieds) attachée à la moto ; direction plus douce à haute vitesse ; inclinaison physique dans les virages (tan θ = v·ω/g, jusqu'à ~43°) ; béquille à l'arrêt. Nouvelle Moto 125 roadster (carénage fuselé, selle étagée, radiateur, fourche inversée dorée, mono-amortisseur, phare LED).
- **La Gazelle** devient une vraie sportive 3D détaillée (habitacle, jantes, freins, feux qui s'allument la nuit, peinture modifiable au garage) — modèle « Ferrari 458 Italia » de vicent091036 (CC BY 4.0), logos retirés. Exposée en vitrine sur la corniche. Décodeur Draco dans `lib/draco/`.

## Étape 21 — Tounsigram, Rencontres et écran de fin de mission

- **Écran de fin de mission** (à la GTA) : « Mission réussie / نجحت المهمة » avec temps, gains, vitesse max, chocs, niveau de police et **médaille** (or / argent / bronze, la meilleure est gardée). « Mission ratée » affiche la raison.
- **Tounsigram** (`js/social.js`), nouvelle app du téléphone : le réseau social de Gabès. Publications d'ambiance (météo, Ultras du Stade Gabésien, oasis de Chenini, café, souk), publications débloquées par chaque mission de l'histoire, réactions en direct (poursuites de police, arrestations, missions réussies), abonnés de Seddik qui montent, notifications.
- **Rencontres** (`js/side.js`) : 3 missions secondaires marquées d'un « ? » jaune, après la première mission :
  - *Le voleur de harissa* (Am Salah, près du Souk Jara) : poursuite d'une mobylette dans les rues, 120 DT.
  - *Gabès en trois photos* (Amira, place de l'Horloge) : photographier la mosquée Sidi Boulbaba, le port et la station louage, 90 DT.
  - *Le gâteau de mariage* (Tante Sonia, près du Hammam El Bey) : livrer un gâteau à 7 étages, chronométré, sans chocs ni virages brutaux, jusqu'à 180 DT.

## Étape 22 — Le duo Seddik / Yasmine et les Rencontres des régions

- **Deux personnages jouables** (`js/duo.js`), comme Lucia et Jason dans GTA 6 : après « En direct de la médina », touche **X** (ou app **Duo** du téléphone) pour passer de Seddik à **Yasmine**, la journaliste de Tounsigram. Celui qu'on quitte reste là où on l'a laissé. Transition plein écran avec le nom du personnage. Les missions de l'histoire se font avec Seddik.
- **Rencontre de Yasmine** : *Le scoop du port* (Karim, le cameraman) — filer le 4x4 noir de « Berges Invest » sans se faire repérer (jauge de discrétion), puis filmer le rendez-vous secret, 150 DT.
- **Rencontres des régions** :
  - Chenini : *Les séguias bouchées* (Am Brahim) — dégager 4 canaux d'irrigation avant le tour d'eau, 80 DT.
  - Matmata : *Le chameau fugueur* (Khalti Mbarka) — retrouver Mabrouk, l'approcher à pied avec des dattes et le ramener, 100 DT.
  - Chott el Fejej : *Le touriste perdu* (gardien du relais) — le chercher dans une zone en 4x4 et le ramener au relais, 110 DT.

## Étape 23 — L'enquête de Yasmine

- **Pose de pilote pour tous** : la pose moto est maintenant calculée aussi pour le squelette des habitants (Quaternius) ; Yasmine roule assise sur la selle, mains au guidon.
- **Arc de Yasmine** (3 missions enchaînées, données par Karim, jouables seulement avec Yasmine) :
  1. *Le scoop du port* — filature du 4x4 noir et vidéo du rendez-vous secret.
  2. *Les archives de la mairie* — infiltration de nuit autour de la place de l'Horloge, entre deux gardiens (courir fait du bruit), pour récupérer les vrais actes de propriété de 1962. 140 DT.
  3. *Le témoin* — aller chercher Néjib, l'ancien comptable de Belkhodja, près du lycée et l'amener au studio pendant qu'un 4x4 noir essaie de vous pousser dans le décor. 220 DT, interview exclusive sur Tounsigram.

## Étape 24 — Opération Jasmin, la finale à deux

- **Changement de personnage : touche X** (la touche K reste le mode photo). Une mission peut demander de changer en pleine action (`G.duo.allow`).
- **Opération Jasmin** (Karim, après « Le témoin », avec Yasmine) : de nuit, Yasmine se poste face à l'entrepôt du port et filme l'arrivée du convoi de Belkhodja. Repérée, elle appelle Seddik : on **passe à Seddik** (X), au volant de La Rouge, qui a 45 s pour venir la chercher avant que les hommes de main ne l'attrapent. Puis fuite jusqu'au poste de police avec les deux 4x4 noirs aux trousses. Belkhodja est arrêté au port. 500 DT, publications Tounsigram.

## Étape 25 — Passe de détails

- **Voitures habitées** : habitacle creux (toit, montants A/B/C), vraies vitres teintées semi-transparentes et réfléchissantes, planche de bord, volant, sièges avec appuie-tête, banquette arrière ; **conducteurs visibles** dans la circulation et les voitures de police (ils disparaissent quand Seddik prend la voiture). En qualité « économie », habitacle plein comme avant.
- **Feux stop** qui s'intensifient au freinage, **feux de recul** blancs en marche arrière (chaque voiture a ses propres feux).
- **Bruits de pas** synchronisés avec la foulée (pavé, sable de la plage), plus forts en courant.
- **Les passants tournent la tête** vers Seddik quand il passe près d'eux.
- **Caméra à l'épaule** à pied (personnage légèrement à gauche de l'écran), recentrée pendant les dialogues.
- **Lampadaires** : halos de lumière doux, sans arêtes nettes. **La nuit**, une lumière d'appoint discrète éclaire le personnage (moyen/ultra).
- Le voleur de harissa roule en vraie position de pilote ; la camionnette du mariage n'a plus de cagettes autour du gâteau.

## Étape 26 — Armes, action et grand pas graphique

- **Armes** (`js/weapons.js`) : poings, pistolet 9 mm, fusil à pompe, kalachnikov, gilet pare-balles — vendus par **Am Lassaad** au marché du port (🔫 sur la carte). Visée à l'épaule au clic droit (caméra rapprochée, bras tendus vers la cible par « IK », pas chassés), tir au clic gauche, molette/1-4/G pour changer, R pour recharger. Sur téléphone : boutons **Tirer** (visée automatique) et **Arme**. Traçantes, éclair de bouche, impacts, ricochets, recul, marqueur de touche.
- **Santé et gilet** (barres sous la mini-carte), vignette rouge orientée vers le tireur, régénération jusqu'à 60. À zéro : écran **K.O.**, réveil à l'hôpital (frais de soins), mission ratée.
- **Police jusqu'à 5 étoiles** : coups de feu = 2 étoiles, passant blessé = 3, policier à terre = +1. À partir de 2 étoiles, les policiers **descendent de voiture et tirent** ; à 3+, ils tirent aussi sur ta voiture. Musique de tension (pulsation + battement) selon le niveau.
- **Voitures qui prennent feu puis explosent** (boule de feu, fumée noire, éclats, onde de choc, réactions en chaîne, carcasse calcinée). Les passants paniquent et s'enfuient.
- **Graphismes** : profondeur de champ cinéma pendant les dialogues, reflets d'objectif du soleil, chaussée mouillée et réfléchissante sous la pluie.
- **Carte** redessinée façon vue satellite (2× plus détaillée) : ombres des immeubles, toits, trottoirs, marquages au sol, mer en dégradé avec vagues et écume.
- Correctif : plus de « T-pose » d'une fraction de seconde en sortant d'un dialogue.

## Étape 27 — Yasmine en vrai personnage Mixamo

- **Yasmine** est maintenant un personnage Mixamo réaliste (« Michelle », `models/yasmine.glb`, textures WebP) avec les mêmes captures de mouvement que Seddik : repos, marche, course mélangées, discussion, danse, pose de pilote, visée. Chargée en arrière-plan à Gabès ; la silhouette simple sert en attendant.
- Code : `buildHero()` / `loadHeroModel(key)` dans `people.js`, `look.heroKey` pour choisir le modèle.
- Pour remplacer Seddik ou ajouter des passants Mixamo : voir `models/mixamo/LISEZMOI.md` (télécharger les FBX sur mixamo.com et les déposer, le jeu les charge tout seul).

## Étape 28 — Nouveau Seddik (Remy), policiers SWAT, hommes de main, grenades

- **Seddik** utilise maintenant le personnage Mixamo **Remy** envoyé par Wassim (`models/seddik.glb`, textures WebP 1024).
- **Animations Mixamo envoyées** (`models/anims/rm-*.glb`, squelettes seuls) : pas chassés (gauche, et droite par symétrie) joués quand on vise en se déplaçant sur le côté ; marche accroupie et marche en diagonale chargées pour la suite.
- **Policiers d'intervention** à pied : modèle Mixamo **SWAT** (`models/swat.glb`) avec les captures de mouvement.
- **Hommes de main de Belkhodja** (vigiles, gros bras, 4x4 noirs) : modèle Mixamo **Survivor** (`models/survivor.glb`).
- **Grenades** chez Am Lassaad (lot de 3) : lancer en cloche, rebonds, explosion au bout de 2 s (même souffle que les voitures : dégâts, éclats, fumée, réactions en chaîne).
- Note : l'animation « Throw Grenade » envoyée est un lancer allongé au sol ; elle n'est pas utilisée pour l'instant (lancer debout à la place).

## Étape 29 — Passants Mixamo

- Une partie des passants (1 sur 3, 1 sur 6 en économie) devient le personnage Mixamo **Survivor** avec les vraies captures de mouvement (marche, course, panique), légère variation de couleur des tenues pour éviter les clones. Les autres gardent la silhouette simple.
- Pour plus de variété : déposer d'autres personnages Mixamo selon `models/mixamo/LISEZMOI.md`.

## Étape 30 — Saut capturé, radar de police

- **Saut** de Seddik : vraie capture Mixamo (le « Jumping Down » envoyé, sans la descente du bassin) à la place de l'ancien saut aux bras levés. On peut repartir en marchant dès l'atterrissage.
- **Radar** : cônes de vision des voitures de police (comme dans GTA) et policiers à pied ; les étoiles clignotent avec « hors de vue » quand la police t'a perdu de vue.
