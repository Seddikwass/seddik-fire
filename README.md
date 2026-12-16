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

## Étape 4 — Graphisme moderne : jour et nuit

- Cycle jour et nuit : le soleil se lève et se couche (une heure du jeu = une minute, la nuit passe deux fois plus vite), horloge en haut à droite.
- La nuit : étoiles, clair de lune, fenêtres et enseignes allumées, lampadaires qui éclairent vraiment la rue autour de toi, phares et feux arrière des voitures, phares de ton véhicule.
- En graphismes « haut » : effet de lumière (bloom) et anti-crénelage. Essai direct : `?heure=21`.
- Téléphone : nouveau bouton 🚐 pour voyager en louage.
