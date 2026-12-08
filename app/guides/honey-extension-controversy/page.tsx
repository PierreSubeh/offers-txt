import GuideShell from '@/components/guide-shell';
import { getGuide, LAST_CHECKED } from '@/lib/guides';
import { pageMetadata } from '@/lib/seo';

const guide = getGuide('honey-extension-controversy');

export const metadata = pageMetadata({
  path: `/guides/${guide.slug}`,
  title: guide.title,
  description: guide.description,
  type: 'article',
  published: guide.published,
  modified: guide.modified,
});

const FAQ = [
  {
    q: 'Is Honey legit?',
    a: 'Honey is a real product owned by PayPal, and it is still listed in the Chrome Web Store. The controversy is not about whether it exists but about how it earns affiliate commissions. Creators have sued PayPal alleging that Honey took commissions that belonged to them. PayPal disputes the claims, and as of December 2026 no court has found PayPal liable.',
  },
  {
    q: 'What did MegaLag say about Honey?',
    a: 'In a video posted in December 2024, the YouTuber MegaLag alleged that Honey replaced the affiliate tracking of creators and websites with its own at checkout, sometimes even when it found no coupon, and that it let partner stores limit which codes it showed shoppers. These are allegations made in the video and repeated in lawsuits. PayPal has said Honey follows industry rules and practices.',
  },
  {
    q: 'Is there a Honey class action lawsuit?',
    a: 'Yes. Creators filed suits starting on December 29, 2024, and the court combined them as In re PayPal Honey Browser Extension Litigation in the Northern District of California. On June 22, 2026 the judge denied PayPal’s motion to dismiss the second amended complaint. The case is ongoing, with a jury trial scheduled for October 2027. It is not a settlement, so there is no claim form for Honey users.',
  },
  {
    q: 'Did Google ban Honey from Chrome?',
    a: 'No. In March 2025 Google updated its Chrome Web Store affiliate ads policy, with enforcement from June 10, 2025. The policy requires user action before an extension applies any affiliate link, code or cookie, and allows it only when the extension gives the user a direct and transparent benefit. Google’s announcement did not name Honey, and the extension remains listed.',
  },
  {
    q: 'Should I uninstall Honey?',
    a: 'That is your decision. Useful questions for any shopping extension: does it tell you how it makes money, what browsing data can it read, and do the codes it finds come from the store? If you only want real codes, the store’s own emails and official pages are the source that does not depend on an extension.',
  },
];

const SOURCES = [
  { label: 'MegaLag on YouTube: "Exposing the Honey Influencer Scam" (December 21, 2024)', url: 'https://www.youtube.com/watch?v=vc4yL3YTwWk' },
  { label: 'Fortune: coverage of the MegaLag video and PayPal’s statement (December 23, 2024)', url: 'https://fortune.com/2024/12/23/honey-scam-browser-extension-mrbeast-mkbhd-linustechtips-megalag-expose-investigation-video/' },
  { label: 'TechCrunch: LegalEagle sues PayPal over the Honey extension (January 5, 2025)', url: 'https://techcrunch.com/2025/01/05/youtuber-legaleagle-sues-paypal-over-sleeping-leech-honey-extension' },
  { label: 'U.S. District Court, N.D. Cal.: Order consolidating cases, No. 5:24-cv-09470-BLF (January 29, 2025)', url: 'https://storage.courtlistener.com/recap/gov.uscourts.cand.441974/gov.uscourts.cand.441974.49.0.pdf' },
  { label: 'U.S. District Court, N.D. Cal.: Order denying motion to dismiss second amended complaint (June 22, 2026)', url: 'https://storage.courtlistener.com/recap/gov.uscourts.cand.441974/gov.uscourts.cand.441974.277.0.pdf' },
  { label: 'U.S. District Court, N.D. Cal.: Stipulation and order regarding case schedule (August 10, 2026)', url: 'https://storage.courtlistener.com/recap/gov.uscourts.cand.441974/gov.uscourts.cand.441974.283.0.pdf' },
  { label: 'Bloomberg Law: PayPal can’t shed content creators’ affiliate hijacking claims (June 23, 2026)', url: 'https://news.bloomberglaw.com/litigation/paypal-cant-shed-content-creators-affiliate-hijacking-claims' },
  { label: 'Chrome for Developers: Chrome Web Store policy update on affiliate ads (March 11, 2025)', url: 'https://developer.chrome.com/blog/cws-policy-update-affiliate-ads-2025' },
  { label: 'Chrome Web Store program policies: Affiliate ads', url: 'https://developer.chrome.com/docs/webstore/program-policies/affiliate-ads' },
  { label: '9to5Google: Honey extension loses 3 million Chrome users (January 3, 2025)', url: 'https://9to5google.com/2025/01/03/honey-paypal-chrome-extension-lost-users/' },
  { label: '9to5Google: Google Chrome affiliate extension policy and Honey (March 11, 2025)', url: 'https://9to5google.com/2025/03/11/google-chrome-affiliate-extension-policy-honey/' },
  { label: '9to5Google: Honey stops taking affiliate credit when it has no coupons, in the outlet’s test (March 13, 2025)', url: 'https://9to5google.com/2025/03/13/honey-affiliate-update/' },
  { label: 'Hello Partner: PayPal responds to Honey stand down allegations and Rakuten removal (January 15, 2026)', url: 'https://hellopartner.com/2026/01/15/paypal-responds-to-honey-stand-down-allegations-and-rakuten-removal' },
  { label: 'Chrome Web Store: PayPal Honey listing (user count and affiliate disclosure, checked December 2026)', url: 'https://chromewebstore.google.com/detail/bmnlcjabgnpnenekpadlanbbkooimhnj' },
];

