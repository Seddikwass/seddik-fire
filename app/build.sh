#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
npm install --no-audit --no-fund
rm -rf www android; mkdir www
cp -r ../jeu/index.html ../jeu/assets ../jeu/lib ../jeu/confidentialite.html www/
C=node_modules/@capacitor/core/dist/capacitor.js; cp $C www/capacitor.js
sed -i '0,/<\/title>/s//<\/title><script src="capacitor.js"><\/script>/' www/index.html
grep -c 'capacitor.js' www/index.html
npx cap add android; node scripts/regle.mjs; npx cap sync android
cd android; chmod +x gradlew; ./gradlew --no-daemon bundleRelease assembleDebug
cd ..; mkdir -p dist
cp android/app/build/outputs/bundle/release/app-release.aab dist/seddik-b13-non-signe.aab
cp android/app/build/outputs/apk/debug/app-debug.apk dist/seddik-b13-essai.apk
{ grep -E "versionCode|versionName" android/app/build.gradle; grep -E "minSdk|compileSdk|targetSdk" android/variables.gradle; "$ANDROID_HOME/build-tools/36.0.0/aapt2" dump badging dist/seddik-b13-essai.apk | grep -E "package|sdk|permission|feature|label=|gl-es" | head -20; ls -la dist; } | tee dist/versions.txt
