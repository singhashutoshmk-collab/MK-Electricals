# Changelog

## 7.1 (versionCode 47 · Windows & Ubuntu Desktop 7.1.0)
- **Ubuntu / Linux Desktop Support (`.deb` + `.AppImage`)**: Added full Linux desktop packaging in `desktop/package.json` and a 1-click GitHub Actions Ubuntu builder (`.github/workflows/build-ubuntu.yml`) producing both a native Ubuntu `.deb` installer and a portable `.AppImage` with real-time Firebase sync to your Android phones and Windows PCs.
- **TDS u/s 194C Deduction (1% / 2%)**: Added TDS selector on invoices, auto-deducting TDS from Party Receivable balance, posting TDS Credit to Party Ledger, and tracking **TDS Receivable (Form 26AS)** on the Balance Sheet.
- **Site-Wise Profit & Loss (`#/sitepl` — Cost Centres)**: Tracks exact Revenue, Direct Material Expenses, Technician Labour Cost (auto-calculated from site attendance), and Net Profit Margin % for each project site + CSV export.
- **GSTR-2A / 2B Auto-Reconciliation (`#/gstr2b`)**: Upload official GST Portal GSTR-2B `.json` or `.csv` to auto-match supplier ITC against your Purchase Books into **Matched**, **Mismatch**, **In 2B Only** (with 1-tap `+ Add` to Expenses), and **Missing in 2B / ITC Risk** (with 1-tap WhatsApp supplier nudge) + Reconciliation CSV export.

## 7.0 (versionCode 46 · Desktop 7.0.0)
- **100% Trademark-Clean Branding**: Removed all third-party software names across the entire Android & Windows Desktop codebase, menus, PDFs, and exports—using clean original **M.K. Electricals · Gateway of Accounts** branding.
- **Complete Double-Entry Financial Statements (`#/finreports`)**: Added live **Profit & Loss A/c**, **Balance Sheet**, **Trial Balance**, and **Stock Summary** with 1-tap CSV export.
- **Classic Function-Key Rail & Hotkeys**: Added a fixed desktop Right Function-Key Rail and authentic keyboard shortcuts (`F4` Day Book, `F5` Payment/Expense, `F6` Receipt, `F7` Vouchers, `F8` Sales Tax Invoice, `F9` PO, `Alt+F5` Debit Note, `Alt+F6` Credit Note, `Alt+F8` Challan, `Alt+G` Go To, plus single-key `B/L/O/G/K` navigation on Gateway of Accounts).
- **Desktop Power Utilities**: Added **Bulk Excel/CSV Import** (Rate Card & Parties), **Multi-Invoice Batch Print & Export**, and **Split-Screen Live Staff Map + Accounting**.

## 6.5 (versionCode 45)
- **MSEDCL Meter Permission Load Calculator + Load Sheet PDF (`More → Load, Meter & Inv → Meter Load`)**: Calculate total connected load (Watts & kW), apply residential/commercial Diversity Factor (70%–100%), auto-recommend **Sanctioned Load (kW)**, **1-Phase (230V) vs 3-Phase (415V)** connection, Main Service Cable, and Main MCB/RCCB sizing—plus export a 1-tap **MSEDCL Connected Load Sheet PDF** with signature lines.
- **Inverter / UPS Backup Load & Battery Sizing Calculator (`More → Load, Meter & Inv → Inverter Load`)**: Select backup appliances and target backup hours (2–8 hrs) to auto-recommend exact **Inverter Rating (VA / kVA)**, **Battery Bank (`12V/24V/48V/96V`, `150–220 Ah` × count)**, full & half-load runtime, dedicated inverter wire size, and 1-tap WhatsApp summary sharing.

## 6.4 (versionCode 44)
- **Strict TallyPrime Accounting Integrity Fix (Zero Double-Counting)**:
  - **Non-Posting Memorandum Vouchers**: **Proforma Invoices (`pi`)**, **Quotations (`qt`)**, **Delivery Challans (`dc`)**, **Purchase Orders (`po`)**, **Drafts**, and **Converted Quotes** are now strictly excluded from **Party Ledger**, **Party Balances**, **Receivables (To Collect)**, **Sales Turnover**, **Profit**, and **Ageing Reports**. Only legally posted **Tax Invoices**, **Debit Notes**, **Credit Notes**, and **Payments** affect balances.
  - **Credit Notes Properly Reduce Receivables & GSTR-1/3B**: Finalised Credit Notes now subtract accurately from Accounting Receivables (`To Collect`), Party Master balances, and GSTR-1/GSTR-3B Net GST totals (and Draft invoices are excluded from GSTR-1).
  - **Separate Number Series per Voucher + Converted Lock**: Quotations (`QT/...`), Proformas (`PI/...`), Challans (`DC/...`), Debit Notes (`DN/...`), Credit Notes (`CN/...`), and POs (`PO/...`) each get their own prefix so they never collide with Tax Invoice numbers (`MKE/...`). Converting a Proforma/Quotation marks it `Converted → MKE/...` and prevents accidental double conversion.

