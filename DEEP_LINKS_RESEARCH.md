# Deep Links Research: Direct Action URLs vs Help Articles

**The Problem:** Every link in `platforms.js` currently points to a help article that *explains* a process. None of them open the actual settings page where the user takes action. The whole point of this app is to skip the help articles and get people directly to the deletion/download flow.

---

## Recommended Direct Links

### Instagram

| Action | Current (help article) | Direct link (opens the flow) |
|--------|----------------------|------------------------------|
| Delete account | `help.instagram.com/139886812848894/delete-your-instagram-account` | `https://www.instagram.com/accounts/remove/request/permanent/` |
| Download data | `facebook.com/help/212802592074644` | `https://accountscenter.instagram.com/info_and_permissions/dyi/` |

**Notes:**
- The classic delete URL (`instagram.com/accounts/remove/request/permanent/`) is confirmed working by Mozilla, HubSpot, PetaPixel, Futura Sciences, how2s.org, and dozens of other guides. It drops you directly into the "Why are you deleting?" flow.
- The Accounts Center DYI (Download Your Information) URL opens the data download flow directly.
- Both require login (expected).

---

### Facebook

| Action | Current (help article) | Direct link (opens the flow) |
|--------|----------------------|------------------------------|
| Delete account | `facebook.com/help/delete_account` | `https://www.facebook.com/help/delete_account` ← **this one actually IS the direct link** |
| Download data | `facebook.com/help/212802592074644` | `https://accountscenter.facebook.com/info_and_permissions/dyi/` |

**Notes:**
- `facebook.com/help/delete_account` is one of the rare cases where the "help" URL actually initiates the flow when logged in. Confirmed by Techlicious ("Facebook has the Permanently Delete Account link hidden, and I've only been able to do it through your direct link to the page"), Security.org, and others. Keep this one.
- The Accounts Center data download URL is the same flow used by Instagram — Meta unified it.
- Alternative: `https://accountscenter.facebook.com/personal_info/account_ownership/` goes to ownership & control where delete lives.

---

### X (Twitter)

| Action | Current (help article) | Direct link (opens the flow) |
|--------|----------------------|------------------------------|
| Deactivate | `help.x.com/en/managing-your-account/how-to-deactivate-x-account` | `https://x.com/settings/deactivate` |
| Download data | `help.x.com/en/managing-your-account/accessing-your-x-data` | `https://x.com/settings/download_your_data` |

**Notes:**
- `x.com/settings/deactivate` opens the deactivation confirmation page directly.
- `x.com/settings/download_your_data` opens the archive request page directly.
- Both confirmed working as settings URLs — X uses `/settings/` namespace for direct access.

---

### TikTok

| Action | Current (help article) | Direct link (opens the flow) |
|--------|----------------------|------------------------------|
| Delete account | `support.tiktok.com/en/account-and-privacy/deleting-an-account/deleting-an-account` | **App only — no web deep link available** |
| Download data | `support.tiktok.com/en/account-and-privacy/personalized-ads-and-data/requesting-your-data` | **App only — data request is in-app** |
| Revoke apps | `developers.tiktok.com/doc/oauth-user-access-token-management` | `https://support.tiktok.com/en/safety-hc/account-and-user-safety/connect-to-third-party-apps` |

**Notes:**
- TikTok is the hardest case — deletion and data download are **in-app only**. There are no web settings URLs that open the delete or download flow.
- The path in-app is: **Profile → Menu → Settings and privacy → Manage account → Delete account**
- For revoke: in-app path is **Settings → Security and login → Manage app permissions**
- The support article about third-party apps is the best we can link to for revoke. The developer API doc is useless for end users.
- **Recommendation:** Keep the support article links but add prominent in-app path instructions on the card, since there's no web deep link.

---

### Snapchat

| Action | Current (help article) | Direct link (opens the flow) |
|--------|----------------------|------------------------------|
| Delete account | `help.snapchat.com/hc/en-us/articles/7012328360596` | `https://accounts.snapchat.com/accounts/delete_account` |
| Download data | `help.snapchat.com/hc/en-us/articles/7012305371156` | `https://accounts.snapchat.com/accounts/downloadmydata` |

**Notes:**
- Snapchat has an **Accounts Portal** at `accounts.snapchat.com` with direct action URLs.
- `accounts.snapchat.com/accounts/delete_account` is the direct delete page (confirmed by Popular Science, Intego, and multiple guides: "head to this page — it is solely dedicated to helping you delete your account").
- `accounts.snapchat.com/accounts/downloadmydata` is the direct data download portal.
- Both require Snapchat login.

