# Delete My Socials - Implementation Plan

## Project Overview

Mobile-first webpage that helps users delete their social media accounts by providing:
1. Direct deep links to each platform's deletion flow
2. Data export guidance
3. OAuth token revocation assistance (where supported)

**Key Principle:** Guide and assist only - never collect credentials, never automate deletion.

**Build order:** See [Phased build with testing](#phased-build-with-testing) below. Complete each phase and run its "How to test" steps before moving on.

---

## Product Scope

### What It Does
- Provides official deep links to deletion/deactivation flows
- Guides users through data export process
- Helps revoke third-party app access where possible
- Tracks progress locally (no server required)
- Works entirely client-side

### What It Doesn't Do
- Does NOT collect usernames/passwords
- Does NOT automate deletion (violates ToS, requires 2FA/confirmations)
- Does NOT store user data on servers
- Does NOT use OAuth to delete accounts (not supported by platforms)

---

## Technical Architecture

### Stack
- **Single HTML file** (self-contained, portable)
- **Vanilla JavaScript** (no frameworks/dependencies)
- **CSS** (mobile-first, responsive)
- **LocalStorage** (progress tracking only)

### File Structure
```
antiSocial/
├── index.html          # Main application (all-in-one)
├── IMPLEMENTATION_PLAN.md
└── README.md           # User-facing documentation
```

---

## Platform Coverage & Official Links

### 1. Instagram (Meta)
- **Delete:** Accounts Center flow
  - https://help.instagram.com/139886812848894
- **Deactivate:** Temporary deactivation
  - https://help.instagram.com/728869160569983
- **Data Export:** Meta Accounts Center
- **API Reality:** No deletion endpoint; manual only
- **Timing:** Immediate deactivation; permanent after deletion confirmed

### 2. Facebook (Meta)
- **Delete:** Permanent deletion
  - https://www.facebook.com/help/delete_account
- **Data Export:** Download your information
  - https://www.facebook.com/help/212802592074644
- **Deactivation:** Temporary deactivation option
  - https://www.facebook.com/help/154908788002686
- **API Reality:** Accounts Center flow; no API deletion
- **Timing:** 30-day grace period before permanent deletion

### 3. X (Twitter)
- **Deactivate:** Required first step
  - https://help.x.com/en/managing-your-account/how-to-deactivate-x-account
- **Data Export:** Download your archive
  - https://help.x.com/en/managing-your-account/accessing-your-x-data
- **API Reality:** No deletion endpoint
- **Timing:** 30-day deactivation window, then permanent deletion

### 4. TikTok
- **Delete:** In-app Settings → Account → Delete
  - https://support.tiktok.com/en/account-and-privacy/deleting-an-account
- **Data Export:** Request your data
  - https://support.tiktok.com/en/account-and-privacy/personalized-ads-and-data/requesting-your-data
- **OAuth Revoke:** Token revocation endpoint available
  - https://developers.tiktok.com/doc/oauth-user-access-token-management
- **API Reality:** Token revocation supported; account deletion manual
- **Timing:** Varies by region (30 days in some areas)

### 5. Snapchat
- **Delete:** Accounts portal
  - https://help.snapchat.com/hc/en-us/articles/7012328360596
- **API Reality:** Manual only
- **Timing:** 30-day grace period

### 6. LinkedIn
- **Close Account:** Settings → Account preferences
  - https://www.linkedin.com/help/linkedin/answer/a1379064
- **API Reality:** Manual only
- **Timing:** Immediate; 14-day data retention

### 7. Reddit
- **Delete:** User settings → Delete account
  - https://support.reddithelp.com/hc/en-us/articles/204579509
- **Note:** Posts/comments may remain (attributed to [deleted])
- **API Reality:** Manual only
- **Timing:** Immediate; irreversible

### 8. Google (YouTube)
- **Delete Account:** Data & privacy settings
  - https://support.google.com/accounts/answer/32046
- **Delete Services:** Individual service deletion
  - https://myaccount.google.com/delete-services-or-account
- **API Reality:** Manual only
- **Timing:** Varies by service; account deletion has grace period

---

## UX Flow

### User Journey
1. **Landing** → See all platforms, global options
2. **Configure** → Toggle data export/revoke preferences
3. **Per Platform:**
   - Read timing warning (e.g., "30-day window")
   - Click "Download Data" (opens official link)
   - Click "Revoke Apps" (opens settings/guide)
   - Click "Delete/Deactivate" (opens official flow)
   - Check "Done" when complete
   - Add notes (email used, 2FA number, etc.)
4. **Progress** → Tracked in LocalStorage, persists across sessions

### Card Layout (per platform)
```
┌─────────────────────────────────────┐
│ [Platform Logo] Platform Name       │
│                                     │
│ ⏱ Timing: 30-day deactivation      │
│ 📝 Note: Must be logged in         │
│                                     │
│ [📥 Download My Data]              │
│ [🔓 Revoke Connected Apps]         │
│ [🗑️ Deactivate/Delete]             │
│                                     │
│ ☐ Done                             │
│ Notes: ____________________        │
└─────────────────────────────────────┘
```

---

## Phased Build with Testing

Build in this order. After each phase, run the **How to test** steps before moving on.

### Phase 1: Shell and first cards

**Goal:** A runnable page with two platform cards.

**Tasks:**
- [ ] Single `index.html` with HTML5 boilerplate and viewport meta
- [ ] Mobile-first CSS (flexbox/grid), basic typography and spacing
- [ ] Platform data structure in JS (2 platforms only: Instagram, Facebook) with name, logo/emoji, timing text, placeholder URLs
- [ ] Card-rendering function (logo, name, timing, note area, placeholder buttons, Done checkbox, notes field)

**Deliverable:** Opening `index.html` shows a simple page with two platform cards.

**How to test:**
- Open `index.html` in Chrome (or any browser).
- Confirm two cards render with correct names and timing text.
- Resize window; layout should not break (no horizontal scroll on narrow widths).
- [ ] Phase 1 testing passed

---

### Phase 2: All platforms and global toggles

**Goal:** Full list of platforms and working preference toggles.

**Tasks:**
- [ ] Add the remaining 6 platforms to the data (all 8 from Platform Coverage), with correct names, timing, placeholder links
- [ ] Global toggle controls (e.g. "Remind me to export data", "Show revoke-app steps") — can be UI-only for now

**Deliverable:** All 8 platform cards visible; toggles change state (state can reset on refresh for now).

**How to test:**
- See all 8 platform cards.
- Toggle the global options and confirm they change state (e.g. show/hide a section or label).
- [ ] Phase 2 testing passed

---

### Phase 3: Progress persistence

**Goal:** Progress and notes persist across refreshes.

**Tasks:**
- [ ] LocalStorage key(s) for progress (e.g. `deleteMySocials_progress`)
- [ ] Save/load: per-platform "Done" checkbox and notes field
- [ ] Read on load, write on change (debounce notes if desired)
- [ ] Graceful fallback when LocalStorage is disabled (read-only or hide save, no errors)

**Deliverable:** Checking "Done" and typing notes persists after refresh.

**How to test:**
- Check "Done" on one platform and add notes.
- Refresh the page: checkbox and notes should still be there.
- (Optional) Disable LocalStorage or use private window and confirm the app doesn't throw.
- [ ] Phase 3 testing passed

---

### Phase 4: Real links and disclaimer

**Goal:** Every button opens the correct official page; disclaimer is visible.

**Tasks:**
- [ ] Replace placeholder URLs with verified official links (Instagram, Facebook, X, TikTok, Snapchat, LinkedIn, Reddit, Google/YouTube) from Platform Coverage above
- [ ] Wire each card's buttons to open the correct URL in a new tab (`target="_blank"`, `rel="noopener noreferrer"`)
- [ ] Add the legal disclaimer block (from Legal & Safety below) in a visible section (e.g. top or collapsible)

**Deliverable:** Every button goes to the right official page; disclaimer is visible.

**How to test:**
- Click "Download Data", "Revoke Apps", "Delete/Deactivate" for at least 2–3 platforms; confirm the correct official domain opens in a new tab.
- Confirm the disclaimer is visible without scrolling too far (or is easy to expand).
- [ ] Phase 4 testing passed

---

### Phase 5: Responsive and accessibility

**Goal:** Usable on small viewports and with keyboard/screen reader.

**Tasks:**
- [ ] Responsive breakpoints: single column ~320px, 2-column for tablets, 3-column for desktop (per Design Principles)
- [ ] Minimum touch target size 44×44px for buttons and checkbox
- [ ] ARIA labels for icon-only or ambiguous controls; logical heading order; focus visible for keyboard
- [ ] Optional: "Skip to main content" link

**Deliverable:** Usable on small viewports and with keyboard/screen reader.

**How to test:**
- Use DevTools device mode (e.g. iPhone SE 320px): no horizontal scroll, buttons easy to tap.
- Tab through the page: focus order makes sense, focus ring visible.
- (If possible) run a quick accessibility check (e.g. Lighthouse or axe) and fix critical issues.
- [ ] Phase 5 testing passed

---

### Phase 6: Polish and documentation

**Goal:** A presentable, documented single-file app ready to share.

**Tasks:**
- [ ] Visual hierarchy and clarity (timing warnings prominent, one action per button)
- [ ] Optional: dark mode (prefers-color-scheme or toggle)
- [ ] Loading/feedback for external links if desired (e.g. "Opening…" on click)
- [ ] README with: what the app does, how to run (`open index.html` or local server), that no data is collected, link to this implementation plan or research
- [ ] Brief inline code comments for the main sections (data, render, storage, handlers)

**Deliverable:** A presentable, documented single-file app.

**How to test:**
- Do a full pass on one platform (e.g. Instagram): data export → revoke → delete flow makes sense and links work.
- Share with 1–2 people on their phones and note any confusion.
- [ ] Phase 6 testing passed

---

## Design Principles

### Mobile-First
- Large touch targets (44px minimum)
- Vertical scrolling, no horizontal
- Single-column layout for phones
- 2-column for tablets
- 3-column for desktop

### Clarity
- One action per button
- Clear labels (no jargon)
- Prominent timing warnings
- Visual progress indicators

### Trust
- Only official platform links
- No credential collection
- No tracking/analytics
- Open source (can inspect code)

---

## Legal & Safety

### Disclaimers Required
```
⚠️ IMPORTANT DISCLAIMERS:

1. We do not delete accounts for you
   - Platforms require password/2FA confirmation
   - This tool provides guidance and links only

2. No credentials collected
   - Never enter passwords on this site
   - All actions happen on official platform sites

3. Data responsibility
   - Download your data before deleting
   - Deletion is often permanent and irreversible
   - Review platform-specific timing (grace periods)

4. No guarantees
   - Links may change (platforms update flows)
   - Always verify you're on the official platform domain
   - Check URL before entering any information
```

### Terms of Service Compliance
- No scraping
- No automation (headless browsers)
- No reverse engineering
- No ToS violations

---

## OAuth/API Reality Check

### What Works
- **TikTok:** Token revocation via API
- **General:** Reading public data (where allowed)

### What Doesn't Work
- **Instagram/Facebook:** No account deletion API
- **X/Twitter:** No account deletion API
- **Most Platforms:** Deletion requires manual confirmation

### Why OAuth Isn't a Delete Button
- OAuth = authorization for app access
- Scopes typically: read data, post content
- Account deletion = special privileged action
- Requires user password/2FA (can't be delegated)

---

## Testing Plan

### Link Validation
- [ ] Test each link on mobile device
- [ ] Test each link on desktop browser
- [ ] Verify links resolve to official domains
- [ ] Check for redirects (update if needed)

### Browser Compatibility
- [ ] Chrome (mobile)
- [ ] Safari (iOS)
- [ ] Firefox (mobile)
- [ ] Samsung Internet
- [ ] Chrome (desktop)

### LocalStorage
- [ ] Progress persists after refresh
- [ ] Notes persist after refresh
- [ ] Handles localStorage disabled
- [ ] Handles quota exceeded

---

## Future Enhancements (Optional)

### V2 Features
- [ ] Export progress as text file
- [ ] Additional platforms (Discord, Pinterest, etc.)
- [ ] Multi-language support
- [ ] Print-friendly stylesheet
- [ ] Guided walkthrough overlay

### Advanced Features
- [ ] Browser extension version
- [ ] QR codes for mobile handoff
- [ ] Email reminder system (self-hosted)
- [ ] Community-updated link database

---

## Success Metrics (Informal)

### User Success = All 3
1. Found the right deletion page
2. Understood the process (timing, data)
3. Completed deletion without confusion

### Technical Success
- Works on all major mobile browsers
- Loads in <1 second
- No broken links
- Accessible (WCAG AA)

---

## Research: Opt Out Project (Day Ten)

Source: [Day Ten: Leave Social Media](https://www.optoutproject.net/social-media-1/) (Janet Vertesi, The Opt Out Project). They focus on the **sociotechnical** process (plan, remove ties, take data with you, then delete); we use **official platform links only** and do not link to third-party guides.

### Links they use (cross-checked 2026-02)

| Platform | Download / archive (their link) | Delete account (their link) | Our choice |
|----------|----------------------------------|-----------------------------|------------|
| **Facebook** | [facebook.com/help/212802592074644](https://www.facebook.com/help/212802592074644/) | [facebook.com/help/224562897555674](https://www.facebook.com/help/224562897555674/) | Same; plan also has delete_account for deletion. |
| **Instagram** | *(empty on their page)* | [help.instagram.com/139886812848894](https://help.instagram.com/139886812848894/delete-your-instagram-account) | We use Meta Accounts Center / help.instagram.com for both. |
| **Twitter/X** | [theverge.com/.../twitter-archive-download](https://www.theverge.com/23453703/twitter-archive-download-how-to-tweets) (third-party) | [wikihow.com/Delete-a-Twitter-Account](https://www.wikihow.com/Delete-a-Twitter-Account) (third-party) | We use **official only**: help.x.com for archive and deactivation. |
| **TikTok** | [support.tiktok.com/.../requesting-your-data](https://support.tiktok.com/en/account-and-privacy/personalized-ads-and-data/requesting-your-data) | [support.tiktok.com/.../deleting-an-account](https://support.tiktok.com/en/account-and-privacy/deleting-an-account/deleting-an-account) | Same. |
| **LinkedIn** | [linkedin.com/help/.../downloading-your-account-data](https://www.linkedin.com/help/linkedin/answer/a1339364/downloading-your-account-data?lang=en) | [linkedin.com/help/.../delete-your-data-on-linkedin](https://www.linkedin.com/help/linkedin/answer/a1342613/delete-your-data-on-linkedin?lang=en) | Same for data; we also use a1379064 for closing account. |
| **Snapchat** | [help.snapchat.com/.../7012305371156](https://help.snapchat.com/hc/en-us/articles/7012305371156-How-do-I-download-my-data-from-Snapchat) | [help.snapchat.com/.../7012328360596](https://help.snapchat.com/hc/en-us/articles/7012328360596-How-do-I-deactivate-or-delete-my-Snapchat-account) | Same. |

Takeaways:
- **Instagram:** Their “download” link was empty; we rely on Meta/Instagram official help and Accounts Center.
- **X (Twitter):** They use The Verge and WikiHow; we use only help.x.com (official).
- **Facebook delete:** They use `224562897555674`; our plan also lists `delete_account`. Both are official Facebook help; we can use either for “delete” flow.
- Use Opt Out for **process** (roadmap, removing ties, then delete); use our app for **official** data-download and deletion URLs.

---

## Link verification (research)

Checked live URLs 2026-02. Summary:

| Platform | Download / data | Delete / deactivate | Revoke | Notes |
|----------|-----------------|---------------------|--------|--------|
| **Instagram** | facebook.com/help/212802592074644 (Meta) | help.instagram.com/139886812848894/**delete-your-instagram-account** | — | Use full path for delete; base path can show login wall. |
| **Facebook** | 212802592074644 ✓ | delete_account ✓ | — | Both resolve; cookie wall possible. |
| **X** | accessing-your-x-data ✓ | how-to-deactivate-x-account ✓ | — | help.x.com; correct. |
| **TikTok** | requesting-your-data ✓ | .../deleting-an-account/**deleting-an-account** ✓ | developers.tiktok.com (OAuth revoke doc) ✓ | Revoke link is developer API doc; in-app “Manage app permissions” for end users. |
| **Snapchat** | 7012305371156 ✓ | 7012328360596 ✓ | — | help.snapchat.com; correct. |
| **LinkedIn** | a1339364 ✓ | a1379064 ✓ | — | “Download your account data” / “Close and delete”. |
| **Reddit** | reddit.com/settings/data-request | support.reddithelp.com/.../204579509 | — | Data request form confirmed official; delete article may be slow to load. Alternative data help: 360043048352. |
| **Google** | takeout.google.com ✓ | myaccount.google.com/delete-services-or-account ✓ | myaccount.google.com/permissions ✓ | Sign-in required; URLs correct. |

Re-check links periodically; platforms change help paths.

**Verification reports:** [LINK_VERIFICATION_REPORT.md](LINK_VERIFICATION_REPORT.md) (initial); [DEEP_RESEARCH_REPORT.md](DEEP_RESEARCH_REPORT.md) (2026-02-10). **Applied:** Instagram download → `help.instagram.com/181231772500920`; TikTok revoke → end-user support page; revoke button hidden when link is `#`.

**External verification (2026-02-10):** A second pass was run using [VERIFY_LINKS.md](VERIFY_LINKS.md); full results are in [LINK_VERIFICATION_REPORT.md](LINK_VERIFICATION_REPORT.md). All 18 URLs passed. Google’s delete URL redirects to Data & Privacy when not logged in, then to the correct page after sign-in (keep as-is). TikTok revoke link is developer API doc; in-app “Manage app permissions” is the end-user flow.

---

## Resources & References

### Official Platform Documentation
- Meta Accounts Center: https://accountscenter.facebook.com
- TikTok Developer Docs: https://developers.tiktok.com
- X Help Center: https://help.x.com
- Google Account Help: https://support.google.com/accounts

### Inspiration and process guidance
- **Opt Out Project – Day Ten: Leave Social Media:** https://www.optoutproject.net/social-media-1/  
  Read this for the full process: make a plan, remove ties and take contacts with you, download data, then delete. We link only to **official** platform pages (no Verge/WikiHow); their page is the companion for *why* and *how* to leave.

---

## Next Steps

1. **Build MVP** (single HTML file)
2. **Test links** (verify all official URLs work)
3. **User test** (1-2 people try it on phones)
4. **Iterate** based on feedback
5. **Deploy** (GitHub Pages, Netlify, etc.)

---

## Questions to Resolve

1. **Additional platforms?**
   - Discord, Pinterest, WhatsApp, Threads, Bluesky?

2. **Visual style?**
   - Minimal/brutalist vs modern gradient cards
   - Dark mode support?

3. **Export feature?**
   - Download progress/notes as .txt file?

4. **Hosting?**
   - GitHub Pages? Netlify? Custom domain?

---

**Last Updated:** 2026-02-10
**Status:** Planning phase → Ready to build