const TIMELINE: { date: string; what: string }[] = [
  { date: '2024-12-21', what: 'MegaLag posts "Exposing the Honey Influencer Scam" on YouTube. The video alleges Honey took affiliate credit from creators and let partner stores limit which codes it showed.' },
  { date: '2024-12-23', what: 'A PayPal spokesperson tells Fortune that Honey is free to use and "follows industry rules and practices", including last click attribution.' },
  { date: '2024-12-29', what: 'Wendover Productions and other creators file the first class action complaint against PayPal in the Northern District of California.' },
  { date: '2025-01-03', what: '9to5Google reports the Chrome Web Store listing fell from over 20 million users before the video to 17 million, based on archived snapshots of the listing.' },
  { date: '2025-01-05', what: 'TechCrunch reports that Devin Stone of the LegalEagle channel has also sued. PayPal says it disputes the allegations and will defend itself vigorously.' },
  { date: '2025-01-29', what: 'Judge Beth Labson Freeman consolidates the related creator suits as In re PayPal Honey Browser Extension Litigation, No. 5:24-cv-09470-BLF.' },
  { date: '2025-03-11', what: 'Google announces an update to the Chrome Web Store affiliate ads policy, with enforcement from June 10, 2025. The announcement does not name Honey.' },
  { date: '2025-03-13', what: '9to5Google reports that in its own test, Honey no longer changed the affiliate cookie when it had no coupon to offer. PayPal did not announce this change.' },
  { date: '2025-11-07', what: 'The court denies PayPal’s motion to compel arbitration, as recounted in the June 2026 order.' },
  { date: '2025-11-21', what: 'The court dismisses the first amended complaint for lack of standing, with leave to amend.' },
  { date: '2026-01', what: 'The creators file a second amended complaint that cites specific contract terms.' },
  { date: '2026-01-15', what: 'The affiliate trade publication Hello Partner reports that Rakuten Advertising removed Honey from its network over stand down allegations, and quotes PayPal saying the code behind the behavior "no longer has an impact".' },
  { date: '2026-06-22', what: 'The court denies PayPal’s motion to dismiss the second amended complaint. The claims go forward; nothing has been proven.' },
  { date: '2026-08-10', what: 'A stipulated schedule sets class certification briefing for late 2026 and early 2027, and a jury trial for October 18, 2027.' },
];

