import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getBonusArea, getCategories, getCategory, getSpecialOffers } from '@/lib/api'
import type { BonusSection } from '@/lib/api'
import { buildItemListSchema, buildWebPageSchema, jsonLdScript, buildFaqSchema, SHARE_IMAGES } from '@/lib/seo'
import { COPY } from '@/constants/copy'
import { FAQ_ITEMS } from '@/constants/faq'
import CasinoCard, { CASINO_LIST, Stars } from '@/components/CasinoCard'
import BonusCategoryNav from '@/components/BonusCategoryNav'
import BonusGroups from '@/components/BonusGroups'
import CategoryNav from '@/components/CategoryNav'
import FaqAccordion from '@/components/FaqAccordion'
import SpecialOfferCard, { OFFER_GRID } from '@/components/SpecialOfferCard'
import type { Category } from '@shared/types/category'
import type { CasinoWithAttachment } from '@shared/types/casino'
import type { SpecialOffer } from '@shared/types/specialOffer'
import { SITE_URL } from '@/lib/config'
import { casinosHeading } from '@/lib/categories'

/** Offers shown per bonus type in the home page's Bonuses section — one row. */
const HOME_BONUSES_PER_CATEGORY = 3

const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME ?? ''
const YEAR = new Date().getFullYear()

type Props = { searchParams: Promise<{ category?: string; page?: string }> }

// Resolve the selected category (default = first/highest-priority) for the home casinos section.
async function resolveCategory(searchParams: Props['searchParams']) {
  const sp = await searchParams
  const categories = (await getCategories()).data
  const selected =
    sp.category && categories.some((c) => c.slug === sp.category) ? sp.category : categories[0]?.slug
  return { categories: categories as Category[], selected }
}

export async function generateMetadata(): Promise<Metadata> {
  const title = `${COPY.home.homeTitle} ${YEAR} | ${SITE_NAME}`
  const description = COPY.home.metaDescription
  return {
    title,
    description,
    alternates: { canonical: '/' },
    openGraph: { type: 'website', url: '/', siteName: SITE_NAME, title, description, images: SHARE_IMAGES },
    twitter: { card: 'summary_large_image', title, description, images: SHARE_IMAGES },
  }
}

