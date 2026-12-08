import GuideShell from '@/components/guide-shell';
import { getGuide } from '@/lib/guides';
import { pageMetadata } from '@/lib/seo';

const guide = getGuide('chatgpt-coupon-codes');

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
    q: 'Can ChatGPT find real coupon codes?',
    a: 'Sometimes, when it searches the web and finds a code the store actually published. But it can also repeat expired codes from coupon sites or produce a code that looks plausible and does not exist. OpenAI says ChatGPT can produce incorrect or misleading answers. Ask for the link where the code was published and check that it is the store’s own site.',
  },
  {
    q: 'Why did ChatGPT give me a promo code that does not work?',
    a: 'Either the code came from a third party listing that was expired, single use, or never issued by the store, or the chatbot generated a code that fits a common pattern like SAVE20 without any source. In both cases the store’s checkout is the final judge, and it does not know or care where the code came from.',
  },
  {
    q: 'Are AI coupon finders more reliable than coupon sites?',
    a: 'Not by default. A chatbot that searches the web reads many of the same coupon pages a search engine shows, so it inherits their errors, and it can add its own. A chatbot answer is most reliable when it links to a code the store published itself.',
  },
  {
    q: 'How can a store stop chatbots from inventing its codes?',
    a: 'No store can control what a chatbot says. What a store can do is publish an official answer that is easy to find and quote: a promo codes page listing its real codes, or saying there are none, and optionally a machine readable copy at /.well-known/offers.json. That gives any assistant that looks a first party source to cite.',
  },
];

const SOURCES = [
  { label: 'OpenAI Help Center: Does ChatGPT tell the truth? (incorrect outputs, verify important information)', url: 'https://help.openai.com/en/articles/8313428-does-chatgpt-tell-the-truth' },
  { label: 'OpenAI Help Center: Improved shopping results from ChatGPT search (results are not ads; can make mistakes)', url: 'https://help.openai.com/en/articles/11128490-improved-shopping-results-from-chatgpt-search' },
  { label: 'OpenAI: Introducing shopping research in ChatGPT (November 24, 2025)', url: 'https://openai.com/index/chatgpt-shopping-research/' },
  { label: 'Shopify Help Center: Discounts FAQ (checkout messages for codes that do not exist)', url: 'https://help.shopify.com/en/manual/discounts/discounts-faq' },
  { label: 'Shopify Help Center: Amount off discounts (Generate code, one use per customer)', url: 'https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount' },
  { label: 'Klaviyo Help Center: How to create unique coupon codes for Shopify (random code per recipient)', url: 'https://help.klaviyo.com/hc/en-us/articles/115006155388' },
  { label: 'FTC Consumer Advice: How to recognize and report spam text messages', url: 'https://consumer.ftc.gov/articles/how-recognize-and-report-spam-text-messages' },
];

const PROMPTS: string[] = [
  'Find current promo codes for [store]. Only include codes published on [store’s domain] or in its official social accounts, and give me the link for each.',
  'If you cannot find a code published by the store itself, say so instead of listing codes from coupon sites.',
  'Does [store] publish an official promo codes page or an offers.json file? What does it say right now?',
  'What are the legit ways to save at [store] without a code, such as a welcome offer, student discount, or free shipping threshold?',
];

