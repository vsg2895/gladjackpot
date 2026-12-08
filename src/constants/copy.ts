/**
 * All user-facing and SEO-facing wording for this site.
 *
 * The KEY STRUCTURE is identical across every site in the network — same
 * groups, same keys, same order — so the apps stay interchangeable and a
 * component written for one works on all of them.
 *
 * The WORDS are deliberately unique to this site. That is not decoration: the
 * brands are separate domains serving the same catalogue, and if they shipped
 * the same titles, descriptions and headings, Google would treat them as
 * duplicate content and suppress all but one. Every string that reaches a
 * <title>, a meta description, an <h1>/<h2> or a JSON-LD field must therefore
 * read differently here than on the sibling sites.
 *
 * gladjackpot's angle: THE CASH-OUT. Its unit is the WAY BACK OUT. A bonus is
 * easy to take and the interesting question is what stands between a win and a
 * bank account — the withdrawal ceiling, the processing window the operator
 * publishes, the verification step nobody mentions until it blocks a payment,
 * and the regulator whose rules decide what happens when it goes wrong. Hence
 * the name and the tone: brisk, concrete, a little bit of neon. Its sibling
 * affliliate decodes an offer in MONEY, slottering reads the SLOT rules,
 * bettingbetway ranks CASINOS on their terms, bonanzasmile names the CATCH;
 * this one asks how the money gets out.
 *
 * ── Three lines this file does not cross ────────────────────────────────────
 * 1. The mockup's lead says "we deposit real money, claim the bonus and cash
 *    out". That does NOT ship, in any wording. Nothing in this project records
 *    a funded account, a timed withdrawal or an observed payout, and a review
 *    site inventing its own test results is the one failure that cannot be
 *    walked back. What the site can honestly say is that it reads what the
 *    operator publishes about getting money out, and that is what it says.
 * 2. The mockup prints an "Avg. payout time" and a "Min. deposit" per casino,
 *    and a live counter of "bonus value tracked". No column in the API holds
 *    any of the three, so no wording here promises them; the hero's figure is
 *    a COUNT OF CASINOS, which is real.
 * 3. The mockup sells "casinos & bonuses". The API serves casinos, so every
 *    line here says casinos.
 */
