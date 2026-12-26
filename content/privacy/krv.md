# Privacy Policy

**Effective Date:** December 26, 2026

This Privacy Policy applies only to the mobile app identified below.

The identifiers in this policy should match the Google Play store listing for this app, including the app name, developer name, legal entity, and package name.

**성경** (Korean Revised Version, 개역한글; “we”, “our”, or “the App”) values your privacy. This Privacy Policy explains how information is handled when you use the App.

The App carries one translation: 개역한글 (the Korean Revised Version, 1952/1961), whose economic copyright the Korean Bible Society records as expired on December 31, 2011. Its text ships inside the App — 66 books and 31,085 verses — so Bible reading works offline. Korean is the default interface language; English is available in Settings. The Scripture text itself is Korean only.

## 1. Information We Collect

### a) Reading Data (on your device)
The App stores the Bible text and your reading data locally on your device: reading position, favorites, bookmarks, notes, highlights, tags, memorization state, reading-plan progress, statistics, and preferences.

Search history and recently opened passages are also kept locally so the locator and search screens can show them back to you. This local storage is separate from the usage telemetry described below, which can send truncated search terms and references to opened, bookmarked or shared verses to Firebase.

There is **no app account, in-app cloud backup or cloud sync**. Bookmarks, notes and other saved reading records are not a synchronized cloud library. Android's own device backup may still apply according to your device settings and Google account configuration; subscription status is not included in it.

### b) Manual Backup and Restore
The App can export your reading data to a single JSON file in a folder you choose through the system file picker, and read such a file back when you restore (merge or replace). The file stays wherever you put it; it is not sent to us. On Android 9 and earlier the App may request legacy storage access for this purpose only. Subscriptions are not part of these exports.

### c) Analytics & Crash Reporting
The App uses **Google Firebase** to improve stability and the reading experience. Both features are **on by default** and can be switched off independently in **Settings**.

* **Usage Analytics (Firebase Analytics):** screen and feature interactions, settings changes, reading-plan activity, references to opened, bookmarked, favorited or shared verses (book, chapter and verse), truncated search terms (kept to a short prefix such as 24 characters), text-to-speech voice and settings, share targets, ad events, and paywall, billing, purchase and entitlement events. Firebase may also process app-instance or installation identifiers, approximate location derived from IP addresses, and automatically collected in-app purchase events.
* **Crash Reports (Firebase Crashlytics):** diagnostic information including stack traces, device manufacturer and model, Android and app versions, and installation or instance identifiers, together with any diagnostic notes recorded around the crash.

In regions where an advertising consent form is required (for example the EEA, UK and Switzerland), the initial setting for both features follows your choice on that form. Elsewhere both start enabled.

These records are not completely anonymous: identifiers can associate events from the same installation, and truncated search text can still contain information you enter. Automatic purchase events may be associated with other app activity through these identifiers even though the App has no user account.

Turning a switch off changes the corresponding SDK's collection setting. It does not delete information already sent or guarantee that all queued or in-flight SDK transmissions stop immediately.

### d) Advertising
The App is free to download and shows **Google AdMob** banner ads on its home, search and locator screens. Before ads are requested, the App asks for consent where required through Google's **User Messaging Platform**; until a consent decision is recorded no ad request is made. Declining consent does not remove ads — Google then serves non-personalized ads. Active Pro subscribers see no ads.

AdMob may process information such as:

* Advertising ID (GAID); the App declares the `AD_ID` permission
* Approximate (coarse) location derived from network information
* Device information such as model, operating system, language and screen size
* IP address
* App interactions with ads