export default async function HomePage({ searchParams }: Props) {
  /*
   * THE HOME PAGE HAS ONE PAGE, so `?page=2` is a page past the end.
   *
   * Nothing here is paginated (the full list is /casinos), yet `/?page=2` and
   * every other number a crawler guessed answered 200 with the whole home page
   * and an `index` robots tag: a duplicate of `/` at a URL of its own. A 404
   * says it is not a page at all, the rule every paginated listing here applies
   * past its last page. `?page=1` never reaches this: proxy.ts 301s it to `/`.
   */
  if (Math.max(1, Number((await searchParams).page) || 1) > 1) notFound()

  const { categories, selected } = await resolveCategory(searchParams)

  const [categoryRes, offersRes, anyOffersRes, bonusRes] = await Promise.allSettled([
    selected ? getCategory(selected) : Promise.resolve(null),
    getSpecialOffers(selected, 6),
    // Site-wide, unfiltered, limit 1 — just "does a visible offer exist at all?".
    // Runs alongside the others, so it costs no extra round-trip of latency, and
    // the public endpoint already excludes offers whose visibility is off.
    getSpecialOffers(undefined, 1),
    // The bonus TYPES: the chip row under the hero AND the per-type Bonuses
    // section further down, so each type brings its first
    // HOME_BONUSES_PER_CATEGORY offers (one full row of the three-up grid).
    // The chips only read names, marks and counts, which the server counts
    // over the unlimited set. allSettled means a site without the Bonus area
    // renders neither, and falls back to the plain Special offers grid.
    getBonusArea(HOME_BONUSES_PER_CATEGORY),
  ])

  // Empty when the site does not publish the Bonus area, or when the
  // request failed — the strip renders nothing either way.
  const bonusSections: BonusSection[] = bonusRes.status === 'fulfilled' ? bonusRes.value : []

  const catData =
    categoryRes.status === 'fulfilled' && categoryRes.value ? categoryRes.value.data : null
  const casinos: CasinoWithAttachment[] = catData?.casinos ?? []
  const activeCategory = catData?.category ?? null
  // "See More" is only an affordance when there is actually more: compare the
  // category's full count against the rows this page received, rather than
  // hard-coding the page size on both sides where the two could drift apart.
  const hasMoreCasinos = (catData?.meta?.total ?? 0) > casinos.length
  /*
   * The figure in the hero's meter: how many casinos the selected category
   * holds in total, not how many this page happened to receive.
   *
   * `meta.total` is the category's full count and `casinos.length` is one
   * page of it, so the fallback matters — a failed meta would otherwise print
   * the page size as if it were the catalogue. Both come from the request the
   * rows below are built from, so the panel can never contradict the list.
   */
  const boardCount = catData?.meta?.total ?? casinos.length
  // Offers are already scoped to the selected category and capped by the backend (?category=&limit=).
  const topOffers: SpecialOffer[] = offersRes.status === 'fulfilled' ? offersRes.value.data : []

  // Whether ANY special offer is visible on this site. Drives the hero CTA:
  // a button leading to an empty page is worse than no button. On a failed
  // request this stays false, so the CTA hides rather than promising content
  // that may not be there.
  const anyOffersVisible: boolean =
    anyOffersRes.status === 'fulfilled' && anyOffersRes.value.data.length > 0

  // Organization schema is emitted site-wide from the root layout; the home
  // page only adds its page-specific ItemList of top casinos.
  //
  // The list is the SELECTED category, not the whole catalogue, so it is named
  // and addressed as that category — it previously claimed the generic name
  // "Top Casinos at <brand>" and pointed at /casinos, describing neither the
  // rows below it nor a URL that renders them.
  const listSchema = buildItemListSchema(
    activeCategory ? `${activeCategory.name} — ${COPY.home.topCasinosTitle}` : COPY.home.topCasinosTitle,
    selected ? `${SITE_URL}/categories/${selected}` : `${SITE_URL}/casinos`,
    casinos.map((c, i) => ({ position: i + 1, name: c.name, url: `${SITE_URL}/casinos/${c.slug}` })),
  )

  const graph = [
    buildWebPageSchema({
      // Mirrors the actual <title>. The previous "Best Online Casinos <year>"
      // was generic boilerplate shipped identically by the sibling domains and
      // matched neither this page's title nor its H1.
      name: `${COPY.home.homeTitle} ${YEAR}`,
      url: SITE_URL,
      description: COPY.home.metaDescription,
    }),
    listSchema,
    // Same array the section below renders — markup-only FAQ is a violation.
    buildFaqSchema(SITE_URL, FAQ_ITEMS),
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(graph) }} />

      <main>
        {/* Hero — the mockup's opening: the page ground itself under a vertical
            PINSTRIPE, closed by one hairline, with the claim at the left and
            the meter panel riding beside it.

            No inset slab and no coloured band: on a dark site the hero earns
            its separation from the sections below with a rule and a texture,
            not with a second ground. `.slab` keeps its name so the shared
            class vocabulary holds across the network. */}
        <section className="slab py-14 sm:py-[72px] lg:pb-[72px] lg:pt-20">
          <div className="relative z-[1] mx-auto max-w-[1200px] px-4 sm:px-[22px]">
            <div className="grid grid-cols-1 items-center gap-10 min-[54rem]:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] min-[54rem]:gap-14">
              <div>
                {/* MINT, because this label is the one claim on the page that
                    something is current — and mint is this site's colour for a
                    fact. The dot blinks, and stops under reduced motion. */}
                <p className="live inline-flex items-center gap-2.5 font-mono text-[12.5px] uppercase tracking-[0.16em] text-accent">
                  {COPY.home.heroEyebrow}
                </p>
                <h1 className="mt-5 font-display text-[44px] text-balance text-ink sm:text-[clamp(46px,7vw,92px)]">
                  {COPY.home.heroHeadline}{' '}
                  {/* The mockup rotates this phrase two degrees off true. It
                      is `inline-block` because a rotation has no effect on an
                      inline box, and the whole thing is one <em> so the tilt
                      and the colour can never apply to different words. */}
                  <em className="inline-block -rotate-2 not-italic text-brand">{COPY.home.heroHighlight}</em>
                  {COPY.home.heroHeadlineTail && <> {COPY.home.heroHeadlineTail}</>}
                </h1>
                <p className="mt-6 max-w-[560px] text-[17px] text-ink-soft sm:text-[19.5px]">{COPY.home.heroSubtitle}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/casinos" className="btn-or btn-gold min-h-[52px] px-[26px] text-[15.5px]">
                    {COPY.home.featuredCasinos}
                  </Link>
                  {anyOffersVisible && (
                    <Link href="/special-offers" className="btn-ln btn-on-dark min-h-[52px] px-[26px] text-[15.5px]">
                      {COPY.home.specialOffers}
                    </Link>
                  )}
                </div>
              </div>

              {/* The meter — the mockup's `.meter`: a figure, a line under it,
                  then the top three and a link to the full list.

                  THE FIGURE IS A COUNT OF CASINOS, not the mockup's live
                  "€1,284,600 bonus value tracked". That counter increments by
                  a random amount every 1.8 seconds in the mockup's script: it
                  is invented, it is the most prominent number on the page, and
                  a number that moves while you watch it is read as live data.
                  The count below comes from the same API response the list
                  under it is built from, so the panel and the rows can never
                  disagree. */}
              {casinos.length >= 3 && (
                <aside className="hard-gold rounded-[6px] p-[26px]" aria-labelledby="podium-heading">
                  <div className="flex items-center justify-between gap-3 font-mono text-[11.5px] uppercase tracking-[0.14em] text-muted">
                    <h2 id="podium-heading" className="font-mono text-[11.5px] font-medium uppercase tracking-[0.14em]">
                      {COPY.home.meterLabel}
                    </h2>
                    <span aria-hidden className="whitespace-nowrap">
                      {activeCategory ? activeCategory.name : COPY.home.meterScope}
                    </span>
                  </div>
                  <p className="my-2.5 font-mono text-[clamp(34px,4.6vw,54px)] font-bold leading-none tracking-[-0.02em] text-brand tabular-nums">
                    {boardCount}
                  </p>
                  <p className="border-b border-dashed border-line pb-[18px] text-[13.5px] text-muted">
                    {COPY.home.meterNote}
                  </p>

                  {/* The mockup's `.t3` rows. A rank numeral stays HERE — the
                      network prints none on a casino ROW, but this list is
                      three long and titled as picks, so the position is the
                      content. The right-hand slot carries the RATING: the
                      mockup puts a minimum deposit there and no column in the
                      API holds one. */}
                  <ol>
                    {casinos.slice(0, 3).map((c, i) => (
                      <li key={c.id} className="border-b border-line">
                        <Link href={`/casinos/${c.slug}`} className="group grid grid-cols-[28px_minmax(0,1fr)_auto] items-center gap-3 py-3.5 sm:grid-cols-[34px_minmax(0,1fr)_auto] sm:gap-3.5">
                          <span aria-hidden className="font-mono text-[13px] text-muted">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span className="min-w-0">
                            {/* WRAPS rather than truncating: at 320px this
                                column has about 150px, enough to turn "7 Bit
                                Casino" into "7 Bit Casi…", and a list of top
                                picks whose names are cut off identifies
                                nothing. */}
                            <span className="block font-display text-[17px] text-ink transition-colors [overflow-wrap:anywhere] group-hover:text-brand sm:text-[19px]">{c.name}</span>
                            <span className="mt-0.5 flex items-center gap-2 text-[12.5px] text-muted">
                              <Stars rating={c.rating} />
                            </span>
                          </span>
                          {/* The mockup's `.t3d`: a mint figure in a mint
                              outline — the same "this is a fact" treatment the
                              payout chips use on a row. */}
                          <span className="rounded-[3px] border border-accent/35 px-2 py-1 font-mono text-[13px] text-accent tabular-nums">
                            {c.rating.toFixed(1)}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ol>
                  <Link href="/casinos" className="mt-4 inline-flex min-h-11 items-center font-semibold text-brand transition-colors hover:text-brand-dark">
                    {COPY.home.podiumAll} <span aria-hidden className="ml-1">→</span>
                  </Link>
                </aside>
              )}
            </div>
          </div>
        </section>

        {/* 01 — the board. Category tabs in the mockup's filter bar, then the
            casinos as tickets. */}
        <section className="pt-16 sm:pt-[88px]" aria-labelledby="top-casinos-heading">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-[22px]">
            <SectionHead
              no="01"
              id="top-casinos-heading"
              title={COPY.home.topCasinosTitle}
              subtitle={COPY.home.topCasinosSubtitle}
              more={casinos.length > 0 ? { href: '/casinos', label: COPY.home.viewAll, sr: ' casinos' } : undefined}
            />

            {categories.length > 0 && selected && (
              <CategoryNav categories={categories} selected={selected} />
            )}

            {casinos.length === 0 ? (
              <p className="rounded-[6px] border border-dashed border-line-strong p-10 text-center text-muted">
                {COPY.casinos.noResults}
              </p>
            ) : (
              <ol className={CASINO_LIST}>
                {casinos.map((casino, i) => (
                  <CasinoCard key={casino.id} casino={casino} rank={i + 1} />
                ))}
              </ol>
            )}

            {activeCategory && hasMoreCasinos && (
              <div className="mt-6 flex justify-center">
                <Link href={`/categories/${selected}`} className="btn-ln min-h-12 px-[22px] text-[15px]">
                  See more casinos<span className="sr-only"> — {casinosHeading(activeCategory.name)}</span> <span aria-hidden>→</span>
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* 02 — the bonus types, as one hairline grid. Renders nothing at all
            without a Bonus area. */}
        {bonusSections.length > 0 && (
          <section className="pt-16 sm:pt-[88px]" aria-labelledby="bonus-types-heading">
            <div className="mx-auto max-w-[1200px] px-4 sm:px-[22px]">
              <SectionHead no="02" id="bonus-types-heading" title={COPY.home.bonusTypesTitle} />
              <BonusCategoryNav sections={bonusSections} />
            </div>
          </section>
        )}

        {/* 03 — the offers. One mono subhead per type over a grid of coupons,
            built from the same getBonusArea payload as the grid above. A site
            without the Bonus area keeps the flat grid instead. */}
        {bonusSections.length > 0 ? (
          <section className="pt-16 sm:pt-[88px]" aria-labelledby="bonus-heading">
            <div className="mx-auto max-w-[1200px] px-4 sm:px-[22px]">
              <SectionHead
                no="03"
                id="bonus-heading"
                title={COPY.home.bonus}
                more={{ href: '/special-offers', label: COPY.home.seeAllBonuses, sr: '' }}
              />
              <BonusGroups sections={bonusSections} />
            </div>
          </section>
        ) : topOffers.length > 0 && (
          <section className="pt-16 sm:pt-[88px]" aria-labelledby="offers-heading">
            <div className="mx-auto max-w-[1200px] px-4 sm:px-[22px]">
              <SectionHead
                no="03"
                id="offers-heading"
                title={COPY.home.specialOffers}
                more={{ href: '/special-offers', label: COPY.home.viewAll, sr: ' special offers' }}
              />
              <div className={OFFER_GRID}>
                {topOffers.map((offer) => (
                  <SpecialOfferCard key={offer.id} offer={offer} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 04 — how a casino gets on the board. Not in the mockup, which ends
            at the FAQ; kept because it is the page's only account of where the
            ranking comes from, and an affiliate site that ranks operators
            without publishing its method is asking to be taken on trust. */}
        <section className="pt-16 sm:pt-[88px]" aria-labelledby="method-heading">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-[22px]">
            <SectionHead no="04" id="method-heading" title={COPY.home.methodTitle} subtitle={COPY.home.methodSubtitle} />
            <ol className="grid grid-cols-1 gap-3.5 sm:grid-cols-[repeat(auto-fit,minmax(260px,1fr))]">
              {COPY.home.methodSteps.map((step) => (
                <li key={step.no} className="step rounded-[6px] p-[26px]">
                  <p className="flex items-center gap-3 font-mono text-[12.5px] uppercase tracking-[0.14em] text-brand">
                    <span aria-hidden className="grid h-9 w-9 place-items-center rounded-[4px] border border-line text-[13px] font-bold">{step.no}</span>
                    {step.verb}
                  </p>
                  <h3 className="mt-4 font-display text-[21px] text-ink">{step.title}</h3>
                  <p className="mt-2.5 text-[15px] text-ink-soft">{step.body}</p>
                </li>
              ))}
            </ol>
            <p className="mt-5 flex items-center gap-3 text-sm font-semibold text-muted">
              <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                <path d="M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16M3 21v-5h5" />
              </svg>
              <span>{COPY.home.methodLoop}</span>
            </p>
          </div>
        </section>

        {/* 05 — the FAQ, as the mockup lays it out: the head on the left,
            STICKY beside the questions, which stack in one column on the
            right. Every answer is in the HTML, open or closed, which the
            FAQPage schema above requires.

            The head unsticks below `54rem`, where the two columns become one:
            a sticky element in a single-column flow pins the heading over the
            answers the reader is scrolling through. */}
        <section className="pt-16 sm:pt-[88px]" aria-labelledby="faq-heading">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-[22px]">
            <div className="grid grid-cols-1 items-start gap-10 min-[54rem]:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] min-[54rem]:gap-14">
              <div className="min-[54rem]:sticky min-[54rem]:top-[110px]">
                <SectionHead no="05" id="faq-heading" title={COPY.home.faqTitle} subtitle={COPY.home.faqSubtitle} stacked />
              </div>
              <FaqAccordion items={FAQ_ITEMS} />
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

/**
 * The mockup's `.sec-head`: a mono section number, the heading and its line,
 * and an optional link to the full list — on one row from `sm`, stacked below
 * it, because three tracks in 320px leaves the middle one about 90px wide.
 *
 * A local component rather than one in components/: every site in the network
 * heads its sections differently, and this shape is this design's own. Nothing
 * else renders it, so it lives where it is used.
 *
 * `stacked` drops the third track for the FAQ, whose head sits in its own
 * column and has no "view all" to carry.
 */
function SectionHead({
  no,
  id,
  title,
  subtitle,
  more,
  stacked = false,
}: {
  no: string
  id: string
  title: string
  subtitle?: string
  more?: { href: string; label: string; sr: string }
  stacked?: boolean
}) {
  return (
    <div
      className={`mb-7 grid items-end gap-x-5 gap-y-2 ${
        stacked ? 'grid-cols-1 sm:grid-cols-[auto_minmax(0,1fr)]' : 'grid-cols-1 sm:grid-cols-[auto_minmax(0,1fr)_auto]'
      }`}
    >
      {/* The number sits at the TOP of the row, not the bottom. The mockup's
          `align-items:end` puts it level with the last line of the block
          beside it, which is fine for its one-line subtitles and wrong here:
          with a subtitle that wraps, the marker for the section drifts down
          beside the second line and reads as part of the sentence. The "view
          all" link keeps the mockup's bottom alignment — it belongs with the
          end of the block, not the start. */}
      <span aria-hidden className="font-mono text-[13px] text-brand sm:self-start sm:pt-2.5">{no}</span>
      <div className="min-w-0">
        <h2 id={id} className="font-display text-[32px] text-ink sm:text-[clamp(32px,4.6vw,58px)]">
          {title}
        </h2>
        {subtitle && <p className="mt-2.5 max-w-[620px] text-[16.5px] text-ink-soft">{subtitle}</p>}
      </div>
      {more && (
        <Link href={more.href} className="inline-flex min-h-11 items-center font-semibold text-brand transition-colors hover:text-brand-dark sm:pb-1">
          {more.label}{more.sr && <span className="sr-only">{more.sr}</span>} <span aria-hidden className="ml-1">→</span>
        </Link>
      )}
    </div>
  )
}
