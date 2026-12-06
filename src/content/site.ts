import type { ChapterNavItem, FooterContent, SiteMetadataContent } from './types';

export const EXTERNAL_URLS = {
  linkedin: 'https://www.linkedin.com/in/thomas-lamirault/',
  sofaGithub: 'https://github.com/ThomasLamirault/sofa',
  mobygames: 'https://www.mobygames.com/person/1995926/thomas-lamirault/',
  patreon: 'https://www.patreon.com/c/ThomasLamirault',
} as const;

export const siteMetadata: SiteMetadataContent = {
  title: 'Thomas Lamirault — Engineering Leader, SoFa Creator & Game Credits',
  description:
    'Personal showcase of Thomas Lamirault: Associate Director at Ubisoft, creator of SoFa (Software Factory), credited AAA contributor, and indie craft builder.',
  author: 'Thomas Lamirault',
  ogTitle: 'Thomas Lamirault',
  ogSubtitle: 'Engineering Leader · Creator of SoFa · AAA Game Credits',
  ogBadge: 'Built & Shipped by SoFa',
  navigationAriaLabel: 'Chapter navigation',
};

export const chapterNavItems: readonly ChapterNavItem[] = [
  {
    id: 'profile',
    label: 'Profile',
    href: '#profile',
    surfaceTheme: 'light',
  },
  {
    id: 'sofa',
    label: 'SoFa',
    href: '#sofa',
    surfaceTheme: 'dark',
  },
  {
    id: 'credits',
    label: 'Credits',
    href: '#credits',
    surfaceTheme: 'dark',
  },
  {
    id: 'patronage',
    label: 'Support',
    href: '#patronage',
    surfaceTheme: 'light',
  },
] as const;

export const footerContent: FooterContent = {
  links: [
    {
      label: 'LinkedIn',
      href: EXTERNAL_URLS.linkedin,
      ariaLabel: 'Thomas Lamirault on LinkedIn (opens in a new tab)',
    },
    {
      label: 'GitHub (SoFa)',
      href: EXTERNAL_URLS.sofaGithub,
      ariaLabel: 'SoFa repository on GitHub (opens in a new tab)',
    },
    {
      label: 'MobyGames',
      href: EXTERNAL_URLS.mobygames,
      ariaLabel: 'Thomas Lamirault credits on MobyGames (opens in a new tab)',
    },
    {
      label: 'Patreon',
      href: EXTERNAL_URLS.patreon,
      ariaLabel: 'Support Thomas Lamirault on Patreon (opens in a new tab)',
    },
  ],
  copyright: '© Thomas Lamirault',
  attribution: 'Built & shipped by SoFa.',
};
