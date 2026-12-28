import Image from 'next/image'
import Link from 'next/link'
import { resolveImageUrl } from '@/lib/images'
import { COPY } from '@/constants/copy'
import type { CasinoWithAttachment } from '@shared/types/casino'

/** How many region chips a row shows before collapsing the rest into a count. */
const REGIONS_SHOWN = 3

/**
 * Exported so the home page's top-three list shows the same stars as a row.
 *
 * The gold is the brand value itself, #FFB627, which is 10.52:1 on this page
 * and 8.90:1 on a card — this is a dark site, so unlike every light sibling
 * there is no deeper amber to swap in for legibility. The empty star takes the
 * hairline value, which is far enough below it that the two are never confused.
 * The exact figure is printed beside the stars everywhere they appear, so the
 * colour is never the only carrier.
 */
export function Stars({ rating, onDark = false }: { rating: number; onDark?: boolean }) {
  // `Math.round` rather than a partial star: the ratings are whole or half
  // numbers and a half-filled glyph at 16px reads as a rendering fault.
  const filled = Math.round(rating)
  // `onDark` is kept for the shared signature. Every ground on this site is
  // dark, so both branches resolve to the same pair.
  const on = onDark ? 'text-night-accent' : 'text-gold'
  const off = 'text-line'

  return (
    <span
      className="inline-flex items-center tracking-[2px] text-[16px] leading-none"
      role="img"
      aria-label={`Rated ${rating} out of 5`}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={i < filled ? on : off} aria-hidden>
          ★
        </span>
      ))}
    </span>
  )
}

/**
 * The list the rows sit in — the mockup's `.list`: ONE column at every width,
 * because each row is a full-width ticket. Callers render
 * `<ol className={CASINO_LIST}>`; the order of the list is the ranking.
 */
export const CASINO_LIST = 'grid grid-cols-1 gap-3.5'

/**
 * A casino as a TICKET — `.tk` in sites/gladjackpot.html: a logo plate, the
 * name with its rating and region chips, the welcome bonus behind a dashed
 * seam, and an action column TORN OFF down a perforated edge with a notch
 * punched out at each end.
 *
 * The perforation is drawn in globals.css (`.tk-act`, `.tk-cut`) because all
 * three pieces have to be the colour of the page BEHIND the ticket for the
 * notches to read as holes rather than as dots.
 *
 * THE COLUMNS COLLAPSE IN THREE STAGES, which is the mockup's own ladder:
 *   ≥1080px  logo · info · bonus · torn-off action column
 *   ≥860px   the action column drops to a full-width bar (the seam and the
 *            notches hide with it — a vertical tear across a horizontal bar
 *            would be a line through nothing)
 *   <860px   the bonus panel drops under the pair and keeps the dashed rule as
 *            its TOP border, so the seam survives the reflow as a horizontal
 *            one rather than disappearing
 *   <640px   the action bar stacks its two controls
 *
 * NO RANK NUMERAL — the `<ol>` order IS the ranking, which is this network's
 * rule. `rank` is still accepted so callers did not change; what marks the
 * leader is the gold inset ring its row takes (`.rw-top` in globals.css),
 * driven by `rank === 1` rather than `:first-child`, so page 2 of /casinos
 * does not crown its first row.
 *
 * The mockup's "Min. deposit" and "Avg. payout time" are NOT shipped: no
 * column in the API holds either, and a payout time is the one figure this
 * site has promised not to invent. The chips carry `countries`, which is real.
 */
