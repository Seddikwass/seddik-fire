package tn.seddik.run;
import android.app.Activity;
import android.content.Intent;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.HashMap;
import java.util.Map;

/** SEDDIK RUN : le jeu complet est dans l'application, servi sous une adresse interne. */
public class Main extends Activity {
  static final String HOST = "appassets.androidplatform.net", SITE = "https://ejri.onrender.com/";
  private WebView web;
  private volatile String save = "";
  private volatile int top = 0;
  private final Ads ads = new Ads(this);
  void adEnd(int k, boolean ok) { if (web != null) web.postDelayed(() -> { if (web != null) web.evaluateJavascript("window.srAd&&srAd(" + k + "," + (ok ? 1 : 0) + ")", null); }, 400); }

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    if (Build.VERSION.SDK_INT >= 28) try {
      WindowManager.LayoutParams p = getWindow().getAttributes();
      p.getClass().getField("layoutInDisplayCutoutMode").setInt(p, 1);
      getWindow().setAttributes(p);
    } catch (Exception e) { /* sans importance */ }
    if (Build.VERSION.SDK_INT >= 33) Back33.on(this);
    if (Build.VERSION.SDK_INT >= 28) getWindow().getDecorView().setOnApplyWindowInsetsListener(new View.OnApplyWindowInsetsListener() {
      @Override public android.view.WindowInsets onApplyWindowInsets(View v, android.view.WindowInsets w) {
        try {
          Object c = android.view.WindowInsets.class.getMethod("getDisplayCutout").invoke(w);
          int t = c == null ? 0 : (Integer) c.getClass().getMethod("getSafeInsetTop").invoke(c);
          top = Math.round(t / getResources().getDisplayMetrics().density);
          if (web != null) web.evaluateJavascript("window.srTop&&srTop(" + top + ")", null);
        } catch (Exception e) { /* pas d'encoche */ }
        return v.onApplyWindowInsets(w);
      }
    });
    readSave(getIntent());
    open();
  }

  /* Android 16 : le geste retour passe par ce nouveau service */
  static class Back33 {
    static void on(final Main a) {
      try {
        Object d = Activity.class.getMethod("getOnBackInvokedDispatcher").invoke(a);
        android.window.OnBackInvokedCallback c = new android.window.OnBackInvokedCallback() { @Override public void onBackInvoked() { a.onBackPressed(); } };
        Class.forName("android.window.OnBackInvokedDispatcher").getMethod("registerOnBackInvokedCallback", int.class, android.window.OnBackInvokedCallback.class).invoke(d, 0, c);
      } catch (Throwable t) { /* ancien geste retour */ }
    }
  }

  private void open() {
    if (BuildConfig.DEBUG) WebView.setWebContentsDebuggingEnabled(true);
    web = new WebView(this);
    web.setBackgroundColor(0xff0b1a33);
    web.setOverScrollMode(View.OVER_SCROLL_NEVER);
    web.setVerticalScrollBarEnabled(false);
    web.setHorizontalScrollBarEnabled(false);
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setMediaPlaybackRequiresUserGesture(false);
    s.setAllowFileAccess(false);
    s.setAllowContentAccess(false);
    s.setTextZoom(100);
    web.addJavascriptInterface(new Bridge(), "SRApp");
    web.setWebViewClient(new Client());
    setContentView(web, new ViewGroup.LayoutParams(-1, -1));
    full();
    web.loadUrl("https://" + HOST + "/index.html");
  }

  private void full() {
    getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN
      | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
      | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
  }

  private void readSave(Intent i) {
    Uri u = i == null ? null : i.getData();
    if (u == null || !"seddikrun".equals(u.getScheme()) || !"save".equals(u.getHost())) return;
    String c = u.getQueryParameter("c");
    if (c != null && c.length() < 200000 && c.matches("SR1\\.[A-Za-z0-9+/=]+")) save = c;
  }

  @Override protected void onNewIntent(Intent i) {
    super.onNewIntent(i);
    readSave(i);
    if (web != null && save.length() > 0) web.evaluateJavascript("window.srSave&&srSave(SRApp.save())", null);
  }
  @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) full(); }
  @Override protected void onPause() { if (web != null) web.onPause(); super.onPause(); }
  @Override protected void onResume() { super.onResume(); if (web != null) web.onResume(); full(); }
  @Override protected void onDestroy() { if (web != null) { WebView w = web; web = null; w.destroy(); } super.onDestroy(); }

  @Override public void onBackPressed() {
    if (web == null) { finish(); return; }
    web.evaluateJavascript("window.srBack?srBack():0", new ValueCallback<String>() {
      @Override public void onReceiveValue(String v) { if (v == null || "0".equals(v) || "null".equals(v)) moveTaskToBack(true); }
    });
  }

  private void view(String url) {
    try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url)).addCategory(Intent.CATEGORY_BROWSABLE)); } catch (Exception e) { /* aucun navigateur */ }
  }

  class Client extends WebViewClient {
    @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
      Uri u = r.getUrl();
      if (!HOST.equals(u.getHost())) return null;
      String p = u.getPath() == null ? "" : u.getPath().replaceFirst("^/+", "");
      if (p.length() == 0) p = "index.html";
      Map<String, String> h = new HashMap<String, String>();
      h.put("Cache-Control", "no-store");
      try {
        return new WebResourceResponse(mime(p), text(p) ? "utf-8" : null, 200, "OK", h, getAssets().open("www/" + p));
      } catch (Exception e) { /* pas dans l'application : on demande au site */ }
      if (Cfg.PLAY || !p.matches("version\\.json|assets/[A-Za-z0-9_]+\\.(jpg|webp|json|mp3)")) return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", h, null);
      try {
        HttpURLConnection c = (HttpURLConnection) new URL(SITE + p).openConnection();
        c.setConnectTimeout(8000); c.setReadTimeout(15000);
        InputStream i = c.getInputStream();
        return new WebResourceResponse(mime(p), text(p) ? "utf-8" : null, 200, "OK", h, i);
      } catch (Exception e) { return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", h, null); }
    }
    @Override public boolean shouldOverrideUrlLoading(WebView v, String url) {
      if (HOST.equals(Uri.parse(url).getHost())) return false;
      if (url.startsWith("https://")) view(url);
      return true;
    }
    /* Si Android ferme la 3D faute de mémoire, le jeu se relance au lieu de planter */
    public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { return gone(v); }
  }
  boolean gone(WebView v) {
    ViewGroup g = (ViewGroup) v.getParent(); if (g != null) g.removeView(v);
    v.destroy(); if (v == web) { web = null; open(); } return true;
  }

  static boolean text(String p) { return p.matches(".*\\.(html|js|css|json|txt)"); }
  static String mime(String p) {
    if (p.endsWith(".html")) return "text/html";
    if (p.endsWith(".js")) return "text/javascript";
    if (p.endsWith(".css")) return "text/css";
    if (p.endsWith(".json")) return "application/json";
    if (p.endsWith(".jpg")) return "image/jpeg";
    if (p.endsWith(".png")) return "image/png";
    if (p.endsWith(".webp")) return "image/webp";
    if (p.endsWith(".mp3")) return "audio/mpeg";
    if (p.endsWith(".woff2")) return "font/woff2";
    if (p.endsWith(".txt")) return "text/plain";
    return "application/octet-stream";
  }

  class Bridge {
    @JavascriptInterface public void adStart(final String r, final String i) { runOnUiThread(() -> ads.start(r, i)); }
    @JavascriptInterface public boolean adReady(int k) { return ads.ready(k); }
    @JavascriptInterface public void adShow(final int k) { runOnUiThread(() -> ads.show(k)); }
    @JavascriptInterface public boolean adPriv() { return ads.hasPrivacy(); }
    @JavascriptInterface public void adPrivacy() { runOnUiThread(() -> ads.privacy()); }
    @JavascriptInterface public int top() { return top; }
    @JavascriptInterface public String save() { String c = save; save = ""; return c; }
    @JavascriptInterface public void open(final String url) { if (url != null && url.startsWith(SITE)) runOnUiThread(new Runnable() { @Override public void run() { view(url); } }); }
    @JavascriptInterface public void share(final String b64, final String txt) {
      runOnUiThread(new Runnable() { @Override public void run() {
        Intent i = new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, txt);
        if (Build.VERSION.SDK_INT >= 29 && b64 != null && b64.length() > 0) try {
          byte[] d = Base64.decode(b64, Base64.DEFAULT);
          Bitmap m = BitmapFactory.decodeByteArray(d, 0, d.length);
          String u = MediaStore.Images.Media.insertImage(getContentResolver(), m, "SEDDIK RUN", null);
          if (u != null) i.setType("image/jpeg").putExtra(Intent.EXTRA_STREAM, Uri.parse(u)).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
        } catch (Exception e) { /* le texte seul part */ }
        try { startActivity(Intent.createChooser(i, "SEDDIK RUN")); } catch (Exception e) { /* rien pour partager */ }
      } });
    }
  }
}
