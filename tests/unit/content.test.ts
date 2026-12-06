import { describe, expect, it } from 'vitest';
import {
  chapterNavItems,
  footerContent,
  gameCreditsChapter,
  patronageChapter,
  profileChapter,
  siteMetadata,
  sofaChapter,
} from '@/content';

const HTTPS_URL_PATTERN = /^https:\/\/[^\s]+$/;

describe('Showcase static content integrity', () => {
  it('defines all four Chapters in canonical narrative order', () => {
    expect(chapterNavItems.map((item) => item.id)).toEqual([
      'profile',
      'sofa',
      'credits',
      'patronage',
    ]);
    expect(chapterNavItems.map((item) => item.label)).toEqual([
      'Profile',
      'SoFa',
      'Credits',
      'Support',
    ]);
  });

  it('uses valid HTTPS external URLs matching all four official platforms', () => {
    const expectedUrls = {
      linkedin: 'https://www.linkedin.com/in/thomas-lamirault/',
      sofaGithub: 'https://github.com/ThomasLamirault/sofa',
      mobygames: 'https://www.mobygames.com/person/1995926/thomas-lamirault/',
      patreon: 'https://www.patreon.com/c/ThomasLamirault',
    };

    expect(profileChapter.linkedinCta.href).toBe(expectedUrls.linkedin);
    expect(sofaChapter.githubCta.href).toBe(expectedUrls.sofaGithub);
    expect(gameCreditsChapter.mobygamesCta.href).toBe(expectedUrls.mobygames);
    expect(patronageChapter.patreonCta.href).toBe(expectedUrls.patreon);

    const allExternalUrls = [
      profileChapter.linkedinCta.href,
      sofaChapter.githubCta.href,
      gameCreditsChapter.mobygamesCta.href,
      patronageChapter.patreonCta.href,
      ...footerContent.links.map((link) => link.href),
    ];

    for (const url of allExternalUrls) {
      expect(url).toMatch(HTTPS_URL_PATTERN);
    }

    expect(footerContent.links.map((link) => link.href)).toEqual([
      expectedUrls.linkedin,
      expectedUrls.sofaGithub,
      expectedUrls.mobygames,
      expectedUrls.patreon,
    ]);
  });

  it('includes all required Career Milestones, Core Expertise pillars, and Education in the Profile Chapter', () => {
    expect(profileChapter.id).toBe('profile');
    expect(profileChapter.expertisePillars).toHaveLength(4);
    expect(profileChapter.careerMilestones).toHaveLength(7);
    expect(profileChapter.careerMilestones.map((m) => `${m.organization} — ${m.title}`)).toEqual([
      'Ubisoft — Associate Director',
      'Ubisoft — IT Manager',
      'Ubisoft — Architect Team Lead',
      'BlaBlaCar — Engineering Manager & Data Software Architect',
      'Bouygues Telecom — Software Architect Big Data',
      'Ericsson — Solution Architect & Software Engineer',
      'Logica — Software Engineer & Analyst',
    ]);
    expect(profileChapter.education).toHaveLength(2);
  });

  it('defines the four Factory Scene stages and three SoFa pillars', () => {
    expect(sofaChapter.id).toBe('sofa');
    expect(sofaChapter.title).toBe('SoFa');
    expect(sofaChapter.stages.map((s) => s.label)).toEqual(['Spec', 'Code', 'Test', 'Deploy']);
    expect(sofaChapter.pillars).toHaveLength(3);
  });

  it('includes both official MobyGames Game Credits with accurate metadata', () => {
    expect(gameCreditsChapter.id).toBe('credits');
    expect(gameCreditsChapter.mobyPersonId).toBe('1995926');
    expect(gameCreditsChapter.credits).toHaveLength(2);

    const [shadows, skullAndBones] = gameCreditsChapter.credits;
    expect(shadows.gameTitle).toBe("Assassin's Creed: Shadows");
    expect(shadows.alsoKnownAs).toBe("Assassin's Creed: Codename Red");
    expect(shadows.releaseYear).toBe(2025);
    expect(shadows.publisher).toBe('Ubisoft');
    expect(shadows.leadDeveloper).toBe('Ubisoft Quebec');
    expect(shadows.creditedRole).toBe('Credited Contributor — Ubisoft');
    expect(shadows.mobyGameId).toBe('239204');

    expect(skullAndBones.gameTitle).toBe('Skull and Bones');
    expect(skullAndBones.releaseYear).toBe(2024);
    expect(skullAndBones.publisher).toBe('Ubisoft');
    expect(skullAndBones.leadDeveloper).toBe('Ubisoft Singapore');
    expect(skullAndBones.creditedRole).toBe('Credited Contributor — Ubisoft');
  });

  it('defines the three tier-free Patronage Pillars and attribution footer', () => {
    expect(patronageChapter.id).toBe('patronage');
    expect(patronageChapter.title).toBe('Support the Craft');
    expect(patronageChapter.pillars.map((p) => p.title)).toEqual([
      'Open-Source SoFa',
      'Indie Video Games',
      'Building in Public',
    ]);
    expect(footerContent.copyright).toContain('Thomas Lamirault');
    expect(footerContent.attribution).toBe('Built & shipped by SoFa.');
  });

  it('contains zero TODO or placeholder copy across all static content modules', () => {
    const serialized = JSON.stringify({
      siteMetadata,
      chapterNavItems,
      profileChapter,
      sofaChapter,
      gameCreditsChapter,
      patronageChapter,
      footerContent,
    });

    expect(serialized).not.toMatch(/\b(TODO|TBD|FIXME|lorem ipsum|placeholder)\b/i);
  });
});
