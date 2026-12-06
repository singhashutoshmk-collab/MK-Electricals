# M.K. Electricals Ops — project source

Android app for M.K. Electricals (package `com.mkelectricals.ops`, current version **3.1**, versionCode 13).
It is a small native Android shell that shows a web app (HTML/CSS/JavaScript) inside a WebView.
**Almost all of the work lives in `app/assets/app.js`.**

## What is in this folder

| Folder | What it is |
|---|---|
| `app/` | The unpacked APK. `assets/` is the web app you edit (`index.html`, `app.js`, `app.css`, logo, fonts, QR code library). `AndroidManifest.xml`, `classes.dex`, `resources.arsc`, `res/` are the compiled Android parts. |
| `android/` | **New Android shell** (Java): foreground location service with a real notification, real pop-up alerts, PDF files to the share sheet, Android 16 target, builds an .apk and a Play-ready .aab. Compile-checked but not yet built or run on a phone - see `docs/BUILD_ON_GITHUB.md`. |
| `.github/` | GitHub workflow that builds `android/` in the cloud. |
| `tools/` | `build_apk.py` (pack + sign), `set_version.py` (bump the version), `make_sample_pdf.js` (recreate the sample bill PDF), `screenshots.py` (phone-sized screenshots of the real app in Chromium), `check_android_java.sh` (compiles the Android Java against stand-ins; no SDK needed), `axml.py` (helper that reads the compiled manifest). |
| `tests/` | 221 automated checks (+ a real-browser smoke test) that run the real `app.js` against a **simulated Firebase server** (no phone, no internet needed). |
| `docs/` | `PLAY_STORE_PLAN.md` (what Google Play needs and a timeline), `NATIVE_SHELL_BRIEF.md` (brief for an Android developer), `privacy-policy-draft.md`, `STORE_LISTING_DRAFT.md`. |
| `firebase/` | The security rules to paste into Firebase (database; storage only if you ever use the Firebase Storage fallback). |
| `apps-script/` | `Code.gs` — the Google script that saves shared PDFs into your Google Drive (see "PDF sharing" below). |

## Not included — please read

* **The native Java/Kotlin source.** The original app only ever existed here as a compiled `classes.dex`, so there is no source for the Android shell. It does these things: loads `file:///android_asset/index.html` in a WebView, asks for location permission, and exposes **one** function to the web app: `Android.share(title, text)` (shares *text* only). It cannot save or share *files*, show a PDF, or print. Anything needing that (saving PDFs on the phone, background tracking, push notifications) needs a real Android Studio project; a developer can recreate the shell in about a day.
* **The signing key.** Keep `mk-new-release.p12` (alias `mk`) **and its password** somewhere safe (email to yourself, password manager). Without them nobody can publish updates that install over the current app. The original key's password was never available, which is why the app was re-signed with this one.

## Everyday workflow

