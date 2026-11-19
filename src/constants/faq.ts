/**
 * Frequently asked questions for this site.
 *
 * Rendered VISIBLY on the home page and emitted as FAQPage structured data from
 * this same array. Google requires the two to match; markup-only FAQ is a
 * guidelines violation, which is why the page maps over this constant rather
 * than duplicating the text.
 *
 * The wording is unique to this site: these answers are indexable page content,
 * and they are exactly the kind of text an answer engine quotes. Here they
 * explain THE WAY OUT — the ceiling, the window, the verification and the
 * regulator — because that is what this brand is. Its siblings answer the
 * neighbouring questions (affliliate: what an offer is worth in money;
 * slottering: the slot rules; bettingbetway: which casino to trust;
 * bonanzasmile: the catch in a bonus) and none of them may be echoed.
 *
 * NOTHING BELOW CLAIMS A FIGURE THIS SITE CANNOT SHOW. The mockup's FAQ says
 * "we open real accounts, deposit, claim the bonus and request a withdrawal"
 * and "we publish the times we actually observed". Neither ships, in any
 * wording: nothing in this project records a funded account or a timed
 * payment, and the one answer below that is asked about payout speed says so
 * outright rather than quietly implying otherwise.
 */
export const FAQ_ITEMS = [
  {
    question: 'How do you rank casinos?',
    answer:
      'On the way out rather than the way in. For each casino we read its banking and terms pages and record four things: the ceiling on a single withdrawal and on a month, the processing window the operator commits to in writing, the verification an account has to clear before its first payment, and the regulator named on the licence. A casino that states all four plainly and sets them at ordinary levels ranks above one that leaves them vague, whatever its welcome bonus looks like.',
  },
  {
    question: 'Do you test withdrawals yourselves?',
    answer:
      'No, and we will not print a figure we did not measure. Everything on this site is read from what the operator publishes — the cashier page, the bonus terms, the licence. Where a casino commits to a processing window we quote that commitment and say it is theirs; where it commits to nothing, the review says so, which is itself one of the more useful things to know before depositing.',
  },
  {
    question: 'What actually stops a withdrawal going through?',
    answer:
      'Three things, almost always. Wagering still owed on a bonus you claimed, which locks the balance until it is cleared. Verification — the identity and address documents that are usually requested at the first withdrawal rather than at sign-up, so they arrive as a surprise. And a per-transaction or monthly ceiling that quietly splits a large win into instalments. Every review names these where the operator states them.',
  },
  {
    question: 'Why does the licence matter so much here?',
    answer:
      'Because it decides what happens when a payment is refused. A licence names the body you can complain to, the rules the operator agreed to follow and, in most jurisdictions, a free dispute service that can order a payment. Without one there is no route at all beyond the operator’s own support desk. We name the regulator on every review so the claim can be checked rather than taken on trust.',
  },
  {
    question: 'Are the bonuses on this site worth claiming?',
    answer:
      'Some are. A bonus is worth claiming when its wagering can realistically be cleared and the win it produces can actually be withdrawn — which is why we put the ceiling and the window beside it. A large headline figure attached to a low withdrawal cap pays out less than a small one without, and the bonus pages here are built so that comparison takes a few seconds.',
  },
  {
    question: 'Do you earn money from these links?',
    answer:
      'Yes. We may earn a commission when someone signs up through a link on this site, and that is how it is funded. It does not buy a position: the ranking is produced from the four published facts above, every operator is read the same way, and a casino that tightens its withdrawal terms moves down whether or not it pays us.',
  },
] as const
