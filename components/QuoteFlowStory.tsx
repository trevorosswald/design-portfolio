import type { ReactNode } from 'react'
import QuoteFlowMotion from './QuoteFlowMotion'
import QuoteFlowPreview from './QuoteFlowPreview'

const wide = '(max-width: 639px) calc(100vw - 48px), 880px'
const phone = '(max-width: 700px) 240px, 224px'

function Screen({ variant }: { variant: Parameters<typeof QuoteFlowPreview>[0]['variant'] }) {
  return <figure className="case-wide-preview case-supporting-preview">
    <QuoteFlowPreview variant={variant} sizes={wide} />
  </figure>
}

export default function QuoteFlowStory({ hero, showIntro = true }: { hero?: ReactNode; showIntro?: boolean }) {
  return <div className="case-story">
    {showIntro && <header className="case-opening">
      <h1>MyCarrier Quote Flow</h1>
      <p>I redesigned how shippers quote, compare, and book LTL freight at MyCarrier, then built the whole flow as a working prototype in the product&rsquo;s own shell and tokens.</p>
    </header>}

    <figure className="case-wide-preview">
      {hero ?? <QuoteFlowMotion sizes={wide} priority />}
    </figure>

    <section className="case-passage" aria-labelledby="quote-overview-title">
      <h2 id="quote-overview-title">Overview</h2>
      <p>MyCarrier lets a shipper get live rates from their LTL carriers, compare them, and book a pickup in one place. The quote flow is where that happens, in four steps: describe the freight, compare rates, confirm the details, and print the documents.</p>
      <p>It is the oldest and busiest part of the product, and it was being rebuilt on a new service. That was the opening to redesign it, not just re-skin it. I was the product designer, working with a product manager and the engineers building the new front end.</p>
    </section>

    <section className="case-passage" aria-labelledby="quote-discovery-title">
      <h2 id="quote-discovery-title">Discovery</h2>
      <p>The people booking are warehouse managers, logistics coordinators, and freight operations staff. Some book once a month and need help with what a freight class is. Others book all day and feel every extra click. Some choose on price, some on the delivery date, and many return to a quote they saved earlier.</p>
      <p>A state-by-state audit of the existing flow, written with product, showed one problem on each step. Freight was a flat list of rows, though real freight is pallets that hold commodities. A rate&rsquo;s price breakdown opened over the grid, so two rates could not be compared. The confirm step was one long form with the price out of sight. The last step showed the bill of lading and nothing else.</p>
    </section>

    <section className="case-passage" aria-labelledby="quote-goals-title">
      <h2 id="quote-goals-title">Goals</h2>
      <p>Keep what the shipper has decided in view at every step. Let rates be compared without losing the grid. Make the rare shipment possible without complicating the common one. Give the moment after booking a clear next step.</p>
      <p>How rates are calculated and which carriers return them were out of scope, and the new flow had to match one people relied on every day. So I kept what worked, including the day-by-day rate grid.</p>
    </section>

    <section className="case-passage" aria-labelledby="quote-design-title">
      <h2 id="quote-design-title">Design</h2>
      <h3>Quote details</h3>
      <p>The first step now follows the shape of the freight. Each handling unit has its dimensions and count, and its commodities sit inside it. I designed the hard case first: a hazmat line needs a declaration, and in a flat table those fields broke the columns. Nested in its own commodity, it can look different without changing the pallet next to it.</p>
      <Screen variant="quoteDetails" />

      <h3>Compare rates</h3>
      <p>Delivery dates run across the top and service levels run down the side, so how much sooner for how much more reads along a row. A rate now opens in place with its price breakdown, so the grid stays visible. Carriers that returned nothing are named at the top.</p>
      <Screen variant="compareRates" />
      <p>Choosing a rate became two actions: select, then continue. It costs a click, but selecting is what fills the summary on the right with a running total, the last check before the shipper commits. A list view shows the same rates as rows for people who compare on price alone.</p>
      <Screen variant="rateList" />

      <h3>Confirm and schedule</h3>
      <p>One long form became two columns, closer to a checkout. Shipper and consignee details scroll on the left while the carrier, dates, and total stay pinned on the right. Insurance sits in that summary as a plain choice with its price, and the primary action changed from Dispatch to Schedule Pickup, which is what the shipper is doing.</p>
      <Screen variant="confirm" />

      <h3>After booking</h3>
      <p>The last step confirms the pickup first. The bill of lading moved behind a preview, and each thing people do with it has one button. Below that are a short guide to the next steps and the tools a shipper is likely to need.</p>
      <Screen variant="confirmation" />

      <h3>Small screens</h3>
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
      <h3>Quote details, with an internal group</h3>
      <p>A small group of colleagues completed all seven tasks and rated all but one easy. The exception was duplicating a handling unit: most clicks missed, because a copy icon alone did not say duplicate. It is now a labelled button with a tooltip. The same study turned Shipment date back into Pickup Date.</p>
      <Screen variant="duplicate" />

      <h3>The full flow, inside the prototype</h3>
      <p>I built the study into the prototype: a short scenario, one task per step, each completed by taking the real action. A pilot session found two problems. On the rates step, only the small Select button responded to clicks, so the whole rate became the target. On the confirm step, the one required field left sat inside a collapsed section, so every section is now open.</p>
      <Screen variant="rateSelected" />

      <h3>After booking, with shippers</h3>
      <p>The last step ran as a staged beta with an in-app rating. The clearest complaint was that getting the bill of lading and labels as files took more steps than before. I gave both jobs their own buttons, Download BOL and Generate Labels. Ratings rose through the rest of the beta and the requests to bring the old page back stopped.</p>
      <Screen variant="bookedDocuments" />
    </section>

    <section className="case-passage" aria-labelledby="quote-implementation-title">
      <h2 id="quote-implementation-title">Implementation</h2>
      <p>The last step shipped first, because nothing else depended on it, and is live for every shipper. The first three are in development and will release together, with the prototype as the reference. Engineers can open a real state instead of interpreting a static frame.</p>
      <p>Two things are still open. The second click on the rates step needs watching once it is live. And the first three steps have been piloted but not yet tested with shippers, so they will go out as a staged beta too.</p>
    </section>

    <section className="case-passage" aria-labelledby="quote-learned-title">
      <h2 id="quote-learned-title">What I learned</h2>
      <p>People who use a tool every day notice an added click before anything else. The beta showed that a page can lose no features and still be slower to use. And building the flow in code moved many small decisions earlier, to a point where changing them was still cheap.</p>
    </section>
  </div>
}
