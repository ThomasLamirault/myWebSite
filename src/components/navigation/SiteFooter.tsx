import type { FooterContent } from '@/content';

export interface SiteFooterProps {
  footer: FooterContent;
}

export function SiteFooter({ footer }: SiteFooterProps) {
  return (
    <footer className="border-t-[3px] border-black bg-[#fffbeb] px-5 py-10 text-black sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {footer.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.ariaLabel}
              className="text-sm font-bold underline decoration-2 underline-offset-4 transition-colors hover:text-[#c81e24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs font-semibold text-slate-800">
          <span>{footer.copyright}</span>
          <span aria-hidden="true">·</span>
          <span>{footer.attribution}</span>
        </div>
      </div>
    </footer>
  );
}
