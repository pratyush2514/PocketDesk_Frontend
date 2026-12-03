export const base = import.meta.env.BASE_URL;
export const bot = 'https://t.me/PocketDeskAppBot';

export function httpsUrl(value: string | undefined) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url : undefined;
  } catch {
    return undefined;
  }
}

const contactEmail = import.meta.env.PUBLIC_POCKETDESK_CONTACT_EMAIL?.trim();
export const contact = /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(contactEmail ?? '')
  ? `mailto:${contactEmail}`
  : httpsUrl(import.meta.env.PUBLIC_POCKETDESK_SUPPORT_URL)?.href;
export const checkout = httpsUrl(import.meta.env.PUBLIC_POCKETDESK_CHECKOUT_URL);
export const analyticsEnabled = import.meta.env.PUBLIC_POSTHOG_KEY?.trim().startsWith('phc_') ?? false;

export const trustPages = [
  { slug: 'privacy', title: 'Privacy Policy' },
  { slug: 'security', title: 'Security' },
  { slug: 'terms', title: 'Terms and Conditions' },
] as const;
