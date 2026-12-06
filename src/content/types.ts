export type ChapterId = 'profile' | 'sofa' | 'credits' | 'patronage';

export type ChapterSurfaceTheme = 'light' | 'dark';

export interface ChapterNavItem {
  id: ChapterId;
  label: string;
  href: `#${ChapterId}`;
  surfaceTheme: ChapterSurfaceTheme;
}

export interface ExternalLink {
  label: string;
  href: string;
  ariaLabel: string;
}

export interface SiteMetadataContent {
  title: string;
  description: string;
  author: string;
  ogTitle: string;
  ogSubtitle: string;
  ogBadge: string;
  navigationAriaLabel: string;
}

export interface ContentPillar {
  id: string;
  title: string;
  description: string;
}

export interface CareerMilestone {
  id: string;
  organization: string;
  title: string;
  period: string;
  location?: string;
  summary: string;
}

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  period: string;
}

export interface ProfileChapterContent {
  id: 'profile';
  eyebrow: string;
  name: string;
  headline: string;
  bio: string;
  linkedinCta: ExternalLink;
  exploreCta: {
    label: string;
    href: `#${ChapterId}`;
  };
  expertiseHeading: string;
  expertiseCountLabel: string;
  expertisePillars: readonly ContentPillar[];
  milestonesHeading: string;
  milestonesSpanLabel: string;
  careerMilestones: readonly CareerMilestone[];
  educationHeading: string;
  education: readonly EducationEntry[];
}

export type FactoryStageId = 'spec' | 'code' | 'test' | 'deploy';

export interface FactoryStage {
  id: FactoryStageId;
  label: string;
  robotName: string;
  caption: string;
  terminalCommand: string;
  terminalOutput: string;
}

export interface SoFaChapterContent {
  id: 'sofa';
  eyebrow: string;
  title: string;
  tagline: string;
  metaBadge: string;
  githubCta: ExternalLink;
  sceneAriaLabel: string;
  stagesAriaLabel: string;
  humanInControlLabel: string;
  triggerBuildLabel: string;
  buildingLabel: string;
  idleTerminalLine: string;
  deployedStatusLine: string;
  terminalHeading: string;
  statusReadyLabel: string;
  statusBuildingLabel: string;
  telemetryActivePrefix: string;
  telemetryGreenPrefix: string;
  pillarPrefix: string;
  stages: readonly FactoryStage[];
  pillars: readonly ContentPillar[];
}

export type GameCreditMotifId = 'shadows' | 'skull-and-bones';

export interface GameCredit {
  id: GameCreditMotifId;
  gameTitle: string;
  alsoKnownAs?: string;
  releaseYear: number;
  publisher: string;
  leadDeveloper: string;
  creditedRole: string;
  mobyGameId?: string;
  motifAriaLabel: string;
}

export interface GameCreditsChapterContent {
  id: 'credits';
  eyebrow: string;
  title: string;
  subtitle: string;
  mobyPersonId: string;
  hudBadge: string;
  mobygamesCta: ExternalLink;
  fieldLabels: {
    alsoKnownAs: string;
    creditedRole: string;
    publisher: string;
    leadDeveloper: string;
    mobyGameId: string;
  };
  credits: readonly GameCredit[];
}

export interface PatronagePillar extends ContentPillar {
  accent: 'coral' | 'electric' | 'emerald';
}

export interface PatronageChapterContent {
  id: 'patronage';
  eyebrow: string;
  stickerLabel: string;
  title: string;
  pitch: string;
  patreonCta: ExternalLink;
  pillars: readonly PatronagePillar[];
}

export interface FooterContent {
  links: readonly ExternalLink[];
  copyright: string;
  attribution: string;
}
