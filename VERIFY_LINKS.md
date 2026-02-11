# Handoff: Verify platform links

**Task for the verifying AI:** Check that each URL below (1) resolves (no 404), (2) is on the official domain for that platform, and (3) matches the stated purpose (e.g. “Download” page actually describes downloading data). Skip URLs that are `#` (placeholder). Report any that fail or redirect to a different purpose; suggest a replacement URL if you find one.

**Context:** This app (“Delete My Socials”) links users to official platform pages only—no third-party guides. Links are in `src/data/platforms.js`. Last verified 2026-02; platforms change paths over time.

---

## URLs to verify

**Instagram**
- Download data: https://www.facebook.com/help/212802592074644
- Delete account: https://help.instagram.com/139886812848894/delete-your-instagram-account

**Facebook**
- Download data: https://www.facebook.com/help/212802592074644
- Delete account: https://www.facebook.com/help/delete_account

**X (Twitter)**
- Download data: https://help.x.com/en/managing-your-account/accessing-your-x-data
- Deactivate account: https://help.x.com/en/managing-your-account/how-to-deactivate-x-account

**TikTok**
- Download data: https://support.tiktok.com/en/account-and-privacy/personalized-ads-and-data/requesting-your-data
- Revoke apps: https://developers.tiktok.com/doc/oauth-user-access-token-management
- Delete account: https://support.tiktok.com/en/account-and-privacy/deleting-an-account/deleting-an-account

**Snapchat**
- Download data: https://help.snapchat.com/hc/en-us/articles/7012305371156
- Deactivate/delete: https://help.snapchat.com/hc/en-us/articles/7012328360596

**LinkedIn**
- Download data: https://www.linkedin.com/help/linkedin/answer/a1339364
- Close account: https://www.linkedin.com/help/linkedin/answer/a1379064

**Reddit**
- Download data: https://www.reddit.com/settings/data-request
- Delete account: https://support.reddithelp.com/hc/en-us/articles/204579509

**Google**
- Download data: https://takeout.google.com/
- Revoke apps: https://myaccount.google.com/permissions
- Delete account / services: https://myaccount.google.com/delete-services-or-account

---

## Expected domains

- Instagram/Facebook (Meta): `facebook.com`, `help.instagram.com`, `meta.com`, `accountscenter.facebook.com`
- X: `help.x.com`, `twitter.com`, `x.com`
- TikTok: `support.tiktok.com`, `tiktok.com`, `developers.tiktok.com`
- Snapchat: `help.snapchat.com`, `snapchat.com`, `accounts.snapchat.com`
- LinkedIn: `linkedin.com`
- Reddit: `reddit.com`, `support.reddithelp.com`
- Google: `google.com`, `myaccount.google.com`, `takeout.google.com`, `support.google.com`

If a link redirects, note the final URL and whether it still serves the same purpose.