## 6.3 (versionCode 43)
- **Tax-Invoice-Style Formal Quotation PDF & 1-Tap Approve → Tax Invoice**: Quotations (`qt`) now export in the full formal boxed GST Tax Invoice layout (titled `QUOTATION` with Quote No., Party GSTIN, HSN/SAC, CGST/SGST/IGST table, Amount in Words, Bank Details & UPI QR), and include a 1-tap **"Approved? Convert to GST Tax Invoice"** banner inside the editor.
- **Fixed Truncated Home Header (`M.K. ELECTRIC...`)**: Refined Home hero spacing and compact icon buttons so **`M.K. ELECTRICALS`** always displays in full with zero truncation.
- **Cleaner Profile & All 7 Voucher Tabs in Editor**: Combined manual JSON Backup & Restore into a single clean row under Auto Cloud Backup (Drive), made the Bill Editor voucher tabs horizontally scrollable across all 7 TallyPrime voucher types, and shortened the item search placeholder so it never clips.

## 6.2 (versionCode 42)
- **Official M.K. Electricals Logo (App Icon + In-App)**: Cleaned the official maroon & steel-grey MK Electricals logo to pure transparency, generated crisp white rounded-square Android launcher icons across all 5 densities (`mdpi`–`xxxhdpi`), and placed it cleanly on Splash, Login, Home headers, and the Staff ID Card.
- **Full TallyPrime Billing & Accounting Suite**:
  - **7 Complete Voucher Types**: GST Tax Invoice, Proforma Invoice, Quotation, Delivery Challan, Purchase Order, Credit Note, and Debit Note.
  - **TallyPrime Statutory & Tax Engine**: Added E-Way Bill No., Vehicle/LR No., Credit Days/Terms, Freight/Packing charges, Reverse Charge (RCM), Tax-Inclusive rate toggle, and Voucher Narration (printed on PDFs & Day Book).
  - **Tally Day Book (`#/daybook`)**: Chronological register of every voucher, receipt, and purchase expense with Today/Month/All filters & CSV export.
  - **Bills Receivable & Ageing Analysis (`#/outstanding`)**: 0–30 / 31–60 / 61–90 / 90+ days overdue ageing buckets with 1-tap WhatsApp Payment Reminders.
  - **GSTR-1, HSN/SAC Summary & GSTR-3B Net Tax Payable**: Output GST minus Input Tax Credit (ITC) = Net Cash GST Payable.

## 6.1 (versionCode 41)
- **Smart Material Autocomplete & Quick-Pick (`Request / Issue Material` & `Send Material to Site`)**: Added 1-tap common electrical material chips and 2-letter live autocomplete (auto-filling units like `pcs`, `coil`, `box`, `kg`) plus a **Materials to Dispatch** field on Send Material to Site.
- **Worker Daily Hazri, Kharchi (Advance) Payroll & Salary Slip PDF (`More → Payroll & Hazri`)**: Auto-calculates monthly days & hours from real Attendance logs, lets the Owner set daily wages, log cash advances (`Kharchi`), and export branded **Monthly Salary Slip PDFs**.
- **1-Tap WhatsApp Payment Reminder with UPI Link**: Added a **Remind** button inside **Party Ledger** whenever a client has a due balance, sending a polite pre-filled reminder with exact due balance, SBI bank details, and clickable UPI link.
- **Video Audit Polish Fixes**: Switched Employee Attendance map to clean Esri tiles by default, fixed single-line Distance/Radius display, widened Invoice No. field so full numbers (`MKE/2026-27/003`) never clip, added confirmation before converting a finalised Tax Invoice to a Credit Note, and aligned sticky headers edge-to-edge.

