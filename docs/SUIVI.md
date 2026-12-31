# Suivi du cahier des charges (V26)

Fait = intégré et testé. Partiel = une partie manque. À faire = absent du jeu.

| Section | État | Détail |
|---|---|---|
| 3 Audit | Fait | `docs/AUDIT.md` |
| 4 Histoire | Fait | Histoire originale : 20 chapitres de stages et campagne « Naissance d'un héros, La zone interdite, Le complot, La révolte, Mission finale » |
| 4.3 Dialogues tunisiens sous-titrés | Fait (texte) | Voix enregistrées à faire : il faut des comédiens |
| 5 Univers tunisien | Fait | Présents : Sidi Bou Saïd, Tunis, médina, El Jem, Gabès, Tozeur, La Marsa, Kairouan, Douz, La Goulette, Carthage, Hammamet, Nabeul, Sousse, Monastir, Sfax, Bizerte, Le Kef, Djerba. Ce sont des évocations stylisées, pas des plans exacts des villes |
| 6 et 7 Graphismes | Partiel | Seddik, 59 gestes, façades, véhicules, jour, coucher de soleil, nuit, pluie |
| 8.1 Android | Partiel | Glisser, joystick ou boutons ; côté, taille, sensibilité. Placement libre des boutons à faire |
| 8.2 PC | Fait | Touches configurables, manette, caméra au clic droit |
| 8.3 Caméra et aide | Partiel | Aide au saut faite ; caméra en espace étroit à revoir |
| 9 Campagne de 50 missions | Fait | 5 chapitres de 10 missions, 14 types d'objectifs, 3 étoiles, scènes, à côté des 200 stages (`src/0campagne.js`, `src/9campagne.js`) |
| 10 Modes | Partiel | Défense, baston, libre, contre-la-montre, poursuite, survie, défis extrêmes, stage du jour. Exploration à faire |
| 11 Progression | Partiel | Forme, personnages, maillots, Respect. Chaussures et accessoires à faire |
| 12 Combos et succès | Fait | Multiplicateur, meilleur combo, 21 succès |
| 13 Interface | Fait | Courir, Histoire, 200 stages, Modes, Garage, Profil, Réglages |
| 14 Audio | Partiel | Musique et effets réglés séparément. Voix à faire |
| 15 Performance | Partiel | Profils Faible, Moyen, Élevé, Auto. Mesure sur vrai téléphone à faire |
| 17 Projet | Fait | Branche dédiée, retour possible à la V19 (commit `33f2c93`), à la V20 (`d226b9b`), à la V21 (`eedfe03`), à la V22 (`61cc68b`), à la V23 (`91a6161`), à la V24 (`7264110`), à la V25 (`d7b23e6`) ou V18 (`766b2bf`), ancienne sauvegarde relue sans perte |
| 19 Tests | Partiel | 26 contrôles d'interface, 11 contrôles de la saison 2, 50 missions jouées dans le vrai jeu, 200 stages finis par un pilote automatique en normal et en Légende. Vrai téléphone et vidéo de démonstration à faire |

## V23 : combats et tension

Plus aucune pièce sur le parcours : on gagne du Respect par les gestes, les K.-O. et les missions. Neuf coups en pleine course, lutte quand les Ombres t'attrapent, rebondissements en mission (piège, bombe, explosion), mode Baston, tours, fumée, barrages (`src/9combat.js`). Les parcours ont changé : anciens fantômes effacés.

## V24 : difficulté croissante

Avant, la difficulté plafonnait vers le stage 90. Chaque stage a maintenant une note (gestes par 10 s, enchaînements serrés, obstacles mobiles, vitesse) qui monte du stage 1 au stage 200, sans recul d'une ville à l'autre. Contrôle : `node test_courbe.mjs`. Les Ombres, le chrono, les vies, la lutte et l'étoile K.-O. suivent la même courbe. Corrigé : parcours identiques dans tous les navigateurs ; leçon restée au ralenti si le joueur ne réagit pas.

## V25 : défendre la cité

Dealers sur les parcours, bagarres de groupe avec caïd, 39 stages « Défends la cité » avec jauge, mode du même nom, villes à libérer (`src/9cite.js`). Les graines des parcours se recalculent avec `python3 regraine.py` ; parties complètes avec bagarres : `t127.py`.

## V26 : saga « La cité B13 »

30 épisodes en 3 parties (`src/0saga.js`, écrans `src/9saga.js`), enquête avec accusation, affrontement final contre El Dhib, Passe de la cité gratuit (40 niveaux). La Nila est une poudre inventée. Affiches tournées avec le moteur du jeu : `t130.py`. Épisodes joués en entier : `t132.py`.

## V27 : préparation du Play Store

Écrans Crédits et Confidentialité dans les réglages, page `assets/confidentialite.html`, bouton Retour et partage de photo dans l'application (`src/9natif.js`), nouvelle icône. Projet Android : branche `b13-android`, résultats dans `b13-android-builds` (AAB non signé). La clé de signature n'est jamais dans le dépôt.
