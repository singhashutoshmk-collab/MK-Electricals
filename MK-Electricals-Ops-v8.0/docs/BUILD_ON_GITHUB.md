# Building the Android app from your phone (free, no computer)

GitHub (free account) has computers that can build Android apps. You upload the project once, tap one button and download the finished app. Nothing here costs money.

> The new Android code was compile-checked here but has **never been built or run on a real phone**. Expect that the first build may show an error. Copy the red error text from the build page and send it to Claude; it is normally a one-line fix.

## First build: a test app (no key needed)
1. On github.com (use the browser's "Desktop site"): create a free account. Turn on two-step login (Settings, Password and authentication).
2. **New repository**: name `mk-ops`, choose **Private**, tap Create.
3. **Add file, Upload files**: choose `MK-Electricals-Ops-source.zip` (the one from Claude; do not unzip it) and Commit.
4. **Add file, Create new file**. In the name box type exactly `.github/workflows/build.yml` (typing the slashes makes folders). Open `build-android.yml.txt` from the `docs` folder (or ask Claude to paste it), copy everything into the big box and Commit.
5. Open the **Actions** tab, tap **Build Android app**, then **Run workflow**. Wait about 10 minutes.
6. Open the finished run. At the bottom, under **Artifacts**, download `MK-Electricals-Ops-android`. Unzip it: inside `apk/debug` is the app.
7. Install it on **one test phone**. This test build uses a temporary key, so it cannot install over your current app: uninstall the old one first on that phone (your data is online; photos taken on that phone stay only on it).
8. Test: sign in, check in, then press Home and lock the screen: a notification "Location sharing is ON" should stay on screen; the owner's map keeps updating. Make a bill and tap PDF: your WhatsApp/share list should open with the PDF file.

## Final build: signed with your key (installs over your current app)
Only do this after the test build works.
1. In the same private repository: **Add file, Upload files**, upload `mk-new-release.p12` (your key) to the main folder.
2. **Settings, Secrets and variables, Actions, New repository secret**: name `KEYSTORE_PASSWORD`, value = your key password.
3. Run the workflow again. The artifact now has `apk/release/...apk` (install over the old app, data is kept) and `bundle/release/...aab` (this is the file for Google Play).
4. Afterwards delete `mk-new-release.p12` from the repository and change nothing else. Never make the repository public while the key is in it.

## If something fails
Open the failed run, open the red step, copy the last ~30 lines and send them to Claude.
