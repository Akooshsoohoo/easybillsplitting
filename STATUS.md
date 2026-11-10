# EasyBillSplitting: status (10 Nov 2026, evening)

Repo: https://github.com/Akooshsoohoo/easybillsplitting. `main` and `ios-release` are identical at f3fd556. Pushing `main` deploys the website to https://www.easybillsplitting.com through Vercel, so ask the owner before merging or pushing it.

## SUBMITTED (11 Nov 2026): version 1.0 with build 6 is "Waiting for Review" in App Store Connect (owner chose build 6 and approved submitting untested in TestFlight). Description and review notes updated (ads, camera, receipt scan), age rating Advertising = Yes (still 4+), privacy answers done, existing screenshots kept (no banner). Manual release. Apple's reply comes by email, up to 48 hours. Still open: merge `release-build4-sync` (Swift fix) into main with the owner's yes; owner tests banner and scan from TestFlight; revoke the app-specific password.

## Update, 10 Nov 2026 night (supersedes the "Where we stopped" list below where they differ)
- `main` is b69193e: AdMob banner with REAL ids (app id ca-app-pub-7614951676615021~6169093496, banner unit ca-app-pub-7614951676615021/1804462174, test ads off), native receipt scanner, `public/app-ads.txt` (live on the site). The AdMob app shows "Requires review" until it is linked to the live App Store listing.
- Build 1.0.0 (5) is uploaded and was Processing at ~3:40 PM. It came from branch `release-build4-sync` (pushed, NOT merged; has a Swift fix for `ReceiptOcrPlugin.swift` and the updated Package.swift). Merge that branch to main after the build checks out, with the owner's yes (it redeploys the site).
- App Store Connect privacy answers are DONE: 7 data types (Coarse Location, Device ID, Product Interaction, Advertising Data, Other Usage Data, Performance Data linked and tracking; Crash Data not linked, not tracking).
- Still to do: attach build 5 to version 1.0 (draft still has build 2), age rating Advertising = Yes, description and review notes from `APP_STORE.md` (add a camera line), retake the 5 screenshots with the banner, owner tests banner placement and Scan a receipt in TestFlight, owner's yes, Submit for Review.
- Signed archives fail (team has no registered devices): use the unsigned archive plus `exportArchive`, and strip the old signatures from GoogleMobileAds and UserMessagingPlatform before export (error 90035). Owner should revoke the app-specific password.

## Where we stopped (10 Nov 2026, evening). Pick up here.
- `main` is 866825c: live website and the new iOS look (stripe wallpaper, locked start page with a drawn tea scene, 4-screen intro, short screens fit, hand-tuned accessories in `src/teaPlacement.js`). Build 3 (1.0.0 (3), from 866825c, NO ads) is uploaded to App Store Connect. Build 2 is still the attached build on the draft. Nothing is submitted.
- The owner decided to put ads in the iOS app first, using Google AdMob (AdSense is not allowed in apps), and to hold Submit for Review until then. Submit still needs the owner's yes in one line.
- Branch `admob` (3f7033e, pushed, NOT merged): `@capacitor-community/admob` 8.3.0, Info.plist keys (test app id, tracking text, 50 SKAdNetwork ids), `src/components/AdBanner.jsx` (consent, then ATT, then banner above the tab bar; never on the start page, intro or Info), `src/adMobConfig.js` (TEST ids and `BANNER_BOTTOM_MARGIN`), `src/adGate.js`, updated `APP_STORE.md`. Only smoke-tested in a browser frame. The Mac session `easybill` was sent the steps but has not reported back.
- Waiting on the owner: create the AdMob account and an iOS app entry for com.easybillsplitting.app, a Banner ad unit, then send the app id, the unit id and the `app-ads.txt` line.
- Then, in order: put the real app id in `ios/App/App/Info.plist` (GADApplicationIdentifier) and the unit id in `src/adMobConfig.js` (REAL_BANNER_ID, USE_TEST_ADS = false); add the `app-ads.txt` line to `public/ads.txt`-style file for the website; ask the owner, then merge `admob` to main; Mac session builds N (4 or higher) from it and checks the banner on the simulator (does it overlap the tab bar? tune `BANNER_BOTTOM_MARGIN`); App Store Connect: privacy answers (no longer "Data Not Collected", tracking Yes), Advertising age question, description and review notes from `APP_STORE.md`; retake the 5 screenshots with the banner; owner's yes; submit.
- Fallback if ads are dropped: submit build 3 as is. Its screenshots (no banner) are on branch `store-shots-b3`, `store-screenshots/b3/`.
- Website AdSense: review pending since 9 Nov, do not re-request. Auto ads is ON (owner chose to keep it). Slot `homeBelow` has its unit id (1062971000); `contentEnd`, `guideMid` and `rail` in `src/adsConfig.js` are still empty, waiting for the owner to create `ebs-content-end`, `ebs-guide-mid` and `ebs-rail` (160x600) in AdSense.
- Receipt scanner: web only (Items step). It is hidden in the iOS app on purpose (`src/components/ReceiptScanner.jsx` returns null when `isNative`) because Tesseract.js downloads its engine online. The native upgrade plan (Apple Vision plus the Camera plugin) is in `IOS_RUNBOOK.md`.
- ALSO FOR TOMORROW (owner asked): the receipt scanner in the iOS app. Today it is web only and hidden in the app (`isNative`). Plan, from `IOS_RUNBOOK.md` "Receipt scanner: native upgrade": (1) a Capacitor 8 plugin or a tiny local Swift plugin using Apple Vision `VNRecognizeTextRequest` that returns text lines; (2) in `src/components/ReceiptScanner.jsx`, when `isNative`, pick or take the photo with `@capacitor/camera` and feed the recognized text into `parseReceipt` in `src/receiptParse.js`, keeping the review screen before anything is added; (3) add `NSCameraUsageDescription` and `NSPhotoLibraryUsageDescription` to `ios/App/App/Info.plist`; (4) keep Tesseract for the website; (5) test on a real device with crumpled and dim receipts; (6) the privacy answers do not change because of this, since photos stay on the device. Decide with the owner whether it goes into the same build as the ads or a later one, because Camera and Photos permission strings would also need to appear in review notes.
- Small loose ends: the owner should revoke the app-specific password at appleid.apple.com; merged local branches (ads-slots, ios-landing, onboarding, hat-fit, placement, fit-fix) can be deleted.