## 6.0 (versionCode 40)
- **Full-Screen Live Map & Draggable Team Sheet**: Edge-to-edge Live Map with frosted-glass floating header & filter chips, smooth `flyTo()` camera glides, natural flick momentum/inertia, smooth 5s GPS marker glide, non-overlapping compact site pins, and an expandable Uber-style bottom staff sheet.
- **Crisp Dark Status Bar Icons (Whole App)**: Enabled Android `APPEARANCE_LIGHT_STATUS_BARS` & `APPEARANCE_LIGHT_NAVIGATION_BARS` in `MainActivity.java` so the phone clock, Wi-Fi, and battery icons are crisp and readable across every light screen.
- **App-Wide Flagship Visual Polish**: Added sticky frosted top headers, floating glass bottom nav bar, slim top pill toasts (Dynamic-Island style), color-coded Home action tiles (Blue/Emerald/Amber/Indigo), Deep Navy executive owner banners on More & Profile, live category counts on Room Survey tabs, and priority left-accent strips on Tasks.

## 5.9 (versionCode 38)
- **Modern Google/Uber-Style Live Map Redesign**: Switched Live Map to crisp **CartoDB Voyager (`@2x` retina)** clean tiles by default with a floating frosted-glass **Clean / Dark / Satellite** switcher, sleek translucent Royal Blue geofence rings, compact white non-overlapping site chips, pulsing Emerald Green live staff avatars, a taller map viewport, and a clean non-truncated **Live Map** header.
- **Fixed Camera Permission for QR Scanner (`Verify Staff ID`)**: Added `android.permission.CAMERA` to `AndroidManifest.xml` and `WebChromeClient.onPermissionRequest` + runtime camera permission handling in `MainActivity.java` so **Scan QR** opens the phone camera cleanly inside the APK.

## 5.8 (versionCode 37)
- **Press-and-Hold Fast Repeat on `+`/`−` Steppers + Tap Number Direct Entry**: Disabled Android's long-press text selection popup (`Copy / Share / Select all`) on all BOQ stepper buttons and added smooth press-and-hold auto-repeat (repeats every 80ms and accelerates to `+5`/`−5` per tick when held). You can also tap the number between `−` and `+` to type any exact quantity directly.
- **Fixed Tools & Load Calculator Icons**: Replaced the malformed `tool` SVG path with a crisp wrench icon and added a dedicated lightning-bolt (`zap`) icon for **Load & Wire Calc** in **More → Quick Tools**.

## 5.7 (versionCode 36)
- **New Modern App Launcher Icon**: Replaced the legacy maroon launcher icon across all 5 Android densities (`mdpi`–`xxxhdpi`) with a crisp Deep Navy & Royal Blue rounded-square **`MK`** icon with golden-amber accent.
- **Upgraded Task Assign & Tasks Hub**: Added 6 one-tap Electrical Work Templates (Wall Chasing, Wire Pulling, DB Dressing, Switch/Fitting Fixing, Earthing & Testing, Fault Troubleshooting), 4-level Priority (`Low`, `Medium`, `High`, `Urgent`), Quick Due-Date presets (`Today 6 PM`, `Tomorrow`, `+3 Days`), interactive step-by-step **Site Checklists** with live progress bars, Task Search & Overdue badges, and 1-tap **WhatsApp Task Dispatch**.
- **Audit Bug Fixes**: Fixed the duplicate `A.mq` handler conflict that broke **Materials Search** when More Quick Search was added (renamed More Quick Search to `A.moreQ`), and cleaned up remaining dark-theme border styles on Profile & Issue Tool screens.

## 5.6 (versionCode 35)
- **1-Tap "Share APK with Team" under Profile**: Added native `Android.shareOwnApk()` in `MainActivity.java` (with `FileProvider` `apk/` cache path) and a **Share APK with Team** row in **Profile** so you can send your installed, signed `MK-Electricals-Ops-v5.6.apk` straight to employees on WhatsApp—no terminal commands or folder hunting required.
- **Full Codebase Audit**: Verified zero missing action handlers, zero broken routes, clean `FileProvider` permissions, and all 308 automated tests passing.

## 5.5 (versionCode 34)
- **Professional Balanced Terms & Conditions (NOTE) on Client Rate List PDF**: Upgraded the 8 basic notes into 12 clear, fair, industry-standard electrical contracting clauses protecting both the client (genuine ISI brands, 12-month workmanship warranty, joint measurement, testing before final payment, prior approval for extras, IS 732 safety) and M.K. Electricals (15 Rft cap, >10% copper escalation clause, 50/40/10 milestones with 7-day settlement, GST extra, civil/scaffolding exclusions, site access & lockable storage).
- **Clean Multi-Line Wrapping, Dual Signature Block & Editable Terms**: Added automatic multi-line wrapping and pagination for the Terms & Conditions section, a **Client Acceptance & Authorised Signatory** block at the bottom of the PDF, and an editable Terms box inside **Edit Rate List & Terms**.

