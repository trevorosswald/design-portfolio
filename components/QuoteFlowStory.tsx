import QuoteFlowPreview from './QuoteFlowPreview'
import Walkthrough from './Walkthrough'

const wide = '(max-width: 639px) calc(100vw - 48px), 880px'
const phone = '(max-width: 639px) 240px, 224px'

function Screen({ variant }: { variant: Parameters<typeof QuoteFlowPreview>[0]['variant'] }) {
  return <figure className="case-wide-preview"><QuoteFlowPreview variant={variant} sizes={wide} /></figure>
}

export default function QuoteFlowStory() {
  return <>
    <figure className="case-wide-preview">
      <Walkthrough source="/work/quote-flow/flow" label="Quote Flow walkthrough: entering a quote, comparing rates, scheduling the pickup, and the booked shipment">
        <QuoteFlowPreview variant="card" sizes={wide} fetchPriority="high" />
      </Walkthrough>
    </figure>

    <section className="case-passage" aria-labelledby="quote-overview-title">
      <h2 id="quote-overview-title">Overview</h2>
      <p>Warehouse teams use MyCarrier to describe a shipment, compare carrier rates, schedule a pickup, and get shipping documents. As engineers rebuilt this part of the product on a new service, I worked with them and a product manager to redesign the booking experience.</p>
    </section>

    <section className="case-passage" aria-labelledby="quote-discovery-title">
      <h2 id="quote-discovery-title">Discovery</h2>
      <p>The people booking are warehouse managers, logistics coordinators, and freight operations staff. Some book once a month and need help with what a freight class is. Others book all day and feel every extra click. Some choose on price, some on the delivery date, and many return to a quote they saved earlier.</p>
      <p>The product manager and I reviewed each step together, following a shipment from the first freight entry to the final paperwork. At each step we asked what the shipper needed to see before making the next decision.</p>
    </section>

    <section className="case-passage" aria-labelledby="quote-goals-title">
      <h2 id="quote-goals-title">Goals</h2>
      <p>I wanted shippers to see their choices as they booked and know what to do once a pickup was scheduled.</p>
      <p>How rates are calculated and which carriers return them were out of scope, and the new flow had to match one people relied on every day. So I kept what worked, including the day-by-day rate grid.</p>
    </section>

    <section className="case-passage" aria-labelledby="quote-design-title">
      <h2 id="quote-design-title">Design</h2>
      <h3>Quote Details</h3>
      <p>The old form listed every item in a flat table. I grouped items by pallet so a shipper could enter the pallet’s dimensions once, then describe what it held. I started with hazardous freight because it needs an extra declaration. Putting those fields beside the item kept the rest of the table readable.</p>
      <Screen variant="quoteDetails" />

      <h3>Compare Rates</h3>
      <p>Opening a price breakdown used to cover the rate grid. I kept the familiar grid and opened the breakdown within its row. A shipper can scan across delivery dates to see how much more an earlier delivery would cost.</p>
      <Screen variant="compareRates" />
      <p>Choosing a rate became two actions: select, then continue. It costs a click, but selecting is what fills the summary on the right with a running total, the last check before the shipper commits. A list view shows the same rates as rows for people who compare on price alone.</p>
      <Screen variant="rateList" />

      <h3>Confirm and Schedule</h3>
      <p>In the old form, the price scrolled out of view. I split the page into two columns so shippers could check addresses on the left while the carrier, dates, and total stayed visible on the right. I also renamed Dispatch to Schedule Pickup to say exactly what the action does.</p>
      <Screen variant="confirm" />

      <h3>After Booking</h3>
      <p>The old page opened on the bill of lading. I led with the pickup confirmation, then put the shipping documents and a short guide to next steps below it.</p>
      <Screen variant="confirmation" />

      <h3>Small Screens</h3>
      <p>I designed the tablet and phone layouts with the desktop ones. The pinned summary becomes a bar at the bottom that opens into its own screen, and the rate grid becomes a row of dates above a list.</p>
      <div className="case-wide-preview case-mobile-sequence" role="region" aria-label="Phone screens: comparing rates, quote details, and confirming the shipment" tabIndex={0}>
        <QuoteFlowPreview variant="mobileRates" sizes={phone} />
        <QuoteFlowPreview variant="mobileSummary" sizes={phone} />
        <QuoteFlowPreview variant="mobileConfirm" sizes={phone} />
      </div>
    </section>

    <section className="case-passage" aria-labelledby="quote-prototype-title">
      <h2 id="quote-prototype-title">Prototype</h2>
      <p>Static frames could not show what the summary does before a rate is selected, or what happens to the total when the shipper goes back a step. So I built the flow in code, inside the full product frame and on the design system&rsquo;s tokens, which is why it works in light and dark without a second set of screens.</p>
      <p>Building it also settled details that static design skips. Hover never changes font weight. A selected row gets a check, not a fill. Tooltips wait half a second and hold to one sentence.</p>
    </section>

    <section className="case-passage" aria-labelledby="quote-testing-title">
      <h2 id="quote-testing-title">Testing</h2>
      <h3>Quote Details, With an Internal Group</h3>
      <p>A small group of colleagues completed all seven tasks and rated all but one easy. The exception was duplicating a handling unit: most clicks missed, because a copy icon alone did not say duplicate. It is now a labelled button with a tooltip. The same study turned Shipment date back into Pickup Date.</p>
      <Screen variant="duplicate" />

      <h3>The Full Flow, Inside the Prototype</h3>
      <p>I built the study into the prototype: a short scenario, one task per step, each completed by taking the real action. A pilot session found two problems. On the rates step, only the small Select button responded to clicks, so the whole rate became the target. On the confirm step, the one required field left sat inside a collapsed section, so every section is now open.</p>
      <Screen variant="rateSelected" />

      <h3>After Booking, With Shippers</h3>
      <p>The last step ran as a staged beta with an in-app rating. The clearest complaint was that getting the bill of lading and labels as files took more steps than before. I gave both jobs their own buttons, Download BOL and Generate Labels. Ratings rose through the rest of the beta and the requests to bring the old page back stopped.</p>
      <Screen variant="bookedDocuments" />
    </section>

    <section className="case-passage" aria-labelledby="quote-implementation-title">
      <h2 id="quote-implementation-title">Implementation</h2>
      <p>The last step shipped first, because nothing else depended on it, and is live for every shipper. The first three are in development and will release together, with the prototype as the reference. Engineers can open a real state instead of interpreting a static frame.</p>
      <p>Two things are still open. The second click on the rates step needs watching once it is live. And the first three steps have been piloted but not yet tested with shippers, so they will go out as a staged beta too.</p>
    </section>

    <section className="case-passage" aria-labelledby="quote-learned-title">
      <h2 id="quote-learned-title">What I Learned</h2>
      <p>During the beta, shippers noticed right away when it took longer to get their documents. That feedback is why I want to watch the extra click on the rates step. The question is whether seeing the total before continuing is worth that click during a busy booking day.</p>
    </section>
  </>
}
