import { MotionReveal } from '@/components/MotionReveal';
import { ArcadeTrophyIcon, GameCreditMotif } from '@/components/scenes/GameCreditsMotifs';
import type { GameCreditsChapterContent } from '@/content';

export interface GameCreditsChapterProps {
  content: GameCreditsChapterContent;
}

export function GameCreditsChapter({ content }: GameCreditsChapterProps) {
  return (
    <section
      id={content.id}
      aria-labelledby="credits-heading"
      className="arcade-hud-surface relative min-h-screen bg-[#0c0a24] px-5 py-24 text-slate-100 sm:px-8 lg:px-12"
    >
      {/* Neon divider line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-fuchsia-400/70 to-transparent"
      />

      <div className="relative mx-auto max-w-5xl">
        <MotionReveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="mb-3 font-mono text-xs font-semibold tracking-[0.2em] text-fuchsia-300 uppercase">
                {content.eyebrow}
              </p>

              <div className="inline-flex items-center gap-2 rounded-md border border-amber-300/40 bg-amber-300/10 px-3 py-1 font-mono text-xs font-semibold tracking-wider text-amber-200">
                <ArcadeTrophyIcon />
                <span>{content.hudBadge}</span>
              </div>

              <h2
                id="credits-heading"
                className="mt-5 font-mono text-4xl font-bold tracking-tight text-white sm:text-6xl"
              >
                {content.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-indigo-100/85 sm:text-lg">
                {content.subtitle}
              </p>
            </div>

            <a
              href={content.mobygamesCta.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={content.mobygamesCta.ariaLabel}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-fuchsia-400/70 bg-fuchsia-500/15 px-5 py-3 font-mono text-sm font-semibold text-fuchsia-100 transition-colors hover:bg-fuchsia-400 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fuchsia-300"
            >
              <span>{content.mobygamesCta.label}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </MotionReveal>

        {/* Balanced two-card AAA Game Credit showcase (no filter/search bar) */}
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {content.credits.map((credit, index) => (
            <MotionReveal key={credit.id} delay={0.06 * (index + 1)}>
              <article
                tabIndex={0}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-indigo-400/30 bg-[#131036]/90 shadow-xl shadow-black/40 transition-all hover:border-cyan-300/80 focus-visible:border-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
              >
                {/* Arcade selection corner brackets on hover and keyboard focus */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2 left-2 z-10 h-4 w-4 border-t-2 border-l-2 border-cyan-300/0 transition-colors group-hover:border-cyan-300 group-focus-visible:border-cyan-300"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2 right-2 z-10 h-4 w-4 border-t-2 border-r-2 border-cyan-300/0 transition-colors group-hover:border-cyan-300 group-focus-visible:border-cyan-300"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2 left-2 z-10 h-4 w-4 border-b-2 border-l-2 border-fuchsia-400/0 transition-colors group-hover:border-fuchsia-400 group-focus-visible:border-fuchsia-400"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2 bottom-2 z-10 h-4 w-4 border-r-2 border-b-2 border-fuchsia-400/0 transition-colors group-hover:border-fuchsia-400 group-focus-visible:border-fuchsia-400"
                />

                {/* Bespoke original SVG crest */}
                <div className="relative aspect-[2/1] w-full overflow-hidden border-b border-indigo-400/25">
                  <GameCreditMotif motifId={credit.id} ariaLabel={credit.motifAriaLabel} />
                  <span className="absolute top-3 right-3 rounded bg-slate-950/85 px-2.5 py-1 font-mono text-xs font-bold tracking-wider text-amber-300 ring-1 ring-amber-300/40">
                    {credit.releaseYear}
                  </span>
                </div>

                {/* Game Credit details */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-2xl font-bold tracking-tight text-white">
                        {credit.gameTitle}
                      </h3>
                      {credit.alsoKnownAs && (
                        <p className="mt-1 font-mono text-xs text-cyan-200/90">
                          {content.fieldLabels.alsoKnownAs}: {credit.alsoKnownAs}
                        </p>
                      )}
                    </div>
                  </div>

                  <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-indigo-400/20 pt-5 text-sm">
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="font-mono text-xs tracking-wider text-indigo-300 uppercase">
                        {content.fieldLabels.creditedRole}
                      </dt>
                      <dd className="text-right font-semibold text-amber-200">
                        {credit.creditedRole}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="font-mono text-xs tracking-wider text-indigo-300 uppercase">
                        {content.fieldLabels.publisher}
                      </dt>
                      <dd className="text-right text-slate-100">{credit.publisher}</dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="font-mono text-xs tracking-wider text-indigo-300 uppercase">
                        {content.fieldLabels.leadDeveloper}
                      </dt>
                      <dd className="text-right text-slate-100">{credit.leadDeveloper}</dd>
                    </div>
                    {credit.mobyGameId && (
                      <div className="flex items-baseline justify-between gap-4">
                        <dt className="font-mono text-xs tracking-wider text-indigo-300 uppercase">
                          {content.fieldLabels.mobyGameId}
                        </dt>
                        <dd className="font-mono text-xs text-cyan-300">{credit.mobyGameId}</dd>
                      </div>
                    )}
                  </dl>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
