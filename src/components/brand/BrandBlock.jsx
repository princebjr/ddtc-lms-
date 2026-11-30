import { LogoMark } from './LogoMark.jsx';

/** The exact brand line (CLAUDE.md, D39). No other wording is allowed. */
export const BRAND_LINE = 'from gölarae';

/**
 * Brand block: sits directly below the whole Sign In and Sign Up form (including the Google button), centred.
 * Since the owner's change of 2026-11-30 (ADR-032) it reads as one lockup: "from" (13 px, weight 500,
 * text-secondary) centred on top, then the gölarae logo (36 px tall) with the word "gölarae" beside it on its
 * right. The words read "from gölarae"; the logo is decorative because the word beside it names it.
 */
export function BrandBlock() {
  const [from, name] = BRAND_LINE.split(' ');
  return (
    <div data-slot="brand-block" className="flex flex-col items-center gap-1 text-center">
      <p data-slot="brand-from" className="m-0 text-brand-line text-ink-secondary">
        {from}
      </p>
      <p data-slot="brand-lockup" className="m-0 flex items-center gap-2">
        <LogoMark logo="golarae" size="brand" label={null} />
        <span data-slot="brand-name" className="text-headline text-ink">
          {name}
        </span>
      </p>
    </div>
  );
}
