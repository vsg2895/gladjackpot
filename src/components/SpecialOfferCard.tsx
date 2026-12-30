import Image from 'next/image'
import Link from 'next/link'
import { resolveImageUrl } from '@/lib/images'
import type { SpecialOffer } from '@shared/types/specialOffer'

/**
 * The grid offer cards sit in — the mockup's `.offers`:
 * `minmax(min(100%,300px),1fr)`.
 *
 * `offer-grid` is what drives the three-tone cycle on the coupons' heads
 * (globals.css). A CSS `:nth-child` cycle is right HERE and wrong on the bonus
 * types: a coupon head's colour is rhythm and carries no meaning, so
 * repainting when the set changes costs nothing.
 */
export const OFFER_GRID = 'offer-grid grid grid-cols-1 gap-4 sm:grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))]'

/** Up to two initials, for a casino with no logo artwork. */
function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

/**
 * An offer card for the listing grids — `.offer` in sites/gladjackpot.html:
 * a TEAR-OFF COUPON. A coloured head carries whose bonus it is and the amount
 * itself; its bottom edge is SCALLOPED, a row of half-circles bitten out of it
 * in the card's own colour (`.offer-head::after` in globals.css), and the body
 * under it holds the title, the stars and the way in.
 *
 * Left-aligned, not centred: the head's scallop is what gives the card its
 * shape here, so the text does not have to be arranged around a curve.
 *
 * The head's fill cycles through gold, mint and rose by position — see
 * OFFER_GRID — and every one of them carries the PAGE INK. White on any of the
 * three is under 2:1; the page's own near-black is 10.52, 13.10 and 6.29.
 *
 * `logo` lets a casino page pass its own logo: the offers it lists arrive
 * without their casino attached, and every one of them is that casino's. This
 * design prints the casino's NAME in the head rather than its mark, so the
 * logo is used only as the fallback initials' source — kept in the signature
 * because every sibling passes it.
 */