## 5.4 (versionCode 33)
- **Clean Typography (No Invented Logo)**: Removed the custom-drawn SVG monogram so the app uses clean, bold `M.K. ELECTRICALS` executive typography everywhere.
- **ID Card Photo Fix, Interactive Photo Cropper & Cleaner Layout**: Fixed the staff photo container (`overflow: hidden`) so portrait photos never overlap anything, removed the "Assigned Site" strip from the ID card, and added a built-in **Interactive Photo Cropper** (drag to pan, zoom slider, rotate 90°) available on upload, Edit Employee, and directly on the ID Card.
- **Anti-Scam Cryptographic QR Code & Live ID Verifier (`#/verify`)**: Replaced plain-text QR data with a tamper-proof cryptographically signed verification URL (`MKV-XXXX-XXXX` seal) and built a live **Verify Staff ID** scanner & checker that detects valid active staff vs. forged or revoked IDs with instant animated feedback.
- **Fascinating Interactive Polish**: Added Apple-Wallet 3D tilt + animated holographic security ribbon on the 3D Flip ID Card, a live animated SVG Load Capacity Gauge in the Load & Wire Calculator, and celebration spark bursts on verification.

## 5.3 (versionCode 32)
- **Crisp Vector MK Monogram**: Replaced the washed-out raster `logo.png` across Splash, Login, Home, and ID Card with a razor-sharp inline vector **MK** emblem.
- **Corporate 3D Flip Staff Gate Pass & Dual-Side ID PDF**: Redesigned the Staff ID Card into a real corporate lanyard Gate Pass with interactive 3D front/back flip, verified checkmark, live pulsing `ON DUTY` badge, QR code, and a CR80 Front + Back printable PDF.
- **Merged BOQ Points (Nos) Table**: Merged the 6 core points directly into the unified **Points & Fittings (Nos)** stepper list (with live search filter) and unified `TABLE 1 — POINTS & FITTINGS (NOS)` in the BOQ PDF alongside Wire & Cable Running, MCB/DB/Mainline, and Summary of All Tables.
- **Upgraded More Command Center, Load Calculator & Smooth Animations**: Added instant global Quick Search across Sites/Parties/Bills/Rates, a 2×2 Quick Tools grid, an offline **Electrical Load, Wire Size & MCB Calculator** (`1-Phase 230V` & `3-Phase 415V`), and smooth micro-animations (staggered card entrances, tactile press spring, stepper number pop, shimmer sweep).

## 5.2 (versionCode 31)
- **Editable 73-Item Client Rate List PDF**: Added the complete 73-item commercial/office electrical rate list (`Office Shivajinagar Rate list.pdf` format) with `TO,`, `DATE:`, GSTIN, `PTO..`, and all 8 standard `NOTE` lines. Just enter Client Name, Address, and Date (or tap **Edit Rates** to tweak any item) and export the 2-page PDF from **Rate Card** or **Accounting → More Vouchers**.
- **Categorised BOQ Room Survey & 3-Table PDF**: Replaced the 6-point limit with 3 tabs in Room Survey — **Points (Nos)** (`+/-` steppers for all `Nos` items from your Rate Card), **Wire & Cable** (running Rft/Mtr inputs), and **MCB / DB** (`+/-` steppers for MCBs, DBs & mainline installations). Site Survey PDF now prints separate tables for Points & Fittings, Wire & Cable Running, and MCBs/DBs/Mainline, followed by a **Summary of All Tables**.
- **Dropdown Visual Fix**: Fixed the repeating chevron wallpaper bug (`vvvvvv`) on all `<select>` dropdowns across Site Survey, Room Survey, Rate Card, and Billing.

