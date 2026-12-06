import { EXTERNAL_URLS } from './site';
import type { PatronageChapterContent } from './types';

export const patronageChapter: PatronageChapterContent = {
  id: 'patronage',
  eyebrow: 'Chapter 04 · Community Patronage',
  stickerLabel: 'OPEN SUPPORT · PURE CRAFT',
  title: 'Support the Craft',
  pitch: 'Help me keep building SoFa and video games.',
  patreonCta: {
    label: 'Support on Patreon',
    href: EXTERNAL_URLS.patreon,
    ariaLabel: 'Support Thomas Lamirault on Patreon (opens in a new tab)',
  },
  pillars: [
    {
      id: 'open-source-sofa',
      title: 'Open-Source SoFa',
      description: 'Funding ongoing work on automated software engineering tools.',
      accent: 'coral',
    },
    {
      id: 'indie-video-games',
      title: 'Indie Video Games',
      description: 'Supporting personal video game creation and prototypes.',
      accent: 'electric',
    },
    {
      id: 'building-in-public',
      title: 'Building in Public',
      description: 'Sharing architecture insights, experiments, and demos along the way.',
      accent: 'emerald',
    },
  ],
};
