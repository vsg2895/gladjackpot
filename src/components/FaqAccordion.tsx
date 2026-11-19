type Item = { readonly question: string; readonly answer: string }

/**
 * The home FAQ, from sites/gladjackpot.html (`.fq`): ONE COLUMN of questions
 * separated by hairlines, each opening on a small bordered square that rotates
 * 45° into a cross and fills GOLD. The first is open.
 *
 * One column, not the siblings' two: on this page the FAQ shares its row with
 * a sticky head in the left column (see the home page), so the questions
 * already sit in a narrow track. Two columns inside that would give each
 * answer about 220px.
 *
 * Rules rather than cards. The list is closed top and bottom by a border on
 * the container and one per row, which is the mockup's `.fq` / `.fq:last-child`
 * pair — so nothing here needs `self-start`: there are no grid cells to
 * stretch against each other.
 *
 * The mark is drawn from two pseudo-elements rather than a "+" character.
 * A glyph's cross-bar sits off-centre in most faces, which is invisible until
 * it rotates 45° and the × comes out lopsided. The rotation and the fill are
 * `.pm` in globals.css, driven by `details[open]`.
 *
 * Native `<details>`, no client state: every answer is in the server HTML,
 * open or closed — which the FAQPage schema built from the same array needs.
 * `[&::-webkit-details-marker]:hidden` and `list-none` drop the browser's own
 * triangle so only this mark shows.
 */
export default function FaqAccordion({ items }: { items: readonly Item[] }) {
  return (
    <div className="border-b border-line">
      {items.map((item, i) => (
        <details key={item.question} open={i === 0} className="border-t border-line">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-6 [&::-webkit-details-marker]:hidden">
            <h3 className="font-display text-[19px] font-bold leading-[1.3] text-ink [overflow-wrap:anywhere] sm:text-[21px]">{item.question}</h3>
            {/* Decoration: the <summary> already announces its own state. */}
            <span
              aria-hidden
              className="pm relative grid h-[34px] w-[34px] flex-none place-items-center rounded-[4px] border border-line text-brand
                before:absolute before:h-[2px] before:w-3.5 before:rounded-sm before:bg-current before:content-['']
                after:absolute after:h-[2px] after:w-3.5 after:rotate-90 after:rounded-sm after:bg-current after:content-['']"
            />
          </summary>
          <p className="max-w-[640px] pb-[26px] text-[16px] leading-[1.7] text-ink-soft sm:text-[16.5px]">{item.answer}</p>
        </details>
      ))}
    </div>
  )
}
