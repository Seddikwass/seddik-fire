#!/usr/bin/env bash
# lance l'application sur un Android émulé, joue, teste Retour et rotation, garde des images et le journal
A=app/dist; P=com.seddikwass.parkour; n=0; im(){ n=$((n+1)); adb exec-out screencap -p > $A/ecran-$(printf %02d $n).png; }
adb shell settings put secure immersive_mode_confirmations confirmed; adb shell settings put system accelerometer_rotation 0
adb install -r $A/seddik-b13-essai.apk; adb logcat -c; adb shell am start -W -n $P/.MainActivity
sleep 100; im
adb shell input tap 330 2010; sleep 30; im
for i in $(seq 1 14);do adb shell input tap 540 1900; sleep 1; done; im
adb shell input tap 960 250; sleep 25; im
for i in $(seq 1 12);do adb shell input swipe 540 1700 540 1100 90; sleep 2; [ $((i%4)) = 0 ] && im; done
adb shell input keyevent 4; sleep 4; im
adb shell input keyevent 4; sleep 4; im
adb shell input keyevent 3; sleep 3; adb shell am start -n $P/.MainActivity; sleep 6; im
adb shell input keyevent 4; sleep 2; im; adb shell cmd window user-rotation lock 1; sleep 12; im; adb shell input keyevent 4; sleep 3; im
adb logcat -d | grep -E "Capacitor/Console|AndroidRuntime|FATAL|ANR in|chromium.*(ERROR|Error)" | tail -80 > $A/journal.txt; echo "pid $(adb shell pidof $P)" >> $A/journal.txt; adb shell dumpsys meminfo $P | grep -E "TOTAL" >> $A/journal.txt
