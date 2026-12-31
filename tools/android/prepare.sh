#!/usr/bin/env bash
# Prépare le projet Android généré par Capacitor : AdMob, synthèse vocale, numéro de version.
set -euo pipefail
M=android/app/src/main/AndroidManifest.xml
G=android/app/build.gradle

# 1. Identifiant d'application AdMob (lu dans ads-config.js)
APP_ID=$(grep -o "appId: *'[^']*'" ads-config.js | sed "s/.*'\(.*\)'/\1/")
[ -n "$APP_ID" ] || { echo "appId AdMob introuvable dans ads-config.js"; exit 1; }
grep -q 'com.google.android.gms.ads.APPLICATION_ID' "$M" || \
  sed -i "s#</application>#    <meta-data android:name=\"com.google.android.gms.ads.APPLICATION_ID\" android:value=\"$APP_ID\"/>\n    </application>#" "$M"
grep -q 'com.google.android.gms.permission.AD_ID' "$M" || \
  sed -i 's#</manifest>#    <uses-permission android:name="com.google.android.gms.permission.AD_ID"/>\n</manifest>#' "$M"

# 2. Moteur de synthèse vocale (radio d'équipe, Android 11+)
grep -q 'TTS_SERVICE' "$M" || sed -i 's#</manifest>#    <queries><intent><action android:name="android.intent.action.TTS_SERVICE" /></intent></queries>\n</manifest>#' "$M"

# 3. Réglages pub chargés avant le jeu dans la version Android
grep -q 'ads-config.js' www/index.html || sed -i 's#</head>#<script src="ads-config.js"></script>\n</head>#' www/index.html

# 3 bis. APK de test : cartes Prestige débloquées sans paiement (jamais dans la version signée du Play Store)
if [ "${SHOP_TEST:-0}" = "1" ]; then
  grep -q 'SF_SHOP_TEST' www/ads-config.js || printf '\nwindow.SF_SHOP_TEST = 1;\n' >> www/ads-config.js
fi

# 3 ter. « cap sync » a déjà copié www dans le projet : on y remet les fichiers modifiés ci-dessus
P=android/app/src/main/assets/public
cp www/index.html www/ads-config.js "$P"/
grep -q 'ads-config.js' "$P/index.html" || { echo "::error::ads-config.js absent de l'appli"; exit 1; }
grep -q 'SF_SHOP ' "$P/ads-config.js" || { echo "::error::réglages de la boutique absents"; exit 1; }
if [ "${SHOP_TEST:-0}" != "1" ] && grep -q 'SF_SHOP_TEST' "$P/ads-config.js"; then echo "::error::mode test de la boutique interdit dans la version signée"; exit 1; fi

# 3 quater. Icône et écran de démarrage du jeu (sinon : ceux de Capacitor)
python3 -c "import PIL" 2>/dev/null || pip install --quiet --break-system-packages pillow
python3 tools/android/icones.py

# 4. Numéros de version (versionCode doit augmenter à chaque envoi sur le Play Store)
VC=${VERSION_CODE:-1}
VN=$(grep -o "^VER = '[0-9.]*'" tools/v266/apply.py | sed "s/.*'\(.*\)'/\1/")
VN=${VN:-1.0}
sed -i "s/versionCode [0-9]\+/versionCode $VC/; s/versionName \"[^\"]*\"/versionName \"$VN\"/" "$G"

echo "AdMob : $APP_ID · versionCode $VC · versionName $VN"
grep -n 'APPLICATION_ID\|AD_ID\|TTS_SERVICE' "$M"
grep -n 'versionCode\|versionName' "$G"