## Native receipt scanner (branch `scanner-native`, off `admob`, 10 Nov 2026, NOT tested on a device)
- `plugins/receipt-ocr`: a small local Capacitor plugin (Swift, Apple Vision `VNRecognizeTextRequest`) that returns each text line with its box. Chosen over `@jcesarmobile/capacitor-ocr` because that one returns no positions, and receipts put the name and the price in separate pieces.
- `src/ocrLines.js` merges pieces into rows by height, then `parseReceipt` runs as before. `ReceiptScanner.jsx` now shows "Scan a receipt" in the app (Camera plugin, action sheet: Take Photo or Photos); the website keeps Tesseract.
- Mac session must run `npm install && npm run ios:sync` (adds `CapacitorCamera` and `ReceiptOcr` to `ios/App/CapApp-SPM/Package.swift`), build, and test with real receipts (crumpled, dim). Camera and Photos strings were already in Info.plist.

## What exists
- Website (Vite + React, no backend): split evenly, split by item (drag and drop, tax, tip, discounts), receipt scanner (Tesseract.js, `src/components/ReceiptScanner.jsx`, `src/receiptParse.js`), History in localStorage, 9 guide articles (`src/guides.js`), flat animal avatars (`src/avatars.js`), share image (`src/shareCard.js`).
- Build: `npm run build` runs vite build then `scripts/prerender.mjs`, which writes real HTML for each route so crawlers see text. `vercel.json` uses `cleanUrls`. `engines` pins Node 22. `npm run build:app` is the plain build used for the iOS app.
- iOS app: Capacitor 8 (Swift Package Manager, no CocoaPods) in `ios/`, bundle com.easybillsplitting.app, team 3JV9Y565WX, v1.0.0 build 1. Scanner is hidden inside the app (`isNative`). Haptics on assign and share. Steps and risks: `IOS_RUNBOOK.md`, listing text: `APP_STORE.md`.

## State of the App Store release
- Build 1.0.0 (1) from f3fd556 is UPLOADED to App Store Connect and processing.
- Listing is filled in: record (SKU easybillsplitting-ios), description, keywords, URLs, subtitle, categories Finance and Lifestyle, age 4+, privacy "Data Not Collected", Free, Manual release, App Review contact entered.
- Open: attach the processed build to version 1.0, export compliance (ITSAppUsesNonExemptEncryption is false), TestFlight internal tester (the owner's Apple ID), screenshots (section appears only after a build is attached; sizes 1320x2868 and 1284x2778, at least 3 each), then the owner's OK, then Submit for Review.
- UNVERIFIED on a device: touch drag and drop, Share sheet (image plus one link line; whether a link preview card appears), History after relaunch, offline. The owner tests these through TestFlight.
- The Mac Claude session is named `easybill` (Remote Control). It cannot tap in the simulator and cannot upload from the command line; the owner clicks Distribute App in Xcode Organizer. An app-specific password was pasted in chat once: the owner should revoke it at appleid.apple.com.

## State of Google AdSense
- Publisher ca-pub-7614951676615021. ads.txt is correct. The first review was rejected for "Low value content". After adding guides, the scanner and prerendering, a review was requested on 9 Nov 2026 (site status "Getting ready"). Wait for Google's reply; do not re-request while pending.
- European consent message already exists (Privacy & messaging). No US state message.
- The guides were written by AI and reworded for natural voice (ZeroGPT 4 to 45 percent AI by guide; Sapling flagged everything). If rejected again, the real fix is original material from the owner: real screenshots, own examples, a named author on About. Do not claim human authorship.
- AdSense and the Buy Me a Coffee button load only on the website, never inside the iOS app (App Store rules).

## Working notes
- OneDrive locks `node_modules/.vite`, so `vite dev` fails with EPERM. Use `npx vite build` then `npx vite preview --port 5197` and test in a 390px iframe.
- Preview deployments of `ios-release` need Vercel auth; check them with `npx vercel curl <path> --deployment <url>` (set `MSYS_NO_PATHCONV=1` in Git Bash).
- Design sheet for avatars: https://claude.ai/artifact/AFcXyPCVNp3vbmcTcAcQeD
- Owner style: plain copy, no em dashes, no arrow flourishes.
