/* Seddik Fire — réglages des publicités AdMob (appli Android uniquement, jamais sur le site web).
   Tant que test:true, ce sont les publicités de TEST de Google (aucun revenu, aucun risque pour le compte).
   Pour passer en réel : remplacer appId et rewarded par les identifiants de ton compte AdMob, puis mettre test:false. */
window.SF_ADS = {
  appId:    'ca-app-pub-5407470300305605~2602019007', /* ID d'application AdMob (contient « ~ ») */
  rewarded: 'ca-app-pub-5407470300305605/6966282763', /* bloc « Avec récompense » : doubler l'XP, bonus +300 XP */
  interstitial: 'ca-app-pub-5407470300305605/5882788467', /* bloc « Interstitiel » : entre deux parties (1 partie sur 3) */
  test: true
};
/* Cartes Prestige : identifiants des produits intégrés à créer dans la Play Console (achat unique, non consommable).
   Les prix se règlent uniquement dans la Play Console. */
window.SF_SHOP = {
  produits: { krou: 'carte_kroumirie', matm: 'carte_matmata', eljem: 'carte_eljem', medn: 'carte_medina', kerk: 'carte_kerkouane', selja: 'carte_selja', chott: 'carte_chott', geant: 'carte_geant', sauvage: 'carte_sauvage', jura: 'carte_jura', djinn: 'carte_djinn', volcan: 'carte_volcan', ciel: 'carte_ciel', atlantide: 'carte_atlantide', luna: 'carte_luna', corsaires: 'carte_corsaires', mars: 'carte_mars', carthage: 'carte_carthage', neotunis: 'carte_neotunis', neige: 'carte_neige' },
  pack: 'pack_prestige'
};
