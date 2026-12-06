package com.mkelectricals.ops;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.PowerManager;
import android.provider.MediaStore;
import android.provider.Settings;
import android.util.Base64;
import android.view.WindowInsets;
import android.webkit.GeolocationPermissions;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;
import android.window.OnBackInvokedDispatcher;
import androidx.core.content.FileProvider;
import java.io.File;
import java.io.ByteArrayOutputStream;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.Map;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import org.json.JSONObject;

/** Shows the M.K. Electricals web app and gives it the native abilities a web page does not have. */
public class MainActivity extends Activity {
    static volatile boolean visible = false;
    private static volatile MainActivity current = null;

    private static final int REQ_FILE = 11, REQ_LOC = 12, REQ_NOTIF = 13, REQ_CAM = 14;
    private WebView web;
    private ValueCallback<Uri[]> fileCb;
    private Uri camUri;
    private GeolocationPermissions.Callback geoCb;
    private String geoOrigin;
    private PermissionRequest pendingCamReq;
    private String pendingTrack;
    private boolean pendingTestNotif = false;
    private boolean askedNotif = false;
    private volatile String gstCookie = "";

    static void deliverNativePos(final double lat, final double lng, final float acc, final long ts) {
        final MainActivity a = current;
        if (a == null || a.web == null) return;
        a.runOnUiThread(new Runnable() {
            @Override public void run() {
                try {
                    String js = String.format(Locale.US,
                            "window.__nativePos&&window.__nativePos(%.7f,%.7f,%.1f,%d);", lat, lng, acc, ts);
                    a.web.evaluateJavascript(js, null);
                } catch (Exception e) { }
            }
        });
    }

