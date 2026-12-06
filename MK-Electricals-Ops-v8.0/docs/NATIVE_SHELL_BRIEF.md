# Brief for the Android developer: the app shell

**Status (v3.1): a starter shell now exists in `android/`** (Java, no Kotlin, one dependency: androidx.core for FileProvider). It implements everything in "Must have" and the foreground-service / notification / PDF-sharing items below. It was compile-checked against stand-in classes (`tools/check_android_java.sh`) but **never built with the real Android SDK or run on a device**. Your job: build it (Android Studio or `docs/BUILD_ON_GITHUB.md`), run the test checklist on real phones (Android 10, 13 and 15/16), fix what breaks, then prepare the Play release. Bridge methods the web app uses: `share`, `sharePdf`, `startTracking`, `stopTracking`, `setSession`, `clearSession`.

(Original brief follows.)

Goal: a new Android Studio project (Kotlin or Java) that shows the existing web app and replaces the compiled `classes.dex` in this project. It must be buildable as an **.aab** for Google Play and also as a signed APK.

## Must have
* `applicationId com.mkelectricals.ops`, `minSdk 24`, **`targetSdk 36`**, `compileSdk 36`. versionCode higher than the current one (see `app/AndroidManifest.xml` or CHANGELOG), versionName text e.g. `3.0`.
* Copy `app/assets/*` (index.html, app.js, app.css, logo, fonts, qrcode.js) into `src/main/assets/`. The icons are in `app/res/mipmap-*`.
* One full-screen **WebView** loading `file:///android_asset/index.html`. Enable JavaScript, DOM storage (the app keeps its data in `localStorage`, so **do not clear it on update**), and geolocation. HTTPS only (no cleartext).
* **JavaScript bridge** named `Android` with: `share(String title, String text)` -> `Intent.ACTION_SEND` (text/plain, with subject) via a chooser. (The web app already calls `Android.share(title, text)`.)
* **Geolocation:** `WebChromeClient.onGeolocationPermissionsShowPrompt` + runtime permission `ACCESS_FINE_LOCATION`/`ACCESS_COARSE_LOCATION`. Foreground use only.
* **Photo/file input:** the app uses `<input type="file" accept="image/*" capture>` for staff photos and site photos: implement `onShowFileChooser` (camera / gallery).
* Permissions: `INTERNET`, `ACCESS_FINE_LOCATION`, `ACCESS_COARSE_LOCATION`, `CAMERA` (if the file chooser uses the camera).
* **Back button** goes back inside the web app (`history.back()` through `webView.canGoBack()`), and exits only from the first screen. Support Android's predictive back.
* **Edge-to-edge / insets:** targetSdk 35+ draws behind system bars; apply window insets so the bottom tab bar is not hidden by the gesture bar (the web app already uses `env(safe-area-inset-*)`, so pass insets through or use `viewport-fit=cover` handling).
* Keep the screen in portrait; survive rotation and process death without losing the web state.
* ProGuard/R8 is fine; keep the `@JavascriptInterface` methods.

## Strongly recommended (small, big payoff)
* `Android.saveAndSharePdf(String filename, String base64)`: write the PDF to the app cache, share it with `FileProvider` (`ACTION_SEND`, `application/pdf`). The web app then no longer needs the Google Drive script for sharing. Tell the web side (me) the function name and I will switch `sharePdf()` over.
* `window.print()` / "Save as PDF" is not required.
* Firebase Cloud Messaging for push notifications ("new task assigned") and a foreground service for location tracking while a shift is open: extra work, needs a Play declaration for foreground-service location.

## Test checklist
Sign in as owner and as staff, check in with GPS, record a survey room with a photo, make a bill and open its PDF link, rotate the phone, press Back everywhere, update over the old APK (same signing key) and confirm the data is still there.

## What the web side already does
Everything else: sign-in, sync, maps, bills, PDFs, tasks. Tests: `tests/` (`node tests/test_*.js`, optional `python3 tests/browser_smoke.py`).