## 5.1 (versionCode 30)
- **Zero-Truncation Multi-Line PDF Engine**: Upgraded `pdfMake` table rendering to auto-wrap long particulars, voucher numbers, room names, and addresses across multiple lines with shaded headers and zebra striping—eliminating `..` text cut-offs across every PDF in the app, and fixed the company header spelling (`ELECTRICAL CONTRACTORS`).
- **Distinct Industry-Standard PDF Designs**:
  - **Party Ledger Statement (`pdfLedger`)**: Rebuilt to TallyPrime / Zoho Books Statement of Account standard with a Navy executive header, 2-column Party & Account Summary box, 7 full-width wrapped columns (`Date | Vch Type | Vch No. | Particulars | Debit ₹ | Credit ₹ | Balance`), Total row, Closing Balance in Words, and E. & O.E. / Authorised Signatory.
  - **Official Payment Receipt (`pdfReceipt`)**: Distinct Emerald receipt voucher header strip.
  - **Tax Invoice / PO / Credit Note (`pdfGstInvoice`)**: Formal Indian GST bordered layout with HSN/SAC, S.GST/C.GST/I.GST, Round Off, UPI QR, and SBI bank strip.

## 5.0 (versionCode 29)
- **Full-App Flagship Light Enterprise Redesign**: Unified the entire app (Home, Tasks, Attendance, Live Map, Staff, Sites, Materials, Tools, Digital ID Card, Reports, Modals, and Accounting) in the crisp, daylight-readable Royal Blue & Slate-White theme—while keeping M.K. Electricals' signature crimson accent on the laminated Digital Gate Pass ID card and danger/check-out actions, and matching the native Android launch background (`#F3F6FB`) for a seamless zero-flash startup.

## 4.6 (versionCode 28)
- **Dedicated FinTech Light Theme for Accounting & Billing**: Separated the entire Accounting & Billing workspace (`Accounting`, `Bill / Invoice Editor`, `GSTIN Verification`, `Parties & Ledger`, `Payments`, `Expenses & P&L`, `GSTR-1`, and `Inventory`) into a crisp, daylight-readable white & royal-blue FinTech theme (no maroon/dark-grey anywhere in billing), while keeping the dark maroon theme for Field Operations.
- **Fixed Official GSTN Captcha Loading & Layout**: Updated `MainActivity.java` to establish the `services.gst.gov.in/services/searchtp` session cookies before fetching the official CAPTCHA image, and gave the CAPTCHA image + 6-digit code input separate spacious rows so the input box never clips.

## 4.5 (versionCode 27)
- **100% Official Government GSTN Verification Built Into APK**: Replaced third-party Razorpay scraping with direct `services.gst.gov.in` official GSTN CAPTCHA + Taxpayer Details verification right inside `MainActivity.java`—100% free, unlimited forever, zero API keys, and returns the exact official **Business Trade Name** (e.g., `M.K. ELECTRICALS`), **Proprietor Legal Name**, **Full Registered Principal Place of Business Address**, **Status**, and **Registration Date**.
- **Completely Redesigned Privacy-Safe Owner Home Dashboard**: Removed all `₹ To collect` money figures from the Home screen (keeping finances private inside Accounting), replaced with a branded **M.K. Electricals** Operations Hero Card (On Site, Sites, Tasks, Approvals), a live **On Site Right Now** crew strip (tap any active worker to view on map), and a 1-tap **Send Team Alert** broadcast feature to push real notifications to all staff.
- **Permanent Automatic Keystore Signing**: `android/app/build.gradle` now automatically reads `$HOME/.mk-sign.properties`, so every future zip builds and installs signed with zero terminal commands.

## 4.4 (versionCode 26)
- **Evolved Mobile Billing & Estimation Layout**: Fixed the cramped `RATE ₹` box (where 4-digit rates like `1000` got cut off) by giving `Qty`, `Unit`, and `Rate ₹` their own spacious 3-column row and moving the live line calculation (`3 Nos × ₹ 1,000`) and bold **`₹ 3,000`** total onto a clean footer strip underneath; fixed top bar wrapping (`Quotation` / `Tax Invoice` on one crisp line).
- **Direct Built-In Trade Name GSTIN Lookup (No Apps Script / No API Key Needed)**: Added native `Android.lookupGstin()` directly inside `MainActivity.java` (zero CORS restrictions) so GSTIN verification fetches **Business Trade Name**, **Proprietor Legal Name**, **Status**, and **Address** directly inside the APK with zero setup.
- **Branded M.K. Electricals Home Dashboard**: Added the official **M.K. Electricals Logo** in the top header with a live Online/Synced indicator and a 2×2 **Business Pulse** grid (On site now, To collect ₹, Open tasks, To approve).
- **Long-Term Reliability**: Added automatic notification trimming (caps at 150) so `localStorage` and Firebase sync stay fast over years of daily use.

