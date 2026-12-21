/* Seddik Fire — réglages des publicités AdMob (appli Android uniquement, jamais sur le site web).
   Tant que test:true, ce sont les publicités de TEST de Google (aucun revenu, aucun risque pour le compte).
   Pour passer en réel : remplacer appId et rewarded par les identifiants de ton compte AdMob, puis mettre test:false. */
window.SF_ADS = {
  appId:    'ca-app-pub-5407470300305605~2602019007', /* ID d'application AdMob (contient « ~ ») */
  rewarded: 'ca-app-pub-3940256099942544/5224354917', /* bloc « Avec récompense » : doubler l'XP, bonus +300 XP */
  interstitial: 'ca-app-pub-5407470300305605/5882788467', /* bloc « Interstitiel » : entre deux parties (1 partie sur 3) */
  test: true
};
