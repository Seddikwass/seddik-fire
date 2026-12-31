package tn.seddik.run;

import android.os.SystemClock;
import com.google.android.gms.ads.AdError;
import com.google.android.gms.ads.AdRequest;
import com.google.android.gms.ads.FullScreenContentCallback;
import com.google.android.gms.ads.LoadAdError;
import com.google.android.gms.ads.MobileAds;
import com.google.android.gms.ads.RequestConfiguration;
import com.google.android.gms.ads.interstitial.InterstitialAd;
import com.google.android.gms.ads.interstitial.InterstitialAdLoadCallback;
import com.google.android.gms.ads.rewarded.RewardedAd;
import com.google.android.gms.ads.rewarded.RewardedAdLoadCallback;
import com.google.android.ump.ConsentInformation;
import com.google.android.ump.ConsentRequestParameters;
import com.google.android.ump.UserMessagingPlatform;

/** Publicités Google AdMob : le consentement d'abord, puis une vidéo récompensée et un plein écran gardés prêts. */
class Ads {
  private static final long VIE = 55 * 60 * 1000L;
  private final Main a;
  private String idR = "", idI = "";
  private boolean started, inited, loadR, loadI;
  private RewardedAd r; private InterstitialAd i;
  private long tR, tI, wR, wI;
  private volatile boolean okR, okI, priv;
  private ConsentInformation ci;

  Ads(Main a) { this.a = a; }

  void start(String rewarded, String interstitial) {
    if (started) return; started = true; idR = rewarded; idI = interstitial;
    try {
      ci = UserMessagingPlatform.getConsentInformation(a);
      ci.requestConsentInfoUpdate(a, new ConsentRequestParameters.Builder().build(),
        () -> UserMessagingPlatform.loadAndShowConsentFormIfRequired(a, e -> suite()), e -> suite());
      if (ci.canRequestAds()) init();
    } catch (Throwable t) { /* le jeu continue sans publicité */ }
  }
  private void suite() { priv = ci.getPrivacyOptionsRequirementStatus() == ConsentInformation.PrivacyOptionsRequirementStatus.REQUIRED; if (ci.canRequestAds()) init(); }
  private void init() {
    if (inited) return; inited = true;
    MobileAds.setRequestConfiguration(new RequestConfiguration.Builder().setMaxAdContentRating(RequestConfiguration.MAX_AD_CONTENT_RATING_PG).build());
    new Thread(() -> MobileAds.initialize(a, s -> a.runOnUiThread(() -> { load(0); load(1); }))).start();
  }
  /** Appelé par le jeu, hors course : prêt ? sinon on recharge (au plus une demande toutes les 30 s). */
  boolean ready(int k) {
    long n = SystemClock.elapsedRealtime();
    boolean ok = k == 0 ? okR && n - tR < VIE : okI && n - tI < VIE;
    if (!ok) a.runOnUiThread(() -> load(k));
    return ok;
  }
  private void load(final int k) {
    if (!inited || a.isFinishing()) return; long n = SystemClock.elapsedRealtime();
    if (k == 0) {
      if (loadR || okR && n - tR < VIE || n < wR) return; loadR = true; okR = false; wR = n + 30000;
      RewardedAd.load(a, idR, new AdRequest.Builder().build(), new RewardedAdLoadCallback() {
        @Override public void onAdLoaded(RewardedAd ad) { loadR = false; r = ad; tR = SystemClock.elapsedRealtime(); okR = true; }
        @Override public void onAdFailedToLoad(LoadAdError e) { loadR = false; r = null; okR = false; }
      });
    } else {
      if (loadI || okI && n - tI < VIE || n < wI) return; loadI = true; okI = false; wI = n + 30000;
      InterstitialAd.load(a, idI, new AdRequest.Builder().build(), new InterstitialAdLoadCallback() {
        @Override public void onAdLoaded(InterstitialAd ad) { loadI = false; i = ad; tI = SystemClock.elapsedRealtime(); okI = true; }
        @Override public void onAdFailedToLoad(LoadAdError e) { loadI = false; i = null; okI = false; }
      });
    }
  }
  void show(final int k) {
    final boolean[] won = {false}, said = {false};
    FullScreenContentCallback c = new FullScreenContentCallback() {
      private void end() { if (said[0]) return; said[0] = true; a.adEnd(k, won[0]); if (k == 0) wR = 0; else wI = 0; load(k); }
      @Override public void onAdDismissedFullScreenContent() { end(); }
      @Override public void onAdFailedToShowFullScreenContent(AdError e) { end(); }
    };
    if (k == 0 && okR && r != null) { RewardedAd x = r; r = null; okR = false; x.setFullScreenContentCallback(c); x.show(a, w -> won[0] = true); }
    else if (k == 1 && okI && i != null) { InterstitialAd x = i; i = null; okI = false; x.setFullScreenContentCallback(c); x.show(a); }
    else a.adEnd(k, false);
  }
  boolean hasPrivacy() { return priv; }
  void privacy() { UserMessagingPlatform.showPrivacyOptionsForm(a, e -> { }); }
}