## 4.3 (versionCode 25)
- **Rebuilt Accounting Dashboard**: Replaced the stacked strips with a single executive **Financial Hero Card** (To Collect, Total Billed, Collected, Est. Profit + `+ Tax Invoice` & `More Vouchers` bottom sheet) and a clean **2×3 Accounting Hub Dock** (Party Ledger, Payments, Expenses, Verify GSTIN, GSTR-1, Inventory) above the searchable Invoices & Drafts list.
- **Fixed GSTIN Trade Name vs Proprietor Legal Name**: Replaced Razorpay-only lookup with a Trade-Name-first lookup in `apps-script/Code.gs` + Tally Solutions web link; for proprietorships (like M.K. Electricals), the app now shows **Business / Trade Name** as the invoice party name and keeps **Proprietor / Legal Name** separate so it never silently puts the owner's personal name on invoices.

## 4.2 (versionCode 24)
- **Zero-Compromise GST Billing**: Added per-item **HSN/SAC**, **GST %** (mix 5%, 12%, 18%, 28% items on one invoice), and **Item Discount ₹** controls directly on every voucher item card; added explicit **Round Off** line on Summary & Tax Invoice PDFs; added **Duplicate Invoice Number protection** to prevent accidental GSTR-1 collisions; and added a scannable **UPI Payment QR Code** directly on Tax Invoice PDFs whenever your UPI ID is set in Profile.

## 4.1 (versionCode 23)
- **Expenses, Purchase Bills, ITC & Profit & Loss (`Accounting → Expenses & P&L`)**: Log supplier purchases, labour, fuel, and office expenses with GST Input Tax Credit (ITC) to see live **Net Profit** and **Net GST Payable (Output GST − Input ITC)** (synced owner-only under `o/expenses`).
- **Indoor Site Code Check-In**: Every site now has a 6-digit **Site Code** (viewable & shareable under Edit Site) so staff inside concrete basements or high-rises with weak GPS can tap **Attendance → Site Code** for verified check-in.
- **Automatic Daily Google Drive Backup**: Automatically backs up your entire database JSON once per day to `MK Electricals Backups` in your Google Drive (plus 1-tap **Auto cloud backup (Drive)** in Profile).
- **Battery Saver Fix for Background GPS & Alerts**: Added native `Android.openBatterySettings()` + Profile shortcut so Xiaomi/Vivo/Oppo/OnePlus/Samsung phones don't kill background GPS or notification polling.
- **Mixed Item-Wise GST Rates & Round Off**: `billCalc()` and Tax Invoice PDFs now support optional per-item GST % (`it.gst`) and automatic rounding.
- **Offline Map Tile Caching**: Visited site map tiles are cached locally via Cache Storage so previously viewed sites still show map imagery offline.

## 4.0 (versionCode 22)
- **Tally Prime–Style Party Ledger (`Parties & Ledger → Tap Client`)**: Search any client by name or GSTIN and tap to open their complete date-wise Ledger Statement showing chronological **Debit (Invoices)** and **Credit (Payments, Advances & Credit Notes)** entries with live **Running Balance (Dr/Cr)**, filter tabs, 1-tap open invoice, and 1-tap **Ledger Statement PDF** + Text share.

## 3.9 (versionCode 21)
- **Fixed Immediate UI Refresh After Delete/Edit**: Fixed `go()` so deleting or editing a bill, task, or staff member from the current screen refreshes the list instantly without needing to navigate away and back.
- **Drafts Workflow & Full Invoice List**: Unfinished vouchers you leave open are automatically saved in the **Drafts** tab with a `Draft` badge until you tap **Save** or share PDF/text; added instant search and a clear count of all invoices & vouchers made till date on the Accounting screen.
- **Categorised Client Payments (`Payments Received`)**: Added a dedicated Payments screen in Accounting that groups all received payments and advances **by Client** and **by Mode** (`UPI`, `Bank`, `Cash`, `Cheque`, `Advance`) with 1-tap Receipt PDF generation.
- **Redesigned Bill / Voucher Items & Summary Layout**: Unified the Quick Add Item search bar and line items into one clean card (removing the duplicate `A) ITEMS` box and empty floating column headers), fixed the cut-off search input, fixed the wrapped `Room / Section` button, and added clean labeled `Qty / Unit / Rate ₹ / Amount` grids and unclipped Discount/Tax controls.

