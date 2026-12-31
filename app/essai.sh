#!/usr/bin/env bash
# lance l'application sur un Android émulé, joue quelques secondes, garde des images et le journal
A=app/dist; adb install -r $A/seddik-b13-essai.apk; adb logcat -c
adb shell am start -n com.seddikwass.parkour/.MainActivity
for i in 1 2 3 4 5 6;do sleep 25; adb exec-out screencap -p > $A/ecran-$i.png; done
adb shell input tap 300 1750; sleep 8; adb exec-out screencap -p > $A/ecran-7.png; adb shell input keyevent 4; sleep 5; adb exec-out screencap -p > $A/ecran-8.png
adb logcat -d | grep -iE "chromium|capacitor|AndroidRuntime|seddikwass|FATAL" | tail -150 > $A/journal.txt; adb shell pidof com.seddikwass.parkour >> $A/journal.txt || echo "ARRETE" >> $A/journal.txt
