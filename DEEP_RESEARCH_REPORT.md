# Delete My Socials — Deep Research & Verification Report

**Date:** 2026-02-10  
**Scope:** Link verification, platform flow research, code review, improvement recommendations

---

## Part 1: Link Verification (All 18 URLs)

### Instagram

| Link | URL | Status | Detail |
|------|-----|--------|--------|
| Download data | `facebook.com/help/212802592074644` | ✅ Valid | Meta's "Download your information" help page. Widely referenced in guides (Zapier, PIRG, Engadget, etc). Note: this is a _help article_ — the actual download flow now lives in **Accounts Center → Your information and permissions → Download your information**. |
| Delete account | `help.instagram.com/139886812848894/delete-your-instagram-account` | ✅ Valid | Resolves directly. Page title: "How to permanently delete Instagram accounts." |

**Finding — Instagram data download:** The `facebook.com/help/212802592074644` link is a help _article_ that explains the process. Instagram also has its own dedicated help page: **`help.instagram.com/181231772500920`** ("Review and export a copy of your Instagram information"). Consider using this instead — it's Instagram-specific and leads users more directly to the in-app flow. The direct Accounts Center URL is `accountscenter.facebook.com` → Your information and permissions → Download.

**Recommendation:** For Instagram specifically, swap to `https://help.instagram.com/181231772500920` for a more platform-appropriate data download link. Keep the Facebook/Meta URL for the Facebook card.

---

### Facebook

| Link | URL | Status | Detail |
|------|-----|--------|--------|
| Download data | `facebook.com/help/212802592074644` | ✅ Valid | Confirmed by multiple sources. The canonical Meta help article for downloading data. |
| Delete account | `facebook.com/help/delete_account` | ✅ Valid | Confirmed by multiple guides (Oreate, Security.org, Norton). Redirects to the Accounts Center deletion flow when logged in. |

**No issues found.**

---

### X (Twitter)

| Link | URL | Status | Detail |
|------|-----|--------|--------|
| Download data | `help.x.com/en/managing-your-account/accessing-your-x-data` | ✅ Valid | In Google's search index with title "How to access and download your X data." Returns 403 to automated fetchers (anti-bot). |
| Deactivate | `help.x.com/en/managing-your-account/how-to-deactivate-x-account` | ✅ Valid | In search index. Correct help.x.com domain. |

**Note:** X also has an archive download page at `help.x.com/en/managing-your-account/how-to-download-your-x-archive` which is more specific to the actual download process (vs. the broader "accessing your data" page). The current link is fine but the archive-specific one could be more direct.

---

### TikTok

| Link | URL | Status | Detail |
|------|-----|--------|--------|
| Download data | `support.tiktok.com/en/account-and-privacy/personalized-ads-and-data/requesting-your-data` | ✅ Valid | Fetched successfully. Correct TikTok support domain. |
| Revoke apps | `developers.tiktok.com/doc/oauth-user-access-token-management` | ⚠️ Valid but wrong audience | See below. |
| Delete account | `support.tiktok.com/en/account-and-privacy/deleting-an-account/deleting-an-account` | ✅ Valid | Fetched successfully. |

**Finding — TikTok revoke link:** The current URL is a **developer API doc** about programmatic token revocation. End users cannot use this page to revoke apps. The actual end-user path is:

> **TikTok app → Profile → Menu → Settings and privacy → Security and login → Manage app permissions**

There is an official TikTok support article at:
`https://support.tiktok.com/en/safety-hc/account-and-user-safety/connect-to-third-party-apps`

This is a much better link for end users. It's on the official `support.tiktok.com` domain and explains how to manage connected third-party apps.

**Recommendation:** Replace the TikTok revoke link with:
`https://support.tiktok.com/en/safety-hc/account-and-user-safety/connect-to-third-party-apps`

---

### Snapchat

| Link | URL | Status | Detail |
|------|-----|--------|--------|
| Download data | `help.snapchat.com/hc/en-us/articles/7012305371156` | ✅ Valid | Title: "How do I download my data from Snapchat?" |
| Delete account | `help.snapchat.com/hc/en-us/articles/7012328360596` | ✅ Valid | Title: "How do I deactivate or delete my Snapchat account?" |

**No issues found.** Both resolve perfectly with correct titles.

---

### LinkedIn

| Link | URL | Status | Detail |
|------|-----|--------|--------|
| Download data | `linkedin.com/help/linkedin/answer/a1339364` | ✅ Valid | Title: "Download your account data." Confirmed via search. |
| Close account | `linkedin.com/help/linkedin/answer/a1379064` | ✅ Valid | Title: "Close and delete your LinkedIn account." Confirmed in search with full content. |

**No issues found.** Both are canonical LinkedIn help articles.

---

### Reddit

| Link | URL | Status | Detail |
|------|-----|--------|--------|
| Download data | `reddit.com/settings/data-request` | ✅ Valid | This is a logged-in settings page (login wall expected). Official Reddit data request form. |
| Delete account | `support.reddithelp.com/hc/en-us/articles/204579509` | ✅ Valid | Title: "How do I delete my account?" Confirmed in search index. |

**No issues found.**

---

### Google

| Link | URL | Status | Detail |
|------|-----|--------|--------|
| Download data | `takeout.google.com/` | ✅ Valid | Redirects to Google sign-in, then to Takeout. Expected behavior. |
| Revoke apps | `myaccount.google.com/permissions` | ✅ Valid | Redirects to sign-in, then to permissions page. Expected. |
| Delete account | `myaccount.google.com/delete-services-or-account` | ⚠️ Redirect when logged out | Redirects to `myaccount.google.com/intro/data-and-privacy` when not authenticated. Resolves correctly after sign-in. |

