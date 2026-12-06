import { MotionReveal } from '@/components/MotionReveal';
import type { ProfileChapterContent } from '@/content';

export interface ProfileChapterProps {
  content: ProfileChapterContent;
}

export function ProfileChapter({ content }: ProfileChapterProps) {
  return (
    <section
      id={content.id}
      aria-labelledby="profile-heading"
      className="relative min-h-screen bg-[#faf9f6] px-5 pt-28 pb-24 text-slate-900 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-5xl">
        {/* Editorial Hero */}
        <MotionReveal>
          <p className="mb-4 font-mono text-xs font-semibold tracking-[0.2em] text-emerald-800 uppercase">
            {content.eyebrow}
          </p>
          <h1
            id="profile-heading"
            className="font-serif text-4xl font-semibold tracking-tight text-slate-950 sm:text-6xl"
          >
            {content.name}
          </h1>
          <p className="mt-4 max-w-3xl text-lg font-medium text-slate-700 sm:text-xl">
            {content.headline}
          </p>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-slate-700 sm:text-lg">
            {content.bio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={content.linkedinCta.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={content.linkedinCta.ariaLabel}
              className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950"
            >
              <span>{content.linkedinCta.label}</span>
              <span aria-hidden="true">↗</span>
            </a>

            <a
              href={content.exploreCta.href}
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition-colors hover:border-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950"
            >
              <span>{content.exploreCta.label}</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </MotionReveal>

        {/* Core Expertise */}
        <MotionReveal className="mt-20 border-t border-slate-200 pt-14" delay={0.05}>
          <div className="mb-8 flex items-baseline justify-between gap-4">
            <h2 className="font-serif text-2xl font-semibold text-slate-950 sm:text-3xl">
              {content.expertiseHeading}
            </h2>
            <span className="font-mono text-xs tracking-widest text-slate-500 uppercase">
              {content.expertiseCountLabel}
            </span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {content.expertisePillars.map((pillar, index) => (
              <article
                key={pillar.id}
                className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-colors hover:border-emerald-700/40"
              >
                <span className="font-mono text-xs font-semibold text-emerald-800">
                  0{index + 1}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-slate-950">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">{pillar.description}</p>
              </article>
            ))}
          </div>
        </MotionReveal>

        {/* Synthesized Career Milestones Timeline */}
        <MotionReveal className="mt-20 border-t border-slate-200 pt-14" delay={0.08}>
          <div className="mb-10 flex items-baseline justify-between gap-4">
            <h2 className="font-serif text-2xl font-semibold text-slate-950 sm:text-3xl">
              {content.milestonesHeading}
            </h2>
            <span className="font-mono text-xs tracking-widest text-slate-500 uppercase">
              {content.milestonesSpanLabel}
            </span>
          </div>

          <ol className="relative space-y-8 border-l border-slate-300 pl-6 sm:pl-8">
            {content.careerMilestones.map((milestone) => (
              <li key={milestone.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-[31px] h-3 w-3 rounded-full border-2 border-emerald-800 bg-[#faf9f6] sm:-left-[39px]"
                />
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-base font-semibold text-slate-950 sm:text-lg">
                    <span>{milestone.organization}</span>
                    <span className="mx-2 text-slate-400" aria-hidden="true">
                      —
                    </span>
                    <span className="font-serif font-medium text-emerald-900">
                      {milestone.title}
                    </span>
                  </h3>
                  <p className="font-mono text-xs text-slate-600">
                    {milestone.period}
                    {milestone.location ? ` · ${milestone.location}` : ''}
                  </p>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">{milestone.summary}</p>
              </li>
            ))}
          </ol>
        </MotionReveal>

        {/* Compact Education Metadata */}
        <MotionReveal className="mt-16 border-t border-slate-200 pt-8" delay={0.1}>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-8">
            <h2 className="shrink-0 font-mono text-xs font-semibold tracking-widest text-slate-500 uppercase">
              {content.educationHeading}
            </h2>
            <ul className="flex flex-col gap-2 text-sm text-slate-700 sm:flex-row sm:flex-wrap sm:gap-x-8">
              {content.education.map((entry) => (
                <li key={entry.id}>
                  <span className="font-semibold text-slate-900">{entry.institution}</span>
                  <span> — {entry.degree}, </span>
                  <span className="font-mono text-xs text-slate-600">{entry.period}</span>
                </li>
              ))}
            </ul>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
