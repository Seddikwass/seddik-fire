# SEDDIK GLADIATOR

Jeu en monde ouvert **100 % tunisien**, jouable dans le navigateur (three.js, site statique sans build).

Seddik « le Gladiateur », ancien lutteur, revient à **Zarga**, une ville côtière inventée du Sahel. El Hadj Mansour a pris La Rouge, la voiture de son père. Seddik reprend sa place dans le quartier : livraisons, louage, taxi, et une cavale pour récupérer La Rouge.

## Chapitre 1 (cette version)
- Ville de Zarga : médina avec remparts, Bab El Bhar et Bab Jedid, minaret, souk avec étals et kilims, Sidi Bahri blanc et bleu avec bougainvilliers, centre-ville et place de l'Horloge, corniche, port, phare et barques.
- À pied (marche, course, saut) et au volant : citadines, taxis jaunes, louages blanc et rouge, camionnette d'oranges, mobylette, La Rouge.
- Circulation, piétons qui réagissent en derja (sous-titrés en français), police et niveau de recherche.
- 3 missions : *Brik chaud*, *Le louage de Moncef*, *La cavale de La Rouge*. Service de taxi (T), machmoums de jasmin à ramasser.
- Carte des **24 gouvernorats** (touche N) avec lieux à voir, plat typique et anecdote. Les louages affichent ces destinations.
- Radio Zarga FM (R) : musique générée en direct (darbouka, gamme hijaz).
- Sauvegarde automatique dans le navigateur.

## Commandes
ZQSD / WASD / flèches, Maj courir, Espace saut ou frein à main, F monter/descendre, E parler, H klaxon, R radio, T taxi, M carte, N gouvernorats, P pause. Manette tactile sur téléphone.

## Lancer en local
Servir le dossier avec n'importe quel serveur statique, par exemple `python3 -m http.server`, puis ouvrir `http://localhost:8000`. `?q=bas` force les graphismes économiques.

## Étape 2 — Habitants Mixamo
- 40 habitants (20 en qualité basse) sur les trottoirs près des lieux de Zarga : ce sont tes personnages Mixamo (Remy, Ch02, Ch08, Ch22, Ch26, Ch42), repris de SUPER SEDDIK & JOUD
- Ils discutent et saluent de temps en temps, se tournent vers toi et te font signe quand tu passes à pied, applaudissent ou lèvent les bras quand une voiture passe vite, et s'écartent si elle frôle le trottoir
- Les passants qui marchent et ton héros restent les personnages animés libres de droits : les fichiers Mixamo de marche et de course ne sont pas encore dans le dépôt

## Étape 7 : rendu cinéma, téléphone, météo, vraies personnes

- **Dialogues en mode cinéma** : bandes noires, l'interface s'efface, la caméra passe au-dessus de l'épaule et suit celui qui parle (champ, contrechamp). Les personnages se tournent l'un vers l'autre.
- **Ouverture de l'histoire** : survol de Zarga jusqu'à Seddik, puis le titre « Chapitre 1 · Le retour à Zarga ». Les chapitres 2 et 3 ont aussi leur titre.
- **Téléphone de Seddik** (touche Tab, bouton 📱) : messages des personnages selon l'avancée de l'histoire, liste des missions, passeport des 24 gouvernorats, carte, réglages.
- **Météo selon la région** : grand soleil, nuages, pluie fréquente au nord-ouest (Béja, Jendouba, Le Kef, Siliana), vent de sable au sud (Tozeur, Kébili, Tataouine…). Pluie avec orage, sable avec voile ocre, et le son qui va avec. Elle change toutes les quelques heures du jeu. Pour la forcer : `?meteo=pluie`, `?meteo=sable`, `?meteo=nuages`, `?meteo=soleil`.
- **Vraies personnes Mixamo** : le jeu sait charger des personnes Mixamo animées (marche, course, repos) directement en FBX. Il suffit de déposer les fichiers dans `models/mixamo/` comme l'explique `models/mixamo/LISEZMOI.md`.

## Étape 8 : rendu cinéma et GPS

- **Étalonnage cinéma** (qualité haute) : lumière plus chaude au coucher du soleil, ombres légèrement bleutées, contraste doux, vignette, léger grain. En qualité basse, une vignette simple.
- **Nuages** qui avancent avec le vent, plus nombreux quand il fait gris ou qu'il pleut, teintés d'ocre dans le vent de sable.
- **Routes mouillées** : sous la pluie, la chaussée, les trottoirs et les pavés deviennent plus sombres et brillants, puis sèchent doucement.
- **GPS** : une ligne violette suit les rues jusqu'à l'objectif, sur la mini-carte et la grande carte. Sur la grande carte (M), un clic place un repère ; un second clic dessus l'enlève.