Ads may be personalized or non-personalized depending on your consent choices. For more information, see [Google's Privacy Policy](https://policies.google.com/privacy).

### e) Text-to-Speech
Text-to-speech uses the Android system TTS engine and optional user-selected voice. The App does not record your voice and does not send Scripture text to a server of its own.

### f) Subscriptions (Google Play Billing)
The App offers **optional Pro subscriptions** through **Google Play Billing**: a monthly plan (`support_month`) and a yearly plan (`support_year`). A third product (`support_pro`) is gift-only: it is recognised if granted through Google Play but is never offered for sale in the App. Subscriptions renew automatically through Google Play unless cancelled; where an introductory free trial is offered, it converts into the paid subscription unless cancelled before it ends.

* **What Pro unlocks:** an ad-free experience, chapter summaries and review cards (the first chapter of every book is free, and both chapter review and My Library export have a 7-day trial from install), advanced search operators (OR, AND, NOT, NEAR), My Library export to CSV, Markdown, JSON or Notion, a custom share signature and promotion-link setting, and the weekly statistics card. Pro does not unlock any Bible text; the complete Bible is free.
* **Payment and price:** Google Play processes the payment; the App does not read or store payment-card details. Prices, free-trial eligibility and the amount actually charged are shown by Google Play at checkout.
* **Purchase details and local record:** the App receives purchase information, including the purchase token, product identifier, purchase state and whether the purchase is acknowledged. It verifies the purchase signature locally, acknowledges the purchase with Google Play, and stores the resulting entitlement state, the last successful verification time and acknowledgement timing locally. A limited offline grace period is derived from the last successful verification. There is no developer-run purchase backend.
* **Purchase history and telemetry:** Google Play retains purchase records under its own policies. When usage analytics is enabled, the App reports paywall, billing, purchase and entitlement events to Firebase Analytics as described above, and Firebase may collect automatic in-app purchase events.
* **Restoring and managing:** Google Play stays the record of your subscription. Restoring purchases or reinstalling on a new device queries Google Play again. Manage, cancel or request refunds through Google Play; we have no access to your payment details.

### g) Emailing the Developer

The contact form composes a message and opens your own mail app with it. Nothing is sent, and no address is known to us, until you press send there. The message includes basic app and device information, your interface language and any active reading-plan names, together with what you typed, and its address is your own email address.

The message contains one optional tick box, unticked by default, that you may tick to agree to be emailed about future updates and usage tips. If you do send the message, your address and its contents reach the developer's mailbox so that we can reply. Ticking the box is consent for those occasional notes only: it is not a newsletter subscription, the App itself never sends anything, and the choice can be withdrawn by replying to any note and asking to stop.

## 2. How We Use Information

Local reading data provides the reading experience: remembering where you were, showing your notes and marks, and building on-device statistics and reading-plan progress. Analytics and crash information sent to Firebase, when enabled, helps us understand how the App is used and investigate stability problems; it can include the search, verse, plan and purchase activity described above.

Purchase information is used to verify and acknowledge each subscription, keep Pro features active while the subscription is valid, and show transaction feedback. Advertising data is used by Google to select, deliver and measure ads; the App shows banner ads, and Pro subscribers see none.

## 3. Data Sharing

Information is exchanged with third-party services as described in this policy:

* **Google AdMob and Google's User Messaging Platform:** ad delivery, ad measurement and consent handling, subject to your consent choices.
* **Google Firebase:** usage analytics and crash diagnostics, including identifiers and possible automatic purchase events. The Settings switches control collection but do not erase data already sent.
* **Google Play and Android backup services:** app distribution, in-app review, subscription payments and purchase records, and device backup where enabled.

These services process information under their own privacy policies and applicable service settings, which govern retention and further processing or sharing. We do not sell, rent or trade your personal information. Having no app account does not make this information anonymous or prevent events from being associated through identifiers.

## 4. Your Choices & Controls

* **Analytics and crash reports:** switch either one off in *Settings*. Both are on initially outside the consent regions; in the EEA, UK and Switzerland the initial value follows the ad consent form. Disabling them is not a request to delete information already held by Google and does not guarantee an immediate stop to every SDK transmission.
* **Advertising privacy:** use the “Privacy Options” entry in Settings where available (it appears when consent management requires it), or reset / limit ad personalization in your device's Google settings. Declining ad consent does not remove ads; it results in non-personalized ads. Subscribing to Pro removes ads from the App.
* **Subscriptions:** Pro is voluntary and the Bible itself is free. Monthly and yearly plans renew automatically through Google Play; cancel any time in Google Play. Review Google Play's payment screen before confirming. Use Google Play for purchase history, refund requests and payment questions.
* **Backups:** manual export and restore only happen when you start them; the file is written where you choose. Deleting the App does not delete exported files or copies in a backup destination you selected.
* **Local data:** clearing app data or uninstalling removes the App's local records, including the cached entitlement state. Android backup copies, if any, are managed through your Google account; reinstalling may restore backed-up reading data, and active subscriptions come back from Google Play.
* **Information already sent:** clearing app data, uninstalling or disabling telemetry does not itself delete Firebase data, Google Play purchase records or emails you sent. Contact us with privacy questions or requests; available deletion options and retention depend on the relevant service and applicable requirements, and immediate or complete deletion is not guaranteed.
* **Language:** the interface can be switched between Korean and English; this only changes display language. Tags keep stable keys underneath so a backup restored after a language change still matches.
* **Emails and update notes:** contact is entirely up to you. If a message was sent and you no longer want notes about updates, reply to any note and ask to stop; the address is not used for anything else.

## 5. Data Security

Local data is stored in the app's private sandbox. Network communication with Google services is encrypted in transit. We take reasonable technical measures to protect user data, but no system can be guaranteed completely secure.

## 6. Children's Privacy

The App is not directed to children under the age of 13. We do not knowingly collect personal information from children.

## 7. Changes to This Policy

We may update this Privacy Policy from time to time. Updates will be reflected by revising the “Effective Date” at the top of this policy.

## 8. Contact Us

If you have questions regarding this Privacy Policy, please contact:

**Email:** yc.guan@gmail.com