## 3.8 (versionCode 20)
- **Accounting Hub Redesign**: Renamed Home's "Make a Bill" tile and bottom tab to **Accounting** with a Vyapar/Tally-style dashboard (Total Billed & To Collect KPIs, 4-voucher quick grid for **Tax Invoice**, **Quotation**, **Purchase Order**, and **Credit Note**, filter chips, and horizontal tools strip for GSTIN Verify, Parties, Inventory & GSTR-1).
- **Purchase Orders & Credit Notes**: Full support for **Purchase Order (`PO/...`)** and **Credit Note (`CN/...` with Original Invoice Ref & Reason)** with matching bordered PDFs and 1-tap **Convert Quotation → Tax Invoice** and **Create Credit Note** from any invoice.
- **Clean Bill Editor & Quick Action Sheet**: Redesigned the bill editor into 4 clean, uncluttered cards (collapsing secondary GSTIN/Delivery/DC/PO fields into a tidy drawer with a summary preview) and replaced squashed stacked buttons in the swipe/hold Quick Action Sheet with spacious icon rows.

## 3.7 (versionCode 19)
- **Unlimited Free GSTIN Verification (No API Key / No 75-Call Limit)**: Added `action: 'gstin'` to `apps-script/Code.gs` so your existing free Google Apps Script fetches Legal Name, GSTIN Status, Constitution, and Taxpayer Type from Razorpay's public GST search with zero API key and no credit limit; also updated the fallback **Check live on Web** button to open that exact GSTIN directly in one tap.

## 3.6 (versionCode 18)
- **Swipe-Left & Press-and-Hold Quick Actions**: Swipe left or press & hold on any Bill, Task, Staff member, or Party row to open an instant Quick Action Sheet (Duplicate Bill, Share PDF, Mark Task Done/Reopen, Edit, Call Staff, Verify GSTIN, Delete).
- **GSTIN Verification & Duplicate Books Check**: Verify any 15-character GSTIN (official Mod-36 checksum, State & Place of Supply, PAN, Entity Type, S.GST+C.GST vs I.GST, plus live GSTN legal name & address lookup via optional free `gstinapi.in` key), automatically detect if the GSTIN **already exists in your books**, and prompt to **Add to Party List** or **Add & Make Invoice** (stored owner-only under `o/parties`).
- **One-Stop GST Billing Hub (GSTR-1 Summary)**: Added **GST Summary (GSTR-1)** with monthly/FY Taxable Value, C.GST, S.GST, I.GST, B2B/B2C totals, and 1-tap CSV export for your CA.

## 3.5 (versionCode 17)
- **Visual Polish & Seamless 60fps Animations**: Added directional native-feeling screen transitions (slide-in forward, slide-back on Back, smooth cross-fade on bottom tabs) with zero flicker during live background syncs (`softRender`), staggered card entrances, spring bottom-sheet modals, tactile button/list press feedback, live radar pulse on active GPS map pins, tabular-numeral alignment on Rupee amounts, and richer glassmorphism depth on cards, navigation bar, and the Digital ID Card.

## 3.4 (versionCode 16)
- **Marg / BusyWin–Style Quick Billing**: GST invoices start ready for direct item entry (no need to create a room/area first); type 2–3 letters in the Quick Add Item bar or any item row for instant Rate Card + Inventory autocomplete (auto-fills unit, rate, HSN/SAC, and shows available stock).
- **Party Master & Ledger (`Parties & Ledger`)**: Type 2–3 letters in the Party / Client box on any bill to autofill Billing Address, Delivery Address, GSTIN, PAN, Place of Supply, and S.GST+C.GST vs I.GST; view every client's total billed, received, and outstanding balance in one ledger and start a pre-filled GST invoice in 1 tap.
- **Inventory Stock Tracking**: Track Stock Qty and HSN/SAC right inside **Rate card & Inventory** with Low Stock filtering and a 1-tap **Deduct stock** button on bills.
- **Practical Digital ID Card & Gate Pass**: Shows live **ON DUTY / Off duty** status, active site, GPS verification, Phone, Blood Group, Emergency Contact, Company verification numbers, **Call staff / Call office / Share ID** buttons, and **Live Site Clearance** (open tasks + company tools currently held).