export default function CasinoCard({
  casino,
  rank,
}: {
  casino: CasinoWithAttachment
  rank?: number
}) {
  // The casino's "Image" (logo), NOT the wide "Banner Image" used big on the
  // casino page. Falls back to the banner if there is no Image.
  const image = resolveImageUrl(casino.image_path ?? casino.banner_image)

  const regions = casino.countries ?? []
  const shownRegions = regions.slice(0, REGIONS_SHOWN)
  const extraRegions = regions.length - shownRegions.length
  const isLeader = rank === 1

  return (
    <li
      className={`rw grid grid-cols-[100px_minmax(0,1fr)] items-stretch min-[53.75rem]:grid-cols-[130px_minmax(0,1fr)_minmax(0,1fr)] min-[67.5rem]:grid-cols-[150px_minmax(0,1fr)_minmax(0,1fr)_220px] ${
        isLeader ? 'rw-top' : ''
      }`}
    >
      {/* The logo plate — the mockup's `.clogo`: a dark gradient panel, with
          the operator's name set in gold when there is no artwork. A FIXED
          column at every breakpoint, never `auto`: operator artwork ranges
          from square to wide banner, and an auto track sizes itself to
          whichever it happens to get, so one row renders an 84px logo and the
          next a 173px one. */}
      <div className="clogo grid min-h-[100px] place-items-center p-3 min-[53.75rem]:min-h-[140px]">
        {image ? (
          /* A WHITE plate under the artwork, on a site whose every other
             surface is dark. Operator logos arrive with their own white
             ground baked into the file: half of them then render as a hard
             white rectangle on the gradient and the other half as dark marks
             that disappear into it. One plate makes every row look the same
             and is how each logo was drawn to be seen. */
          <span className="flex w-full items-center justify-center rounded-[4px] bg-white p-2">
            <Image
              src={image}
              alt={`${casino.name} logo`}
              width={320}
              height={320}
              sizes="(max-width: 860px) 100px, 150px"
              className="max-h-[74px] w-full object-contain"
            />
          </span>
        ) : (
          <span className="text-center font-display text-[15px] leading-[1.05] text-brand [overflow-wrap:anywhere] min-[53.75rem]:text-[20px]">
            {casino.name}
          </span>
        )}
      </div>

      <div className="flex min-w-0 flex-col justify-center gap-2 p-5 min-[53.75rem]:px-[26px] min-[53.75rem]:py-6">
        <h3 className="font-display text-[22px] text-ink [overflow-wrap:anywhere] min-[53.75rem]:text-[28px]">{casino.name}</h3>
        <p className="flex items-center gap-2.5">
          <Stars rating={casino.rating} />
          <span aria-hidden className="font-mono text-sm text-ink tabular-nums">{casino.rating.toFixed(1)}</span>
        </p>

        {shownRegions.length > 0 && (
          <ul role="list" className="mt-0.5 flex flex-wrap gap-1.5" aria-label="Accepts players from">
            {shownRegions.map((country) => (
              <li key={country.id} className="rounded-[3px] border border-line px-2 py-[3px] font-mono text-[11.5px] tracking-[0.04em] text-ink-soft">
                {country.name}
              </li>
            ))}
            {extraRegions > 0 && (
              /* A count, not a tooltip: the full list is on the review page,
                 and a hover affordance is invisible on a phone. */
              <li className="rounded-[3px] border border-line px-2 py-[3px] font-mono text-[11.5px] tracking-[0.04em] text-muted">+{extraRegions} more</li>
            )}
          </ul>
        )}
      </div>

      {/* The welcome bonus behind the mockup's DASHED seam. Dropped entirely
          when the operator has none, rather than left as an empty panel — and
          when it is dropped the row simply has one column fewer, which the
          `minmax(0,1fr)` tracks absorb. */}
      {casino.bonuses && (
        <div className="col-span-2 flex flex-col justify-center gap-1.5 border-t border-dashed border-line p-5 min-[53.75rem]:col-span-1 min-[53.75rem]:border-l min-[53.75rem]:border-t-0 min-[53.75rem]:px-[26px] min-[53.75rem]:py-6">
          <small className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Welcome bonus</small>
          <b className="font-display text-[20px] font-bold leading-[1.15] text-ink [overflow-wrap:anywhere] min-[53.75rem]:text-[22px]">{casino.bonuses}</b>
        </div>
      )}

      {/* The torn-off end. `.tk-act` draws the seam and the top notch,
          `.tk-cut` the bottom one — all three in the page colour, and all
          three hidden below 1080px where this becomes a plain bar. */}
      {/* `col-span-3` at the middle stage, not 2. The row has THREE columns
          there, so a two-column bar left the third empty under the bonus
          panel — a sixth of the ticket drawn as blank card. */}
      <div className="tk-act col-span-2 flex flex-col justify-center gap-3 p-5 text-center min-[40rem]:flex-row min-[40rem]:items-center min-[53.75rem]:col-span-3 min-[67.5rem]:col-span-1 min-[67.5rem]:flex-col">
        <a
          href={casino.attachment.affiliate_url}
          target="_blank"
          rel="nofollow sponsored noopener"
          className="btn-or min-h-[46px] w-full px-5 text-[15px] min-[40rem]:flex-1 min-[67.5rem]:w-full min-[67.5rem]:flex-none"
        >
          {COPY.casinos.visitCasino}
        </a>
        <Link
          href={`/casinos/${casino.slug}`}
          className="inline-flex min-h-11 items-center justify-center px-4 font-semibold text-ink-soft transition-colors hover:text-brand min-[40rem]:flex-1 min-[67.5rem]:flex-none"
        >
          {COPY.casinos.readReview} <span aria-hidden className="ml-1">→</span>
        </Link>
        <span className="tk-cut" aria-hidden />
      </div>
    </li>
  )
}
