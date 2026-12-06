import { EXTERNAL_URLS } from './site';
import type { GameCreditsChapterContent } from './types';

export const gameCreditsChapter: GameCreditsChapterContent = {
  id: 'credits',
  eyebrow: 'Chapter 03 · Arcade & Console HUD',
  title: 'Game Credits',
  subtitle:
    'Official AAA video game production credits recorded on MobyGames, supporting the engineering and infrastructure behind global launches.',
  mobyPersonId: '1995926',
  hudBadge: 'MOBY ID · 1995926 · VERIFIED CREDITS',
  mobygamesCta: {
    label: 'View Official MobyGames Profile',
    href: EXTERNAL_URLS.mobygames,
    ariaLabel: 'View Thomas Lamirault official profile on MobyGames (opens in a new tab)',
  },
  fieldLabels: {
    alsoKnownAs: 'Also known as',
    creditedRole: 'Credited Role',
    publisher: 'Publisher',
    leadDeveloper: 'Lead Developer',
    mobyGameId: 'MobyGames Game ID',
  },
  credits: [
    {
      id: 'shadows',
      gameTitle: "Assassin's Creed: Shadows",
      alsoKnownAs: "Assassin's Creed: Codename Red",
      releaseYear: 2025,
      publisher: 'Ubisoft',
      leadDeveloper: 'Ubisoft Quebec',
      creditedRole: 'Credited Contributor — Ubisoft',
      mobyGameId: '239204',
      motifAriaLabel:
        "Original stealth blade and moon geometric crest for Assassin's Creed: Shadows",
    },
    {
      id: 'skull-and-bones',
      gameTitle: 'Skull and Bones',
      releaseYear: 2024,
      publisher: 'Ubisoft',
      leadDeveloper: 'Ubisoft Singapore',
      creditedRole: 'Credited Contributor — Ubisoft',
      motifAriaLabel: 'Original maritime compass rose and crest for Skull and Bones',
    },
  ],
};
