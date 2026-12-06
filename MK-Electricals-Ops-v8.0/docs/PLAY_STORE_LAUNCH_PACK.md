# Google Play Launch Pack — M.K. Electricals Ops (v6.0 · versionCode 40)

## 1. Play Store Listing Copy
- **App Name:** M.K. Electricals Ops
- **Package ID:** `com.mkelectricals.ops`
- **Short Description (<=80 chars):**
  `Site attendance, live crew map, BOQ surveys & GST billing for M.K. Electricals.`
- **Full Description:**
  Internal workforce and operations management app for M.K. Electricals (Pune). Authorised staff can check in at assigned sites with GPS geofencing or indoor site codes, track daily tasks and checklists, complete room-by-room electrical BOQ surveys, manage tools/materials, and display a cryptographically verified digital Staff Gate Pass ID. Authorised owners can monitor live on-duty locations, manage staff and approvals, verify GSTINs, generate GST Tax Invoices, Quotations, Purchase Orders, Credit Notes, Party Ledgers, and 73-item Client Rate List PDFs.
- **Support Email:** `mukesh@mkelectricals.in`
- **Privacy Policy URL (upload `docs/privacy-policy.html` first):** `https://mkelectricals.in/privacy.html`

## 2. Google Play Data Safety Form — Exact Answers
- **Does your app collect or share any required user data types?** `Yes`
- **Is all user data encrypted in transit?** `Yes` (HTTPS / TLS to Firebase)
- **Do you provide a way for users to request that their data is deleted?** `Yes` (via `https://mkelectricals.in/privacy.html` / `mukesh@mkelectricals.in`)
- **Data Types Collected (Not Shared with third parties, App Functionality only):**
  1. **Personal info → Name, Phone number, User IDs:** Collected for Account Management & App Functionality.
  2. **Location → Precise location, Approximate location:** Collected for App Functionality (geofenced shift attendance & live on-duty site map).
  3. **Photos and videos → Photos:** Optional, collected for App Functionality (staff ID photo & site task updates).

## 3. Foreground Service Location Declaration (`FOREGROUND_SERVICE_LOCATION`)
- **Use case:** Workforce / field-service attendance and on-duty site visibility for electrical technicians during active work shifts.
- **30-second Demo Video Steps to Record on Your Phone:**
  1. Sign in as a Staff account → open **Attendance** → tap **Check in**.
  2. Pull down the Android notification shade to clearly show the persistent **"Sharing shift location"** foreground notification with the **Stop** button.
  3. Show the Owner's **Live Map** displaying the active on-duty pin.
  4. Return to Staff → tap **Check out** (or **Stop** on the notification) and show the persistent notification disappearing immediately.

## 4. Building the Play-Ready Signed `.aab` via GitHub Actions (Zero PC Needed)
1. In your GitHub repo (`Aashutosh3006`), go to **Settings → Secrets and variables → Actions** and add:
   - `KEYSTORE_PASSWORD` = your `mk-new-release.p12` password
   - `KEYSTORE_BASE64` = base64 of `mk-new-release.p12` (or keep `mk-new-release.p12` in a private repo)
2. Go to **Actions → Build Android App (Signed APK + Play AAB) → Run workflow**.
3. Download the `MK-Electricals-Ops-v6.0-android` artifact containing both `app-release.apk` and `app-release.aab` (upload `app-release.aab` to Google Play Console!).

## 5. Section 12 — Final Go / No-Go Sign-Off Sheet
- **Build version tested:** `v6.0 (versionCode 40)` · Package `com.mkelectricals.ops`
- **Automated Test Suite:** `316 passed, 0 failed` across 13 suites
- **Devices & Android versions tested:** ______________________________
- **Firebase Production Rules Deployed (`firebase/realtime-database-rules.json.txt`):** [ ] Yes
- **Signing Key Backed Up Offline (`mk-new-release.p12`, alias `mk`):** [ ] Yes
- **Accountant / CA Approved 5 Sample GST PDFs:** [ ] Yes (Signed: ____________)
- **Play Privacy Policy & Data Safety Submitted:** [ ] Yes
- **Final Owner Approval (Mukesh):** [ ] GO   [ ] NO-GO   Date: ____________
