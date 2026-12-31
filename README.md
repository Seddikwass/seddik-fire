# SUPER SEDDIK & JOUD

Jeu de course 3D (WebGL) : 33 circuits, 19 véhicules originaux (voitures, motos, 4x4 et pick-up, camion et bus, rétro), 8 pilotes à choisir, météo (pluie), course, contre-la-montre, poursuite police, garage (peinture, jantes, néons, tuning) et carrière de 60 étapes.

- Interface en 9 langues : français, anglais, espagnol, portugais, allemand, italien, turc, arabe et tunisien (droite à gauche pour l'arabe) ; la langue du téléphone est détectée au premier lancement.
- Téléphone : boutons, joystick flottant ou inclinaison ; opacité, sensibilité et vibration réglables.
- Qualité Basse / Moyenne / Haute et résolution dynamique selon les FPS.
- Musique et sons générés en temps réel ; jouable hors ligne après la première ouverture.

Site statique (index.html, manifest, service worker). Hébergé sur Render (branche super-joud). Crédits : voir CREDITS.md.

## V251
- 4 nouveaux circuits : El Jem (amphithéâtre), Sbeïtla (Capitole et arc), Chebika (canyon et cascade), Gammarth (coucher de soleil).
- Chapitre « Tour de Tunisie » : étapes 51 à 60, finale « Couronne de Carthage ».
- 3 étoiles par circuit (bonus d'argent et d'XP), compteur d'étoiles dans la barre du haut.
- Combo en course (jusqu'à ×3), dépassements récompensés, écran de résultats avec prochain objectif et encouragements.

## V252
- 2 nouveaux circuits : Carthage de nuit (port circulaire punique, thermes, cathédrale) et Kélibia (forteresse, port de pêche).
- Coffres d'étoiles : 5 paliers (10, 25, 45, 70, 105 étoiles) avec argent et XP ; panneau « Étoiles » (touche la puce ★) avec tous les circuits.

## V253
- Défi du jour sur le menu principal : circuit, mode et météo changent chaque jour, récompense 5 000 $ + 400 XP, bonus de série 🔥 (jusqu'à +6 000 $).

## V254
- Rival : un pilote nommé (⚔) te défie dans chaque course ; bats-le pour gagner un bonus, 3 victoires et un nouveau rival plus rapide arrive.

## V255
- Défi entre amis par lien : bouton « Défier un ami » sur l'écran de résultats ; le lien contient ton meilleur tour et ton fantôme. Ton ami court contre ton fantôme (contre-la-montre 3 tours), gagne 2 500 $ s'il te bat et peut te renvoyer le défi. Aucun serveur nécessaire.

## V256
- EN LIGNE : courses en direct de 2 à 4 joueurs par code de salon (bouton « En ligne » du menu, lien d'invitation #salon=CODE).
- Serveur : dossier `server/` (Node, WebSocket écrit à la main, aucune dépendance), service Render gratuit `super-joud-online` (Francfort). Il se met en veille après 15 min sans joueur et se réveille en ~1 min.

## V257
- 2 nouveaux circuits : Nefta (coupoles des zaouïas, palmeraie) et Ichkeul (lac aux flamants, roselières) — 37 circuits.
- En ligne : réactions rapides (bouton 💬 : 👋 😂 🔥 😎 💨 👑), cases de départ distinctes, voitures des autres joueurs bien alignées, positions partagées dès le compte à rebours.

## V258
- Présentation « télé » : rideau animé pendant le chargement, carte d'intro du circuit pendant le compte à rebours (photo, mode, tours, pilotes, météo, étoiles et prochaine étoile à gagner), flash vert/rouge quand tu gagnes ou perds une place.

## V259
- Carte de pilote : image avec niveau, étoiles, victoires, carrière, meilleur combo, série et voiture, à partager ou télécharger (bouton dans le panneau de progression et le panneau Étoiles).

## V260
- Arrivée au ralenti façon cinéma (bandes noires, flash) quand tu franchis la ligne.
- Classement entre amis par circuit (meilleurs tours reçus via les défis par lien + le tien), dans la fiche du circuit et sur l'écran de résultats.

## V261
- Mode DRIFT (Course rapide) : 2 tours seul sur la piste, compteur de score en direct, médailles bronze / argent / or selon la longueur du circuit, record par circuit et récompenses.

## V262
- Chapitre de carrière « Légende de Tunisie » (étapes 61 à 65) sur Kélibia, Nefta, Ichkeul et Carthage de nuit, finale à 1,8 M$.
- Menu principal : diaporama animé des circuits derrière le logo.
- Progression globale du jeu en % (carrière, étoiles, garage, trophées, médailles drift, niveau 50), pastille sur la puce de niveau.

## V263
- Météo changeante (Course rapide → Météo → ⛅ Changeante) : vers 40 % de la course le ciel se couvre, la pluie tombe et la route devient glissante et brillante. Bonus de 1 200 $ si tu gagnes sous la pluie.

## V264
- Coupes à points (écran Carrière) : Coupe du Sahel, du Sud, du Nord et de Carthage, 4 courses chacune, 7 adversaires nommés, barème 10-8-6-5-4-3-2-1, classement général animé après chaque manche, primes jusqu'à 100 000 $. Chaque coupe se débloque en finissant la précédente sur le podium.

## V265
- Missions de la semaine (écran Carrière) : 5 objectifs qui changent chaque lundi, récompense par mission et coffre de 25 000 $ + 1 500 XP quand les 5 sont faites.

## V266
- En ligne : l’hôte peut ajouter 2, 4 ou 6 bots dans le salon (jusqu’à 8 voitures). Les bots roulent chez l’hôte et leurs positions sont envoyées aux autres joueurs.

## V267
- Pass de saison mensuel : 30 paliers (argent, XP, coffres aux paliers 5/10/15/20/25, 150 000 $ au palier 30), points gagnés à chaque course, pastille dans la barre du haut.
- Options > Motivation : objectif en course (bandeau), encouragements (aucun / normal / maximum), rappels d’objectifs au menu.

## V268
- 2 nouveaux circuits : Bulla Regia (ruines romaines, colonnades) et Gabès (oasis maritime) — 39 circuits.
- Sensations : vibrations du téléphone (départ, chocs, nitro, dépassements, arrivée) avec option, flash rouge aux chocs, lueur bleue en nitro, fond photo flouté du circuit sur l’écran de résultats, boutons animés.

## V269
- 2 nouveaux circuits : El Haouaria (falaises du Cap Bon, phare) et Chenini (ksar perché, troglodytes, mosquée blanche) — 41 circuits.
- Chapitre de carrière « Trésors cachés » (étapes 66 à 70) — 70 étapes.
- Confettis aux victoires, feu d’artifice pour les coupes, finales, médailles d’or et paliers de saison ; célébration avec projecteurs à l’achat d’une voiture.

## V270
- Nouveau mode **💥 Élimination** (Course rapide) : toutes les 25 s, le dernier en piste est éliminé — reste le dernier pour gagner. Compte à rebours, alerte « TU ES DERNIER ».
- 2 nouveaux circuits : **Kerkouane** (cité punique au bord de la mer) et **Takrouna** (village perché sur son rocher) — 43 circuits.

## V271 — Réalisme
- **Effets cinéma** activés sur mobile (niveau « Léger » par défaut sur les téléphones capables) : étalonnage des couleurs, vignettage, anti-crénelage, flou de vitesse, reflets du soleil, gouttes de pluie sur l'objectif, teinte nitro et flash de choc.
- Niveau **Complet** : halo lumineux doux (phares, soleil, néons) avec un seuil plus haut, sans voile blanc.
- **Caméra vivante** (vue proche) : inertie en virage, recul à l'accélération, plongée au freinage, vibrations de route qui montent avec la vitesse, champ de vision qui s'élargit avec la vitesse et le nitro, secousses aux chocs.
- Surveillance de fluidité : si le téléphone rame, les effets baissent d'un cran automatiquement.
- Options → 🎬 Réalisme : Effets cinéma (Off / Léger / Complet), Caméra (Vivante / Fixe).

## V272 — Heure du jour
- Météo **🌅 Crépuscule** (Course rapide) : le soleil descend pendant la course (lumière dorée, ombres longues, ciel orangé), puis la nuit tombe et les phares et lampadaires s'allument. Bonus de 900 en cas de victoire.
- Météo **🕒 Heure réelle** : le ciel suit l'heure de ton téléphone (jour, coucher de soleil ou nuit).

## V273 — Replay TV
- Chaque course est enregistrée (20 images/s, toutes les voitures). Aux résultats, le bouton **🎬 Revoir la course** la rejoue en plein écran, avec des bandes cinéma et un badge REPLAY.
- Caméras : **🎬 Auto** (réalisation TV qui alterne les plans), **📺 TV** (caméras au bord de la piste avec zoom téléobjectif), **🚗 Poursuite**, **🚁 Hélico** (vue aérienne en orbite).
- 🐢 Ralenti, ⏮ recommencer, barre de progression où l'on peut toucher pour avancer, ✕ Quitter (retour aux résultats).

## V274 — Clip vidéo & photo
- Dans le replay : **🎥 Clip** enregistre 10 secondes du replay (vidéo MP4 ou WebM selon le téléphone) et **📸 Photo** prend une image. Les deux portent l'habillage TV : badge REPLAY, chrono, nom du circuit et logo SUPER SEDDIK & JOUD.
- Fenêtre d'aperçu avec **📤 Partager** (WhatsApp, Facebook… quand le téléphone le permet) et **⬇ Télécharger**. Chaque clip ou photo rapporte +40 XP.

## V275 — Passe graphique détaillée
- **Montagnes lointaines** refaites : deux chaînes aux crêtes découpées, brume qui s'épaissit vers l'horizon, neige seulement sur les sommets. Elles remplacent les anciens panneaux plats blanchâtres.
- **Sommets** : forêt au pied, crêtes claires et ravines sombres, strates rocheuses, deux fois plus de facettes.
- **Feux arrière** de toutes les voitures : boîtier fumé, optique rouge plus large, filet LED, feu de recul. Ils sont plus lumineux de jour et restent bien visibles même sur une carrosserie rouge.
- **Carrosserie** : le reflet du ciel en incidence rasante est moins blanc, donc le toit et le capot gardent leur vraie couleur.
- **Immeubles** : soubassement patiné, ombre sous la corniche et teintes légèrement plus variées.

## V276 — Passe graphique (2)
- **Arbres** : houppiers lisses et arrondis au lieu de facettes anguleuses, y compris pour les arbres de détail et les arbres lointains (lissage des normales du feuillage).
- **Murets chaulés** à porte bleue : ils ne sont plus posés sur un talus en pente, où ils flottaient en panneaux blancs (Tabarka et autres circuits ruraux).
- **Maisons de forêt** : terrain mesuré aux coins, plus de maisons à moitié enterrées.
- **Fort de Tabarka** : il domine sur un bastion de pierre au lieu d'avoir les remparts enfouis dans la pente.

## V277 — Passe graphique (3)
- **Pluie** : le reflet des voitures sur la route mouillée est plus court et plus doux, comme sur un vrai asphalte rugueux, au lieu d'une copie miroir de la voiture. Les traînées lumineuses des feux sont plus fines, suivent la voiture et ne laissent plus de grosses taches rouges.
- **Feuillage** : les houppiers lissés gardent un aspect feuillu, avec des touffes ombrées, des éclats de lumière et des creux plus sombres.
- **Garage** : les reflets des arches lumineuses sur la carrosserie ne brûlent plus le capot.

## V278 — Passe graphique (4)
- **Mer** : elle ne reflète plus que le ciel. Les traînées brunes qui salissaient les vagues (reflets du « sol » dans la houle) ont disparu.
- **Public des circuits côtiers** (Gabès, Djerba, Hammamet…) : plus de spectateurs, de tribunes ni de supporters debout dans la mer. Ils sont tous placés côté terre.

## V279 — Passe graphique (5)
- **Mirage de chaleur** (circuits du désert) : l'effet est limité à l'horizon et deux fois plus fin. Les poteaux et balises proches ne se tordent plus en zigzag.
- **Bas-côtés du désert et de la montagne** : cailloux épars, touffes d'alfa et buissons secs gris-vert près de la route.

## V280 — Suspense en course (style retransmission TV)
- **Duel en direct** à côté du classement : la voiture devant et la voiture derrière, avec l'écart en secondes. La case devient rouge et pulse quand l'écart passe sous 0,6 s.
- **Pression** : quand un adversaire te colle (< 0,45 s), le bas de l'écran rougit, un battement de cœur se fait entendre et le téléphone vibre. Alertes « ⚠ X T’ATTAQUE ! » et « 🎯 X À PORTÉE ! ».
- **Temps par secteur** (3 par tour) comme en F1 : violet = record personnel du circuit (sauvegardé), vert = meilleur de la course, jaune = plus lent, avec l'écart.
- **Bannière DERNIER TOUR** plein écran, avec jingle.
- **Bandeau TV « 📺 LIVE »** : changement de leader, « TU PRENDS LA TÊTE ! », dépassement subi, meilleur tour.
- **📸 PHOTO-FINISH** : arrivée à moins de 0,35 s d'un adversaire. Badge dans les résultats, et +500 si tu gagnes au photo-finish.

## V281 — Défis éclair & ombres des nuages
- **⚡ Défis éclair** en course : un mini-défi chronométré apparaît environ toutes les 30 s, avec son, barre de temps, progression et alerte rouge dans les 4 dernières secondes. Défis : dépasser 1 ou 2 voitures, atteindre la vitesse max, aucun choc pendant 15 s, marquer +600 de style, nitro pendant 2 s, garder sa place 20 s. Récompenses de 300 à 750, et bilan affiché dans les résultats.
- **Ombres des nuages** : de grandes ombres glissent lentement sur le paysage, la route et les voitures, à proportion de la couverture nuageuse du circuit (pas la nuit ni dans le garage).

## V282 — Radio de l'ingénieur & rayons de soleil
- **📻 Radio de l'ingénieur** façon F1 : bulle radio animée avec bip. Messages sur le départ, la position et l'écart avec le leader à chaque tour, la mi-course (écart avec le podium), le dernier tour, une remontée (« Superbe ! »), une chute de places (« Respire… »), un leader à portée, et la nitro pleine inutilisée.
- **Options → 🎬 Réalisme** : interrupteurs Radio ingénieur et Défis éclair.
- **Rayons de soleil volumétriques** en effets cinéma « Complet » (appareils puissants).

## V283 — Monde vivant
- Particules d'ambiance autour de la caméra, avec un vent dont la direction change toutes les 6 à 12 s :
  - **désert** : rafales de sable rasantes qui balaient la route ;
  - **forêt et montagne** : feuilles mortes et vertes qui tombent en tourbillonnant ;
  - **côte** : embruns et brume légère ;
  - **nuit à la campagne** : lucioles ;
  - **soleil rasant** : poussière dorée qui flotte dans la lumière.
- Désactivé en qualité « basse » et sous la pluie (qui a déjà ses propres effets).

## V284 — Feux de départ F1 & feu d'artifice
- **Feux de départ façon F1** : cinq paires de feux rouges s'allument une à une pendant le compte à rebours, avec un bip à chaque paire, puis passent au vert au GO.
- **Feu d'artifice 3D** dans le ciel devant toi quand tu termines sur le podium : 5 s pour un podium, 9 s pour une victoire. Fusées montantes, gerbes multicolores, éclair et détonations.
- **Nuit mouillée** : les lampadaires éclairent moins large et leur reflet sur la route mouillée éblouit moins.

## V285 — Piques entre pilotes & flashs des photographes
- **💬 Piques des pilotes** : quand un adversaire te double, il te nargue (« Trop lent ! 😏 ») ; quand tu le doubles, il réplique (« Je reviens… 😤 »). Au dernier tour, le pilote le plus proche te provoque. Bulle de discussion avec un avatar coloré et ⚔ pour le rival. Désactivable dans Options → Réalisme.
- **📸 Flashs des photographes** : des flashs crépitent dans le public pendant le compte à rebours, à l'approche de la ligne d'arrivée et au passage du drapeau.

## V286 — Aspiration visible, faisceaux des phares, remontada
- **Aspiration** : jauge bleue « ASPIRATION » sous la voiture, qui brille quand elle est pleine (bonus de vitesse actif), et filets d'air qui filent autour de toi derrière la voiture de devant.
- **Faisceaux des phares** : la nuit, sous la pluie, dans la poussière ou la brume, les phares dessinent un cône lumineux visible dans l'air.
- **🔥 REMONTADA !** : finir sur le podium après avoir été dans les deux dernières places rapporte de +800 à +1 600, avec un badge et des confettis.

## V287 — Radars de vitesse
- **Deux radars par circuit** (à 31 % et 72 % du tour), à chaque tour, en course et en contre-la-montre.
- Une alerte « 📸 RADAR dans 250 m » s'affiche à l'approche.
- Au passage : flash au bord de la route, carte avec la vitesse mesurée et 1 à 3 étoiles (80 / 90 / 97 % de la vitesse max).
- Récompense de +100 à +400, et +150 de plus en cas de nouveau record. Les records sont sauvegardés par circuit et par radar.
- Les faisceaux des phares (nuit, pluie, brume) sont un peu plus visibles.

## V288 — Zones de drift & poteaux de radar
- **🌀 Zone de drift** sur chaque circuit : la portion de 140 m la plus sinueuse, trouvée automatiquement.
  - Alerte « ZONE DE DRIFT dans 200 m » à l'approche.
  - Score de style en direct avec 1 à 3 étoiles (300 / 750 / 1 400 points).
  - Récompense de +100 à +500, et +150 pour un nouveau record. Records sauvegardés par circuit.
- **Poteaux de radar 3D** au bord de la route, aux emplacements des radars : mât, boîtier noir, lentille, témoin rouge et panneau bleu.

## V289 — Note de pilotage
- En fin de course, une **note S / A / B / C / D** sur 100, juste au-dessus des boutons. Elle combine la position (40), la propreté (20, d'après le nombre de chocs), les dépassements (15), le style (15) et la vitesse de pointe (10).
- Un détail par critère s'affiche avec des barres de progression, ainsi que le meilleur tour et un message d'encouragement.
- Bonus d'XP selon la note : S +300, A +200, B +120, C +60, D +25.
- La meilleure note est sauvegardée par circuit, avec le message « 🏆 Meilleure note sur ce circuit ! ».

## V290 — Passe graphique détaillée (6)
- **Écran des résultats** : il s'ouvre en haut (titre, podium, classement) au lieu de défiler tout seul jusqu'aux boutons. Les confettis passent derrière la carte au lieu de cacher le texte.
- **Bitume** : grain plus fin et relief adouci de près. Fini l'effet « paillettes » sous la voiture.
- **Mer** : la houle fine s'atténue au loin, ce qui réduit les tirets blancs crénelés à l'horizon ; l'écume et les scintillements s'effacent aussi avec la distance.

## V291 — Image nette et claire, vérification complète
- **Vérification automatique** : une course lancée sur les 43 circuits et dans tous les modes (course, contre-la-montre, élimination, drift, crépuscule, pluie, nuit), plus tous les écrans. Aucune erreur JavaScript.
- **Téléphones capables** (4 Go / 6 cœurs et plus) : la résolution de rendu passe de ×1,28 à ×1,8, et à ×2,1 en Ultra. La résolution dynamique, activée par défaut, la réduit automatiquement si le jeu rame.
- **Distance d'affichage** augmentée : bâtiments, arbres et décors apparaissent de plus loin, sur téléphone (+10 %) comme sur ordinateur en qualité Haute.
- **Air plus limpide** de jour (brume réduite de 18 %) et image plus piquée sur téléphone.

## V292 — Écran dégagé & série de victoires
- **Plus rien d'écrit au milieu de l'écran pendant la course** :
  - noms flottants au-dessus des voitures coupés par défaut (réactivables dans Options) ;
  - radar, zone de drift, radio de l'ingénieur, temps de secteur et « dernier tour » réunis dans une seule petite bande sous les boutons du haut, une carte à la fois selon la priorité ;
  - messages courts (dépassements, défis) en haut à droite des boutons ;
  - alertes d'approche sous le duel ;
  - aspiration signalée par la jauge de nitro qui s'illumine en bleu.
- **🔥 Série de victoires** : chaque victoire d'affilée augmente le bonus (+10 % par victoire, jusqu'à +50 %). Badge dans les résultats, pastille « Série : N » sur l'écran d'accueil, record de série sauvegardé, message quand la série s'arrête.

## V293 — Caisses de récompense & ciel
- **🎁 Caisses de récompense** : une caisse toutes les 3 courses terminées. La barre de progression s'affiche dans les résultats et la pastille « Caisses ×N » clignote sur l'écran d'accueil. À l'ouverture, la caisse tremble, son couvercle saute, un éclair de lumière part, puis la carte de récompense s'affiche :
  - commune (60 %) : 600 à 1 400 ;
  - rare (30 %) : 2 000 à 4 000, ou +500 XP ;
  - épique (9 %) : 6 000 et un BOOST ×2 pour 2 courses ;
  - légendaire (1 %) : 15 000, un BOOST ×2 pour 3 courses et +1 000 XP.
- **💰 BOOST ×2** : la récompense de la course est doublée, et le compteur de courses boostées restantes s'affiche.
- **Ciel** : liseré argenté des nuages à contre-jour, voile de cirrus en altitude et zénith plus bleu.

## V294 — Album de cartes postales & toits vivants
- **📮 Album de cartes postales** : chaque circuit gagné débloque sa carte postale, c'est-à-dire la photo du circuit.
  - Album de 43 cartes ; les cartes verrouillées sont en noir et blanc avec un cadenas.
  - Paliers récompensés : 5 (+2 000), 10 (+5 000), 20 (+12 000), 30 (+25 000), 43 (+60 000).
  - Pastille « 📮 Album N/43 » sur l'écran d'accueil (avec 🎁 quand un palier est à récupérer), et carte affichée dans les résultats quand tu en gagnes une nouvelle.
  - Les circuits déjà réussis à 3 étoiles sont comptés d'office.
- **Toits vivants** : citernes d'eau blanches ou noires, paraboles et édicules d'escalier sur les toits des immeubles.

## V295 — Rendu photographique
- **Étalonnage final** façon photo : les couleurs criardes sont adoucies, les ombres tirent légèrement vers le froid et les lumières vers le chaud, et les hautes lumières ne brûlent plus (murs chaulés, ciel).
- **Pentes et talus** : strates rocheuses, taches et touffes de végétation accrochées, au lieu d'une pente grise uniforme.
- **Herbe** : vert olive naturel au lieu d'un vert fluo.
- **Tabarka** : la brume verdâtre est remplacée par une brume de montagne bleu-gris naturelle.

## V296 — Mer réaliste
- **Taches grises crénelées sur la mer supprimées.** Le reflet de l'eau tombait sur la fausse silhouette de terre dessinée à l'horizon du ciel de réflexion : il vise maintenant uniquement le ciel.
- **Mer plus bleue** : moins de reflet blanc du ciel voilé, la couleur de l'eau ressort davantage.
- **Côte lointaine basse** sur les circuits côtiers, au lieu d'un mur pâle à l'horizon.
- Fond de mer continu sous les bandes d'eau, et seule la mer est abaissée au niveau de l'eau.

## V297 — Réalisme des détails de la ville et du public
- Volets à persiennes (lames horizontales, ombres, peinture usée) au lieu de rectangles pleins
- Portes en planches peintes avec peinture écaillée ; vitres des fenêtres qui reflètent le ciel
- Vitrines de jour : vraie vitre sombre réfléchissante, soubassement et bandeau d'enseigne (plus de panneaux marron « lumineux » en plein jour)
- Spectateurs plus réalistes : pantalons (jean, chino, noir), chaussures, cou, avant-bras nus, casquettes, foulards, cheveux longs ; tissus moins saturés
- Tozeur : lumière de jour naturelle, sable beige au lieu d'orange

## V298 — Bitume, arbres, ombres de contact, moucharabiehs
- Bitume sec gris réaliste au soleil (il n'est plus noir) ; il fonce toujours sous la pluie
- Ficus d'alignement naturels : tronc incliné, houppier irrégulier de 12 touffes, éclairé dessus, sombre dessous, trous dans le feuillage
- Ombre de contact sous chaque voiture et sous chaque pneu : les voitures « pèsent » sur la route
- Moucharabiehs en treillis de bois ajouré avec petit toit (plus de blocs marron pleins)

## V299 — Forêts, glissières et désert naturel
- Conifères réalistes : 7 étages irréguliers, branches de longueurs variées qui retombent, dessous ombré, cime fine, tronc visible
- Glissières en W en acier galvanisé (bombés, creux, reflets métalliques), poteaux et écarteurs
- Bitume moins teinté : plus de route « rouille » dans le désert
- Matmata : lumière de midi naturelle et sable beige

## V300 — Bord de mer réaliste
- Rivage : le sable descend en pente douce dans l'eau, avec une bande de sable mouillé sombre et brillante (plus de marche nette plage/mer)
- Ciel et brume plus bleus sur Djerba, Hammamet, Monastir, Kerkennah, Nabeul et Gabès : la scène n'est plus « délavée », la mer est plus profonde

## V301 — Portique de départ et vibreurs réalistes
- Portique tunisien : vraies frises de zellige (petits carreaux émaillés bleu, blanc, vert, ocre, joints clairs, reflets), socle en pierre, niches en arc
- Vibreurs et bordures : béton granuleux, peinture usée, traces de gomme noire et poussière (plus de rouge/blanc « plastique »)

## V302 — Palmiers réalistes
- Palmes pennées : nervure centrale et folioles fines séparées (le ciel passe entre elles), qui pendent vers la pointe
- Vert-gris naturel du palmier dattier (plus de vert vif « plastique »)
- Tronc à écailles en losange en relief (bases des anciennes palmes)

## V303 — Lignes électriques réalistes dans le désert
- Poteaux en bois ronds, légèrement penchés, traverse, 3 isolateurs en verre et haubans
- 3 câbles qui pendent naturellement d'un poteau à l'autre le long de la route

## V304 — Rochers et buissons du désert réalistes
- Rochers facettés : blocs irréguliers à arêtes nettes, dessus plus clair, base enterrée, éclats de pierre autour des gros rochers (plus de « boules » lisses)
- Buissons secs du désert : touffes irrégulières de plusieurs boules et tiges sèches

## V305 — Montagnes et prairies naturelles
- Roche multi-échelle : grain fin de près, grandes masses de loin (plus de « craquelures » géantes répétées sur les montagnes), ravines sombres sur les parois raides
- Montagnes aux épaules arrondies (profil moins « pyramide »)
- Prairies moins saturées, avec de grandes plaques d'herbe sèche

## V306 — Vraies silhouettes de montagnes
- Massifs larges (pente ~35°) au lieu d'aiguilles pointues : contreforts doux, flancs raides, sommets arrondis avec épaules et sous-sommets
- Plus d'anneaux de relief : silhouettes plus douces

## V307 — Voitures : correction du bas de caisse + poussière
- Correction : la protection noire et la baguette de bas de caisse dépassaient en diagonale devant la roue arrière ; elles sont maintenant collées à la carrosserie, entre les deux roues
- Poussière de la route sur le bas des portières (peinture plus mate en bas)

## V308 — Peintures automobiles réalistes et vitres d'immeubles
- Peintures de voitures moins « fluo » : couleurs plus profondes, comme de vraies peintures automobiles
- Vitres des immeubles : verre sombre avec un reflet modéré et des rideaux variés d'une fenêtre à l'autre (avant, elles reflétaient tellement le ciel qu'elles se confondaient avec les murs gris)

## V309 — Nuits réalistes
- Lampadaires : la lumière tombe vers le bas (sol, trottoirs, pied des murs éclairés ; les étages restent dans la pénombre), portée plus réaliste
- Éclairage précalculé des circuits de nuit (Carthage de nuit…) : même logique, les fenêtres allumées ressortent sur les façades sombres
- Feux de croisement : coupure nette vers le haut et portée réaliste (plus de façades illuminées à 60 m)
- Clair de lune plus faible et ambiance nocturne plus sombre en mode « Nuit »

## V310 — Pluie réaliste
- Correction : la pluie restait « oubliée » à l'ancien endroit quand la caméra sautait (caméras TV du replay, remise en piste…) ; elle suit maintenant toujours la caméra
- Gouttes en fins rubans orientés vers la caméra (visibles même sur écran haute définition), plus nombreuses
- Ciel couvert : lumière diffuse et grise venant d'en haut (plus d'ombres de soleil sur les façades), ambiance plus sombre
- Murs mouillés plus sombres avec des coulures verticales

## V311 — Orage : éclairs et tonnerre
- Sous la pluie (météo Pluie ou Changeante), de vrais éclairs ramifiés zèbrent le ciel au loin ; la scène s'illumine une fraction de seconde
- Le tonnerre gronde avec le retard réel du son (distance ÷ 340 m/s) : plus l'éclair est proche, plus le coup est sec et fort
- Au dernier tour, l'orage se rapproche et les éclairs deviennent plus fréquents (suspense)
- Aucun texte au milieu de l'écran

## V312 — Dinars d'or sur la piste
- 12 pièces d'or en relief (étoile frappée, tranche crénelée, reflets métalliques) posées sur la piste à chaque tour, par groupes de 3, souvent sur les trajectoires risquées
- Elles tournent et flottent ; on les ramasse en roulant dessus : +40 chacune, gerbe d'étincelles dorées et tintement
- Les 12 dans le même tour = TOUR EN OR (+500)
- Compteur discret 🪙 x/12 en haut à gauche, total dans les résultats ; rien au milieu de l'écran
- Modes : course, contre-la-montre, élimination (hors ligne)

## V313 — Grand dinar du dernier tour + route réaliste
- Dernier tour : un GRAND DINAR d'or (+300), deux fois plus gros et scintillant, apparaît sur une trajectoire risquée au bord de la piste ; une étoile ★ clignote à côté du compteur tant qu'il n'est pas ramassé
- Route : rustines d'enrobé neuf plus foncées, fissures colmatées au bitume (fines lignes noires brillantes), taches d'huile (reflets irisés sous la pluie)

## V314 — Animaux sur la route + motards de ville
- Imprévu une fois par course : dans le désert un dromadaire (avec tapis de selle bédouin) traverse lentement la piste ; en montagne, un troupeau de moutons. On ne sait ni où ni quand. Esquive : +150 ; choc : grosse perte de vitesse
- Motards de la circulation (scooters, motos) en tenue de ville : blouson, jean, casque uni (plus de « mannequins » en combinaison rouge de course)

## V315 — Retrait des dinars d'or et des animaux
- À la demande du joueur : suppression des dinars d'or (pièces, grand dinar du dernier tour, compteur) et des animaux qui traversent la route (dromadaire, moutons)

## V316 — Dégâts visibles sur les voitures
- Chaque choc (mur, glissière, rival) laisse sa trace : bosses qui cassent les reflets, rayures jusqu'au métal, peinture ternie ; s'accumule pendant la course (pour toutes les voitures)
- Voiture très abîmée : le capot fume (fumée grise puis noire)
- Arriver sans une égratignure : « 🛡 Carrosserie intacte » +300 dans les résultats

## V317 — Commissaire de course, cloche du dernier tour, tribunes vivantes
- Commissaire en gilet orange sur sa plateforme près de la ligne : drapeau VERT au départ, BLANC au dernier tour, DAMIER à l'arrivée (drapeau qui ondule et balaie)
- Cloche du dernier tour (trois coups), comme en vrai
- Spectateurs : « ola » qui parcourt les tribunes et léger balancement ; vêtements et peau mats (ils brillaient comme du verre)

## V318 — Le pilote du joueur : modèle 3D Mixamo « Ch20 »
- Le modèle FBX fourni par le joueur (pilote en combinaison rouge à bandes blanches, casque intégral noir) remplace le pilote du joueur
- Posé hors ligne sur son squelette Mixamo (cinématique inverse) : assis au volant (mains sur le volant, pieds aux pédales) et penché sur chaque type de moto (sportive, trail, roadster, custom, scooter, supermotard, rallye, enduro)
- Texture 4K convertie en couleurs de sommets, modèle simplifié (~20 000 triangles), chargé à part (models/joueur.json)
- Quads et vélos : pilote d'origine (postures non encore converties)

## V319 — Pilotes adversaires réalistes
- Tous les pilotes adversaires (voitures et motos) utilisent maintenant le modèle 3D Mixamo, en version allégée (~7 700 triangles), chargée à part (models/joueur_lod.json)
- Chaque pilote garde ses couleurs : la combinaison prend la couleur du pilote, le casque sa couleur de casque
- Le pilote du joueur garde le modèle complet (combinaison rouge d'origine)

## V320 — Équipes au mur des stands
- 9 mécaniciens réalistes (modèle Mixamo allégé, ~4 300 triangles) de part et d'autre de la ligne de départ, en combinaison aux couleurs des écuries en course
- Ils applaudissent, lèvent les bras et sautent de joie quand une voiture passe devant eux, et pendant l'arrivée
- Hors circuits de rallye et hors mode en ligne

## V321 — Spectateurs réalistes (6 personnages Mixamo)
- Remy, Ch02, Ch08, Ch22, Ch26 et Ch42 (fournis par le joueur) convertis hors ligne : ~1 300 sommets chacun, couleurs tirées de leurs textures, 4 poses (debout, applaudit, salue, bras levés)
- Debout au pied de chaque tribune et devant les gradins du départ, tournés vers la piste
- Ils suivent du regard la voiture la plus proche, puis applaudissent, saluent et sautent quand elle passe
- Clameur du public quand le joueur longe un groupe de supporters ; la nuit, flashs de téléphones dans la foule
- Affichage limité aux 115 m autour de la caméra (60 personnes max, 24 en qualité basse)

## V322 — Pilote Mixamo sur les quads et les vélos
- Les 8 quads (sport, cross, dune, utilitaire, mini, électrique, raid, course) : pilote Mixamo assis, mains au guidon, pieds sur les repose-pieds
- Les 9 vélos : buste Mixamo (combinaison et casque aux couleurs du pilote) penché selon le vélo ; les jambes continuent de pédaler en temps réel
- Joueur et adversaires, version allégée (models/joueur_x.json)

## V323 — Commissaire réaliste
- Le commissaire au drapeau est désormais un personnage Mixamo (Remy) en gilet orange haute visibilité à bandes réfléchissantes
- Il lève le bras et agite le drapeau (vert, blanc au dernier tour, damier) tenu dans sa main ; bras le long du corps entre-temps
- En ville, sa plateforme et les mécaniciens s'écartent des palmiers de l'avenue (plus de tronc qui traverse le décor)

## V324 — Tout le public en Mixamo
- Les supporters des gradins (tribunes le long du circuit et tribunes du départ) sont maintenant les personnages Mixamo du joueur (Remy, Ch02, Ch08, Ch22, Ch42)
- Simplification maison par « quadriques d'erreur » (outil C hors ligne) : ~480 triangles par personne, moins que l'ancienne silhouette — chargement et mémoire inchangés ou meilleurs
- Chacun est tourné vers la piste ; poses variées (debout, applaudit, salue, bras levés), drapeaux tunisiens tenus en main
- Le t-shirt de Remy prend la couleur des supporters (rouge, blanc, jaune, vert…) pour varier la foule
- La « ola » des tribunes fonctionne toujours

## V325 — Mécaniciens en polo d'écurie
- Les mécaniciens du départ ne sont plus des mannequins unis : ce sont des personnages Mixamo variés (visage, cheveux, pantalon, chaussures) en polo à la couleur de leur écurie, avec un liseré blanc
- Chaque équipe n'exulte que quand SA voiture passe devant elle ; votre équipe vous acclame à chaque passage

## V326 — Carrosseries plus réalistes + contrôle des bugs
- Bug corrigé : l'interpolation des profils de carrosserie aplatissait la pente à chaque point-clé → « vagues » sur capots et toits. Remplacée par une interpolation cubique monotone (Fritsch-Carlson) : lignes continues
- Lissage automatique des normales de la peinture (angle < 48°) : reflets continus au lieu de bandes à facettes ; les arêtes vives restent nettes
- Peinture : reflet diffus plus doux et liseré de contour réduit → teintes plus profondes, moins « plastique rose »
- Contrôle complet : 46 circuits, 6 modes, 30 familles de véhicules (voitures, motos, quads, vélos, camions, bus, louage, police…) — aucune erreur

## V327 — Chargements plus rapides, garage showroom, stabilité
- Chargement d'une course : les façades n'ont plus d'ornements lourds (grilles, arcs, volets) sur les faces cachées des immeubles ; vitres et volets en un seul quadrilatère ; public des tribunes en 300 triangles (150 pour les rangs du fond) ; lissage des normales en tables typées. Tunis : 6,9 → 2,6 millions de sommets, 4,7 s → 1,9 s ; autres circuits −10 à −27 %
- Garage « showroom » : murs à panneaux anthracite et bandes LED, plinthe lumineuse, anneau lumineux au plafond, plateau à liseré ambre et repères cyan, éclairage de studio
- Interface du garage : barre du haut épurée (argent seul), catégories en pastilles, cartes compactes, fiche technique en verre fumé avec prix ou « sélectionnée », onglets segmentés, bouton d'achat toujours en bas
- Bug corrigé : le sélecteur de langue recouvrait le bouton « Pilotes » dans le garage
- Stabilité : une glisse involontaire est rattrapée en 0,2 s (au lieu de 0,56 s) ; en slalom à 120 km/h la dérive latérale maximale passe de 20,7 à 7,6 m/s ; correcteur de trajectoire type ESP ; le drift au frein à main reste identique

## V328 — Garage façon stand de Formule 1, stabilité en course
- Garage : box de F1 — sol époxy gris brillant, emplacement marqué aux couleurs de l'écurie avec repères de roues, ligne de sécurité pointillée, murs blancs à soubassement graphite et bandeau orange + filet LED, grand panneau d'écurie à chevrons, plafond à dalles lumineuses, portique de 4 écrans de chronométrage, racks de pneus (bandes de mélange rouge/jaune/blanc/vert, couvertures chauffantes), servantes à outils, enrouleurs d'air et pistolets de roue, cric avant ; exposition adaptée
- Stabilité : un peu moins d'angle de braquage à haute vitesse, correcteur de trajectoire plus fort, moins de rebond contre les murs et caisse remise dans l'axe de la piste après un frottement
- Rendu : légères traînées lumineuses horizontales sur les sources très vives (phares, feux, lampadaires), réglage qualité haute

## V329 — Catégories du garage toutes visibles, véhicules plus stables
- Garage : les 7 catégories (Voitures, Motos, Quads, Vélos, 4x4, Poids lourds, Rétro) sont affichées en grille, plus aucune cachée hors de l'écran ; les 108 véhicules restent accessibles
- Flèches tactiles / clavier : à haute vitesse, braquage plus progressif et angle maxi réduit (−34 % au lieu de −19 %)
- Contact flanc contre flanc : poussée proportionnelle à l'enfoncement (plus de vibration quand on frôle une voiture), le joueur est moins bousculé
- Roulis de caisse plus posé (−37 % d'à-coups)
- Mesures (pilote automatique aux flèches, 24 s) : glisse latérale moyenne −20 à −52 %, glisse maxi au Kef 14,4 → 4,2 m/s

## V330 — Mode HISTOIRE « Les 10 de Tunis »
- Nouvelle campagne scénarisée (bouton HISTOIRE du menu) : Le Pacha a gagné le garage de la famille dans une course truquée (durite de nitro sabotée). Seddik et Joud doivent battre, un par un, les dix rois de la route tunisienne pour le défier
- 10 boss originaux, chacun avec sa ville, son surnom, son portrait, sa voiture et sa biographie : Zouz Roues (Sfax), La Mouette (Bizerte), El Hout (Sousse), Sultane (Hammamet), Chergui (Douz), Le Professeur (Kairouan), Djerbi (Djerba), La Panthère (Monastir), Le Docteur (Carthage), Le Pacha (Tunis — La Marsa)
- 30 épreuves : 2 épreuves par chapitre (course de rue ou évasion face à la Brigade Rapide de la capitaine Hédia), puis un DUEL en tête-à-tête contre le boss sur son circuit (nuit ou pluie selon le chapitre). Victoire = sa carte grise : sa voiture rejoint le garage
- Scènes cinématiques : prologue, présentation de chaque boss, fin de chapitre et épilogue — bandes cinéma, silhouette de ville tunisienne (minaret, coupoles, palmiers), feux de voitures, portraits, en français, anglais et arabe/derja
- Écran « Les 10 » : classement 1 à 10 (boss inconnus tant que le précédent n'est pas battu), jauge de réputation, fiche du boss, épreuves avec gains, bouton « Revoir la scène »

## V331 — Histoire : écran VS et carte de Tunisie
- Avant chaque duel, écran « VS » plein écran : ton pilote face au boss (portraits, voitures), circuit, météo et voiture mise en jeu ; animation d'entrée et grondement de moteur (touchez pour passer, sinon 3 s)
- Fiche du boss : carte de la Tunisie avec les dix villes des rois — battues en vert, cible actuelle pulsante, route en pointillés de Sfax jusqu'à Tunis

## V332 — Histoire : le boss parle pendant le duel, revanches
- Pendant un duel, le boss lance des piques par radio (bulle à gauche avec son portrait, jamais au centre de l'écran) : au départ, quand tu le dépasses, quand il te repasse, et au dernier tour
- Boss déjà battu : bouton « Revanche » pour rejouer le duel (avec l'écran VS) et gagner de l'argent

## V333 — Écran de chargement, prime de police, étalonnage cinéma
- Écran de chargement : photo du circuit, épreuve (ou « DUEL · boss » en histoire), nom du circuit, conseil de pilotage, barre animée
- Histoire : fiche de police — prime de la Brigade Rapide (gagnée en semant la police et en battant les boss) et niveau de recherche de 1 à 5 étoiles
- Histoire : étalonnage « film de course de rue » sur toutes les épreuves (ombres bleu-vert, lumières chaudes, contraste)
- Bug corrigé : sur téléphone en paysage, les feux de départ cachaient le nom du circuit sur la carte d'intro

## V334 — Arbres plus réels
- Houppiers des feuillus (ficus, chênes, oliviers…) et des pins : relief irrégulier calculé sur la position (bosses et creux, plus de « boules » lisses), normales recalculées puis lissées
- Bord des houppiers découpé feuille à feuille dans le shader (pixels écartés selon la texture de feuilles et l'angle de vue) : silhouettes ajourées comme de vrais arbres, jusqu'à 70 m ; les palmiers ne sont pas touchés

## V335 — Façades vivantes
- Climatiseurs split sous les fenêtres (grille, tuyau d'évacuation qui descend le long du mur)
- Linge qui sèche sur un fil devant les fenêtres (couleurs variées)
- Paraboles accrochées aux garde-corps
- Descentes d'eau pluviale en PVC aux angles des façades côté piste
- Tirages déterministes indépendants : le reste du décor de chaque circuit ne change pas

## V336 — Câbles au-dessus des rues, linge au vent
- Câbles électriques et téléphoniques qui traversent la rue d'un lampadaire à l'autre, avec leur affaissement naturel (un ou deux câbles, un poteau sur deux environ)
- Le linge suspendu devant les fenêtres flotte maintenant au vent (le bas du tissu bouge, le haut reste accroché au fil)

## V337 — Détails de rue
- Plaques d'égout rondes en fonte sur la chaussée (cadre, couvercle, quadrillage)
- Avaloirs à grille au pied des trottoirs
- Poubelles municipales vertes ou grises sur les trottoirs
- Potelets anti-stationnement à bande blanche autour des passages piétons

## V338 — Falaises corrigées (montagne et forêt)
- Les falaises au bord des routes de montagne (Djebel Chambi, Semmama…) et de forêt se terminaient par une dalle grise ouverte qui semblait flotter dans le ciel : elles redescendent maintenant en pente rocheuse derrière leur sommet, comme un vrai relief

## V339 — Balises de virage et public bien placé
- Montagne : les vieux blocs rouges flottants (avec un carré blanc) au bord des virages deviennent de vraies balises tunisiennes : panneau rouge sur deux poteaux, deux chevrons blancs dans le sens du virage, dos gris
- Les spectateurs ne sont plus plaqués contre les parois rocheuses : les groupes de supporters se déplacent vers un endroit dégagé, et les tribunes ne sont plus construites au pied des falaises

## V340 — Gomme sur la piste, retours de flamme
- Vraies traces de pneus sur l'asphalte dès le départ : marques de freinage noires avant les virages serrés (sur la trajectoire extérieure), traces de dérive en sortie de virage, burn-outs derrière chaque place de la grille
- Retours de flamme à l'échappement (orange et bleu) avec un « pop » sec au passage de rapport à haut régime et au lâcher d'accélérateur, pour le joueur et les rivaux proches

## V341 — Lumière photo, carrosseries redessinées, fumigènes, fin des radars
- Bitume à sa vraie clarté (gris moyen au soleil, sombre sous la pluie) sur les circuits goudronnés de jour ; fissures et taches discrètes ; façades moins brûlées ; ombres moins bleues ; feuillage olive ; désert de Douz moins rouge
- Occlusion ambiante (WEBGL_depth_texture) en qualité Ultra/Élevée avec effets complets ; repli automatique sinon
- Voitures, 4x4 et pick-up : ligne de capot continue du pare-brise au nez ; peinture plus profonde, reflets plus nets
- Dernier tour : fumigènes des supporters le long de la piste et à l'arrivée
- Radars de vitesse supprimés (poteaux, alerte, flash, carte de vitesse)

## V342 — Arrières redessinés, motos et pilotes, vrais feuillages, hélicoptère
- Voitures, 4x4, pick-up : face arrière moderne (feux à LED en contour, bandeau noir sur les sportives, bouclier noir, diffuseur, écopes, doubles échappements), phares à boîtier noir avec projecteur et filet LED, jantes et chromes métalliques
- Motos : support de plaque tunisienne, clignotants, filet LED, disques et valises en métal ; étincelles quand la moto frotte en virage
- Pilotes : cuir deux tons (épaules, dos et pantalon noirs, liserés blancs) ; maillot à bande blanche pour les cyclistes
- Ficus des villes et du littoral : rameaux de feuilles autour de chaque touffe
- Hélicoptère de la télévision au dernier tour, de la police pendant les poursuites
- Ligne d'arrêt des passages piétons ramenée à 50 cm

## V343 — Livrées de course, boutiques, montagnes, tempête de sable
- Rivaux : livrées de course (bandes, flèches latérales, numéro de porte) qui épousent la carrosserie ; liseré rouge sur les jantes des motos
- Villes de jour : boutiques ouvertes avec étagères garnies, rideaux métalliques baissés, enseignes (CAFE, PATISSERIE, PHARMACIE, HANOUT…)
- Montagnes : chaînes et massifs sculptés (crêtes, ravins, strates), neige seulement au Djebel Chambi
- Balance des blancs de jour : plus d'image entièrement rouge ou orange (Gammarth, Chebika, Kairouan…)
- Désert : tempête de sable au dernier tour (environ 7 courses sur 10)

## V386 — prête pour Google Play
- Application Android sans microphone (permission retirée) ; la radio vocale entre joueurs reste sur le site.
- Politique de confidentialité à jour : mode en ligne, polices embarquées, circuits payants.
- Articles payants affichés seulement s'ils existent dans la Play Console.
- Nouvelle icône tirée du jeu ; noms de véhicules trop proches de marques remplacés (identifiants inchangés).
- Message de l'ingénieur : ne recouvre plus le frein à main sur tablette.

## V385 — l'arrière des voitures et les arbres
- Feux arrière en image détaillée (guide de lumière, nid d'abeille, blocs stop, clignotant, recul) à coins arrondis ; ils s'illuminent au freinage. Bandeau refait sur les sportives.
- Plaques tunisiennes en vrais caractères, trois numéros selon le modèle ; poignée de coffre, écopes affinées.
- Pins et cyprès : écorce et feuillage éclaircis, lumière dans les houppiers.

## V384 — image claire et interface moderne
- Course : demi-teintes éclaircies, blancs plus francs, bords de l'écran moins sombres (`uLum`).
- Commandes et tableau de bord en verre transparent, fiche de circuit et feux de départ réduits.
- Portraits des 16 pilotes, des 10 rivaux et de la capitaine tirés des modèles 3D (`img/d`).
- Garage, accueil et choix du pilote : le vrai pilote (tête sculptée, gants, bottes) remplace l'ancien ; caméra rapprochée au choix du pilote ; menus en plus haute définition.
- Polices embarquées (`img/f`, licence OFL) : plus de téléchargement chez Google, même rendu hors ligne.

## V383 — le podium
- Têtes des pilotes entièrement refaites sur le podium : visage lissé, oreilles, cou, coiffure, barbe et lunettes propres à chacun des 16 pilotes ; col et gants de course.
- Trois visages différents, accordés aux prénoms (hommes, femmes).
- Coupe tenue au-dessus de la tête, plan rapproché sur le vainqueur, fond clair, moins de confettis, titre à gauche, noms sous chaque pilote.
- Podium affiché en plus haute définition sur téléphone ; éclairage de nuit corrigé.

## V382 — les voitures
- Phares : optique complète (réflecteur strié, anneau LED, lentille, ampoule) sur les phares profilés et ronds.
- Joints de portes et de capot continus ; profondeur sur 24 bits (repli automatique en 16 bits).
- Pare-brise et vitres : reflet du ciel et des nuages, fin du voile beige ; reflet du soleil plus net.
- Ombre de contact plus dense sous la caisse.
- Correction : les affiches et vitres en image ne bougent plus avec le vent (le mouvement était réservé aux palmes).

## V381 — Personnages réalistes, image dégagée, rivaux tunisiens

- Personnages : tissus à plis lisses, peau plus naturelle, maillots imprimés (TUNISIE, تونس, SEDDIK, JOUD), jeans délavés.
- Podium : pilotes à visage découvert, casquette, combinaison à bandes et nom d'équipe.
- Banderoles arabes tracées plus finement ; netteté renforcée sur téléphone.
- Bords de l'image beaucoup moins assombris ; murs clairs sous lampadaires mieux dosés.
- Rivaux et équipe radio : prénoms tunisiens.

## V380 — Vraies fenêtres, ciel détaillé, halo, photos HD

- Planche d'images : 10 intérieurs éclairés (`n0`–`n9`) et 10 vitres de jour (`j0`–`j9`) posés sur les fenêtres (`ATL.win`).
- Ciel : nuages à 6 échelles, cirrus fins et déformés.
- Halo lumineux en quart de définition aux niveaux 1 et 2 ; murs clairs moins brûlés sous les lampadaires.
- 67 photos de circuits refaites en 800×450.

## V379 — Arbres réels, mouvement régulier, club de supporters

- Feuillage : image de feuilles raccordable (`leafTex`, unité 7) projetée sur les houppiers, bords découpés même au loin.
- Montagnes : sommet unique et arrondi, plus d'aiguilles à l'horizon.
- Contours lissés sur tous les téléphones ; netteté et lissage partagent les mêmes lectures.
- `smoothDt` : temps de jeu régulier malgré les images en retard (écart-type 6,7 → 1,3 ms sur une séquence d'essai), chrono exact.
- Décor `ECO` aux niveaux 3 et 4 (-16 à -19 % mesuré au niveau 3) ; allègement automatique sous 50 images/s.
- Club de supporters (`SAVE.fans`) : 7 paliers, du quartier à toute la Tunisie, prime à chaque palier.

## V378 — Fluidité : moteur graphique découpé, image plus nette

- Trois programmes pour le décor (`shDecor` : S constructions, G sols, C feuillages/foule découpés) au lieu d'un seul ; triangles rangés par famille (`uploadD`), dessin du proche au lointain (`R.decor`), VAO si disponible.
- Lampadaires calculés seulement s'il y en a (`uNL`), ciel dessiné après le décor, nuages par lecture d'image, relief du bitume précalculé (`bakeRoad`), anisotropie limitée aux textures utiles.
- Mesuré (rendu logiciel, scène figée) : -26 à -32 % par image malgré une définition supérieure sur téléphone.
- Peinture et vitres plus réalistes, feuillages éclaircis, nuit moins brûlée, plus de flou de vitesse sur téléphone (hors nitro).
- Course rapide : circuits visibles dès l'ouverture ; histoire et défi du jour illustrés par les vues des lieux.
- Série de victoires : +10 % par victoire d'affilée, jusqu'à +50 % ; écart exact affiché quand la victoire échappe de moins de 6 s.

## V377 — Vraies images et podium 3D

- Planche d'images (`ATL`, matériau 33, unité de texture 6) : affiches touristiques tunisiennes, drapeau officiel, visages, stands, zellige.
- Écrans géants : affiches (Sidi Bou Saïd, Douz, El Jem, Djerba, Grand Prix de Tunisie, harissa) à la place des gros pixels.
- Visages peints sur les supporters proches : yeux, sourcils, barbe, bouche, drapeau sur les joues.
- Podium 3D (`SJPod`) : trois pilotes animés, coupe levée par le vainqueur, caméra tournante ; aussi pour les 2e et 3e places.
- Photos des circuits refaites avec le moteur actuel (`img/tracks`).
- Corrigé : après une course de nuit, les circuits de jour restaient surexposés (`RENV`).
- Corrigé : une montagne traversait la route à Tabarka et Chebika (rayon des massifs limité par la distance à la piste).

## V376 — Ouverture rapide

- « Course rapide » et « Carrière » : vignettes dessinées seulement à l'écran ; plus de carte aérienne calculée pour rien avant l'arrivée des photos.
- `buildTrackG` : construction du circuit par tranches (points `YT()` ajoutés par outil), préparée en arrière-plan dans les menus (`PRE`), avec une vraie barre de progression au lancement.
- `CMB` : blocs du décor écrits directement en mémoire compacte ; lissage limité aux sommets concernés.
- Véhicules, pilotes et supporters de la prochaine course préparés à l'avance.
- Sous-menus en paysage : l'argent et le plein écran ne recouvrent plus le bouton Retour.

## V375 — Fluidité sur téléphone

- Décor découpé en cases de 45 m (`splitUp`) : seul ce qui est devant et proche est dessiné ; petites pièces masquées quand elles font moins de 2 pixels.
- Niveaux de fluidité automatiques sur téléphone (`PERF`, 1 à 4) : mesure chaque seconde, niveau mémorisé, écrans bridés à 30 images/s reconnus.
- Interface : plus de flous ni de filtres recalculés au-dessus du jeu ; compteur et mini-carte redessinés moins souvent.
- Ombres limitées à ce qui est visible ; supporters hors champ ignorés ; pilote allégé sur téléphone (884 Ko de moins à télécharger).
- Corrigé : conflit de nom `mesh.sk` introduit en V374 (arbres lointains).

## V374 — Squelettes animés, vraies lettres, tissus

- `models/rig.json` : 16 os, poids de peau et articulations de repos des 7 modèles 3D (module `SJRig`).
- Supporters, mécaniciens, commissaire et pilote de l'accueil : gestes issus des captures de mouvement, enchaînés en fondu ; regard vers la voiture ; ombres animées.
- Pilotes : cinématique inverse (déhanché et genou sorti à moto, pied à terre au départ, mains sur le volant, changement de vitesse, bras levés à l'arrivée).
- Textes du décor en vraies lettres (latin accentué, arabe) à la place des caractères en pixels.
- Vêtements mats avec plis ; commissaire en tenue d'officiel ; combinaison du pilote de l'accueil.

## V373 — Nouvel accueil, prochain objectif, départ et becquet

- Accueil sur téléphone : véhicule visible au centre, tous les boutons à l'écran, gros bouton JOUER.
- Carte « Prochain objectif » : prochain véhicule achetable avec l'argent du jeu, avec barre de progression.
- Sous-menus : la barre du haut ne recouvre plus les titres.
- Départ : la caméra ne traverse plus les arbres, la fiche du circuit passe en bas (centre libre).
- Podium : numéros 2 et 3 entiers. Bonus de connexion : vrai bouton OK.
- Becquet de toit sculpté (petites voitures et SUV), feuillage plus clair sous la pluie, drapeau du commissaire en tissu.

## V372 — Feux et vitres réalistes, grotte en vraie roche, supporters variés

- Véhicules : cabochons arrière rubis à blocs et filet LED, vitres teintées, échappements ronds.
- Grotte : roche continue, sans grandes facettes.
- Supporters et banderoles différents selon le circuit.
- Feuillages plus lumineux sous la pluie ; rustines du bitume plus discrètes.

## V371 — Image claire et nette, palmiers réalistes

- Résolution dynamique : ne baisse que si cela accélère vraiment le jeu ; le mode économie (30 images/s) garde la pleine définition.
- Nuit, grotte et pluie éclaircies : phares plus puissants, bas-côtés et supporters visibles, air plus limpide, bords d'écran moins sombres.
- Palmiers : palmes à folioles fines découpées par le shader, qui ondulent au vent.
- Menu des petits téléphones en paysage : plus de recouvrement.

## V370 — Paysages tunisiens : pins d'Alep, cyprès, parois sans craquelures

- Montagnes et forêts : pins d'Alep et cyprès à la place des sapins, troncs effilés à écorce, version légère au loin.
- Parois : roche à grain fin et talus enherbés, sans réseau de fissures géantes ; plus de tournesols sur les falaises.
- Tunnels des villes : plus de feuillage à travers les murs.
- Tunis de nuit : bitume gris éclairé, au lieu du violet.
- Villes allégées : grilles, linge, climatiseurs, étals et enseignes seulement de près.

## V369 — Tribunes pleines, phares sur la route, supporters face à la piste

- Foule des grandes tribunes dessinée par le shader (matériau 31.4) : rangées pleines et animées, tifo au croissant au stade de Radès.
- Nuit et pluie : les phares éclairent vraiment le bitume.
- Supporters du bord de piste tournés vers la route, banderoles lisibles ; danseurs en personnages réels ; robes à plis.
- Allègement : détails fins jusqu'à 95 m sur téléphone, tribunes à 2 triangles par rangée.

## V368 — De vraies personnes partout

- Familles, pick-up de supporters, tribune « Yalla Joud », méharistes, équipe du stand : personnages réels au lieu de corps en blocs.
- Clients assis aux terrasses de café.
- Grande tribune du circuit : spectateurs assis au lieu de carrés de couleur.
- Gradins : silhouettes refaites (modèles allégés sur 4 poses, mains et vêtements nets).

## V367 — Supporters humains, citadine aux vraies proportions, port plus lisible

- Bord de piste : les mannequins articulés sont remplacés par les personnages réels (visage, cheveux, cols, ourlets, mains).
- Gradins : mains ajoutées aux silhouettes légères.
- JOUD Sprint : capot court, pare-brise avancé, nez plus haut, feux en lames fines, optiques noires.
- Port de Radès : bitume plus clair, éclairage au sodium renforcé.

## V366 — Sable réel, supporters aux vrais tissus, rendu allégé

- Sable et pistes : rides de vent, grains et creux d'ombre (Douz, Ksar Ghilane, Semmama).
- Ciel du désert en plein jour : horizon blanc chaud au lieu du mauve.
- Supporters : tissus aux teintes réelles, à la place des jaunes, verts et bleus vifs.
- Allègement : ce qui est hors du champ n'est plus dessiné, tri du proche au lointain, détails fins jusqu'à 125 m sur téléphone.

## V365 — Carrosseries et vitrines réalistes

- Peinture : reflet de la rue (ligne d'horizon qui défile, bitume sombre), vitres plus teintées, montants et plastiques vraiment noirs.
- Vitrines : cinq commerces (épicerie, céramiques de Nabeul, friperie, pâtisserie, librairie) au lieu de boîtes de couleur.
- Arbres de rue : la chaux du tronc suit son inclinaison.

## V364 — Immeubles et public réalistes

- Façades : une teinte d'enduit par immeuble en ville, volets variés, vraies fenêtres (dormant, croisillons, ombre du linteau, appui), balcons en fer forgé fleuris, trottoir jusqu'au pied des murs.
- Correctif : les piliers d'angle des immeubles hauts dépassaient du toit d'environ 40 %.
- Public (`mixFan`) : normales lissées, vêtements nets par pièce, 12 tenues (7 sur téléphone), teints et cheveux variés, chéchias.
- Téléphone : détails de fenêtre limités aux étages visibles depuis la route.

## V363 — Arbres, public et champs réalistes

- Public : hors stade, les rangs de supporters flottaient au-dessus du sol ou traversaient les façades. En ville ils sont sur le trottoir, ailleurs sur un gradin de bois posé au sol ; gradins des circuits orientés le long de la piste.
- Feuillage : volumes intérieurs faits de feuilles (matériau 20.2), transparence au soleil, pins plus fournis. Coquelicots : fleurs mêlées à l'herbe.
- Voitures : occlusion du sol sous la caisse (`occ`). Rouges du décor moins roses.

## V362 — Rendu réaliste et correctif nitro

- Correctif : le voile du nitro (`#scrfx`) portait la classe `.nos` de la jauge et héritait de son panneau flou, posé sur les flèches de direction. Classe renommée `fxnitro`, voile placé sous le HUD.
- Feuillage découpé feuille à feuille (matériau 20.4, cellules de 12 cm), montagnes avec falaises et maquis, vitres qui reflètent la rue, coulures sur les façades.
- Couleurs : pigments ramenés à des teintes réelles, ciel de jour bleu (`makeEnv`), bitume plus neutre, ombres interpolées.
- Étalonnage photo (`photo()`) appliqué directement dans les shaders quand le post-traitement est coupé (téléphones modestes).

## V361 — Pont, gorges, tunnel sous-marin, éoliennes et neuf véhicules Prestige

- Peinture plus dense, nuages dans le vernis, vitres plus teintées, feux à LED contrastés, lunette arrière avec joint, dégivrage et essuie-glace.
- Arbres d'alignement : quatre essences. Bords de route : herbes et fleurs. Trottoirs : bancs, bacs en zellige, scooters, kiosques. Groupes de supporters (`T.fanF`).
- Circuits `iap` : `pont_haubans` (`haubans`), `gorges_selja` (`selja`), `tunnel_abysses` (`abysse`), `eoliennes_capbon` (`eoles`).
  Produits : `sj_circuit_pont`, `sj_circuit_selja`, `sj_circuit_abysses`, `sj_circuit_eoliennes`.
- Véhicules `iap` : `sj_salammbo_w18`, `sj_taureau_beja`, `sj_ifriqiya`, `sj_kef_groupe_b`, `sj_medenine_targa`, `sj_libellule` (`buildLibellule`, trois roues), `sj_vipere_rr`, `sj_ovale_750`, `sj_imperiale_1800`. Total : 86 produits.
- `SJReve` : pales d'éoliennes, poissons, méduses, baleine, éboulements, filets d'air dans l'aspiration, arrivée serrée au ralenti (jamais en ligne).

## V360 — Stade, souks, lucioles, carnaval et huit véhicules Prestige

- Correctif V359 (92a3445) : le pilote disparaissait dans les virages (ordre des arguments de `M4.mul`).
- Métal et jantes assombris, reflets revus. Motos : pneu arrondi, disques fins percés, étriers, vraie plaque (`plateGlyphs`). Pins, chênes et oliviers avec `leafTuft`.
- Circuits `iap` : `stade_rades` (`stade`), `souk_medina` (`souk`), `foret_lucioles` (`lucioles`), `carnaval_aoussou` (`carnaval`).
  Produits : `sj_circuit_stade`, `sj_circuit_souks`, `sj_circuit_lucioles`, `sj_circuit_aoussou`.
- Véhicules `iap` : `sj_fusee_chott` (`buildFusee`), `sj_dido_gt62`, `sj_jawhara_suv`, `sj_nour_aero`, `sj_guerrier_raid`, `sj_neon_88`, `sj_pionniere`, `sj_caravane_1300`. Total : 73 produits.
- `SJFinal` : lucioles, confettis, sprint final (500 derniers mètres), canons à confettis à l'arrivée.

## V359 — Aspect réel des véhicules, quatre circuits et huit véhicules Prestige

- Peinture : constantes revues (teinte plus dense, moins de ciel dans le vernis). Roues : branches en volume, fût profond, disque percé et étrier (`hubMB`). Plaque « 123 تونس 4567 » (`glyphs`). Phares, poignées, rétroviseurs et calandres (types 3 et 4).
- `drawDrv` : le pilote penche dans les virages et plonge au freinage.
- Circuits `iap` : `tunis_futur` (`futur`), `grotte_cristal` (`grotte`), `aqueduc_romain` (`aqueduc`), `kairouan_mouled` (`mouled`).
  Produits : `sj_circuit_2080`, `sj_circuit_cristal`, `sj_circuit_aqueduc`, `sj_circuit_mouled`.
- Véhicules `iap` : `sj_didon_24`, `sj_ulysse_e`, `sj_limousine`, `sj_geant_erg`, `sj_superkart` (`buildKart`), `sj_hotrod` (`buildHotrod`), `sj_faucon_gp`, `sj_sultane`. Total : 61 produits.
- `SJVol` : trafic aérien, brume des cascades, cracheurs de feu, accrochage entre deux rivaux.

## V358 — Vrai feuillage, mémoire allégée, quatre circuits et neuf véhicules Prestige

- Mémoire : après l'envoi à la carte graphique, `buildTrack` vide ses `chunks` (environ 600 Mo gardés avant, 20 Mo après).
- `leafTuft` : feuilles une à une (ficus, bougainvilliers, pots, jardins). Façades : bandeaux, chaînes d'angle, corniches.
- Circuits `iap` : `sidi_bou_dore` (`jasmin`), `nefta_corbeille` (`oasis`), `sahara_tempete` (`sable`), `galeres_mahdia` (`galeres`).
  Produits : `sj_circuit_sidibou`, `sj_circuit_nefta`, `sj_circuit_sable`, `sj_circuit_galeres`.
- Véhicules `iap` : `sj_colisee_v12`, `sj_neapolis`, `sj_zembra`, `sj_gp_1935` (`buildGP35`), `sj_colosse` (`buildColosse`), `sj_quad_royal`, `sj_jebel_or`, `sj_reacteur`, `sj_obus`. Total : 49 produits.
- `SJOr` : galères à rames, buissons roulés, pétales, flashs du public, moteur d'un rival qui lâche.

## V357 — Quatre circuits et neuf véhicules Prestige, vrai pilote au garage

- Circuits `iap` : `el_jem_torches` (`torches`), `beja_printemps` (`fleurs`), `djerba_lumiere` (`bio`), `tabarka_tempete` (`orage`).
  Produits : `sj_circuit_eljem`, `sj_circuit_beja`, `sj_circuit_djerba`, `sj_circuit_tabarka`.
- Véhicules `iap` : `sj_fleche_f1` (`buildFormula`), `sj_landau`, `sj_yasmina`, `sj_salon_kairouan`, `sj_barbaresque`, `sj_titan_v10`, `sj_caravelle`, `sj_tanit_zero`, `sj_foudre`. Total : 36 produits.
- Montagnes lointaines (`massif`) : plus de relief, normales lissées, strates et forêts.
- Garage : pilote en combinaison (`SJCrew.pilot`). Public : tribune d'échafaudage (`T.grads`).
- `SJCiel` : éclairs, torches, plancton, pétales, fumée sur la grille, feu d'artifice d'arrivée serrée.

## V356 — Circuits Prestige et grande collection

- Quatre circuits `iap` en fin de `TRACKS` : `neige_aindraham` (`hiver`), `chott_rose` (`rose`, `plat`), `nuit_lanternes` (`lanternes`), `gp_nuit` (`led`).
  Produits : `sj_circuit_neige`, `sj_circuit_chott`, `sj_circuit_lanternes`, `sj_circuit_gp_nuit`. `FREE_TRACKS` sert aux compteurs et aux tirages.
- Neuf véhicules `iap` : `sj_chasse_royale`, `sj_sirocco_lm`, `sj_mehari_royale`, `sj_zitouna_e`, `sj_bey_1938`, `sj_scorpion_chott`, `sj_guepard_v4`, `sj_fennec_or`, `sj_jasmin_gt`. Total : 23 produits.
- Pour tous : flancs sculptés, disques de frein rougis, casques différenciés, tours de télévision, youyous (`SJAmb`).

## V355 — Grand désert, robes de moto et objets percutables

- Désert : dunes dans le profil du terrain, buttes érodées (`addMesa`), sable et brume moins brûlés, méharistes (`T.meh`).
- Port : conteneurs en tôle ondulée. Motos : `motoRobe` découpe la carrosserie au plan, variantes `moto_<genre>_<b-f>`.
- Deux modèles `iap` de plus : `sj_sultan_6x6`, `sj_comete_zarzis` (dix produits au total).
- `SJChoc` : cônes, bidons et ballots percutables ; rival « chasseur » en appel de phares.

## V354 — Pilotes vivants et vie autour de la piste

- Pilotes : casque articulé (`drawDrv`, `ms.head`) qui suit les virages et les rivaux, harnais, bras levé (victoire, protestation).
- Trois modèles `iap` de plus : `sj_carthago_barchetta`, `sj_aigle_atlas`, `sj_dragon_2300` (huit produits au total).
- Phares à trois lentilles sur les voitures modernes.
- `SJVie` : pick-up de supporters, familles, hors-bord, parapentes, vagues, tourbillons de sable, jets de flammes.

## V353 — Collection Prestige et fête au bord de la piste

- Cinq véhicules `iap` (onglet Prestige) : achat réel par Google Play seulement, module `IAP`, plugin `@capgo/native-purchases`.
  Produits uniques à créer dans Play Console : `sj_emir_w16`, `sj_palais_beylical`, `sj_faucon_blanc`, `sj_sultan_sahara`, `sj_kahena_or`.
- `SJFete` : troupes de musiciens animées et sonores, écrans géants, dirigeable.
- Crevaison d'un rival : étincelles, débris de pneu, louvoiement.

## V352 — Collection haut de gamme

- Cinq carrosseries nouvelles : `spyder` (découvrable, `S.open`), `hyper_didon` (dérive), `grandgt`, `suvcoupe`, `ev_berline`. Deux motos : `esport` (électrique) et `touring`.
- Sept modèles ajoutés (115 véhicules). Neuf modèles existants reçoivent une carrosserie conforme à leur description.
- Capots sculptés sur les voitures modernes. Hypercars électriques : plus d'échappement ni de son thermique.
- Côte : yachts au mouillage. Arrivée : commissaire au drapeau à damier (`SJFlag`).

## V351 — Vrais moteurs de moto, portique du port, débris

- Motos : `engine()` (carter, cylindre à ailettes, collecteurs, radiateur, berceau, chaîne) ; masque d'enduro à LED ; roues de scooter ajourées.
- Port de Radès : portique sur pneus, conteneur qui traverse au-dessus de la route.
- Chocs entre voitures : débris de carrosserie qui rebondissent.
- Public : téléphones levés. Police : lettres Q, W, X (la porte de Sfax affichait « SFA »).

## V350 — Portes de ville, aqueducs romains, viaduc et petit train rouge

- `T.cross` : un ouvrage enjambe la route sur chaque circuit sauf le port. Porte au nom de la ville (désert, côte, villes), aqueduc (sites romains, Carthage), viaduc (montagne, forêt, Gafsa).
- Train : il franchit le viaduc à l'approche du joueur, avec sifflet et vapeur.
- Colonnades sur les sites romains, phare détaillé, supporters en haut des portes et des aqueducs.
- Pilote qui regarde vers la corde, bandes de couleur sur les pneus.
- `bakeLamps` : éclairage de nuit sorti de `buildTrack`, plus rapide. Bandeaux « LIVE » et « FINAL LAP » retirés pendant la course.

## V349 — Façades retournées, vraies villes de jour, tifo, copilotes, départ plus fluide

- Correction : maisons de la côte et entrepôts du port tournaient le dos à la route.
- Villes de jour : immeubles d'habitation clairs à la place des gratte-ciel noirs.
- Départ et arrivée : tifo géant au-dessus de la tribune, canons à confettis.
- Voitures de rallye : copilote et rampe de quatre phares. Moto sportive : signature LED et ailerons.
- Fluidité : tenues du public fabriquées pendant le compte à rebours, trois variantes au lieu de cinq sur téléphone.

## V348 — Plages vivantes, feux arrière enveloppants, écusson des pilotes, tête-à-queue

- Côte : parasols, transats, barques peintes, cabanes de sauveteur, pontons ; murs blancs moins brûlés.
- Voitures : feux arrière enveloppants à lames LED, antenne requin.
- Pilotes de motos, quads et vélos : écusson rouge et blanc dans le dos.
- Public : flashs des photographes au passage des voitures.
- Suspense : tête-à-queue d'un rival devant le joueur, environ une course sur deux.
- Montagne : sapins plus verts. Correction : montgolfière posée sur la route de Semmama.

## V347 — Villes en fête, vraies faces avant, motos à jantes ajourées, assaut final

- Villes : guirlandes, barrières et public, colonnes d'affiches, boutiques ouvertes et éclairées la nuit, feuillages visibles la nuit.
- Voitures : calandres (barrettes, nid d'abeille, verticale), entrées d'air, lames LED, monogramme ; schnorkel et barres de toit recalés.
- Motos : jantes à branches ou à rayons, disques de frein ajourés.
- Pilotes : visière miroir et bandes de casque.
- Suspense : assaut à la nitro des deux rivaux les plus proches dans le dernier tiers du dernier tour.

## V346 — décors propres à chaque circuit, port éclairé, patrouille aérienne

- Désert : campements berbères, ksour à ghorfas, arches de roche, oriflammes, dunes proches.
- Circuit de Carthage : panneaux, paddock, grande roue, dégagements peints.
- Port de Radès : éclairage refait, engins, marquages, guirlandes de feux.
- Forêt et montagne : maisons, tas de rondins. Circuits de jour : montgolfières, air plus limpide.
- Départ et arrivée : cinq avions de voltige avec fumigènes rouges et blancs (sans armement).

## V345 — public, pilotes et avarie

- Vitres plus claires, plafond intérieur corrigé, pilotes animés (voitures et motos).
- Public : 5 tenues par personnage, chéchias, casquettes, écharpes, grands drapeaux, banderoles, ola.
- Suspense : avarie moteur d'un rival (fumée, flammes, ralentissement), environ une course sur deux.
- Son : `AU.noise` ajouté (tonnerre, hélicoptère, tempête, clameurs étaient muets).
- Exposition de jour abaissée de 7 %.

## V344 — Camions, bus, louage et rétro refaits, terrasses de café, départ musclé
- Camions : cabine moderne (déflecteur, pare-brise panoramique, calandre, optiques LED, ailes, marchepieds, rétroviseurs), caisse « TUNIS CARGO », feux arrière à trois blocs
- Fourgon et louage : vraie carrosserie avec capot, pare-brise incliné et feux verticaux ; louage avec enseigne et galerie chargée
- Bus : bouclier et optiques modernes, girouette « TUNIS SOUSSE », feux arrière ronds
- Rétro : pare-chocs chromés galbés, calandre à barrettes, feux arrière ronds
- Vélos de route : flancs de pneu beiges
- Villes : terrasses de café (tables, chaises, parasols) ; littoral : collines naturelles à l'horizon
- Départ : fumée des roues motrices, motos rivales qui lèvent la roue avant
