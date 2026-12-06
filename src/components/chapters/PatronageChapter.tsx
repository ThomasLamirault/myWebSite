import { MotionReveal } from '@/components/MotionReveal';
import type { PatronageChapterContent, PatronagePillar } from '@/content';

export interface PatronageChapterProps {
  content: PatronageChapterContent;
}

const PILLAR_BADGE_STYLES: Record<PatronagePillar['accent'], string> = {
  coral: 'bg-[#ff5a5f] text-black',
  electric: 'bg-[#60a5fa] text-black',
  emerald: 'bg-[#34d399] text-black',
};

export function PatronageChapter({ content }: PatronageChapterProps) {
  return (
    <section
      id={content.id}
      aria-labelledby="patronage-heading"
      className="pop-halftone-surface relative flex min-h-screen flex-col justify-center bg-[#fef08a] text-black"
    >
      {/* Bold neo-brutalist divider */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-3 w-full border-y-[3px] border-black bg-[#ff5a5f]"
      />

      <div className="relative px-5 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-5xl">
          <MotionReveal>
            <div className="pop-frame group relative rounded-3xl border-[3px] border-black bg-[#fffbeb] p-8 shadow-[8px_8px_0_#000] sm:p-12">
              {/* Playful decorative pop sticker & confetti motifs */}
              <div
                aria-hidden="true"
                className="pop-sticker absolute -top-5 right-6 hidden rounded-full border-[3px] border-black bg-[#ff5a5f] px-4 py-1.5 font-mono text-xs font-black tracking-wider text-black uppercase shadow-[4px_4px_0_#000] sm:block"
              >
                {content.stickerLabel}
              </div>
              <span
                aria-hidden="true"
                className="pop-confetti absolute -bottom-4 left-8 hidden h-7 w-7 rotate-12 rounded-md border-[3px] border-black bg-[#60a5fa] shadow-[3px_3px_0_#000] sm:block"
              />
              <span
                aria-hidden="true"
                className="pop-confetti-delayed absolute right-14 -bottom-3 hidden h-6 w-6 rounded-full border-[3px] border-black bg-[#34d399] shadow-[3px_3px_0_#000] sm:block"
              />

              <p className="font-mono text-xs font-black tracking-[0.18em] text-black uppercase">
                {content.eyebrow}
              </p>

              <h2
                id="patronage-heading"
                className="mt-4 text-4xl font-black tracking-tight text-black sm:text-6xl"
              >
                {content.title}
              </h2>

              <p className="mt-4 max-w-2xl text-xl font-bold text-slate-900 sm:text-2xl">
                {content.pitch}
              </p>

              {/* 3 Patronage Pillars */}
              <div className="mt-10 grid gap-6 md:grid-cols-3">
                {content.pillars.map((pillar, index) => (
                  <article
                    key={pillar.id}
                    tabIndex={0}
                    className="pop-card flex flex-col rounded-2xl border-[3px] border-black bg-white p-6 shadow-[5px_5px_0_#000] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
                  >
                    <span
                      className={[
                        'inline-flex w-fit rounded-md border-2 border-black px-2.5 py-0.5 font-mono text-xs font-black uppercase',
                        PILLAR_BADGE_STYLES[pillar.accent],
                      ].join(' ')}
                    >
                      0{index + 1}
                    </span>
                    <h3 className="mt-4 text-xl font-black text-black">{pillar.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed font-medium text-slate-800">
                      {pillar.description}
                    </p>
                  </article>
                ))}
              </div>

              {/* Bold High-Contrast Patreon CTA */}
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href={content.patreonCta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={content.patreonCta.ariaLabel}
                  className="pop-cta inline-flex items-center gap-3 rounded-2xl border-[3px] border-black bg-[#ff5a5f] px-8 py-4 text-lg font-black text-black shadow-[6px_6px_0_#000] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
                >
                  <span>{content.patreonCta.label}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
