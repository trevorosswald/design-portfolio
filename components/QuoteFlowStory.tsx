import type { ReactNode } from 'react'
import QuoteFlowMotion from './QuoteFlowMotion'
import QuoteFlowPreview from './QuoteFlowPreview'

const wide = '(max-width: 639px) calc(100vw - 48px), 880px'
const half = '(max-width: 639px) calc(100vw - 48px), 432px'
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
      <p>MyCarrier lets a shipper get live rates from the LTL carriers they already have contracts with, compare them, and book a pickup without phoning or emailing each one. The quote flow is where that happens. It is four steps: describe the freight, compare rates, confirm what goes on the bill of lading, and print the documents.</p>
      <p>It is also the oldest and busiest part of the product. The company was rebuilding it on a new service so the same flow could run in the shipper portal and be embedded by carriers. That rebuild was the opening to redesign the experience, not just re-skin it. I was the product designer, working with a product manager and the engineering team building the new front end.</p>
    </section>

    <section className="case-passage" aria-labelledby="quote-discovery-title">
      <h2 id="quote-discovery-title">Discovery</h2>
      <h3>Who books freight</h3>
      <p>The people in this flow are warehouse managers, logistics coordinators, and freight operations staff. Some book one shipment a month and need the product to tell them what a freight class is. Others book all day, know every field by heart, and feel each extra click.</p>
      <p>They do not all choose a rate the same way. Some look for the lowest price. Some start from the day the freight has to arrive and work back. Many come back to a quote they saved earlier. A design that served only one of those would slow down the others.</p>
      <h3>What was not working</h3>
      <p>I started from a state-by-state audit of the existing flow, written with product. It covered new quotes, saved quotes, edited shipments, and quotes created through integrations. One problem stood out on each step.</p>
      <p>Freight was entered as a flat list of commodity rows, though real freight is pallets and crates that each hold one or more commodities. Rates sat in a grid by delivery day, but the price breakdown opened in a modal over the grid, so two rates could never be compared side by side, and an empty cell gave no reason. The confirm step was one long form, with the carrier, dates, and price out of sight while the shipper filled it in. The last step showed the bill of lading and nothing else, on the page every booking ends on.</p>
      <p>An in-app survey about how shippers put quotes together pointed the same way. Entering commodity details and checking them for accuracy were the two most time-consuming parts of the job.</p>
    </section>

    <section className="case-passage" aria-labelledby="quote-goals-title">
      <h2 id="quote-goals-title">Goals</h2>
      <p>From that I set four goals. Keep what the shipper has decided in view at every step. Let rates be compared without losing the grid. Make the rare shipment, such as hazardous materials, possible without complicating the common one. Give the moment after booking a clear next step.</p>
      <p>There were limits too. How rates are calculated, which carriers return them, and the states a quote moves through were not mine to change. The new flow also had to match one people already relied on every day, so I kept the parts that worked, including the day-by-day rate grid.</p>
    </section>

    <section className="case-passage" aria-labelledby="quote-design-title">
      <h2 id="quote-design-title">Design</h2>
      <h3>Quote details</h3>
      <p>The first step now follows the shape of the freight. Each handling unit has its dimensions and count, and its commodities sit inside it with class, weight, and description. A second commodity on the same pallet is one more row in that unit, not a new line to reconcile by hand. Saved products fill a row in one choice, and accessorials attach to the origin or destination they apply to.</p>
      <Screen variant="quoteDetails" />
      <p>The hard case shaped the layout. A hazmat line needs a declaration, and some carriers want their own reference numbers. In a flat table those extra fields pushed into the columns and the headers stopped making sense. Nested in its own commodity, the declaration can look different without changing the pallet next to it.</p>

      <h3>Compare rates</h3>
      <p>Comparing rates is a question of how much sooner for how much more. Delivery dates run across the top and service levels run down the side, so that trade reads along a row. I kept this model from the old flow because shippers already think in it.</p>
      <p>What changed is what happens when you look closer. A rate opens in place and shows its price breakdown under it, so the grid stays visible and two rates can be read against each other. Carriers that returned nothing are named at the top, so a missing rate is a fact on the page.</p>
      <Screen variant="compareRates" />
      <p>Choosing a rate became two actions: select, then continue. It costs a click, and I went back and forth on it. I kept it because selecting is what fills the summary on the right with the carrier, dates, and a running total, and that summary is the last check before the shipper commits to anything.</p>
      <p>A list view shows the same rates as rows, for people who compare on price alone.</p>
      <Screen variant="rateList" />

      <h3>Confirm and schedule</h3>
      <p>I moved the confirm step from one long form to two columns, closer to a checkout. Shipper and consignee details scroll on the left. The carrier, route, dates, and total stay pinned on the right. What was entered earlier arrives filled in, so the step is mostly a check.</p>
      <Screen variant="confirm" />
      <p>Insurance used to arrive as an interruption at the end. It now sits in the summary as a plain choice with its price, and adding it changes the total line and nothing else. The primary action changed from Dispatch to Schedule Pickup, which is what the shipper is doing.</p>

      <h3>After booking</h3>
      <p>The last step confirms the pickup first, with the pickup number at the top. The bill of lading moved behind a preview, and each thing people do with it has one button: print, download, email, generate labels. Below that are tracking notifications, a short guide to the next steps, and the tools a shipper is likely to need next.</p>
      <Screen variant="confirmation" />

      <h3>Small screens</h3>
      <p>Not every booking happens on a wide monitor, so I designed the tablet and phone layouts with the desktop ones. The pinned summary becomes a bar at the bottom showing the total, and opens into its own screen. The rate grid becomes a row of dates above a list. Address fields stack, and the primary action stays within reach of a thumb.</p>
      <div className="case-wide-preview case-mobile-sequence" role="region" aria-label="Phone screens: comparing rates, quote details, and confirming the shipment" tabIndex={0}>
        <QuoteFlowPreview variant="mobileRates" sizes={phone} />
        <QuoteFlowPreview variant="mobileSummary" sizes={phone} />
        <QuoteFlowPreview variant="mobileConfirm" sizes={phone} />
      </div>
    </section>

    <section className="case-passage" aria-labelledby="quote-prototype-title">
      <h2 id="quote-prototype-title">Prototype</h2>
      <p>Static frames could not answer the questions this flow raises. What does the summary show before a rate is selected? What happens to the total when insurance is added on one step and the shipper goes back to another? So I built each step in code and joined them into one flow that keeps its state from start to finish.</p>
      <p>It runs inside the full product frame, with the top navigation and sidebar, so every step is judged at the size and density it will really have. Each color, border, and type size comes from the design system&rsquo;s tokens, which is why the whole flow works in light and dark without a second set of screens.</p>
      <div className="case-wide-preview case-pair" role="group" aria-label="The confirm step in light and dark">
        <QuoteFlowPreview variant="confirm" theme="light" sizes={half} />
        <QuoteFlowPreview variant="confirm" theme="dark" sizes={half} />
      </div>
      <p>Building it also set rules that static design tends to skip. Hover never changes font weight, because it shifts the layout. A selected row gets a check, not a fill. Tooltips wait half a second and hold to one sentence. I wrote them down as rules for the design system.</p>
    </section>

    <section className="case-passage" aria-labelledby="quote-testing-title">
      <h2 id="quote-testing-title">Testing</h2>
      <h3>Quote details, with an internal group</h3>
      <p>The first step was tested first, as an unmoderated study with a small group of colleagues who know the product and its customers well. They were given seven tasks, from picking an origin to adding linear feet. Every task was completed, and all but one were rated easy.</p>
      <p>The exception was duplicating a handling unit. Most clicks on that task missed. People tried to add a new unit or change the count, because a copy icon on its own did not say duplicate. It is now a labelled button with a tooltip. The same study showed that the selected state of the shipment type and payment terms was too quiet, so I strengthened it. Two people said the old label for the date read more clearly than my new one, and Shipment date became Pickup Date.</p>
      <Screen variant="duplicate" />

      <h3>The full flow, inside the prototype</h3>
      <p>Once the steps were joined, I built the study into the prototype itself. A participant opens a link, reads a short scenario, and does one task per step. A task completes when they take the real action, such as selecting a rate or scheduling the pickup. Clicks are logged against the element that was clicked, so a heatmap stays accurate at any window size, and an abandoned session is still saved up to that point.</p>
      <p>The first draft ran about twenty minutes. After a team review I cut it to one task per step, around five.</p>
      <p>A pilot session with a colleague found two problems before any shipper saw it. On the rates step they clicked the price and the carrier name over and over, and nothing happened, because only the small Select button responded. The whole rate is now the target. On the confirm step, sections started collapsed with a flag on the ones that needed attention, and the one required field left, the commodity description, sat inside a closed section. They rated that task the hardest by a wide margin and were stopped once when they tried to schedule. Every section is now open, and the description is a visible field with its own placeholder.</p>
      <Screen variant="rateSelected" />
      <p>The grid held up. Asked whether rows by service level and columns by delivery date would help or get in the way on a real shipment, the answer was that it would help.</p>

      <h3>After booking, with shippers</h3>
      <p>The last step was tested in production, as a staged beta over a summer. Each round went to a larger group of shippers, with an in-app rating and a comment box on the page.</p>
      <p>The first weeks were rough. The clearest complaint was that getting the bill of lading and labels as files now took more steps than before. Nothing was missing, but people who download or email documents on every order felt each added click. A few asked for the old page back.</p>
      <p>I gave both jobs their own buttons. Download BOL saves the file directly. Generate Labels asks for the label format, the starting position on the sheet, and how many per handling unit, then remembers the answer. Ratings rose through the rest of the beta and the requests to change it back stopped.</p>
      <Screen variant="bookedDocuments" />
    </section>

    <section className="case-passage" aria-labelledby="quote-implementation-title">
      <h2 id="quote-implementation-title">Implementation</h2>
      <p>The steps did not ship in order. The last one went first, because it was new and nothing else depended on it. After the beta it was released to every shipper, with an error state and a retry added for the rare time the page failed to load.</p>
      <p>The first three steps are in development and will release together, since a quote has to pass through all of them. The prototype is the reference for that work. Engineers can open a real state, such as a selected rate with insurance added, instead of interpreting a static frame, and the tokens in the prototype are the ones the product uses.</p>
      <p>Two things are still open. The select-then-continue step needs watching once it is live, because a second click on the busiest step is a real cost. And the first three steps have been piloted in the prototype but not yet tested with shippers. The staged beta that caught the download problem on the last step is the plan for these too.</p>
    </section>

    <section className="case-passage" aria-labelledby="quote-learned-title">
      <h2 id="quote-learned-title">What I learned</h2>
      <p>People who use a tool every day notice an added click before they notice anything else. The download and label buttons were not in my first design because nothing was missing from it. The beta showed that a page can lose no features and still be slower to use.</p>
      <p>Designing the rare shipment first made the common one simpler. And building the flow in code moved many small decisions earlier, to a point where changing them was still cheap.</p>
    </section>
  </div>
}
