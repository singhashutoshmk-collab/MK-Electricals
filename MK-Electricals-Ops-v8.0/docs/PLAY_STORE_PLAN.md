# Putting MK Electricals Ops on Google Play

Checked against Google's published rules in November 2026. Rules change; re-check the links at the end before you start.

## Short answer
Not possible with the current APK. Realistic launch: **about 5-7 weeks after a developer starts** (so roughly early-to-mid January 2027 if started now). You do **not** need Play to use the app: staff can keep installing the signed APK.

## Update (v3.1)
A starter Android shell targeting API 36 now exists in `android/` and a cloud build in `.github/` produces both an .apk and the Play-ready .aab, so the biggest blocker is smaller: the shell still needs to be built, tested on real phones and fixed. Because it uses a **foreground service for location**, Play Console will also ask you to **declare the foreground service type (location)** with a short explanation and demo video, and the Data safety form must list location as collected.

## What blocks it today
1. **Target Android version.** Since 31 August 2026 new apps and updates must target Android 16 (API 36). This app targets API 29. The Android "shell" (the part that shows the web app) only exists compiled, so it has to be **recreated as a small Android Studio project** targeting API 36. The web app inside (`app/assets`) is reused unchanged. Work: about 2-5 days for a developer.
2. **App Bundle.** Play takes an Android App Bundle (.aab), built from that project in Android Studio. The signed APK made by `tools/build_apk.py` is for sideloading only.
3. **Developer account.** One-time fee of US$25 and identity verification. A **personal** account created after 13 Nov 2023 must first run a **closed test with at least 12 testers opted in continuously for 14 days** before it can apply for production (testers must be real people who install and use the app; open and internal tests do not count). An **organization** account avoids this rule but needs a D-U-N-S number (can take weeks). Most small firms use the personal route with staff, family and friends as the 12 testers.
4. **Store paperwork** (a day of work): privacy policy web page, Data safety form, content rating questionnaire, app icon 512x512, feature graphic 1024x500, 2-8 phone screenshots, short and full description.

## Timeline (start = day 1)
| When | What |
|---|---|
| Week 1 | Create the Play Console account (verification takes a few days). Developer rebuilds the shell for API 36. Publish the privacy policy page. |
| Week 2 | Upload the first build to a **closed test**, add 12+ testers by email (a Google Group is easiest). Google reviews the first build (a few days). Testers install and really use it. |
| Weeks 3-4 | The 14 continuous days run. Fix anything testers report. If testers drop out the clock can restart, so recruit 15-20. |
| Week 5 | Apply for production access (a short questionnaire), then Google's review (usually a few days, sometimes longer). |
| Week 5-7 | Live on Google Play. |

## Important details
* **Keep the same signing key.** When creating the first release, import the existing key (`mk-new-release.p12`, alias `mk`) into **Play App Signing**, or use it as the upload key with Google's instructions. Then people who already installed the APK can be updated from Play. If you start with a different key, they would have to uninstall first.
* **Package name** stays `com.mkelectricals.ops`; the version code must be higher than the last APK (currently 12).
* **Location:** the app only uses location while it is open (check-in and live tracking during a shift). Do not add background location until the Play declaration process is understood; it needs extra review.
* **Account deletion policy:** Play expects apps with accounts to explain how people can ask for their account and data to be deleted (in the app and on a web page). The owner can already delete staff; write the process in the privacy policy and ask the developer to confirm what else Play wants.
* The web API key and Firebase settings in `app.js` stay as they are; they are not secrets.

## Costs
Play fee US$25 once. Developer time for the shell: a few days. Testers: free if you recruit your own people.

## Sources (re-check before starting)
* Target API level requirements: https://developer.android.com/google/play/requirements/target-sdk
* Testing requirements for new personal accounts: https://support.google.com/googleplay/android-developer/answer/14151465
