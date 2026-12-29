# Seddik B13

Jeu de parkour 3D (three.js, WebGL 2) dans le navigateur, Android et PC. En ligne : https://seddik-b13.onrender.com

- Lancer : `python3 -m http.server 8000`, puis ouvrir http://localhost:8000
- Construire : `sh build.sh`, puis `python3 dist.py` et `python3 site.py`
- Tester les stages : `node test.mjs` (résultat attendu : `bad 0`)
- Tests d'interface (Playwright) : `tests/test_ui.py`
- Déployer : pousser la branche `seddik-b13`, puis lancer le déploiement Render
- Revenir en arrière : `git checkout v18-stable`

Audit : `docs/AUDIT.md`. Avancement : `docs/SUIVI.md`. Licences : `assets/CREDITS.txt`.
