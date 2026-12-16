# Vraies personnes animées (Mixamo)

Le jeu charge tout seul les personnes rangées ici, si le fichier `personnages.json` existe.
Elles marchent dans les rues à la place d'un passant sur deux. Sans ce fichier, le jeu garde ses passants habituels.

## Ce qu'il faut télécharger sur mixamo.com (ton compte Adobe)

Pour chaque personne (6 au maximum, c'est assez pour la ville) :

1. Choisis un personnage dans l'onglet **Characters**.
2. Télécharge le personnage lui-même : **Download**, format **FBX Binary (.fbx)**, **With Skin**.
   Range-le sous le nom `nom-personne.fbx`, par exemple `amel.fbx`.
3. Avec ce personnage sélectionné, télécharge ces animations, chacune en **FBX Binary**, **Without Skin**,
   en cochant **In Place** quand la case existe (marche et course) :
   - Walking → `amel-marche.fbx`
   - Running → `amel-course.fbx`
   - Idle (ou Breathing Idle) → `amel-repos.fbx`
   - Talking → `amel-parle.fbx` (facultatif)
   - Sitting Idle → `amel-assis.fbx` (facultatif)
4. Mets tous les fichiers dans ce dossier `models/mixamo/`.

## Le fichier personnages.json

Copie `personnages.exemple.json` en `personnages.json` et remplace les noms de fichiers par les tiens.
Les clés d'animation reconnues : `Walk`, `Run`, `Idle`, `Talking`, `Sitting`, `Clapping`, `Wave`, `Jump`.

Le jeu lit les fichiers FBX directement, sans conversion. Les fichiers GLB marchent aussi.
