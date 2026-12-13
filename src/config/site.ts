/**
 * Central site configuration for SoccerPro.
 * Set VITE_WHATSAPP_INVITE_URL and VITE_CONTACT_EMAIL in .env (or edit below)
 * before building for production deployment.
 */
export const WHATSAPP_INVITE_URL =
  import.meta.env.VITE_WHATSAPP_INVITE_URL ||
  'https://whatsapp.com/channel/0029VaSoccerProLive';

export const CONTACT_EMAIL =
  import.meta.env.VITE_CONTACT_EMAIL || 'support@soccerpro.com';

export const SITE_META = {
  brandName: 'SoccerPro',
  tagline: 'Live Scores • Fixtures • Updates',
  whatsappLabel: 'Join Our WhatsApp',
  legalUpdatedDate: 'December 12, 2026',
} as const;
