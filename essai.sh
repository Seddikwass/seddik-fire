#!/usr/bin/env bash
# Installe SEDDIK RUN sur un Android émulé, joue, essaie les publicités de test, la touche Retour, et garde images et journal
P=tn.seddik.run; D=dist; n=0
im(){ n=$((n+1)); adb exec-out screencap -p > $D/ecran-$(printf %02d $n)-$1.png; }
js(){ echo "$1 => $(node cdp.mjs "$1" 2>&1)" | tee -a $D/journal.txt; }
adb shell settings put secure immersive_mode_confirmations confirmed
adb install -r $D/seddik-run-essai.apk; adb logcat -c; adb shell am start -W -n $P/.Main
port(){ adb forward tcp:9222 localabstract:webview_devtools_remote_$(adb shell pidof $P | tr -d '\r'); }
sleep 15; port; for i in $(seq 1 30); do [ "$(node cdp.mjs "!document.getElementById('load')&&!document.getElementById('menu').hidden" 2>/dev/null)" = true ] && break; sleep 5; port; done; echo "menu après $((15+i*5)) s" >> $D/journal.txt
sleep 6; im accueil; js "[...document.querySelectorAll('[data-a=close]')].map(b=>b.click()).length"
js "getComputedStyle(document.documentElement).getPropertyValue('--st')+' '+innerWidth+'x'+innerHeight+' '+JSON.stringify(window.ADS)"
for i in $(seq 1 14); do r=$(node cdp.mjs "[SRApp.adReady(0),SRApp.adReady(1)].join()"); echo "pub prête $i : $r" >> $D/journal.txt; [ "$r" = "true,true" ] && break; sleep 10; done
sleep 2; im menu; js "document.getElementById('bshop').click()"; sleep 3; im boutique
js "JSON.parse(localStorage.ejri1).dt"; js "(document.querySelector('[data-a=\"ad:bon\"]')||{click(){return 0}}).click()"; sleep 9; im video; sleep 34; im video-fin
adb shell input keyevent 4; sleep 5; im apres-video; js "JSON.parse(localStorage.ejri1).dt+' dinars, '+document.visibilityState"
js "[...document.querySelectorAll('[data-a=close]')].map(b=>b.click()).length"; js "SRApp.adShow(1)"; sleep 9; im plein-ecran; adb shell input tap 1030 62; sleep 5; im apres-plein-ecran
js "localStorage.setItem('ejri1',JSON.stringify({...JSON.parse(localStorage.ejri1),tu:1,unl:12}));location.reload()"; sleep 3
# le joueur quitte le jeu pendant le chargement, puis revient
adb shell input keyevent 3; sleep 25; adb shell am start -n $P/.Main; sleep 25; port; im retour-pendant-chargement
js "document.visibilityState+' '+!document.getElementById('load')"
js "document.getElementById('play').click()"; sleep 4; im intro; js "(document.querySelector('.btn.go[data-a^=\"stage\"]')||{click(){}}).click()"; sleep 14; im course
adb shell input swipe 540 1600 900 1600 90; sleep 2; im course2; adb shell input keyevent 4; sleep 3; im retour-pause
adb shell input keyevent 3; sleep 4; adb shell am start -n $P/.Main; sleep 6; im reprise
js "[...document.querySelectorAll('#ov .btn')].map(b=>b.dataset.a).join()"
adb logcat -d | grep -E "AndroidRuntime|FATAL|ANR in|chromium.*(ERROR|Error|Uncaught)|Ads *:" | tail -60 >> $D/journal.txt; echo "pid $(adb shell pidof $P)" >> $D/journal.txt; adb shell dumpsys meminfo $P | grep -E "TOTAL" >> $D/journal.txt