**Note:** The intro/landing page version is `myaccount.google.com/intro/delete-services-or-account` — this shows a description of the feature before requiring sign-in and may be a slightly better UX for users who aren't logged in yet. But the current URL works fine once authenticated.

---

## Part 2: Code Review Findings

### Encoding Issues (UTF-8 Mojibake)

The uploaded source files contain **corrupted Unicode characters** — likely a UTF-8 encoding issue from the file transfer. These appear throughout:

| File | Example | Should Be |
|------|---------|-----------|
| `App.jsx` footer | `â€"` | `—` (em dash) |
| `PlatformCard.jsx` | `â±` | `⏱` (timer emoji) |
| `PlatformCard.jsx` | `ðŸ"` | `📝` (memo emoji) |
| `PlatformCard.jsx` | `ðŸ"¥` | `📥` (download emoji) |
| `PlatformCard.jsx` | `ðŸ""` | `🔓` (unlock emoji) |
| `PlatformCard.jsx` | `ðŸ—'ï¸` | `🗑️` (wastebasket emoji) |
| `PlatformCard.jsx` placeholder | `â€¦` | `…` (ellipsis) |
| `platforms.js` all emojis | `ðŸ"·`, `ðŸ'¤`, `ð•`, etc. | Proper emoji codepoints |
| `platforms.js` arrows | `â†'` | `→` |

**This may just be a file transfer issue** (uploaded as latin-1 / windows-1252 instead of UTF-8). If the source files on disk are fine, no action needed. But if building from these files, the emojis will render as garbage. Verify the actual source files have correct UTF-8 encoding.

### Functional Code Review

The code is clean and well-structured. A few observations:

1. **`revokeApps: '#'` placeholder links** — Five platforms (Instagram, Facebook, X, Snapchat, LinkedIn) have `#` as their revoke link. The PlatformCard component renders these as clickable `<a>` tags that navigate to `#` (top of page). This is confusing UX.

   **Recommendation:** Either hide the revoke button when `links.revokeApps === '#'` (the `showRevokeSteps` toggle already exists but it's global, not per-card), or add a per-platform `hasRevokeLink` flag.

2. **No debounce on notes textarea** — The implementation plan mentions "debounce notes if desired." Currently every keystroke triggers a state update + localStorage write. This is fine for 8 platforms but could be improved with a simple debounce (300ms).

3. **Missing Snapchat data download link** — Snapchat has a direct download portal at `accounts.snapchat.com` in addition to the help article. The help article explains the process; the portal is where you actually do it. Consider adding a note or using the portal URL.

4. **Google "Revoke Apps" naming** — Google's permissions page (`myaccount.google.com/permissions`) is now titled "Third-party apps & services" in Google's UI. The label "Revoke Connected Apps" is still accurate but "Manage Third-Party Access" might be clearer to Google users.

---

## Part 3: Recommended Link Changes

### Changes to `platforms.js`

| Platform | Field | Current | Recommended | Reason |
|----------|-------|---------|-------------|--------|
| Instagram | `downloadData` | `facebook.com/help/212802592074644` | `https://help.instagram.com/181231772500920` | Instagram-specific data download help page |
| TikTok | `revokeApps` | `developers.tiktok.com/doc/oauth-user-access-token-management` | `https://support.tiktok.com/en/safety-hc/account-and-user-safety/connect-to-third-party-apps` | End-user support page vs. developer API doc |

### Optional Improvements

| Platform | Field | Current | Alternative | Reason |
|----------|-------|---------|-------------|--------|
| X | `downloadData` | `accessing-your-x-data` | `help.x.com/en/managing-your-account/how-to-download-your-x-archive` | More specific to the download action |
| Google | `deleteDeactivate` | `myaccount.google.com/delete-services-or-account` | `myaccount.google.com/intro/delete-services-or-account` | Better landing for logged-out users |

---

## Part 4: UX Recommendations from Research

1. **Hide revoke button when link is `#`:** Currently all 8 cards show "Revoke Connected Apps" even when there's no link. Only TikTok and Google have actual revoke URLs. Showing a button that goes to `#` erodes trust — the exact opposite of the app's design goal.

2. **Add Accounts Center note for Instagram/Facebook:** Meta now routes deletion through "Accounts Center → Personal details → Account ownership and control → Deactivation or deletion." Multiple 2025/2026 guides confirm this is the current flow. A brief note on the card like "Uses Meta Accounts Center" helps users know what to expect.

3. **TikTok regional timing:** The current timing text says "Varies by region (30 days in some areas)." Research confirms this is accurate — some regions have immediate deletion, others have up to 30 days.

4. **Reddit irreversibility warning:** Reddit deletion is truly immediate and irreversible (unlike most others which have 14-30 day grace periods). The current timing text captures this but it could be more prominent.

5. **LinkedIn 14-day window:** Research confirms the 14-day recovery window is still accurate as of 2025/2026 guides.

---

## Summary

- **16 of 18 URLs verified as correct and current**
- **1 link (TikTok revoke) should be changed** — developer API doc → end-user support page
- **1 link (Instagram download) could be improved** — generic Meta page → Instagram-specific help page
- **2 optional link improvements** available (X archive, Google intro page)
- **Code has UTF-8 encoding issues** in the uploaded files (may be transfer artifact)
- **UX improvement:** Hide revoke button when no link exists instead of linking to `#`

---

## Implementation Status (2026-02-10)

**Implemented:**
- Instagram `downloadData` → `help.instagram.com/181231772500920`
- TikTok `revokeApps` → `support.tiktok.com/.../connect-to-third-party-apps`
- PlatformCard revoke button hidden when `links.revokeApps === '#'` or empty