export const COPY = {
  // SEO identity. These three reach the <title>, the meta description and the
  // keywords tag on EVERY page that does not set its own — which is most of
  // them — so they are the strings most likely to be read as duplicate content
  // if a sibling domain ships the same words.
  site: {
    titleTail: 'Casinos Ranked On The Way Out',
    description:
      'ranks casinos on what it takes to get a win back out — the withdrawal ceiling, the published processing window, the verification step and the regulator behind them.',
    keywords: [
      'casino withdrawal limits',
      'casino payout terms',
      'fast withdrawal casinos',
      'casino verification requirements',
      'licensed online casinos',
    ],
  },
  nav: {
    casinos: 'Casinos',
    // The page lists every visible bonus, flat and ungrouped, so the menu says
    // what is behind it. winpalack keeps "Special Offers": its page is the
    // grouped bonus-area view and is a different thing.
    specialOffers: 'Bonuses',
    categories: 'Categories',
    // First row inside the header and footer dropdowns: the parent's own page.
    allCasinos: 'All Casinos',
    allOffers: 'All Offers',
  },
  home: {
    bonus: 'Bonuses',
    seeMore: 'See more',
    seeAllBonuses: 'See All Bonuses',
    /**
     * The VISIBLE heading over the bonus-type row.
     *
     * The row used to carry no heading at all — the chips were taken to
     * speak for themselves. They do not: arriving mid-page at a band of
     * unlabelled buttons between the hero and the casino list, there is
     * nothing saying what the set IS, and nothing a screen reader can
     * announce for the landmark beyond a generic label nobody wrote for
     * this page.
     *
     * Worded differently on every domain, like every other <h2> here:
     * eleven sites serve one catalogue, and a shared heading is
     * duplicate content.
     */
    bonusTypesTitle: 'Browse by bonus type',
    heroEyebrow: 'Rankings updated weekly',
    // Split in two so the JSX keeps its emphasised highlight while the words
    // change. The highlight is the brand's own phrase and the one the design
    // rotates two degrees off true.
    heroHeadline: 'Hit the casinos that',
    heroHighlight: 'pay out clean.',
    heroHeadlineTail: '',
    heroSubtitle:
      'A bonus is the easy part. We read what each operator publishes about getting money back out — the withdrawal ceiling, the processing window, the verification step and the licence behind them — and rank on that.',
    // The head of the hero's meter panel, and the label over its right-hand
    // column. The mockup's column is "Min. deposit"; nothing in the API holds
    // one, so the slot carries the rating.
    podiumTitle: 'Top picks right now',
    podiumRatingLabel: 'Rating',
    podiumAll: 'Full rankings',
    // The meter above the top three. The mockup runs a live counter of "bonus
    // value tracked" there, ticking upward every 1.8 seconds. It does not
    // ship: the figure is invented, and a number that moves while you watch it
    // is the most load-bearing claim on the page. The slot carries a COUNT OF
    // CASINOS in the selected category instead, which the API returns.
    meterLabel: 'Casinos on the board',
    meterScope: 'This category',
    meterNote: 'Each one read from the operator’s own banking and terms pages.',
    // The marquee over the subscribe block — short phrases, set in mono
    // capitals. Each one is something this site actually publishes; the strip
    // is decoration, but the words in it are still promises.
    bandPhrases: [
      'Withdrawal ceilings in plain figures',
      'Processing windows as published',
      'Verification steps named',
      'Licence and regulator on every review',
    ],
    topCasinosTitle: 'Casinos that let go of the money',
    topCasinosSubtitle: 'Ordered by how the way out reads: the ceiling, the window, the checks and the regulator. Filter by category.',
    featuredCasinos: 'See the rankings',
    specialOffers: 'Browse bonuses',
    viewAll: 'View all',
    // Leads the home <title>; the year and brand are appended in page.tsx.
    homeTitle: 'Casinos Ranked By Payout Terms',
    faqTitle: 'Questions, answered.',
    faqSubtitle: 'What we read, what we will not claim, and how a casino moves on this board.',
    metaDescription:
      'Online casinos ranked on the way out, not the way in: withdrawal ceilings, published processing windows, the verification step and the regulator behind each one.',
    // ── The "How we rank a casino" band ───────────────────────────────────
    // Three steps, numbered, because they ARE a sequence: each one happens
    // after the one before it. Numbering a set that is not ordered is
    // decoration; numbering this one is information.
    methodTitle: 'How a casino gets on this board',
    methodSubtitle: 'Three passes, in this order, over what the operator itself publishes.',
    methodSteps: [
      {
        no: '01',
        verb: 'Read',
        title: 'The banking page first',
        body:
          'Before the bonus, the cashier: which methods pay out, what the per-withdrawal and monthly ceilings are, and what processing window the operator commits to in writing.',
      },
      {
        no: '02',
        verb: 'Check',
        title: 'What stands in the way',
        body:
          'The verification an account needs before its first payment, the wagering still owed on a claimed bonus, and the clauses that let a withdrawal be paused — the three places a win actually stalls.',
      },
      {
        no: '03',
        verb: 'Name',
        title: 'The regulator, every time',
        body:
          'Whose rules apply when a payment is refused, written on the review rather than implied by a logo. A casino moves on this board when its terms move — up as well as down.',
      },
    ],
    methodLabel: '04 — How it works',
    // Under the three stages: the cycle closes back on the first.
    methodLoop: 'And back to the banking page whenever an operator rewrites its terms',
    // ── The hero monitor: what one pass re-reads ─────────────────────────
    // The same three things the method names — no figure this site does not
    // hold. Kept for the siblings' shared shape; this design shows the meter
    // instead, so these are the strings its panel falls back to.
    monitorTitle: 'What each pass re-reads',
    monitorStatus: 'Weekly',
    monitorReads: [
      { label: '01 · The ceiling', text: 'Per withdrawal, and per month' },
      { label: '02 · The window', text: 'What the cashier page commits to' },
      { label: '03 · The licence', text: 'Which regulator the operator names' },
    ],
    monitorNote: 'A casino moves when its terms move. Lapsed bonuses come off the board.',
    rankingLabel: '01 — The board',
    bonusTypesKicker: '02 — By type',
    bonusesLabel: '03 — The offers',
    faqLabel: '05 — Answered',
  },
  casinos: {
    pageTitle: 'Every Casino On The Board',
    pageDescription:
      'The full list, each casino shown with the bonus it is running, what its own pages say about getting a win back out, and where it places in its category.',
    // H2 over the offers block on a casino page. The literal 'Special Offers'
    // was hardcoded in the component on all six sites — an identical H2 on
    // every review page in the network.
    offersHeading: 'Bonuses Running Here',
    // Tail of the summary-panel H2: `{casino.name} at a glance`.
    glanceHeadingTail: 'at a glance',
    moreHeading: 'Other casinos worth a look',
    reviewTitleTail: 'Payout Terms, Limits And Licence',
    reviewSignature: 'Every figure here read from this operator’s own banking and terms pages.',
    reviewSummary: 'with its withdrawal ceiling, published processing window and regulator read from the operator’s own pages rather than its banner.',
    visitCasino: 'Open Casino',
    readReview: 'Read Review',
    rating: 'Jackpot score',
    noResults: 'No casinos match this filter yet. Try another category.',
  },
  /**
   * The page behind one bonus type (/bonuses/[slug]).
   *
   * `metaSuffix` is appended to the type's name when the admin wrote no
   * description, so the meta line is still specific to the page rather than
   * boilerplate shared by eight of them.
   */
  bonusCategory: {
    metaSuffix: 'every bonus of this kind on the board right now, with whose offer it is and what the operator publishes about paying a win from it.',
    countOne: 'bonus',
    countMany: 'bonuses',
  },

  specialOffers: {
    pageTitle: 'Every Bonus On The Board',
    pageDescription:
      'The whole board in one place: each bonus with the casino behind it, and that casino’s withdrawal ceiling, processing window and regulator a click away.',
    // Appended to an offer's (shared) bonus text so the sibling sites do not
    // ship an identical meta description for the same offer.
    offerMetaSuffix: 'Read from the operator’s own terms page before it went on the board.',
    claim: 'Claim Bonus',
    noResults: 'No bonuses are on the board right now.',
  },
  categories: {
    pageTitle: 'Casinos By Category',
    pageDescription: 'The same three passes behind every list — pick the category you came for.',
    // Meta-description tail for a single category page. Category records are
    // shared master data, so this is what keeps the nine sites distinct there.
    categoryMetaSuffix: 'ordered by how the way out reads: the withdrawal ceiling, the published processing window, the verification step and the regulator behind each one.',
    noResults: 'Nothing on the board here yet.',
  },
  newsletter: {
    title: 'Worth knowing.',
    subtitle: 'One email a week: what moved on the board, and which terms changed under it.',
    placeholder: 'Email for jackpot alerts',
    // The field's ACCESSIBLE NAME, separate from the placeholder above. A
    // placeholder is NOT a label: it disappears on the first keystroke, so
    // this is the only name the field has once somebody starts typing — and
    // it should name the field, not do the selling the placeholder does.
    emailLabel: 'Email address',
    button: 'Subscribe',
    // The gold block above the footer — the capture point that exists at every
    // width, so its heading is a real <h2> rather than the form's own label.
    bandTitle: 'Know before the terms change.',
    bandSubtitle: 'New reviews, every ranking move, and the week’s rewritten withdrawal terms — one short email, no filler.',
    // Shown while the address is being checked. The subscribe request waits on
    // a live address-validation call, so the button has to say so rather than
    // just dimming for a second or two.
    checking: 'Checking…',
    // The spam line is NOT optional wording. This is a double opt-in list: an
    // unconfirmed subscriber never receives anything again, and the verify mail
    // is the single most likely message to be filtered — new sender, one link,
    // no history. Telling people where to look is the difference between a
    // signup and a dead row.
    success:
      'Nearly there — check your inbox and confirm your address to finish. '
      + 'If nothing arrives, it may be sitting in spam or junk.',
    // Shown when the API reports email_sent=false — the site is still
    // collecting addresses but its sending is switched off in the admin.
    // Promising an inbox (and a spam folder to search) for mail that will
    // never arrive is worse than not collecting the address at all.
    successNoEmail:
      'You’re on the list. We are not sending confirmation emails from this site at the moment.',
    error: 'That did not send. Please try again.',
  },
  footer: {
    // Short brand blurb in the footer's first column. The mockup gives that
    // column 1.6fr of a four-track grid — roughly 360px — so this runs to two
    // or three lines there by design, unlike the two-column siblings where the
    // same string had to stay on one.
    tagline:
      'Independent casino reviews and rankings, read from the operator’s own banking and terms pages. We may earn a commission from links on this site; it never changes a score or a position.',
    // Registered postal address, shown beside the copyright line. A physical
    // address in the footer is what mailbox providers and the gambling
    // affiliate compliance checks both look for, and it must match the address
    // used in the email templates.
    // Supplied 2026-11-19. Must stay identical to this site's
    // `registered_address` in the admin (Sites -> Edit -> Legal identity),
    // which is what the legal pages and the email templates print: two
    // different addresses for one brand is a compliance problem, not a typo.
    postalAddress: '37 Rosewood Terrace, Gloucester, GL4 3NP, United Kingdom',
    disclaimer:
      'Gambling is for adults aged 18 or over and carries real financial risk. Set deposit limits, never chase losses, and only stake what you can afford to lose.',
  },
  errors: {
    notFound: 'That page is not on the board.',
    apiError: 'Could not load this content. Please try again in a moment.',
  },
  reviews: {
    heading: 'What Players Report',
    empty: 'No reports yet — be the first to say how the withdrawal went.',
    formTitle: 'Add Your Report',
    formIntro: 'Your report appears on this page as soon as you post it.',
    nameLabel: 'Your name',
    emailLabel: 'Email (optional, never published)',
    ratingLabel: 'Rating',
    titleLabel: 'Headline (optional)',
    bodyLabel: 'Your report',
    namePlaceholder: 'First name or nickname',
    emailPlaceholder: 'you@example.com',
    titlePlaceholder: 'One line on how the withdrawal went',
    bodyPlaceholder: 'What actually happened — verification, wagering still owed, how long the payment took?',
    submit: 'Post Report',
    // Two outcomes, because the site can run pre- or post-moderation
    // (Sites -> Publish reviews immediately). The API reports which one
    // applied; promising the wrong one is a promise the page then breaks.
    success: 'Thanks — your report is now live. Scroll up to see it.',
    successPending: 'Thanks — your report has been submitted and will appear once approved.',
    error: 'That did not send. Please check the form and try again.',
    ratingSummary: (avg: number, total: number) =>
      `${avg.toFixed(1)} out of 5 from ${total} ${total === 1 ? 'report' : 'reports'}`,
  },
  // Labels on the phone-only hide / show toggle above each chip list.
  collapse: {
    casinoCategories: 'Casino categories',
    bonusTypes: 'Bonus types',
  },
} as const