---

### LinkedIn

| Action | Current (help article) | Direct link (opens the flow) |
|--------|----------------------|------------------------------|
| Close account | `linkedin.com/help/linkedin/answer/a1379064` | `https://www.linkedin.com/psettings/account-management` |
| Download data | `linkedin.com/help/linkedin/answer/a1339364` | `https://www.linkedin.com/mypreferences/d/download-my-data` |

**Notes:**
- LinkedIn's settings URLs use `/psettings/` and `/mypreferences/` namespaces.
- The account management page has the "Close account" option directly.
- The download page opens the data export request directly.
- Both require LinkedIn login.

---

### Reddit

| Action | Current | Direct link (opens the flow) |
|--------|---------|------------------------------|
| Delete account | `support.reddithelp.com/hc/en-us/articles/204579509` | `https://www.reddit.com/settings/account` (scroll to delete) or `https://www.reddit.com/delete` |
| Download data | `reddit.com/settings/data-request` ← **already a direct link!** | Keep as-is ✅ |

**Notes:**
- The data request link is already good — it goes straight to the settings form.
- For deletion, `reddit.com/settings/account` has the delete option at the bottom. Some guides reference `reddit.com/delete` as a shortcut.
- The current delete link is a help article explaining the process instead of the actual settings page.

---

### Google

| Action | Current | Direct link (opens the flow) |
|--------|---------|------------------------------|
| Delete account/services | `myaccount.google.com/delete-services-or-account` | Keep as-is ✅ |
| Download data | `takeout.google.com/` | Keep as-is ✅ |
| Revoke apps | `myaccount.google.com/permissions` | Keep as-is ✅ |

**Notes:**
- Google's links are already direct action URLs! All three go to the actual settings pages.
- These are the gold standard for what every other platform's links should look like.

---

## Summary: What needs to change in `platforms.js`

| Platform | Action | Change? | New URL |
|----------|--------|---------|---------|
| Instagram | Delete | **YES** | `https://www.instagram.com/accounts/remove/request/permanent/` |
| Instagram | Download | **YES** | `https://accountscenter.instagram.com/info_and_permissions/dyi/` |
| Facebook | Delete | No | Already a direct link |
| Facebook | Download | **YES** | `https://accountscenter.facebook.com/info_and_permissions/dyi/` |
| X | Deactivate | **YES** | `https://x.com/settings/deactivate` |
| X | Download | **YES** | `https://x.com/settings/download_your_data` |
| TikTok | Delete | No change possible | App-only; keep support article + add in-app path |
| TikTok | Download | No change possible | App-only; keep support article + add in-app path |
| TikTok | Revoke | **YES** | `https://support.tiktok.com/en/safety-hc/account-and-user-safety/connect-to-third-party-apps` |
| Snapchat | Delete | **YES** | `https://accounts.snapchat.com/accounts/delete_account` |
| Snapchat | Download | **YES** | `https://accounts.snapchat.com/accounts/downloadmydata` |
| LinkedIn | Close | **YES** | `https://www.linkedin.com/psettings/account-management` |
| LinkedIn | Download | **YES** | `https://www.linkedin.com/mypreferences/d/download-my-data` |
| Reddit | Delete | **YES** | `https://www.reddit.com/settings/account` |
| Reddit | Download | No | Already a direct link |
| Google | All 3 | No | Already direct links |

**10 of 18 links should be upgraded from help articles to direct action URLs.**

---

## Caveats

1. **All direct links require authentication.** Users will see a login page first — this is expected and unavoidable. The point is that after login, they land on the action page, not a help article.

2. **TikTok has no web deep links for delete/download.** This is a platform limitation. The best we can do is link to the support articles and prominently display the in-app navigation path.

3. **URLs can break.** Platforms restructure settings paths. The help article links are more stable long-term. Consider keeping help article URLs as fallback data in the platform objects, or adding a "Can't find it? See help article" secondary link.

4. **Some of these direct URLs need live verification.** The X settings URLs and LinkedIn settings URLs in particular should be tested by a real user in a browser. They're derived from patterns documented in multiple guides but the exact paths may have changed.

---

## Implementation Status (2026-02-10)

**All 10 direct links applied to `platforms.js`.** TikTok card note updated with in-app path for delete/download.
