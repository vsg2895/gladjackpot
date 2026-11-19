import Link from 'next/link'
import { resolveImageUrl } from '@/lib/images'
import { COPY } from '@/constants/copy'
import type { BonusSection } from '@/lib/api'

/**
 * The catch-all heading, which the mix deliberately leaves out.
 *
 * Every offer not filed under a real type lands under "Special Offers", so it
 * is not a type at all — it is the whole area, already reachable from the nav
 * and the offers page. Hidden here rather than in the admin: the admin's
 * "Shown" switch would also remove it from the menu and the sections.
 */
export const CATCH_ALL_SLUG = 'special-offers'

/**
 * "Browse by bonus type", from sites/gladjackpot.html (`.btypes` / `.btype`):
 * ONE HAIRLINE GRID of tall cells — six across on a wide screen, three on a
 * tablet, two on a phone — each carrying the type's offer count in mono at the
 * top, its icon under that, and its name pushed to the bottom edge. A cell
 * fills GOLD on hover and takes the page ink with it.
 *
 * A WRAPPING FLEX ROW, not a grid, and that is the whole reason this is not
 * `grid-cols-6`. The number of types is the admin's, not the design's: eight
 * types in a six-column grid leaves four empty cells boxed inside the band's
 * own border — a quarter of the block drawn as a frame around nothing. Flex
 * items with `flex: 1 1 <basis>` GROW to fill whatever is left on their row,
 * so the last row is always full and the band has no hole in it, whatever the
 * count.
 *
 * The lines never double: the container draws only its top and left edges,
 * and each cell draws its own right and bottom. Because every row is full by
 * construction, the right-hand cell of each row supplies the band's right
 * edge and the bottom row supplies its base.
 *
 * There is no per-type COLOUR on this site. The siblings tint each type's
 * plate; here a type is marked by its place in the grid, and the one fill in
 * the band is the gold a cell takes when you point at it.
 *
 * This component renders NO HEADING. The section's head — its number, title
 * and "view all" — is drawn by the page's own `SectionHead`, and a second
 * <h2> carrying the same id as that one is a duplicate id, not a heading.
 *
 * Each cell opens that type's own page. The counts are the SITE's — active,
 * claimable, owned by a casino attached here — resolved server-side. Renders
 * nothing when the site has no Bonus area or every type is empty.
 */
export default function BonusCategoryNav({ sections }: { sections: BonusSection[] }) {
  const types = sections.filter((section) => section.slug !== CATCH_ALL_SLUG)
  if (types.length === 0) return null

  return (
    <ul
      className="flex flex-wrap overflow-hidden rounded-[6px] border-l border-t border-line"
      role="list"
    >
      {types.map((section) => (
        /* A PERCENTAGE basis, not a pixel one. With `1 1 165px` the column
           count is decided by how far the items can shrink, which came out as
           seven across and one alone on a row of its own. A basis of exactly
           1/N makes N per row deterministic at each breakpoint — two on a
           phone, three on a tablet, six wide, the mockup's own ladder — while
           `flex-grow` still spreads whatever is left over the final row. */
        <li key={section.id} className="flex min-w-0 flex-[1_1_50%] border-b border-r border-line min-[46rem]:flex-[1_1_33.333%] min-[70rem]:flex-[1_1_16.666%]">
          <Link
            href={`/bonuses/${section.slug}`}
            className="btype flex h-full w-full min-h-[150px] flex-col gap-7 px-5 py-6 min-[46rem]:min-h-[190px]"
          >
            {/* The count first, in mono — the mockup's `.ct`. Gold until the
                cell fills, then the page ink, which `.btype-plate` handles so
                the colour change is one rule rather than a class per state. */}
            <span className="btype-plate font-mono text-[13px] tabular-nums">
              {section.offers_count}
              <span className="sr-only"> {section.offers_count === 1 ? COPY.bonusCategory.countOne : COPY.bonusCategory.countMany}</span>
            </span>
            {/* The type's own icon, as in the Bonus menu. A plain <img>:
                next/image refuses SVG. alt="" because the label names it. */}
            {section.icon_path && (
              <img src={resolveImageUrl(section.icon_path)!} alt="" width={40} height={40} className="h-10 w-10" />
            )}
            <b className="mt-auto font-display text-[18px] font-bold leading-[1.1] [overflow-wrap:anywhere] min-[46rem]:text-[20px]">
              {section.name}
            </b>
          </Link>
        </li>
      ))}
    </ul>
  )
}
