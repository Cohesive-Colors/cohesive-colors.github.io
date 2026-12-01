import { useMemo } from 'react';
import { readableInk, wcag } from '@/lib/color/core';

interface Props {
  colors: string[];
}

const BADGE: Record<string, string> = {
  AAA: 'bg-emerald-100 text-emerald-800',
  AA: 'bg-emerald-50 text-emerald-700',
  'AA Large': 'bg-amber-50 text-amber-700',
  Fail: 'bg-red-50 text-red-600',
};

/**
 * Every swatch against every other swatch, WCAG 2.1 contrast ratio.
 * The diagonal shows how each colour performs against black and white text.
 */
export default function ContrastMatrix({ colors }: Props) {
  const rows = useMemo(
    () => colors.map((bg) => colors.map((fg) => wcag(bg, fg))),
    [colors],
  );

  const best = useMemo(() => {
    let top = { ratio: 0, bg: colors[0]!, fg: colors[0]! };
    colors.forEach((bg, i) =>
      colors.forEach((fg, j) => {
        if (i === j) return;
        const r = rows[i]![j]!.ratio;
        if (r > top.ratio) top = { ratio: r, bg, fg };
      }),
    );
    return top;
  }, [colors, rows]);

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full min-w-[420px] border-separate border-spacing-1 text-[11px]">
          <caption className="sr-only">
            WCAG 2.1 contrast ratios between every pair of swatches
          </caption>
          <thead>
            <tr>
              <th className="w-14">
                <span className="sr-only">Swatch</span>
              </th>
              {colors.map((c, i) => (
                <th key={`h-${i}`} scope="col" className="p-0">
                  <span className="mx-auto block h-4 w-full rounded" style={{ background: c }} />
                  <span className="sr-only">{c}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {colors.map((bg, i) => (
              <tr key={`r-${i}`}>
                <th scope="row" className="p-0">
                  <span className="block h-7 w-12 rounded" style={{ background: bg }} />
                  <span className="sr-only">{bg}</span>
                </th>
                {colors.map((fg, j) => {
                  const v = rows[i]![j]!;
                  return (
                    <td key={`c-${i}-${j}`} className="p-0">
                      {i === j ? (
                        <div
                          className="grid h-7 place-items-center rounded font-mono"
                          style={{ background: bg, color: readableInk(bg) }}
                        >
                          <span aria-hidden="true">–</span>
                          <span className="sr-only">Same colour</span>
                        </div>
                      ) : (
                        // A live sample of the pair: the ratio is drawn in one swatch on the
                        // other, so low contrast is visible. It is exposed as an image with
                        // the ratio in words, because the sample text is meant to look
                        // illegible when the pair fails.
                        <svg
                          role="img"
                          aria-label={`${bg} on ${fg}: ${v.ratio.toFixed(2)} to 1, ${v.label}`}
                          viewBox="0 0 48 28"
                          className="block h-7 w-full rounded font-mono"
                          style={{ background: fg }}
                        >
                          <title>{`${bg} on ${fg}, ${v.ratio.toFixed(2)}:1 (${v.label})`}</title>
                          <text x="24" y="18" textAnchor="middle" fontSize="11" fill={bg} className="tabular-nums">
                            {v.ratio.toFixed(1)}
                          </text>
                        </svg>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <div className="rounded-xl border border-line p-3">
          <p className="text-[11px] font-medium uppercase tracking-wide text-ink-500">Text safety per swatch</p>
          <ul className="mt-2 space-y-1.5">
            {colors.map((c, i) => {
              const onWhite = wcag(c, '#ffffff');
              const onBlack = wcag(c, '#000000');
              const winner = onWhite.ratio >= onBlack.ratio ? onWhite : onBlack;
              const ink = readableInk(c);
              return (
                <li key={`t-${i}`} className="flex items-center gap-2">
                  <span
                    className="grid h-6 w-14 shrink-0 place-items-center rounded text-[10px] font-semibold"
                    style={{ background: c, color: ink }}
                  >
                    Aa
                  </span>
                  <span className="font-mono text-[11px] text-ink-700">{c.toUpperCase()}</span>
                  <span
                    className={`ml-auto rounded px-1.5 py-0.5 text-[10px] font-medium ${BADGE[winner.label]}`}
                  >
                    {winner.label} · {winner.ratio.toFixed(2)}:1
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="rounded-xl border border-line p-3">
          <p className="text-[11px] font-medium uppercase tracking-wide text-ink-500">Best pairing</p>
          {/* The sample is a picture of the pair (it may be hard to read on
              purpose); the verdict below it is ordinary readable text. */}
          <svg
            role="img"
            aria-label={`Sample text in ${best.fg} on ${best.bg}`}
            viewBox="0 0 300 104"
            className="mt-2 block h-[104px] w-full rounded-lg"
            style={{ background: best.bg }}
          >
            <text x="150" y="57" textAnchor="middle" fontSize="15" fontWeight="600" fill={best.fg}>
              The quick brown fox
            </text>
          </svg>
          <p className="mt-2 text-[12px] font-medium text-ink-700">
            {best.ratio.toFixed(2)}:1,{' '}
            {wcag(best.bg, best.fg).label === 'Fail' ? 'below WCAG AA' : `passes ${wcag(best.bg, best.fg).label}`}
          </p>
          <p className="mt-2 text-[11px] leading-relaxed text-ink-500">
            WCAG 2.1 asks for 4.5:1 on body text and 3:1 on large text (18.66px bold or 24px regular).
          </p>
        </div>
      </div>
    </div>
  );
}
