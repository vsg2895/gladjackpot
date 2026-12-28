import Link from 'next/link'

/**
 * GladJackpot brand mark, from sites/gladjackpot.html: a GOLD tile carrying
 * three dark reels, each cut by a gold payline — a slot at the moment it
 * stops, which is what the name is about.
 *
 * Inlined SVG rather than an image: it renders instantly with no extra request
 * and stays crisp at any size. The artwork is aria-hidden; the Link's name is
 * its visible text.
 *
 * The wordmark's second half is GOLD on both grounds. This site is dark
 * throughout, so unlike the light siblings there is no second value to keep in
 * step — #FFB627 is 10.52:1 on the page and 8.90:1 on a card, and the footer's
 * ground is darker still.
 *
 * `onDark` therefore changes almost nothing here and is kept only so the
 * component's signature matches every sibling's; it moves the focus ring's
 * offset colour onto the footer ground.
 *
 * `taglineClassName` lets a caller hide the tagline where the header runs out
 * of room, rather than shipping a second, shorter logo.
 */
/*
 * The line under the wordmark, overridable from the admin.
 *
 * A DEFAULT rather than a required prop: Logo is rendered twice in the layout
 * (header and footer) and the two must never drift, and a site whose admin has
 * set nothing — or whose copy endpoint was unreachable — has to go on showing
 * this exact string. `tagline={undefined}` therefore lands here, which is what
 * the layout passes when the field is unset.
 */
const DEFAULT_TAGLINE = 'Casino rankings'

export default function Logo({
  className = '',
  taglineClassName = '',
  onDark = false,
  tagline = DEFAULT_TAGLINE,
}: {
  tagline?: string
  className?: string
  taglineClassName?: string
  onDark?: boolean
}) {
  return (
    <Link
      href="/"
      className={`inline-flex min-h-11 shrink-0 items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${
        onDark ? 'focus-visible:ring-offset-navy' : 'focus-visible:ring-offset-cream'
      } ${className}`.trim()}
    >
      <svg viewBox="0 0 40 40" className="h-[36px] w-[36px] shrink-0 sm:h-10 sm:w-10" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
        <rect width="40" height="40" rx="6" fill="#ffb627" />
        <rect x="7" y="10" width="7" height="20" rx="1.5" fill="#1a0f24" />
        <rect x="16.5" y="10" width="7" height="20" rx="1.5" fill="#1a0f24" />
        <rect x="26" y="10" width="7" height="20" rx="1.5" fill="#1a0f24" />
        <path d="M8.5 20h4M18 20h4M27.5 20h4" stroke="#ffb627" strokeWidth="2.4" strokeLinecap="round" />
      </svg>

      <span className="flex flex-col leading-none">
        <span className="font-display text-[20px] text-ink sm:text-[23px]">
          Glad<span className="text-brand">Jackpot</span>
        </span>
        <span aria-hidden className={`mt-[5px] font-mono text-[10px] uppercase tracking-[0.18em] ${onDark ? 'text-night-muted' : 'text-muted'} ${taglineClassName}`.trim()}>
          {tagline}
        </span>
        {/* The link's name is its visible text plus this — no aria-label that
            could disagree with what is on screen. */}
        <span className="sr-only"> home</span>
      </span>
    </Link>
  )
}