export default function Page() {
  return (
    <GuideShell
      guide={guide}
      lede="Ask a chatbot for a promo code and you will usually get one, delivered with confidence. Whether it works is another matter. Here is why AI assistants produce codes that do not exist, how to check one in under a minute, and where real codes come from."
      answer={
        <>
          <p>
            <strong>Chatbots can make up promo codes because they generate plausible text.</strong> A code like SAVE20 or
            WELCOME15 fits the pattern of real codes, so a model can produce it with no source behind it. When a chatbot
            searches the web, it can also repeat expired codes from coupon sites. OpenAI itself says ChatGPT can produce
            incorrect answers and sound confident when it is wrong.
          </p>
          <p>
            Ask for the link where the code was published. If it is not the store&apos;s own site or email, treat the code as
            unconfirmed, and check it with the <a href="/promo-code-checker">promo code checker</a> before you count on it.
          </p>
        </>
      }
      toc={[
        { id: 'why', label: 'Why AI makes up promo codes' },
        { id: 'search', label: 'What changes when the chatbot searches the web' },
        { id: 'check', label: 'How to check an AI suggested code' },
        { id: 'prompts', label: 'Prompts that get more honest answers' },
        { id: 'stores', label: 'For stores: give assistants an official answer' },
      ]}
      faq={FAQ}
      sources={SOURCES}
    >
      <h2 id="why">Why AI makes up promo codes</h2>
      <p>
        A chatbot answers by generating text that fits your question. OpenAI&apos;s help center calls the failure mode a
        hallucination: a response that is not factually accurate, delivered in a way that can sound confident even when it
        is wrong. OpenAI recommends treating answers as a first draft and verifying important details.
      </p>
      <p>
        Promo codes are an easy target for this. Many real codes follow a few familiar shapes: a word plus a number, like
        SAVE20, FREESHIP or WELCOME10. A model that has seen thousands of codes can produce a new one that looks right for any
        store. The store&apos;s checkout does not care how plausible it looks. On Shopify stores, a code that does not exist
        or is not active gets the message &quot;Enter a valid discount code&quot;.
      </p>
      <div className="ledger-specimen" aria-label="Examples of codes that look plausible">
        <div className="row">
          <span className="code-dead">SAVE20</span>
          <span className="tag-retired">Plausible, unsourced</span>
        </div>
        <div className="row">
          <span className="code-dead">WELCOME15</span>
          <span className="tag-retired">Often one per customer</span>
        </div>
        <div className="row">
          <span>WELCOME-7KQ2M9XA</span>
          <span className="tag-live">Unique codes cannot be guessed</span>
        </div>
      </div>
      <p className="sources-note">Illustrative codes, not offers from any store.</p>
      <p>
        The codes stores send individually are the hardest to guess. Email tools can generate a random code for each
        recipient, and Shopify lets a store limit a code to one use per customer. Those codes are real, but they belong to
        the person who received them, so a chatbot that repeats one from a forum post is repeating a code that has probably
        been used.
      </p>

      <h2 id="search">What changes when the chatbot searches the web</h2>
      <p>
        Assistants that search the web can find codes a store really published. They can also find the same coupon site
        listings a search engine shows, including expired and never issued codes, and repeat them without the terms that
        decide whether they work. Searching reduces invented codes; it does not filter out stale ones.
      </p>
      <p>
        OpenAI&apos;s own shopping features come with the same caution. Its help page on shopping results says product results
        are not ads and that the model can occasionally make mistakes, and advises confirming the final price with the
        merchant. Its November 2025 announcement of shopping research says the feature might make mistakes about product
        details like price and availability. Its examples include asking about discount codes, without describing how codes
        are found or verified.
      </p>
      <div className="note caution">
        <p>
          <strong>No independent study</strong> we could find measures how often chatbots give invalid promo codes. We are
          not going to invent a figure. The safe rule is the same as for coupon sites: a code without a store source is
          unconfirmed.
        </p>
      </div>

      <h2 id="check">How to check an AI suggested code</h2>
      <ol>
        <li>
          <strong>Ask where it came from.</strong> Ask the assistant for the exact page where the code was published. No link,
          or a link to a coupon site, means the store has not confirmed it.
        </li>
        <li>
          <strong>Open the source.</strong> Check that the page is on the store&apos;s own domain, or its verified social
          account or email, and read the end date and terms.
        </li>
        <li>
          <strong>Run it through the <a href="/promo-code-checker">promo code checker</a>.</strong> If the store publishes an
          official code list, you see whether it lists the code as live, no longer working, or not at all. If it does not,
          the checker says so instead of guessing.
        </li>
        <li>
          <strong>Try it once, then stop.</strong> If checkout refuses it, the message tells you why.{' '}
          <a href="/guides/invalid-promo-code">Invalid promo code: 9 reasons</a> decodes each message.
        </li>
      </ol>
      <p>
        Never give a chatbot, or a site it points you to, card details or personal information to unlock a code. The FTC
        warns that messages promising coupons that are not real are a common way to collect personal information.
      </p>

      <h2 id="prompts">Prompts that get more honest answers</h2>
      <p>
        You cannot make a chatbot accurate, but you can ask it to show its sources and to admit when it has none. These work
        in ChatGPT, Gemini, Copilot, Perplexity and similar assistants:
      </p>
      <div className="ledger-entries">
        {PROMPTS.map((p, i) => (
          <div className="entry" key={p}>
            <span className="folio">No. {String(i + 1).padStart(2, '0')}</span>
            <div>
              <p style={{ fontFamily: 'var(--mono)', fontSize: 14.5 }}>{p}</p>
            </div>
          </div>
        ))}
      </div>
      <p>
        The last prompt is often the most useful. Welcome offers, student discounts and free shipping thresholds are real,
        and the store states them itself. More are listed in{' '}
        <a href="/guides/how-to-get-promo-codes">how to get promo codes that actually work</a>.
      </p>

      <h2 id="stores">For stores: give assistants an official answer</h2>
      <p>
        Shoppers now ask chatbots the same question they type into Google: does this store have a promo code? If the only
        pages that answer it are coupon listings, that is what an assistant will find. A store can publish its own answer:
      </p>
      <ul>
        <li>
          <strong>An official promo codes page</strong> that lists real codes with terms and end dates, or says plainly that
          there are no public codes right now. The <a href="/promo-code-page-generator">promo code page generator</a> builds
          one with FAQ structured data.
        </li>
        <li>
          <strong>A machine readable copy</strong> at <code className="inline">/.well-known/offers.json</code>, following
          OFFERS/1.0, an open format any assistant or tool can read. The <a href="/agents">notes for AI agents</a> describe
          how software should use it.
        </li>
      </ul>
      <p>
        Neither guarantees that any chatbot will read or cite it. They give an assistant that looks, and a shopper who
        checks, a first party source that beats a coupon listing. For the merchant side of leaked and copied codes, see{' '}
        <a href="/guides/stop-coupon-code-leaks">how to stop coupon code leaks</a>.
      </p>
    </GuideShell>
  );
}