## 3.3 (versionCode 15)
- **Exact M.K. Electricals Tax Invoice PDF**: Rebuilt the GST Tax Invoice PDF to match your real billing format (`TAX INVOICE`, `M.K.ELECTRICALS` header, Billing & Delivery Address, Party GSTIN & auto-extracted PAN, Invoice/D.C./P.O. fields, bordered `No | Description | HSN/SAC | Qty | Unit | Rate | Disc | Amount | S.GST | C.GST` table, GST Act 2017 declaration, Gross Amount / S.GST / C.GST / Net Amount, Amount in Words, 4 payment terms, Authorised Signature, and SBI Dhankwadi bank strip), pre-filled with your real GSTIN (`27AYCPS8856Q1Z9`), PAN (`AYCPS8856Q`), and SBI account details.
- **Upgraded Live GPS Map & Tracking**: 5-second auto-refresh on the Owner Live Map, manual refresh button, staff first-name labels and accuracy halos on map pins, tap-any-staff-member to zoom directly onto them, distance-from-site indicator, Google Maps **Navigate** button, and faster 10-second high-accuracy Fused Location updates in `TrackingService.java`.
- **Phone-IDE Ready Build**: Updated `android/build.gradle` to AGP `9.5.0` (matches Gradle 9.6.x out of the box in CodeOnTheGo) and built `local.sign.properties` signing support into `android/app/build.gradle`.

## 3.2 (versionCode 14)
- **Owner GST Tax Invoicing**: Added dedicated GST Tax Invoice mode alongside Estimates/Bills, auto-incrementing FY invoice numbers (`MKE/2026-27/001`), editable Company GSTIN / State / SAC / Bank & UPI settings in Profile, Client GSTIN & Place of Supply, automatic CGST + SGST (intra-state) vs IGST (inter-state) split, Amount in Words, Bank Details, and Authorised Signatory on PDF + text share.
- **Better Live GPS Tracking**: Upgraded `android/` shell to Google Fused Location Provider (with automatic LocationManager fallback), added `BootReceiver` to survive phone reboots, streamed native GPS accuracy into the web app HUD, and upgraded the foreground tracking notification to stay clearly visible in the status bar with live accuracy, last-updated time, Stop button, start/stop alerts, and GPS-off warnings.
- **Real Heads-Up Notifications**: Upgraded Android notification channels for real pop-up alerts with sound & vibration, added immediate `Android.notifyNow` triggers on sync (plus 30 s polling during shifts), and added a **Test real notification** button in Profile.

| Version (code) | What changed |
|---|---|
| 2.0 (2) | Original app: local-only data on each phone, sketch-style map, text exports. |
| 2.1 (3) | Passwords hashed (salted) instead of plain text, also in backups; login lock-out after 5 wrong tries; no duplicate check-ins; safer restore from backup. |
| 2.2 (4) | Visual refresh (same colours); new check-in screen with live GPS state; check-ins are marked Verified / Unverified / Outside and the owner is alerted. |
| 2.3 (5) | Shared online data through Firebase (sign-in, sync, live staff position, server-time check-ins); added the missing internet permission. |
| 2.4 (6) | Real street / satellite map on Live Tracking, Attendance and the site form (tap to drop a pin). |
| 2.5 (7) | Bills in the M.K. Electricals bill format (sections, rate card, GST on part, advance, balance) with PDF header/footer and share link; staff edit and delete; bills and rates kept owner-only. |
| 2.6 (8) | PDF for every export except login details: BOQ survey, attendance report (multi-page), staff ID card with photo and QR; shared PDF engine; footer says "document". |
| 2.7 (9) | PDFs are saved to your Google Drive through a small Google script (free, no billing); setup screen in Profile → PDF sharing; Firebase Storage kept only as a fallback. |
| 2.8 (10) | Tasks can be opened, edited, reassigned and deleted by the owner; BOQ rooms accept any number of extra items (wire, MCB, DB …) picked from the rate card, shown in the BOQ PDF and carried into bills; quantity-0 items and empty sections are never printed; all-zero columns hidden in the survey PDF. |
| 2.9 (11) | Calmer layout: Home with four big plain-language actions and a status strip; five labelled bottom tabs; grouped "More" menu; plain names (Site Survey, Tools, Tasks…); bill editor with labelled fields and collapsible sections; bill PDF summary now has every label inside its box and shows section names. |
| 3.0 (12) | Discount on bills (percent or amount, before GST); payments received recorded per bill with receipt numbers; receipt PDF with amount in words and account statement; payments table and balance on the bill PDF; "Due" shown in the Bills list; Play Store plan and developer brief added to docs. |
| 3.1 (13) | Rate card export as PDF; "Load sample data" removed; new Android shell project (foreground location notification, real alerts, PDF file sharing, API 36) with a GitHub cloud-build workflow; the web app hands tracking, alerts and PDF sharing to the new shell when it is installed. |

Signing: 2.1 onward are signed with `mk-new-release.p12`. Installing 2.1+ over the very first app required uninstalling it once (different key).
