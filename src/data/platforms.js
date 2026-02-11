/**
 * Platform list and official links. All 8 from IMPLEMENTATION_PLAN Platform Coverage.
 */
export const PLATFORMS = [
  {
    id: 'instagram',
    name: 'Instagram',
    emoji: '📷',
    timing: 'Immediate deactivation; permanent after deletion confirmed.',
    note: 'Must be logged in. Use Meta Accounts Center for delete/deactivate.',
    links: {
      downloadData: 'https://accountscenter.instagram.com/info_and_permissions/dyi/',
      revokeApps: '#',
      deleteDeactivate: 'https://www.instagram.com/accounts/remove/request/permanent/',
    },
  },
  {
    id: 'facebook',
    name: 'Facebook',
    emoji: '👤',
    timing: '30-day grace period before permanent deletion.',
    note: 'Must be logged in. Download your information before deleting.',
    links: {
      downloadData: 'https://accountscenter.facebook.com/info_and_permissions/dyi/',
      revokeApps: '#',
      deleteDeactivate: 'https://www.facebook.com/help/delete_account',
    },
  },
  {
    id: 'x',
    name: 'X (Twitter)',
    emoji: '𝕏',
    timing: '30-day deactivation window, then permanent deletion.',
    note: 'Must be logged in. Deactivate first; no direct delete button.',
    links: {
      downloadData: 'https://x.com/settings/download_your_data',
      revokeApps: '#',
      deleteDeactivate: 'https://x.com/settings/deactivate',
    },
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    emoji: '🎵',
    timing: 'Varies by region (30 days in some areas).',
    note: 'No web links for delete/download — use app: Profile → Menu → Settings and privacy → Manage account (delete) or Download your data.',
    links: {
      downloadData: 'https://support.tiktok.com/en/account-and-privacy/personalized-ads-and-data/requesting-your-data',
      revokeApps: 'https://support.tiktok.com/en/safety-hc/account-and-user-safety/connect-to-third-party-apps',
      deleteDeactivate: 'https://support.tiktok.com/en/account-and-privacy/deleting-an-account/deleting-an-account',
    },
  },
  {
    id: 'snapchat',
    name: 'Snapchat',
    emoji: '👻',
    timing: '30-day grace period.',
    note: 'Must be logged in. Delete via accounts portal.',
    links: {
      downloadData: 'https://accounts.snapchat.com/accounts/downloadmydata',
      revokeApps: '#',
      deleteDeactivate: 'https://accounts.snapchat.com/accounts/delete_account',
    },
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    emoji: '💼',
    timing: 'Immediate; 14-day data retention.',
    note: 'Close account via Settings → Account preferences.',
    links: {
      downloadData: 'https://www.linkedin.com/mypreferences/d/download-my-data',
      revokeApps: '#',
      deleteDeactivate: 'https://www.linkedin.com/psettings/account-management',
    },
  },
  {
    id: 'reddit',
    name: 'Reddit',
    emoji: '🤖',
    timing: 'Immediate; irreversible. Posts may remain as [deleted].',
    note: 'User settings → Delete account.',
    links: {
      downloadData: 'https://www.reddit.com/settings/data-request',
      revokeApps: '#',
      deleteDeactivate: 'https://www.reddit.com/settings/account',
    },
  },
  {
    id: 'google',
    name: 'Google (YouTube)',
    emoji: '🔍',
    timing: 'Varies by service; account deletion has grace period.',
    note: 'Data & privacy settings; can delete services or entire account.',
    links: {
      downloadData: 'https://takeout.google.com/',
      revokeApps: 'https://myaccount.google.com/permissions',
      deleteDeactivate: 'https://myaccount.google.com/delete-services-or-account',
    },
  },
]
