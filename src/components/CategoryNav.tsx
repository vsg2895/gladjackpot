import Link from 'next/link'
import { resolveImageUrl } from '@/lib/images'
import type { Category } from '@shared/types/category'

/**
 * GladJackpot category tabs, from sites/gladjackpot.html (`.filters`/`.tab`):
 * the tabs sit INSIDE a panel — a bordered bar on the middle ground — rather
 * than floating on the page, which is what visually groups them as one control
 * and separates the filter from the list it filters.
 *
 * The current tab fills GOLD and takes the page ink; the rest are flat until
 * hovered, where they take the card ground. The count beside each label is set
 * in mono and inverts with the tab.
 *
 * THE MOCKUP'S COUNTRY SELECT IS NOT HERE. Its filter bar opens with an "All
 * Countries" dropdown driven by a hard-coded `geo` field on each casino in its
 * demo data. The API has countries, but nothing scopes a casino LIST by one —
 * /countries/<slug> is its own page with its own rules — so a select here
 * would either do nothing or quietly filter on a field that does not mean what
 * its label says. The row keeps the panel and loses the control.
 *
 * The tabs NAVIGATE rather than filter in place: always the canonical
 * /categories/<slug> route. The query forms (`/?category=`,
 * `/casinos?category=`) are 301'd to it at the edge (lib/seo/redirects.ts), so
 * linking either would spend a redirect per visitor and crawl budget on URLs
 * that resolve elsewhere.
 */
export default function CategoryNav({
  categories,
  selected,
}: {
  categories: Category[]
  selected: string
}) {
  return (
    <nav aria-label="Casino categories" className="no-scrollbar mb-[22px] overflow-x-auto rounded-[6px] border border-line bg-surface p-2.5">
      {/* ONE ROW of EQUAL chips from `sm`, like winpalack.

          The grid is `w-max` with `1fr` tracks, so every track resolves to the
          WIDEST label's width and no chip is narrower than its neighbour —
          content-sized chips read as a row of unequal buttons rather than one
          set of filters, and that is what this used to be. The row scrolls
          sideways inside its own track when it is wider than the page.

          Below `sm` the chips stack one per row at the column's full width: a
          half-width track at phone width cannot hold the longest label. */}
      <ul className="grid grid-cols-1 gap-1.5 sm:w-max sm:auto-cols-[1fr] sm:grid-flow-col sm:grid-cols-none" role="list">
        {categories.map((c) => {
          const active = c.slug === selected
          return (
            <li key={c.id} className="min-w-0">
              <Link
                href={`/categories/${c.slug}`}
                aria-current={active ? 'page' : undefined}
                className={`tab flex min-h-[46px] w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-[4px] px-3.5 text-[14.5px] font-semibold ${
                  active ? 'bg-brand text-brand-ink hover:bg-brand hover:text-brand-ink' : 'text-ink-soft'
                }`}
              >
                {/* The category's own icon, as in the Casinos menu. A plain <img>:
                    next/image refuses SVG. alt="" because the label names it. */}
                {c.logo_path && (
                  <img src={resolveImageUrl(c.logo_path)!} alt="" width={18} height={18} className="h-[18px] w-[18px] shrink-0" />
                )}
                <span>{c.name}</span>
                {/* Two digits, zero-padded, as the mockup sets them: a count
                    that goes 9 → 10 should not shift the label beside it. */}
                {typeof c.casinos_count === 'number' && (
                  <span className={`font-mono text-[12px] tabular-nums ${active ? 'text-brand-ink' : 'text-muted'}`}>
                    {String(c.casinos_count).padStart(2, '0')}
                  </span>
                )}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
