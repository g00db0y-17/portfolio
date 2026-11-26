export interface SocialChannel {
  id: 'whatsapp' | 'email' | 'linkedin' | 'facebook' | 'instagram';
  label: string;
  handleOrDisplay: string;
  href: string | null;
  configured: boolean;
  configHint: string;
}

export const CONTACT_EMAIL = 'freelancerrafi44@gmail.com';
export const HOTLINE_NUMBER = '09649-500080';
export const HOTLINE_TEL_HREF = 'tel:09649500080';

export const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    id: 'email',
    label: 'Email',
    handleOrDisplay: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    configured: true,
    configHint: 'Direct email inquiry',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    handleOrDisplay: '+880 1637-715707',
    href: 'https://wa.me/8801637715707',
    configured: true,
    configHint: 'Direct WhatsApp chat',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handleOrDisplay: 'in/imam-hasan01',
    href: 'https://bd.linkedin.com/in/imam-hasan01',
    configured: true,
    configHint: 'LinkedIn profile',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    handleOrDisplay: '@IAMRAFI01',
    href: 'https://www.facebook.com/IAMRAFI01',
    configured: true,
    configHint: 'Facebook profile',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handleOrDisplay: '@i__m_rafi_',
    href: 'https://www.instagram.com/i__m_rafi_/',
    configured: true,
    configHint: 'Instagram profile',
  },
];