export default function SpecialOfferCard({ offer, logo: logoOverride }: { offer: SpecialOffer; logo?: string | null }) {
  const logo = logoOverride ?? resolveImageUrl(offer.casino?.image_path ?? offer.image_path)
  const casinoName = offer.casino?.name ?? ''
  // EVERY bonus type carries a Claim. It used to be the Special Offers type
  // alone, which meant a Free Spins or Cashback bonus with a perfectly good
  // link rendered no way to take it. Where the button GOES is decided below:
  // the offer's own link when it has one, else the offer's page, where the
  // terms and the operator are.
  const claimable = true

  return (
    <article className="offer relative flex flex-col">
      {/* The coupon's head. Rendered even when the offer carries no `bonuses`
          string — the scallop is the card's whole shape, and without it the
          card would start on a flat edge that belongs to no part of the
          design. The title moves up into it in that case, and the body below
          then leads with the casino instead. */}
      <div className="offer-head px-[26px] pb-6 pt-7">
        {/* WHOSE bonus this is. A casino page's offers arrive detached from
            their casino, so there is no name to print — those cards get the
            logo its caller passed instead, on a white plate, rather than the
            word "Bonus" repeated down a grid. */}
        {casinoName ? (
          <span className="font-mono text-[12px] font-bold uppercase tracking-[0.14em]">{casinoName}</span>
        ) : logo ? (
          <span className="inline-flex items-center rounded-[3px] bg-white px-2 py-1">
            <Image src={logo} alt={offer.casino?.name ? `${offer.casino.name} logo` : offer.title} width={120} height={40} sizes="100px" className="h-5 w-auto max-w-[100px] object-contain" />
          </span>
        ) : (
          <span className="font-mono text-[12px] font-bold uppercase tracking-[0.14em]">Bonus</span>
        )}
        <p className="mt-2.5 font-display text-[26px] leading-[1.02] [overflow-wrap:anywhere] sm:text-[30px]">
          {offer.bonuses || offer.title}
        </p>
      </div>

      <div className="flex flex-1 flex-col gap-3 px-[26px] pb-[26px] pt-6">
        <h3 className="font-display text-[21px] font-bold text-ink [overflow-wrap:anywhere]">
          <Link href={`/special-offers/${offer.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {offer.title}
          </Link>
        </h3>
        <span
          className="text-[13px] leading-none tracking-[2px] text-gold"
          role="img"
          aria-label={`Rated ${offer.rating} out of 5`}
        >
          {'★'.repeat(offer.rating)}
          <span className="text-line" aria-hidden>
            {'★'.repeat(5 - offer.rating)}
          </span>
        </span>
        <div className="relative z-10 mt-auto flex w-full gap-2 pt-2">
          {/*
            * Claim is on EVERY bonus type now. Where it goes depends on the offer:
            *
            *   has a link →  Details · Claim → the operator
            *   no link    →  Claim alone, leading to the offer's own
            *                              page, where the terms and the operator
            *                              are.
                        */}
          {!(claimable && !offer.affiliate_url) && (
            <Link href={`/special-offers/${offer.slug}`} className="btn-ln min-h-[46px] flex-1 px-3 text-[15px]">See offer</Link>
          )}
          {claimable && (
            offer.affiliate_url ? (
              <a href={offer.affiliate_url} target="_blank" rel="nofollow sponsored noopener" data-offer-id={offer.id} className="btn-or min-h-[46px] flex-1 px-3 text-[15px]">Claim</a>
            ) : (
              // No affiliate URL of its own: the offer's page is the only place
              // that can lead to the operator. An internal link, so no sponsored rel.
              <Link href={`/special-offers/${offer.slug}`} className="btn-or min-h-[46px] flex-1 px-3 text-[15px]">Claim</Link>
            )
          )}
        </div>
      </div>
    </article>
  )
}

/**
 * An offer as a row inside a group card: the logo, whose offer it is, its name
 * and amount, and on the right the way in. The whole row opens the offer (the
 * title link is stretched over it) and turns pale periwinkle on hover.
 *
 * The SAME Claim rule as the card: Claim only for the Special Offers type —
 * to the casino when the offer has a link, to its own page when it has none.
 * Any other type shows "Details →".
 *
 * `heading` is the title's level: `h4` under a group card's `h3` (the home
 * page), `h3` where the rows sit straight under a section's `h2`.
 */
/**
 * `cta` renames the row's call to action for ONE caller — the offer page's
 * "More offers" list, which passes the admin's `more_card_cta`. Everywhere
 * else the row keeps its own word, because that key belongs to that section.
 */
export function OfferRow({ offer, logo: logoOverride, heading: Heading = 'h4', cta }: { offer: SpecialOffer; logo?: string | null; heading?: 'h3' | 'h4'; cta?: string }) {
  const logo = logoOverride ?? resolveImageUrl(offer.casino?.image_path ?? offer.image_path)
  // EVERY bonus type carries a Claim. It used to be the Special Offers type
  // alone, which meant a Free Spins or Cashback bonus with a perfectly good
  // link rendered no way to take it. Where the button GOES is decided below:
  // the offer's own link when it has one, else the offer's page, where the
  // terms and the operator are.
  const claimable = true
  const kicker = offer.casino?.name ?? offer.bonus_category_name ?? ''

  return (
    <li className="of relative grid grid-cols-[52px_minmax(0,1fr)] items-center gap-x-3.5 gap-y-2.5 border-b border-line px-4 py-3.5 last:border-b-0 sm:grid-cols-[52px_minmax(0,1fr)_auto] sm:px-5">
      {/* The plate stays WHITE even on this dark site: operator logos arrive
          with their own white ground baked in, and any other fill behind one
          shows as a hard rectangle inside the circle. */}
      <span aria-hidden className="flex h-[52px] w-[52px] items-center justify-center overflow-hidden rounded-full border border-line bg-white p-1.5 text-xs font-bold text-[#1a0f24]">
        {logo ? (
          <Image src={logo} alt="" width={104} height={104} sizes="52px" className="h-full w-full object-contain" />
        ) : (
          initials(kicker || offer.title)
        )}
      </span>
      <div className="min-w-0">
        {kicker && <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-muted">{kicker}</p>}
        <Heading className="text-[15px] font-bold leading-[1.3] text-ink [overflow-wrap:anywhere]">
          <Link href={`/special-offers/${offer.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {offer.title}
          </Link>
        </Heading>
        {offer.bonuses && <p className="text-sm font-semibold text-brand [overflow-wrap:anywhere]">{offer.bonuses}</p>}
      </div>
      <div className="relative z-10 col-span-2 flex items-center justify-end gap-3 sm:col-span-1">
        {claimable ? (
          offer.affiliate_url ? (
            <a href={offer.affiliate_url} target="_blank" rel="nofollow sponsored noopener" data-offer-id={offer.id} className="btn-or min-h-11 px-4 text-sm">{cta ?? 'Claim'}</a>
          ) : (
            // No affiliate URL of its own: the offer's page is the only place
            // that can lead to the operator. An internal link, so no sponsored rel.
            <Link href={`/special-offers/${offer.slug}`} className="btn-or min-h-11 px-4 text-sm">{cta ?? 'Claim'}</Link>
          )
        ) : (
          <span aria-hidden className="text-[13px] font-bold text-brand">Details →</span>
        )}
      </div>
    </li>
  )
}