    @Override protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        current = this;
        Notifier.channels(this);
        cleanCache();
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(0xFFF3F6FB);
        web = new WebView(this);
        root.addView(web, new FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        setContentView(root);
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            android.view.WindowInsetsController ic = getWindow().getInsetsController();
            if (ic != null) {
                ic.setSystemBarsAppearance(
                        android.view.WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS
                                | android.view.WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS,
                        android.view.WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS
                                | android.view.WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS);
            }
        } else if (Build.VERSION.SDK_INT >= 23) {
            getWindow().getDecorView().setSystemUiVisibility(android.view.View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR);
        }
        getWindow().setStatusBarColor(0xFFF3F6FB);
        getWindow().setNavigationBarColor(0xFFFFFFFF);
        root.setOnApplyWindowInsetsListener(new android.view.View.OnApplyWindowInsetsListener() {
            @SuppressWarnings("deprecation")
            @Override public WindowInsets onApplyWindowInsets(android.view.View v, WindowInsets ins) {
                v.setPadding(ins.getSystemWindowInsetLeft(), ins.getSystemWindowInsetTop(),
                        ins.getSystemWindowInsetRight(), ins.getSystemWindowInsetBottom());
                return ins;
            }
        });

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);          // the app keeps its data here: never clear it
        s.setGeolocationEnabled(true);
        s.setAllowFileAccess(true);
        s.setBuiltInZoomControls(false);
        s.setSupportZoom(false);
        web.setOverScrollMode(android.view.View.OVER_SCROLL_NEVER);
        web.addJavascriptInterface(new Bridge(), "Android");

        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                String sch = u.getScheme();
                if ("file".equals(sch) || "about".equals(sch)) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception e) { }
                return true;                   // links (Drive PDFs, maps) open in the phone's own apps
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public void onGeolocationPermissionsShowPrompt(String origin, GeolocationPermissions.Callback cb) {
                if (hasLocation()) {
                    cb.invoke(origin, true, false);
                } else {
                    geoCb = cb;
                    geoOrigin = origin;
                    requestPermissions(new String[]{Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.ACCESS_COARSE_LOCATION}, REQ_LOC);
                }
            }

            @Override public void onPermissionRequest(final PermissionRequest request) {
                runOnUiThread(() -> {
                    if (checkSelfPermission(Manifest.permission.CAMERA) == PackageManager.PERMISSION_GRANTED) {
                        request.grant(request.getResources());
                    } else {
                        if (pendingCamReq != null) pendingCamReq.deny();
                        pendingCamReq = request;
                        requestPermissions(new String[]{Manifest.permission.CAMERA}, REQ_CAM);
                    }
                });
            }

            @Override public boolean onShowFileChooser(WebView w, ValueCallback<Uri[]> cb, FileChooserParams params) {
                if (fileCb != null) fileCb.onReceiveValue(null);
                fileCb = cb;
                Intent gallery = new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType("image/*");
                List<Intent> extra = new ArrayList<>();
                try {
                    File dir = new File(getCacheDir(), "cam");
                    dir.mkdirs();
                    File f = File.createTempFile("photo", ".jpg", dir);
                    camUri = FileProvider.getUriForFile(MainActivity.this, getPackageName() + ".fileprovider", f);
                    Intent cam = new Intent(MediaStore.ACTION_IMAGE_CAPTURE).putExtra(MediaStore.EXTRA_OUTPUT, camUri)
                            .addFlags(Intent.FLAG_GRANT_WRITE_URI_PERMISSION | Intent.FLAG_GRANT_READ_URI_PERMISSION);
                    extra.add(cam);
                } catch (Exception e) {
                    camUri = null;
                }
                Intent chooser = Intent.createChooser(gallery, "Choose a photo");
                chooser.putExtra(Intent.EXTRA_INITIAL_INTENTS, extra.toArray(new Intent[0]));
                try {
                    startActivityForResult(chooser, REQ_FILE);
                } catch (Exception e) {
                    fileCb.onReceiveValue(null);
                    fileCb = null;
                }
                return true;
            }
        });

        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, new android.window.OnBackInvokedCallback() {
                @Override public void onBackInvoked() { goBack(); }
            });
        }

        if (saved == null || web.restoreState(saved) == null) {
            web.loadUrl("file:///android_asset/index.html");   // same address as before, so saved data carries over
        }
    }

    private void goBack() {
        if (web.canGoBack()) web.goBack(); else finish();
    }

    @SuppressWarnings("deprecation")
    @Override public void onBackPressed() {
        goBack();
    }

    @Override protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }

    @Override protected void onStart() { super.onStart(); visible = true; current = this; }
    @Override protected void onStop() { visible = false; super.onStop(); }
    @Override protected void onResume() { super.onResume(); web.onResume(); }
    @Override protected void onPause() { web.onPause(); super.onPause(); }

    @Override protected void onDestroy() {
        if (current == this) current = null;
        web.removeJavascriptInterface("Android");
        web.destroy();
        super.onDestroy();
    }

    private boolean hasLocation() {
        return checkSelfPermission(Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED
                || checkSelfPermission(Manifest.permission.ACCESS_COARSE_LOCATION) == PackageManager.PERMISSION_GRANTED;
    }

    private void cleanCache() {
        try {
            long cutoff = System.currentTimeMillis() - 24L * 60L * 60L * 1000L;
            for (String d : new String[]{"pdf", "cam"}) {
                File[] fs = new File(getCacheDir(), d).listFiles();
                if (fs != null) for (File f : fs) if (f.lastModified() < cutoff) f.delete();
            }
        } catch (Exception e) { }
    }

    @Override protected void onActivityResult(int req, int res, Intent data) {
        super.onActivityResult(req, res, data);
        if (req != REQ_FILE || fileCb == null) return;
        Uri[] result = null;
        if (res == RESULT_OK) {
            if (data != null && data.getData() != null) result = new Uri[]{data.getData()};
            else if (camUri != null) result = new Uri[]{camUri};
        }
        fileCb.onReceiveValue(result);
        fileCb = null;
    }

    @Override public void onRequestPermissionsResult(int req, String[] perms, int[] results) {
        super.onRequestPermissionsResult(req, perms, results);
        if (req == REQ_LOC) {
            boolean ok = results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED || hasLocation();
            if (geoCb != null) {
                geoCb.invoke(geoOrigin, ok, false);
                geoCb = null;
            }
            if (pendingTrack != null) {
                if (ok) beginTracking(pendingTrack); else pendingTrack = null;
            }
        } else if (req == REQ_CAM) {
            boolean ok = results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED;
            if (pendingCamReq != null) {
                if (ok) pendingCamReq.grant(pendingCamReq.getResources());
                else pendingCamReq.deny();
                pendingCamReq = null;
            }
        } else if (req == REQ_NOTIF) {
            if (pendingTrack != null) launchTracking();
            if (pendingTestNotif) {
                pendingTestNotif = false;
                if (Notifier.canNotify(this)) {
                    Notifier.alert(this, Notifier.nextId(), "M.K. Electricals — Real alerts are ON",
                            "You will receive live pop-up notifications for tasks, approvals, and GPS alerts.");
                } else {
                    Toast.makeText(this, "Please allow notifications in Android Settings for M.K. Electricals", Toast.LENGTH_LONG).show();
                }
            }
        }
    }

    private boolean needNotifPermission() {
        return Build.VERSION.SDK_INT >= 33 && !askedNotif
                && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED;
    }

    private void askNotifications() {
        askedNotif = true;
        requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, REQ_NOTIF);
    }

    /** Called when the person checks in: make sure Android has allowed what we need, then start sharing. */
    private void beginTracking(String json) {
        pendingTrack = json;
        if (!hasLocation()) {
            requestPermissions(new String[]{Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.ACCESS_COARSE_LOCATION}, REQ_LOC);
            return;
        }
        if (needNotifPermission()) {
            askNotifications();
            return;
        }
        launchTracking();
    }

    private void launchTracking() {
        String json = pendingTrack;
        pendingTrack = null;
        if (json == null) return;
        try {
            JSONObject o = new JSONObject(json);
            Session s = Session.load(this);
            if (s == null) s = new Session();
            s.uid = o.optString("uid", s.uid);
            s.rt = o.optString("rt", s.rt);
            s.key = o.optString("key", s.key);
            s.db = o.optString("db", s.db);
            s.name = o.optString("name", s.name);
            s.save(this);
            Fb.reset();
            Session.setTracking(this, true);
            Intent i = new Intent(this, TrackingService.class);
            if (Build.VERSION.SDK_INT >= 26) startForegroundService(i); else startService(i);
        } catch (Exception e) {
            Toast.makeText(this, "Could not start location sharing", Toast.LENGTH_LONG).show();
        }
    }

    /** What the web page can call as window.Android.xxx(...) */
    private class Bridge {
        @JavascriptInterface public void share(String title, String text) {
            Intent i = new Intent(Intent.ACTION_SEND).setType("text/plain")
                    .putExtra(Intent.EXTRA_SUBJECT, title).putExtra(Intent.EXTRA_TEXT, text);
            Intent c = Intent.createChooser(i, "Share");
            c.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            startActivity(c);
        }



        /** Saves a real .csv spreadsheet file and opens Android Share Sheet so CAs can open it directly in Excel. */
        @JavascriptInterface public void shareCsv(String name, String csvText, String title, String text) {
            try {
                File dir = new File(getCacheDir(), "pdf");
                dir.mkdirs();
                String safe = name.replaceAll("[^A-Za-z0-9._-]", "_");
                if (!safe.toLowerCase().endsWith(".csv")) safe += ".csv";
                File f = new File(dir, safe);
                FileOutputStream o = new FileOutputStream(f);
                try {
                    // UTF-8 BOM so Microsoft Excel displays ₹ and special characters cleanly
                    o.write(new byte[]{(byte)0xEF, (byte)0xBB, (byte)0xBF});
                    o.write(csvText.getBytes("UTF-8"));
                } finally { o.close(); }
                Uri u = FileProvider.getUriForFile(MainActivity.this, getPackageName() + ".fileprovider", f);
                Intent i = new Intent(Intent.ACTION_SEND).setType("text/csv")
                        .putExtra(Intent.EXTRA_STREAM, u).putExtra(Intent.EXTRA_SUBJECT, title)
                        .putExtra(Intent.EXTRA_TEXT, text).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                Intent c = Intent.createChooser(i, "Share CSV");
                c.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                startActivity(c);
            } catch (Exception e) {
                share(title, csvText);
            }
        }

        /** Copies this installed signed APK into cache/apk and opens Android Share Sheet (WhatsApp, Bluetooth, etc.). */
        @JavascriptInterface public void shareOwnApk() {
            new Thread(() -> {
                try {
                    String srcPath = getApplicationInfo().sourceDir;
                    String ver = "latest";
                    try {
                        String vn = getPackageManager().getPackageInfo(getPackageName(), 0).versionName;
                        if (vn != null && !vn.isEmpty()) ver = vn;
                    } catch (Throwable ignored) {}
                    File dir = new File(getCacheDir(), "apk");
                    dir.mkdirs();
                    File out = new File(dir, "MK-Electricals-Ops-v" + ver.replaceAll("[^A-Za-z0-9._-]", "_") + ".apk");
                    FileInputStream in = new FileInputStream(new File(srcPath));
                    FileOutputStream fos = new FileOutputStream(out);
                    try {
                        byte[] buf = new byte[32768];
                        int n;
                        while ((n = in.read(buf)) > 0) fos.write(buf, 0, n);
                    } finally {
                        in.close();
                        fos.close();
                    }
                    Uri u = FileProvider.getUriForFile(MainActivity.this, getPackageName() + ".fileprovider", out);
                    Intent i = new Intent(Intent.ACTION_SEND)
                            .setType("application/vnd.android.package-archive")
                            .putExtra(Intent.EXTRA_STREAM, u)
                            .putExtra(Intent.EXTRA_SUBJECT, "M.K. Electricals Ops v" + ver)
                            .putExtra(Intent.EXTRA_TEXT, "M.K. Electricals Ops v" + ver + " — tap the APK to install or update on your phone.")
                            .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                    Intent c = Intent.createChooser(i, "Share APK with Team");
                    c.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                    runOnUiThread(() -> startActivity(c));
                } catch (Throwable e) {
                    runOnUiThread(() -> Toast.makeText(MainActivity.this, "Could not share APK: " + e.getMessage(), Toast.LENGTH_LONG).show());
                }
            }).start();
        }

        /** Saves a finished PDF and offers it to WhatsApp, e-mail, Drive... as a real file. */
        @JavascriptInterface public void sharePdf(String name, String base64, String title, String text) {
            try {
                byte[] data = Base64.decode(base64, Base64.DEFAULT);
                File dir = new File(getCacheDir(), "pdf");
                dir.mkdirs();
                String safe = name.replaceAll("[^A-Za-z0-9._-]", "_");
                if (!safe.toLowerCase().endsWith(".pdf")) safe += ".pdf";
                File f = new File(dir, safe);
                FileOutputStream o = new FileOutputStream(f);
                try { o.write(data); } finally { o.close(); }
                Uri u = FileProvider.getUriForFile(MainActivity.this, getPackageName() + ".fileprovider", f);
                Intent i = new Intent(Intent.ACTION_SEND).setType("application/pdf")
                        .putExtra(Intent.EXTRA_STREAM, u).putExtra(Intent.EXTRA_SUBJECT, title)
                        .putExtra(Intent.EXTRA_TEXT, text).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                Intent c = Intent.createChooser(i, "Share PDF");
                c.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                startActivity(c);
            } catch (Exception e) {
                runOnUiThread(new Runnable() {
                    @Override public void run() { Toast.makeText(MainActivity.this, "Could not share the PDF", Toast.LENGTH_LONG).show(); }
                });
            }
        }

        @JavascriptInterface public void startTracking(final String json) {
            runOnUiThread(new Runnable() {
                @Override public void run() { beginTracking(json); }
            });
        }

        @JavascriptInterface public void stopTracking() {
            Session.setTracking(MainActivity.this, false);
            stopService(new Intent(MainActivity.this, TrackingService.class));
        }

        @JavascriptInterface public boolean isTracking() {
            return Session.tracking(MainActivity.this);
        }

        /** Fires an immediate real heads-up notification from the web app (e.g. when sync pulls a new alert). */
        @JavascriptInterface public void notifyNow(String title, String body) {
            NotifyPoller.markSeenNow(MainActivity.this);
            Notifier.alert(MainActivity.this, Notifier.nextId(),
                    title != null && !title.isEmpty() ? title : "M.K. Electricals",
                    body != null ? body : "");
        }

        /** Lets owner or staff verify real pop-up notifications work on their phone. */
        @JavascriptInterface public void testNotification() {
            runOnUiThread(new Runnable() {
                @Override public void run() {
                    if (Build.VERSION.SDK_INT >= 33
                            && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
                        pendingTestNotif = true;
                        askedNotif = true;
                        requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, REQ_NOTIF);
                        return;
                    }
                    Notifier.alert(MainActivity.this, Notifier.nextId(), "M.K. Electricals — Real alerts are ON",
                            "You will receive live pop-up notifications for tasks, approvals, and GPS alerts.");
                }
            });
        }

        /** Remembers who is signed in so alerts can be fetched while the app is closed. */
        @JavascriptInterface public void setSession(String json) {
            try {
                JSONObject o = new JSONObject(json);
                Session old = Session.load(MainActivity.this);
                Session s = new Session();
                s.uid = o.optString("uid");
                s.rt = o.optString("rt");
                s.key = o.optString("key");
                s.db = o.optString("db");
                s.user = o.optString("user");
                s.owner = o.optBoolean("owner", false);
                s.name = old != null ? old.name : "";
                boolean same = old != null && old.uid.equals(s.uid) && old.user.equals(s.user);
                s.lastTs = same && old.lastTs > 0 ? old.lastTs : System.currentTimeMillis() - 10L * 60L * 1000L;
                s.save(MainActivity.this);
                Fb.reset();
                NotifyJob.schedule(MainActivity.this);
                runOnUiThread(new Runnable() {
                    @Override public void run() { if (needNotifPermission() && pendingTrack == null) askNotifications(); }
                });
            } catch (Exception e) { }
        }

        @JavascriptInterface public void clearSession() {
            Session.setTracking(MainActivity.this, false);
            stopService(new Intent(MainActivity.this, TrackingService.class));
            NotifyJob.cancel(MainActivity.this);
            Session.clear(MainActivity.this);
            Fb.reset();
        }

        @JavascriptInterface public boolean isBatteryOptimized() {
            try {
                PowerManager pm = getSystemService(PowerManager.class);
                return pm != null && !pm.isIgnoringBatteryOptimizations(getPackageName());
            } catch (Exception e) { return false; }
        }

        @JavascriptInterface public void openBatterySettings() {
            runOnUiThread(new Runnable() {
                @Override public void run() {
                    try {
                        Intent i = new Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS,
                                Uri.parse("package:" + getPackageName()));
                        startActivity(i);
                    } catch (Exception e) {
                        try {
                            startActivity(new Intent(Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS));
                        } catch (Exception e2) { }
                    }
                }
            });
        }

        /** Native direct GSTIN lookup (no CORS, no API key, no Apps Script needed): prioritizes Business Trade Name. */
        @JavascriptInterface public void lookupGstin(final String rawGstin) {
            new Thread(new Runnable() {
                @Override public void run() {
                    JSONObject res = fetchGstinDirect(rawGstin);
                    final String payload = res.toString();
                    runOnUiThread(new Runnable() {
                        @Override public void run() {
                            try {
                                String js = "window.__gstinResult&&window.__gstinResult(" + JSONObject.quote(payload) + ");";
                                web.evaluateJavascript(js, null);
                            } catch (Exception e) { }
                        }
                    });
                }
            }).start();
        }

        /** Fetches official Government GST Portal CAPTCHA image (base64 PNG) and keeps session cookie. */
        @JavascriptInterface public void gstPortalCaptcha() {
            new Thread(new Runnable() {
                @Override public void run() {
                    JSONObject res = new JSONObject();
                    try {
                        // Step 1: Visit searchtp page first to establish GSTN session cookies
                        StringBuilder ck = new StringBuilder();
                        try {
                            HttpURLConnection pre = (HttpURLConnection) new URL("https://services.gst.gov.in/services/searchtp").openConnection();
                            pre.setRequestMethod("GET");
                            pre.setConnectTimeout(10000);
                            pre.setReadTimeout(10000);
                            pre.setRequestProperty("User-Agent", "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/125.0 Mobile Safari/537.36");
                            pre.getResponseCode();
                            for (Map.Entry<String, List<String>> e : pre.getHeaderFields().entrySet()) {
                                if (e.getKey() != null && e.getKey().equalsIgnoreCase("Set-Cookie") && e.getValue() != null) {
                                    for (String v : e.getValue()) {
                                        String part = v.split(";")[0].trim();
                                        if (!part.isEmpty()) { if (ck.length() > 0) ck.append("; "); ck.append(part); }
                                    }
                                }
                            }
                            pre.disconnect();
                        } catch (Exception ignored) { }

                        // Step 2: Fetch CAPTCHA PNG using those session cookies
                        HttpURLConnection c = (HttpURLConnection) new URL("https://services.gst.gov.in/services/captcha?rnd=" + System.currentTimeMillis()).openConnection();
                        c.setRequestMethod("GET");
                        c.setConnectTimeout(12000);
                        c.setReadTimeout(12000);
                        c.setRequestProperty("User-Agent", "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/125.0 Mobile Safari/537.36");
                        c.setRequestProperty("Accept", "image/avif,image/webp,image/apng,image/*,*/*;q=0.8");
                        c.setRequestProperty("Referer", "https://services.gst.gov.in/services/searchtp");
                        if (ck.length() > 0) c.setRequestProperty("Cookie", ck.toString());
                        for (Map.Entry<String, List<String>> e : c.getHeaderFields().entrySet()) {
                            if (e.getKey() != null && e.getKey().equalsIgnoreCase("Set-Cookie") && e.getValue() != null) {
                                for (String v : e.getValue()) {
                                    String part = v.split(";")[0].trim();
                                    if (!part.isEmpty()) {
                                        if (ck.length() > 0) ck.append("; ");
                                        ck.append(part);
                                    }
                                }
                            }
                        }
                        if (ck.length() > 0) gstCookie = ck.toString();
                        InputStream in = c.getResponseCode() < 400 ? c.getInputStream() : null;
                        if (in != null) {
                            ByteArrayOutputStream b = new ByteArrayOutputStream();
                            byte[] buf = new byte[4096];
                            int n;
                            while ((n = in.read(buf)) > 0) b.write(buf, 0, n);
                            in.close();
                            res.put("ok", true);
                            res.put("img", "data:image/png;base64," + Base64.encodeToString(b.toByteArray(), Base64.NO_WRAP));
                        } else {
                            res.put("ok", false);
                            res.put("error", "GST portal busy");
                        }
                        c.disconnect();
                    } catch (Exception e) {
                        try { res.put("ok", false); res.put("error", "Could not load GST portal captcha"); } catch (Exception e2) { }
                    }
                    final String payload = res.toString();
                    runOnUiThread(new Runnable() {
                        @Override public void run() {
                            try { web.evaluateJavascript("window.__gstCaptcha&&window.__gstCaptcha(" + JSONObject.quote(payload) + ");", null); } catch (Exception e) { }
                        }
                    });
                }
            }).start();
        }

        /** Verifies GSTIN directly against official services.gst.gov.in with user's captcha -> returns real Trade Name + Full Address! */
        @JavascriptInterface public void gstPortalVerify(final String rawGstin, final String captcha) {
            new Thread(new Runnable() {
                @Override public void run() {
                    JSONObject out = new JSONObject();
                    try {
                        String g = rawGstin == null ? "" : rawGstin.trim().toUpperCase(Locale.US);
                        out.put("gstin", g);
                        HttpURLConnection c = (HttpURLConnection) new URL("https://services.gst.gov.in/services/api/search/taxpayerDetails").openConnection();
                        c.setRequestMethod("POST");
                        c.setDoOutput(true);
                        c.setConnectTimeout(12000);
                        c.setReadTimeout(15000);
                        c.setRequestProperty("Content-Type", "application/json;charset=UTF-8");
                        c.setRequestProperty("Accept", "application/json, text/plain, */*");
                        c.setRequestProperty("Origin", "https://services.gst.gov.in");
                        c.setRequestProperty("Referer", "https://services.gst.gov.in/services/searchtp");
                        c.setRequestProperty("User-Agent", "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/125.0 Mobile Safari/537.36");
                        if (!gstCookie.isEmpty()) c.setRequestProperty("Cookie", gstCookie);
                        JSONObject req = new JSONObject();
                        req.put("gstin", g);
                        req.put("captcha", captcha == null ? "" : captcha.trim());
                        try (OutputStream o = c.getOutputStream()) { o.write(req.toString().getBytes("UTF-8")); }
                        int code = c.getResponseCode();
                        InputStream in = code < 400 ? c.getInputStream() : c.getErrorStream();
                        ByteArrayOutputStream b = new ByteArrayOutputStream();
                        if (in != null) {
                            byte[] buf = new byte[4096];
                            int n;
                            while ((n = in.read(buf)) > 0) b.write(buf, 0, n);
                            in.close();
                        }
                        c.disconnect();
                        String txt = b.toString("UTF-8");
                        JSONObject j = new JSONObject(txt);
                        String err = j.optString("errorCode", "");
                        String msg = j.optString("message", "");
                        String trade = j.optString("tradeNam", "");
                        String legal = j.optString("lgnm", "");
                        if (trade.isEmpty() && legal.isEmpty()) {
                            out.put("ok", false);
                            out.put("error", !msg.isEmpty() ? msg : (!err.isEmpty() ? "Invalid captcha or GSTIN (" + err + ")" : "Invalid captcha — try again"));
                        } else {
                            JSONObject pradr = j.optJSONObject("pradr");
                            String addr = pradr != null ? pradr.optString("adr", "") : "";
                            out.put("ok", true);
                            out.put("source", "Official GSTN");
                            out.put("trade_name", trade);
                            out.put("legal_name", legal);
                            out.put("status", j.optString("sts", "Active"));
                            out.put("constitution", j.optString("ctb", ""));
                            out.put("taxpayer_type", j.optString("dty", ""));
                            out.put("registration_date", j.optString("rgdt", ""));
                            out.put("address", addr);
                        }
                    } catch (Exception e) {
                        try { out.put("ok", false); out.put("error", "GST portal error — check internet and retry"); } catch (Exception e2) { }
                    }
                    final String payload = out.toString();
                    runOnUiThread(new Runnable() {
                        @Override public void run() {
                            try { web.evaluateJavascript("window.__gstinResult&&window.__gstinResult(" + JSONObject.quote(payload) + ");", null); } catch (Exception e) { }
                        }
                    });
                }
            }).start();
        }

        @JavascriptInterface public boolean isNative() {
            return true;
        }
    }

    private static JSONObject fetchGstinDirect(String raw) {
        JSONObject out = new JSONObject();
        try {
            String g = raw == null ? "" : raw.trim().toUpperCase(Locale.US);
            out.put("gstin", g);
            String[] urls = new String[]{
                "https://gst.getbusiness.co.in/gst/" + g + "/",
                "https://www.knowyourgst.com/gst-number-search/" + g + "/",
                "https://razorpay.com/gst-number-search/" + g + "/"
            };
            String trade = "", legal = "", status = "", ctype = "", ttype = "", regDate = "", addr = "";
            for (String u : urls) {
                try {
                    String html = httpGetText(u);
                    if (html == null || html.isEmpty()) continue;
                    String plain = html.replaceAll("(?is)<script.*?</script>", " ")
                            .replaceAll("(?is)<style.*?</style>", " ")
                            .replaceAll("<[^>]+>", "\n")
                            .replace("&amp;", "&").replace("&#x27;", "'").replace("&quot;", "\"").replace("&nbsp;", " ");
                    String[] lines = plain.split("\\r?\\n");
                    if (trade.isEmpty()) trade = pickField(lines, new String[]{"trade name", "trade name of business", "business name", "firm name"});
                    if (legal.isEmpty()) legal = pickField(lines, new String[]{"legal name of business", "legal name", "taxpayer name"});
                    if (status.isEmpty()) status = pickField(lines, new String[]{"gstin status", "gstin / uin status", "status", "registration status"});
                    if (ctype.isEmpty()) ctype = pickField(lines, new String[]{"constitution of business", "constitution", "entity type"});
                    if (ttype.isEmpty()) ttype = pickField(lines, new String[]{"taxpayer type"});
                    if (regDate.isEmpty()) regDate = pickField(lines, new String[]{"date of registration", "effective date of registration", "registration date"});
                    if (addr.isEmpty()) addr = pickField(lines, new String[]{"principal place of business", "principal place of business address", "address"});
                    if (trade.isEmpty()) {
                        Matcher m = Pattern.compile("(?i)Trade\\s*Name\\s*[:\\-]\\s*([^\\n<]{2,80})").matcher(plain);
                        if (m.find()) trade = m.group(1).trim();
                    }
                    if (!trade.isEmpty() && !addr.isEmpty()) break;
                } catch (Exception e) { }
            }
            if (trade.isEmpty() && legal.isEmpty() && status.isEmpty()) {
                out.put("ok", false);
                out.put("error", "not found");
            } else {
                out.put("ok", true);
                out.put("trade_name", trade);
                out.put("legal_name", legal);
                out.put("status", status);
                out.put("constitution", ctype);
                out.put("taxpayer_type", ttype);
                out.put("registration_date", regDate);
                out.put("address", addr);
            }
        } catch (Exception e) {
            try { out.put("ok", false); out.put("error", "lookup failed"); } catch (Exception e2) { }
        }
        return out;
    }

    private static String pickField(String[] lines, String[] labels) {
        for (int i = 0; i < lines.length - 1; i++) {
            String low = lines[i].trim().toLowerCase(Locale.US).replaceAll("[:\\s]+$", "");
            for (String lab : labels) {
                if (low.equals(lab)) {
                    for (int k = i + 1; k < Math.min(lines.length, i + 4); k++) {
                        String val = lines[k].trim();
                        if (!val.isEmpty() && !val.equals("-") && !val.equalsIgnoreCase("n/a") && !val.equalsIgnoreCase("not available")) {
                            return val;
                        }
                    }
                }
            }
        }
        return "";
    }

    private static String httpGetText(String urlStr) throws Exception {
        HttpURLConnection c = (HttpURLConnection) new URL(urlStr).openConnection();
        c.setRequestMethod("GET");
        c.setConnectTimeout(10000);
        c.setReadTimeout(12000);
        c.setInstanceFollowRedirects(true);
        c.setRequestProperty("User-Agent", "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/125.0 Mobile Safari/537.36");
        int code = c.getResponseCode();
        InputStream in = code < 400 ? c.getInputStream() : null;
        if (in == null) { c.disconnect(); return ""; }
        ByteArrayOutputStream b = new ByteArrayOutputStream();
        byte[] buf = new byte[4096];
        int n;
        while ((n = in.read(buf)) > 0) b.write(buf, 0, n);
        in.close();
        c.disconnect();
        return b.toString("UTF-8");
    }

}