export default function Page() {
  return (
    <GuideShell
      guide={guide}
      lede="In December 2024 a YouTube investigation accused the Honey coupon extension of taking affiliate commissions from the creators who promoted it. Lawsuits followed, and Google changed a Chrome Web Store policy. Here is what is documented, what is only alleged, and where things stand."
      answer={
        <>
          <p>
            <strong>Honey is still available, and the core accusations are still allegations.</strong> MegaLag&apos;s
            December 2024 video alleged that Honey replaced creators&apos; affiliate tracking at checkout, sometimes without
            finding a coupon. Creators sued PayPal, which owns Honey. PayPal denies wrongdoing and says Honey follows
            industry rules.
          </p>
          <p>
            As of {LAST_CHECKED}, the consolidated case is ongoing: a judge allowed the creators&apos; claims to proceed in
            June 2026 and a jury trial is scheduled for October 2027. Separately, Google tightened its Chrome Web Store
            rules on affiliate links in 2025.
          </p>
        </>
      }
      toc={[
        { id: 'timeline', label: 'Timeline: December 2024 to December 2026' },
        { id: 'attribution', label: 'How affiliate attribution works' },
        { id: 'allegations', label: 'What the video and lawsuits allege' },
        { id: 'paypal', label: 'What PayPal has said' },
        { id: 'lawsuits', label: 'The lawsuits and where they stand' },
        { id: 'chrome', label: 'What changed in the Chrome Web Store' },
        { id: 'shoppers', label: 'What this means for shoppers' },
      ]}
      faq={FAQ}
      sources={SOURCES}
    >
      <div className="note caution">
        <p>
          <strong>How to read this page:</strong> it reports what court records, PayPal, Google and named outlets have
          published, with a link for each. Statements from the video and the complaints are allegations. They have not been
          proven in court, and PayPal disputes them.
        </p>
      </div>

      <h2 id="timeline">Timeline: December 2024 to December 2026</h2>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>What happened</th>
            </tr>
          </thead>
          <tbody>
            {TIMELINE.map((t) => (
              <tr key={t.date}>
                <td style={{ fontFamily: 'var(--mono)', whiteSpace: 'nowrap' }}>{t.date}</td>
                <td>{t.what}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        MegaLag has published follow up videos since, including one in December 2025. This timeline lists only events
        covered by court filings, the companies involved, or the outlets named in the sources.
      </p>

      <h2 id="attribution">How affiliate attribution works</h2>
      <p>
        Many creators and websites earn money through affiliate links. When you click a creator&apos;s link to a store, a
        tracking cookie records the referral, and if you buy, the store pays a commission through an affiliate network.
        Under last click attribution, the commission usually goes to whichever affiliate link was clicked most recently
        before the purchase.
      </p>
      <p>
        Coupon extensions, cashback portals and coupon sites are affiliates too. They earn a commission when a purchase is
        credited to them. That is not hidden in itself: the Honey listing in the Chrome Web Store now says merchants may pay
        PayPal Honey affiliate commissions and that it shares them with users as rewards. The dispute is about when and how
        an extension may claim that credit, especially when a different creator sent the shopper.
      </p>
      <p>
        Affiliate networks also have stand down rules, which ask a coupon extension to step aside when another affiliate
        referred the shopper. The court&apos;s June 2026 order summarizes the creators&apos; allegation that Honey was modified
        to stand down only when it detected a network tester. That is an allegation in the complaint, not a finding.
      </p>

      <h2 id="allegations">What the video and lawsuits allege</h2>
      <div className="ledger-entries">
        <div className="entry">
          <span className="folio">No. 01</span>
          <div>
            <h3>Affiliate credit taken at checkout</h3>
            <p>
              The video and the complaints allege that when a shopper clicked the Honey pop up at checkout, Honey replaced
              the existing affiliate ID with its own, so the sale was credited to PayPal instead of the creator or site that
              sent the shopper. The June 2026 order summarizes the creators&apos; allegation that this happened whether or not
              Honey offered any coupon, cash back, or other benefit.
            </p>
          </div>
        </div>
        <div className="entry">
          <span className="folio">No. 02</span>
          <div>
            <h3>Partner stores limiting which codes appear</h3>
            <p>
              MegaLag also alleged that Honey let partner merchants control which codes the extension showed, so shoppers
              might not see a better code that existed elsewhere. Fortune and 9to5Google reported this as one of the
              video&apos;s claims.
            </p>
          </div>
        </div>
        <div className="entry">
          <span className="folio">No. 03</span>
          <div>
            <h3>Creators promoting the tool that took their commissions</h3>
            <p>
              Many YouTubers had run sponsored segments for Honey. The suits argue that PayPal paid creators to promote the
              extension, which then diverted commissions those same creators relied on. TechCrunch summarized this
              argument from the LegalEagle complaint.
            </p>
          </div>
        </div>
      </div>

      <h2 id="paypal">What PayPal has said</h2>
      <ul>
        <li>
          In December 2024 a PayPal spokesperson told Fortune that Honey is free, helps merchants reduce cart abandonment,
          and &quot;follows industry rules and practices&quot;, including last click attribution.
        </li>
        <li>
          TechCrunch reported in January 2025 that PayPal disputes the allegations in the lawsuits and intends to defend
          itself vigorously.
        </li>
        <li>
          In January 2026, according to Hello Partner, a PayPal spokesperson said the code behind the stand down behavior
          raised by Rakuten Advertising had been identified and &quot;no longer has an impact&quot;, that it predated
          PayPal&apos;s acquisition, and that it appeared to affect less than 0.1 percent of Honey&apos;s traffic.
        </li>
      </ul>
      <p>
        PayPal has not, as far as we could find, published a newsroom announcement describing changes to how Honey handles
        affiliate credit. The behavior change 9to5Google reported in March 2025 came from the outlet&apos;s own testing.
      </p>

      <h2 id="lawsuits">The lawsuits and where they stand</h2>
      <p>
        The first complaint was filed on December 29, 2024 by Wendover Productions and other creators. Other creators and
        channels, including GamersNexus and LegalEagle&apos;s Devin Stone, filed related suits. On January 29, 2025 the court
        consolidated them as <em>In re PayPal Honey Browser Extension Litigation</em>, case No. 5:24-cv-09470-BLF, before
        Judge Beth Labson Freeman in San Jose.
      </p>
      <ol>
        <li>
          <strong>November 7, 2025:</strong> the court denied PayPal&apos;s motion to send the case to arbitration.
        </li>
        <li>
          <strong>November 21, 2025:</strong> the court dismissed the first amended complaint with leave to amend, agreeing
          that the creators had not shown their lost commissions were traceable to Honey rather than to the last click
          system, and had not shown PayPal received commissions they were entitled to.
        </li>
        <li>
          <strong>January 2026:</strong> the creators filed a second amended complaint citing specific contract terms.
        </li>
        <li>
          <strong>June 22, 2026:</strong> the court denied PayPal&apos;s motion to dismiss it. The claims include the federal
          Computer Fraud and Abuse Act, unjust enrichment, interference claims, and California and Washington consumer
          laws. Denying a motion to dismiss means the claims can proceed to evidence. It is not a finding that PayPal did
          anything wrong.
        </li>
        <li>
          <strong>Schedule:</strong> an August 2026 order sets class certification briefing into early 2027 and a jury
          trial for October 18, 2027.
        </li>
      </ol>
      <p>
        As of {LAST_CHECKED}, we found no settlement, no certified class, and no verdict. Because nothing has been settled,
        there is no claim process for Honey users or creators. A similar creator suit against Capital One over its shopping
        extension ended differently, in a settlement; that is covered in the{' '}
        <a href="/guides/honey-alternatives">Honey alternatives guide</a>. The court orders cited here are public copies
        from the RECAP archive and are linked in the sources.
      </p>

      <h2 id="chrome">What changed in the Chrome Web Store</h2>
      <p>
        On March 11, 2025, Google announced an update to the Chrome Web Store affiliate ads policy, enforced from June 10,
        2025. In short, the policy now says:
      </p>
      <ul className="checklist">
        <li>Affiliate links, codes or cookies may only be added when the extension gives the user a direct and transparent benefit related to its core function.</li>
        <li>User action is required before any affiliate link, code, or cookie is applied.</li>
        <li>Extensions must not add, change or replace affiliate links unless those conditions are met.</li>
      </ul>
      <p>
        Google&apos;s post does not mention Honey. 9to5Google reported the change as directly targeting the behavior described
        in the Honey controversy. When we checked in {LAST_CHECKED}, the Honey listing showed about 12 million users and an
        affiliate disclosure, down from over 20 million users reported before the video.
      </p>

      <h2 id="shoppers">What this means for shoppers</h2>
      <p>
        The lawsuits are about who gets an affiliate commission, which is money a store pays, not money taken from your
        purchase. Whether you keep a coupon extension is a personal choice. If your goal is codes that work, the useful
        questions are the same for any tool:
      </p>
      <ol>
        <li>Does it say plainly how it makes money?</li>
        <li>What can it read? Many shopping extensions ask to read and change data on every site you visit.</li>
        <li>Where do its codes come from, and can you see whether the store issued them?</li>
      </ol>
      <p>
        Codes from the store itself, in its emails, texts, account pages or an official promo codes page, do not depend on
        any extension. <a href="/guides/how-to-get-promo-codes">How to get promo codes that actually work</a> covers those
        sources, and <a href="/guides/honey-alternatives">Honey alternatives</a> compares the other tools. If you already
        hold a code, the <a href="/promo-code-checker">promo code checker</a> shows what the store&apos;s own published
        list says about it, when the store publishes one.
      </p>
    </GuideShell>
  );
}