1. Edit files in `app/assets/` (usually `app.js`).
2. Run the tests: `cd tests && for t in test_*.js; do node $t; done`
3. Raise the version: `python3 tools/set_version.py --code 8 --name 2.6` (name must keep the same length; code must go up or Android won't treat it as an update).
4. Build and sign: `MK_KS_PASS=yourpassword python3 tools/build_apk.py --out MK-Electricals-Ops-v2.6.apk --keystore /path/to/mk-new-release.p12`
5. Install the APK on a phone (allow "install from this source").

Needs: Node 18+, Python 3 with `pip install cryptography`, and for the bills test `pdftotext`, `pdfinfo` and `qpdf` (poppler-utils, qpdf). The build uses a v1 signature, which is right for this app (targetSdk 29). Raising targetSdk would need v2 signing and a native rebuild.

## Firebase (project `mk-electricals-management`)

* Realtime Database (Singapore): `https://mk-electricals-management-default-rtdb.asia-southeast1.firebasedatabase.app`
* Sign-in: Email/Password. Staff IDs become emails like `mk010@mkops.app` (fake domain, nobody receives mail).
* **App Check must stay "Unenforced"** for Realtime Database and Authentication (the app cannot produce App Check tokens).
* Rules: paste `firebase/realtime-database-rules.json.txt` (Realtime Database → Rules) and `firebase/storage-rules.txt` (Storage → Rules).
* PDFs are shared through **Google Drive** (see "PDF sharing"). Firebase Storage is only an optional fallback used when no Drive address is set; it needs the paid Blaze plan, so you do not need it. The bucket name is the constant `BUCKET` in `app.js` (currently `mk-electricals-management.firebasestorage.app`; change it if the Storage page shows a different one).
* Config constants (`CFG`, API key etc.) are in the `cloud` section of `app.js`. The web API key is not a secret.

### Data layout
* `meta/ownerUid` — the owner's account (claimed once, by whoever taps "Go online" first).
* `members/<uid>` = true — who is allowed in. Deleting staff removes this entry, which is what actually cuts their access.
* `d/<collection>/<id>` — shared data: users, sites, att, tasks, mats, tools, surveys, disp, appr, notifs.
* `o/<collection>/<id>` — **owner-only**: bills, rates (money).
* `pos/<uid>` — live position of staff on shift (owner can read all, staff only write their own).
* Passwords and photos are never uploaded. Photos stay on the phone that took them.

### How sync works (in `app.js`, function `syncNow`)
Every 15 s (and ~1.5 s after any save) each phone compares its records with a snapshot of the last sync and with the server: new/changed records are pushed, remote changes pulled, deletions propagated. A record changed on both sides keeps the local version. Positions are separate (`pushPos`, `pullPos`).

## Code map of `app/assets/app.js`

| Line | Section |
|---|---|
| 3 | utils |
| 18 | icons |
| 22 | password hashing (salted, iterated SHA-256) |
| 42 | data layer (single place to swap for a server later) |
| 61 | ui state |
| 73 | layout helpers |
| 87 | router |
| 103 | views |
| 307 | actions |
| 412 | cloud: Firebase web API (sign-in + realtime database) |
| 506 | map: real slippy map (OpenStreetMap street / Esri satellite tiles) |
| 568 | bills: money maths + PDF writer (no libraries) |
| 618 | bills UI: bills, rate card, PDF share |
| 673 | staff: edit / delete |
| 679 | events |
| 685 | boot |

BOQ rooms keep the six point counters in `c` and any number of other items in `x` (`[{n,q,u}]`). Bills never print lines with quantity 0 (`printable()`). A bill has an optional discount (`disc` + `dtype` `pct`|`amt`, taken off before GST), an advance (`adv`) and payments received (`pay: [{id,no:'R-0001',date,amt,mode,ref}]`); `billCalc()` returns total, discount, net, gst, grand, received and balance; `pdfReceipt()` makes the receipt. Screens are functions on `V` (`V.home`, `V.bills`, …), button/input actions are functions on `A` and are wired with `data-a="name"` attributes in the HTML. State: `DB` (saved to the phone), `S` (screen state).

## PDF documents

All PDFs come from one small writer in `app.js` (section "bills: money maths + PDF writer"): `pdfMake(label, build)` draws the company header on page 1, a compact header on later pages, a footer with page numbers, and gives the builder `c.table(...)`, `c.T` (text), `c.F`/`c.R` (boxes), `c.IMG` (JPEG photos). Documents built on it: `pdfBill`, `pdfSurvey` (BOQ), `pdfReport` (attendance), `pdfIdCard` (photo + QR as vector squares). Standard Helvetica/Times fonts only, so just Latin text; the rupee sign is drawn as a shape. Change company details in the `CO` constant. `tools/make_sample_pdf.js` recreates the sample bill.

Sharing a PDF = `sharePdf()` sends it to the Google script and shares the Drive link as text through the Android share sheet.

## PDF sharing through Google Drive (free, no card)

1. On the account whose Drive should hold the PDFs, open script.google.com (on a phone: browser menu → Desktop site) → New project → replace the code with `apps-script/Code.gs` → Save.
2. Deploy → New deployment → type **Web app** → Execute as **Me** → Who has access **Anyone** → Deploy → authorize (Google warns the app is unverified: Advanced → Go to project → Allow).
3. Copy the web app address (ends in `/exec`).
4. In the app (owner): Profile → PDF sharing → paste → Save & test. The address is stored in the shared data (`d/cfg/pdf`), so staff phones pick it up automatically.

The script saves into a Drive folder "MK Electricals PDFs" (anyone with the link can view) and only accepts people who are signed in to the app as the owner or an allowed staff member (it checks the Firebase sign-in token against the database). After editing `Code.gs` you must make a **new version** of the deployment. If your Firebase database address changes, update `DB_URL` at the top of `Code.gs`.

## Screen layout (v2.9)

Owner: five labelled tabs (Home, Tasks, Bills, Staff, More) from `navBar()`, which works out the active tab from the current screen. Home (`homeOwner`) = status strip + four big actions (`.act`) + "needs your attention" (only when something is waiting). `V.more` groups everything else under People / Work / Stock / Money with a one-line description each. Staff: four tabs (Home, My Tasks, Check in, Profile). Bill editor: labelled fields, collapsible sections (`secHtml`, state in `S.f.bopen`), delete moved away from the PDF button. Keep new screens to one main action and plain words.

## Tests (tests/)

| File | What it proves |
|---|---|
| `test_login_attendance.js` (21) | hashed passwords, lock-out, password change, verified / unverified / outside check-ins, double-tap protection |
| `test_cloud_sync.js` (33) | go online, staff accounts, sign-in on a second phone, shared data, live position, server time, deletes, offline login, strangers locked out |
| `test_map.js` (24) | map maths, pan / pinch zoom, street ↔ satellite, pins, tap-to-drop site pin, offline message |
| `test_bills_staff.js` (29) | staff edit / delete, bills from surveys, rate card, GST / advance / balance, PDF upload, your real bill → 4-page PDF with the right totals, owner-only money |
| `browser_smoke.py` | opens all 37 screens (owner and staff) in a real phone-sized Chromium, clicks through the tabs and the bill editor, fails on any JavaScript error (needs `pip install playwright && playwright install chromium`) |
| `test_discount_receipts.js` (30) | discount (percent / amount, capped), GST after discount, payments received, receipts R-0001…, amount in words, receipt and bill PDFs, old bills unchanged |
| `test_ratecard_native.js` (17) | rate card PDF, demo-data option gone, hand-over of tracking / alerts / PDF sharing to the Android shell |
| `test_tasks_boq.js` (23) | task open / edit / reassign / delete (with notifications and approvals), BOQ rooms with any number of extra items, extra items in the BOQ PDF and in "Make bill", quantity-0 lines never printed |
| `test_drive_sharing.js` (27) | Google Drive sharing: setup screen, saved in the right folder, staff can use it, and the script refuses strangers, forged / expired sign-ins, deleted staff, non-PDF and oversized files (runs the real `Code.gs` against a simulated Google) |
| `test_pdf_exports.js` (16) | BOQ survey, attendance report (multi-page), ID card (photo + QR) PDFs; credentials stay text; storage folder rules |

`tests/net.js` is the simulated Firebase (sign-in, database with the same security rules, storage). The tests cannot prove behaviour against your real Firebase project — always do a quick real-phone check after a change to sync or PDFs.

## Known limits / ideas for next steps
* Staff login details (temporary passwords) are shared as **text on purpose**: a PDF would have to be uploaded to cloud storage, which would keep passwords online.
* Owner password reset for staff is impossible without a server (Firebase only lets users change their own password). Workaround: delete + create a new ID.
* Live tracking works only while the app is open (native shell limitation).
* Map tiles come from OpenStreetMap (street) and Esri (satellite): fine for light, internal use; heavy use needs a paid tile provider.
* The PDF header spells "ELECTRICALS CONTRACTER" exactly as on the original bill; edit `CO` in the bills section to change it.
* Fonts in PDFs are the standard Helvetica/Times set, so only Latin text prints (₹ is drawn by hand). Hindi/Marathi text would need an embedded font.
