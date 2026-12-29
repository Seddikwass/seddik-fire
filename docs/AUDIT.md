# Audit technique de Seddik B13 (V18, commit 766b2bf)

Réalisé le 29/12/2026 sur le code source, le service Render et une copie locale du site déployé.

## Identification
- Dépôt `Seddikwass/seddik-fire`, branche `seddik-b13`. Service Render : site statique `seddik-b13`, dossier publié `public`. Le déploiement en ligne correspondait au commit `766b2bf` (V18 confirmée).
- Moteur three.js 0.170 (WebGL 2), sans framework. Environ 370 Ko de source JavaScript, 34 Mo de ressources chargées par paquets.
- `build.sh` assemble `src/` en une page ; `dist.py` et `site.py` préparent les paquets et le service worker.
- Aucun secret dans le code. Sauvegarde dans le navigateur (`seddikb13`).

## Conservé
Physique et collisions, 100 stages, 59 gestes, 15 personnages, duels, histoire en 10 chapitres, dossier du Baron, monuments, Ma houma, passeport, fantôme, ralenti, Légende, sauvegardes.

## Mesuré
| Contrôle | Résultat |
|---|---|
| Erreurs console, PC et mobile simulé | aucune |
| Mémoire après 12 chargements de stage | stable (88 Mo mobile, 113 Mo PC) |
| Stages finis par le pilote automatique | 100 / 100, en normal et en Légende |
| Navigateur sans WebGL | message clair affiché |

## Problèmes trouvés dans la V18
1. Clavier non configurable, pas de manette, pas de caméra à la souris.
2. Android : glissement seulement, ni joystick ni boutons, sensibilité fixe.
3. Un seul réglage de son.
4. Ni écran Modes, ni Profil, ni Succès.
5. Dialogues dans une seule langue à la fois.
6. Origine des musiques non documentée (créations du projet, corrigé dans `assets/CREDITS.txt`).

## Risques
- Aucun essai sur un vrai téléphone Android : fluidité et chauffe non mesurées.
- Le jeu est un parkour à course automatique sur trois lignes. Un déplacement libre au joystick demanderait une autre physique, une autre caméra et d'autres niveaux : ce serait un nouveau jeu.
