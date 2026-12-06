import { MotionReveal } from '@/components/MotionReveal';
import { FactoryScene } from '@/components/scenes/FactoryScene';
import type { SoFaChapterContent } from '@/content';

export interface SoFaChapterProps {
  content: SoFaChapterContent;
}

export function SoFaChapter({ content }: SoFaChapterProps) {
  return (
    <section
      id={content.id}
      aria-labelledby="sofa-heading"
      className="sofa-workshop-surface relative min-h-screen bg-[#091122] px-5 py-24 text-slate-100 sm:px-8 lg:px-12"
    >
      {/* Top editorial-to-workshop gradient bridge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#faf9f6]/12 to-transparent"
      />

      <div className="relative mx-auto max-w-5xl">
        <MotionReveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="mb-3 font-mono text-xs font-semibold tracking-[0.2em] text-cyan-300 uppercase">
                {content.eyebrow}
              </p>

              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-3.5 py-1 font-mono text-xs text-amber-200">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-400" />
                <span>{content.metaBadge}</span>
              </div>

              <h2
                id="sofa-heading"
                className="mt-5 font-mono text-4xl font-bold tracking-tight text-white sm:text-6xl"
              >
                {content.title}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-300 sm:text-xl">
                {content.tagline}
              </p>
            </div>

            <a
              href={content.githubCta.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={content.githubCta.ariaLabel}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-cyan-300/60 bg-cyan-400/10 px-5 py-3 font-mono text-sm font-semibold text-cyan-200 transition-colors hover:bg-cyan-400 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
            >
              <span>{content.githubCta.label}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </MotionReveal>

        {/* Interactive Factory Scene Centerpiece */}
        <MotionReveal className="mt-10" delay={0.06}>
          <FactoryScene content={content} />
        </MotionReveal>

        {/* 3 Key Pillars */}
        <MotionReveal className="mt-12 grid gap-5 md:grid-cols-3" delay={0.1}>
          {content.pillars.map((pillar, index) => (
            <article
              key={pillar.id}
              className="rounded-2xl border border-slate-800 bg-slate-900/75 p-6 backdrop-blur"
            >
              <span className="font-mono text-xs font-semibold text-amber-300">
                {content.pillarPrefix} 0{index + 1}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-white">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{pillar.description}</p>
            </article>
          ))}
        </MotionReveal>
      </div>
    </section>
  );
}
