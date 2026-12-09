import type { ComponentType } from 'react';
import type { SocialKind } from '../../data/content';
import { InstagramLogo, TelegramLogo, VkLogo, WhatsAppLogo } from './Icons';

export const SOCIAL_LABELS: Record<SocialKind, string> = {
  instagram: 'Instagram',
  whatsapp: 'WhatsApp',
  telegram: 'Telegram',
  vk: 'ВКонтакте',
};

const ICONS: Record<SocialKind, ComponentType<{ size?: number }>> = {
  instagram: InstagramLogo,
  whatsapp: WhatsAppLogo,
  telegram: TelegramLogo,
  vk: VkLogo,
};

export function SocialIcon({ kind, size = 24 }: { kind: SocialKind; size?: number }) {
  const Icon = ICONS[kind];
  return <Icon size={size} />;
}
