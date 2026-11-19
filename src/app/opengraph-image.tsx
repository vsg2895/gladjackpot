import { ImageResponse } from 'next/og'
import { SHARE_IMAGE_ALT } from '@/lib/seo'

/**
 * Dynamic Open Graph / Twitter card image.
 *
 * Until now no og:image existed anywhere while twitter:card was set to
 * `summary_large_image`, so every share of these pages rendered as an empty
 * card — the single most visible SEO/social gap on the site. Generating it here
 * means it can never drift out of sync with the site name, and needs no binary
 * asset committed to the repo.
 *
 * Next.js links this file automatically on the home page only. Every other
 * page sets its own `openGraph`, which REPLACES the layout's (metadata
 * merges shallowly) and drops this card — so those pages restate it via
 * `SHARE_IMAGES` in lib/seo, which also holds the alt text below.
 */
export const alt = SHARE_IMAGE_ALT
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          // The page's own ground under the pinstripe the hero carries —
          // this design's single piece of decoration, drawn here as a wide
          // gold wash rather than the 80px repeat, which would alias to a
          // moiré at card size.
          background: '#1a0f24',
          backgroundImage:
            'radial-gradient(55% 70% at 85% 15%, rgba(255,182,39,0.22), rgba(255,182,39,0) 70%)',
          color: '#f7efe3',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: 28,
            letterSpacing: 8,
            textTransform: 'uppercase',
            background: '#6ef0c2',
            color: '#1a0f24',
            borderRadius: 4,
            padding: '14px 36px',
          }}
        >
          Ranked On The Way Out
        </div>
        {/* Satori needs an EXPLICIT display on any element with more than one
            child — the wordmark is two coloured spans, so this one says flex
            rather than relying on the browser default it never sees. */}
        <div
          style={{
            display: 'flex',
            fontSize: 104,
            fontWeight: 700,
            marginTop: 24,
            padding: '0 60px',
          }}
        >
          {/* One word in two colours, so the two spans must touch exactly.
              Gold is 10.52:1 on this ground, so it needs no deeper variant —
              unlike every light sibling, where the brand colour could not
              carry text at all. */}
          <span>Glad</span><span style={{ color: '#ffb627' }}>Jackpot</span>
        </div>
        <div style={{ display: 'flex', fontSize: 30, marginTop: 34, color: '#9c8db0' }}>
          18+ · Gamble responsibly
        </div>
      </div>
    ),
    size,
  )
}
