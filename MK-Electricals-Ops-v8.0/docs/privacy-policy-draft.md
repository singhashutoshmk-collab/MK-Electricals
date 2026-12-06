# Privacy Policy — M.K. Electricals Ops

**Effective Date:** December 3, 2026  
**App:** M.K. Electricals Ops (`com.mkelectricals.ops`)  
**Developer / Company:** M.K. Electricals, Office No. 2, Dattakrupa Building, 20/2 Kashinath Patil Nagar, Dhankwadi, Pune 411043, Maharashtra, India  
**Contact & Data Requests:** mukesh@mkelectricals.in | +91 9822535401 / +91 7028505801

M.K. Electricals Ops is an internal workforce, site-operations, and GST accounting application built exclusively for M.K. Electricals and its authorised personnel. It is not intended for the general public.

## 1. Data We Collect & Why
- **Staff Account & Identity Details:** Name, Employee ID, designation/role, phone number, blood group, emergency contact, joining date, and optional profile photo (used for attendance records and the digital Staff Gate Pass ID card).
- **Location & Shift Tracking (Foreground Service):** Precise GPS location is collected when an employee checks in or out at a work site, and periodically while an active shift is in progress via an Android foreground location service (indicated at all times by a visible persistent notification with a Stop option). Location tracking stops automatically when the employee checks out or taps Stop. Location is **never** collected when off duty or signed out.
- **Operational Work Records:** Site locations, assigned tasks, checklists, room-by-room BOQ site surveys, materials issued/returned, tools held, approvals, and in-app notifications.
- **Business & Financial Records (Owner Only):** Client/party details, GSTINs, quotations, GST tax invoices, purchase orders, credit notes, payment receipts, expenses, ledgers, and rate cards. Staff accounts cannot view or access owner financial records.
- **Camera & Photos:** Used only when a user explicitly uploads/crops a staff or site photo, or scans a Staff Gate Pass QR code for anti-scam verification. No background camera recording occurs.

We display **no advertisements**, perform **no ad tracking**, and **never sell or rent** user data to third parties.

## 2. How Data Is Stored & Secured
- Data is stored locally on the device and synced over HTTPS (TLS encryption in transit) to M.K. Electricals' private Google Firebase Realtime Database.
- Passwords are salted and hashed with SHA-256 locally and are never stored in plain text or uploaded to the shared operational database.
- Generated PDFs (Tax Invoices, Quotations, Ledgers, Rate Lists, BOQ Surveys, ID Cards) are created locally on the device and shared only when the user taps Share/Export (or optionally backed up to the owner's private Google Drive).
- Role-based Firebase Security Rules restrict financial records (`/o`) and live crew locations (`/pos`) strictly to the verified owner account, and block removed or unauthorised accounts.

## 3. Permissions Used
- **Location (`ACCESS_FINE_LOCATION`, `ACCESS_COARSE_LOCATION`, `FOREGROUND_SERVICE_LOCATION`):** Geofenced site check-in and live shift location visible to the site owner during active duty only.
- **Camera (`CAMERA`):** Scanning Staff Gate Pass QR codes and capturing optional site/staff photos.
- **Notifications (`POST_NOTIFICATIONS`):** Task assignments, approvals, team alerts, and the active-shift tracking indicator.
- **Internet (`INTERNET`):** Syncing operational records, map tiles, and optional GSTIN/Drive actions.

## 4. Data Retention & Account Deletion
- Operational data is retained while an employee works with M.K. Electricals and as required for Indian GST, payroll, and statutory accounting compliance.
- The owner can immediately revoke a staff member's access inside the app (`Staff → Delete`), which disables their login and removes them from active Firebase members.
- **Request Account or Data Deletion:** Any employee or user may request deletion of their account and personal data by emailing **mukesh@mkelectricals.in** (subject: `Account Deletion Request — M.K. Electricals Ops`) or calling **+91 9822535401**. Verified requests are processed within **30 days** (excluding statutory tax/payroll records required by Indian law).

## 5. Children's Privacy
This application is strictly for adult employees and business owners (18+) and is not directed at children.

## 6. Changes to This Policy
Updates to this policy will be posted at this URL with a revised Effective Date.
