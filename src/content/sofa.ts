import { EXTERNAL_URLS } from './site';
import type { SoFaChapterContent } from './types';

export const sofaChapter: SoFaChapterContent = {
  id: 'sofa',
  eyebrow: 'Chapter 02 · Automated Software Factory',
  title: 'SoFa',
  tagline:
    'Software factory — fully automated software engineering end to end, with human in control.',
  metaBadge: 'This very website is built, tested, and shipped by SoFa.',
  githubCta: {
    label: 'Explore SoFa on GitHub',
    href: EXTERNAL_URLS.sofaGithub,
    ariaLabel: 'Explore the SoFa repository on GitHub (opens in a new tab)',
  },
  sceneAriaLabel:
    'Factory Scene showing Thomas sitting relaxed on a warmly lit sofa with glasses and a coffee mug while four robots execute Spec, Code, Test, and Deploy.',
  stagesAriaLabel: 'SoFa delivery stages',
  humanInControlLabel: 'HUMAN IN CONTROL',
  triggerBuildLabel: 'Trigger Build',
  buildingLabel: 'Running SoFa Build…',
  idleTerminalLine: 'sofa@workshop:~$ ready — select a stage or trigger a live build',
  deployedStatusLine: 'Deployed to Vercel ✓',
  terminalHeading: 'SoFa Workshop Log',
  statusReadyLabel: 'READY',
  statusBuildingLabel: 'BUILDING',
  telemetryActivePrefix: 'ACTIVE STATION',
  telemetryGreenPrefix: 'SOFA BUILD GREEN',
  pillarPrefix: 'PILLAR',
  stages: [
    {
      id: 'spec',
      label: 'Spec',
      robotName: 'Spec Scanner Bot',
      caption: 'Scanning docs/SPEC.md, ADRs, and domain vocabulary into executable contracts.',
      terminalCommand: 'sofa spec --verify docs/SPEC.md',
      terminalOutput: '[spec] Blueprint validated · 4 Chapters · 0 ambiguities',
    },
    {
      id: 'code',
      label: 'Code',
      robotName: 'Code Welder Bot',
      caption: 'Assembling strict TypeScript modules, animated SVGs, and typed Chapter content.',
      terminalCommand: 'sofa code --strict --apply',
      terminalOutput: '[code] Compiled typed modules & SVG scenes cleanly',
    },
    {
      id: 'test',
      label: 'Test',
      robotName: 'QA Verifier Bot',
      caption: 'Running ESLint, typecheck, Vitest component checks, and Playwright E2E suites.',
      terminalCommand: 'sofa test --unit --e2e',
      terminalOutput: '[test] All unit, accessibility & viewport checks green ✓',
    },
    {
      id: 'deploy',
      label: 'Deploy',
      robotName: 'Launch Pad Bot',
      caption: 'Packaging the production build and shipping directly to Vercel.',
      terminalCommand: 'sofa deploy --target vercel',
      terminalOutput: '[deploy] Production bundle uploaded & edge verified',
    },
  ],
  pillars: [
    {
      id: 'end-to-end-automation',
      title: 'End-to-End Automation',
      description: 'From specification to code, automated tests, and production deployment.',
    },
    {
      id: 'human-in-control',
      title: 'Human in Control',
      description:
        'You set the intent, validate key decisions, and stay in command—even from the sofa.',
    },
    {
      id: 'self-proving-factory',
      title: 'Self-Proving Factory',
      description: 'This very website is built, verified, and shipped by SoFa.',
    },
  ],
};
