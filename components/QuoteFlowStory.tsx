import type { ReactNode } from 'react'
import QuoteFlowMotion from './QuoteFlowMotion'
import QuoteFlowPreview from './QuoteFlowPreview'

const wide = '(max-width: 639px) calc(100vw - 48px), 880px'

export default function QuoteFlowStory({ hero, showIntro = true }: { hero?: ReactNode; showIntro?: boolean }) {
  return <div className="case-story">
    {showIntro && <header className="case-opening">
      <h1>MyCarrier Quote Flow</h1>
      <p>I redesigned how shippers quote, compare, and book LTL freight at MyCarrier, then built the flow as a working prototype with the user testing inside it.</p>
    </header>}

    <figure className="case-wide-preview">
      {hero ?? <QuoteFlowMotion sizes={wide} priority />}
    </figure>

    <section className="case-passage" aria-labelledby="quote-discovery-title">
      <h2 id="quote-discovery-title">Discovery</h2>
      <p>Booking a shipment takes four steps: describe the freight, compare carrier rates, confirm what goes on the bill of lading, and print the documents. The third step carries the most weight. Everything the carrier needs has to be right there, and what it asks for changes with the shipment. Hazardous materials add a declaration, some carriers want their own reference numbers, and many fields arrive empty from the earlier steps.</p>
      <p>I started with the hardest shipment and worked backwards: several handling units, a hazmat line, on a small laptop screen. If the layout held there, the everyday pallet would be simple.</p>
    </section>

    <section className="case-passage" aria-labelledby="quote-design-title">
      <h2 id="quote-design-title">Design</h2>
      <p>Comparing rates is a question of how much sooner for how much more. I grouped rates by service level and laid them out by delivery date, so that comparison reads across a row. Each rate has one clear Select action and opens to show its price breakdown.</p>
      <figure className="case-wide-preview case-supporting-preview">
        <QuoteFlowPreview variant="compareRates" sizes={wide} />
      </figure>
      <p>For the confirm step, I moved from one long form to two columns, closer to a checkout. The shipper and consignee sit side by side and scroll on the left, while the carrier, route, pickup and delivery dates, and total stay pinned on the right. What the shipper already entered arrives filled in, so the step is mostly a check before committing.</p>
      <figure className="case-wide-preview case-supporting-preview">
        <QuoteFlowPreview variant="confirm" sizes={wide} />
      </figure>
      <p>Insurance had been easy to miss at the bottom of the page. It now sits in the summary as a plain choice to add or decline. The primary action changed from Dispatch to Schedule Pickup, which is what the shipper is actually doing.</p>
    </section>

    <section className="case-passage" aria-labelledby="quote-refinement-title">
      <h2 id="quote-refinement-title">Refinement</h2>
      <p>The commodity table was the part that kept breaking. A hazmat line or a carrier reference number pushed extra fields into the grid and the column headers stopped making sense. I grouped lines into handling units and nested the hazmat declaration inside its own commodity, so the rare case can look different without complicating the common one.</p>
      <figure className="case-wide-preview case-supporting-preview">
        <QuoteFlowPreview variant="quoteDetails" sizes={wide} />
      </figure>
      <p>I rebuilt the prototype inside the full product frame, with the top navigation and sidebar, so each step is judged at the size and density it will really have. Every color, border, and type size comes from the design system&rsquo;s tokens, which means the whole flow switches between light and dark without a second set of screens.</p>
    </section>

    <section className="case-passage" aria-labelledby="quote-testing-title">
      <h2 id="quote-testing-title">Testing</h2>
      <p>I built each step in code, then joined them into one flow that behaves like the product. That made it possible to put the research inside the prototype. A participant opens a link, reads a short scenario, and works through one task per step. Tasks complete when they take the real action, such as selecting a rate or scheduling the pickup.</p>
      <p>Every click and event is timestamped, and abandoned sessions are still saved. A results view shows time per step, ease ratings, and where people stalled, with heatmaps drawn over the page. The first draft of the study ran about twenty minutes. After a team review I cut it to one task per step, around five.</p>
    </section>

    <section className="case-passage" aria-labelledby="quote-delivery-title">
      <h2 id="quote-delivery-title">Delivery</h2>
      <p>The final step, where shippers print the bill of lading and labels, is live in production. The first three steps are being built to release together, with the prototypes as the reference. Engineers can open a real state, such as a hazmat shipment with missing details, instead of interpreting a static frame.</p>
      <figure className="case-wide-preview case-supporting-preview">
        <QuoteFlowPreview variant="confirmation" sizes={wide} />
      </figure>
    </section>
  </div>
}
