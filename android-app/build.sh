#!/usr/bin/env bash
# Compilation de l'application Android de SEDDIK GLADIATOR (exécutée par GitHub Actions)
set -euo pipefail
cd "$(dirname "$0")"
echo "== Node $(node --version), Java $(java -version 2>&1 | head -1)"
npm install --no-audit --no-fund
echo "== Capacitor : $(npx cap --version)"

# le jeu complet (site statique) est copié dans www/
rm -rf www && mkdir -p www
for f in index.html manifest.webmanifest CREDITS.md; do cp "../$f" www/ 2>/dev/null || true; done
for d in css js lib models icons fonts; do cp -r "../$d" www/; done
node -e '
const fs = require("fs");
let html = fs.readFileSync("www/index.html", "utf8");
for (const f of ["node_modules/@capacitor/core/dist/capacitor.js"]) if (fs.existsSync(f)) { fs.copyFileSync(f, "www/capacitor.js"); html = html.replace("</title>", "</title>\n<script src=\"capacitor.js\"></script>"); }
html = html.replace("<html lang=\"fr\">", "<html lang=\"fr\" data-app=\"android\">");
fs.writeFileSync("www/index.html", html);
console.log("www prêt :", fs.readdirSync("www").join(", "));
'

rm -rf android
npx cap add android
BUILD_NUMBER="${BUILD_NUMBER:-1}" node scripts/setup-android.mjs
npx cap sync android

cd android
chmod +x gradlew
./gradlew --no-daemon --stacktrace bundleRelease assembleDebug
cd ..
mkdir -p dist
cp android/app/build/outputs/bundle/release/app-release.aab dist/seddik-gladiator-unsigned.aab
cp android/app/build/outputs/apk/debug/app-debug.apk dist/seddik-gladiator.apk
grep -E "versionCode|versionName|targetSdk|compileSdk|minSdk" android/app/build.gradle android/variables.gradle > dist/versions.txt || true
ls -la dist
