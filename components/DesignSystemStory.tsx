import DesignSystemMotion from './DesignSystemMotion'
import DeviceStage from './DeviceStage'
import MainlineEmbed from './MainlineEmbed'

export default function DesignSystemStory() {
  return <>
    <DeviceStage><DesignSystemMotion sizes="(max-width: 639px) calc(100vw - 48px), 880px" priority /></DeviceStage>

    <section className="case-passage" aria-labelledby="system-overview-title">
      <h2 id="system-overview-title">Overview</h2>
      <p>I lead design at MyCarrier, where I am the only designer. Most of the building here happens through AI, in Figma and in code, and it is not only me doing it. Product managers mock up ideas, I design, and front-end engineers ship, all working from the same components.</p>
      <p>That changes what a design system is for. A person can look at a component and guess how it should behave. An agent builds exactly what it is told, so anything the system leaves unsaid comes back wrong, and it comes back wrong for everyone using it.</p>
    </section>

    <section className="case-passage" aria-labelledby="system-mainline-title">
      <h2 id="system-mainline-title">Mainline</h2>
      <p>My first answer was to build the system myself. Mainline is a coded component library with its own documentation site, built with AI over a few weeks: tokens, light and dark themes, and each component matched to its Figma original.</p>
      <p>Every component started in Figma, where its sizes, colors, and states are set as variables. In code those became tokens with the same names, so a decision made in Figma has exactly one place to land.</p>
      <p>Nothing in this section is a screenshot. Each example below is the real component, running live from the Mainline site, with the code that produces it underneath. They follow this page&rsquo;s light and dark theme.</p>

      <h3 className="system-title">Buttons</h3>
      <p>Three sizes, each set by one attribute. Height, padding, and type size all come from tokens, so a button is never sized by hand.</p>
      <MainlineEmbed name="button" title="Live Mainline buttons with their code" height={395} />

      <h3 className="system-title">Tabs</h3>
      <p>Click through them. The selected tab is medium weight and the rest are regular. That is a rule from Figma: weight means selected, never hovered.</p>
      <MainlineEmbed name="tabs" title="Live Mainline tabs with their code" height={407} />

      <h3 className="system-title">Multi-Select Filter</h3>
      <p>The most involved component in the system. Open it and check a few options. The field shows names for one or two choices and a count for three or more, and Select All shows a dash when only some are chosen.</p>
      <MainlineEmbed name="multi-select" title="A live Mainline multi-select filter with its code" height={407} />

      <h3 className="system-title">Tooltip</h3>
      <p>Hover the button. A tooltip is one attribute on any element, and the component works out where to sit.</p>
      <MainlineEmbed name="tooltip" title="A live Mainline tooltip with its code" height={407} />

      <h3 className="system-title">Skeleton</h3>
      <p>Placeholders that hold the place of content while it loads, so the layout does not jump when the real thing arrives.</p>
      <MainlineEmbed name="skeleton" title="Live Mainline loading skeletons with their code" height={407} />

      <p>A drawing can only show one state at a time. The coded version has to answer every question the drawing skips: what happens on hover, what a list looks like while it loads, what the field shows once three options are chosen.</p>
      <p>It worked, and I could prototype on it right away. It also set out to replace the components the product already ran on, and I had built it without the people who would have to adopt it.</p>
    </section>

    <section className="case-passage" aria-labelledby="system-wall-title">
      <h2 id="system-wall-title">The Wall</h2>
      <p>Engineering was frustrated, and they were right to be. I had gone around them. Meanwhile the front-end team had started their own catalogue of the components that were really in production.</p>
      <p>So I audited theirs against mine. For a meeting with the team I put each production component beside its Figma version: buttons, text fields, chips. Seeing them side by side made the conversation about the gaps, not about whose system it was. Mainline was retired.</p>
    </section>

    <section className="case-passage" aria-labelledby="system-playbook-title">
      <h2 id="system-playbook-title">Playbook</h2>
      <p>The replacement is called Playbook, and I am building it with the head of front end. It does not replace the product&rsquo;s components. The decisions live in Figma, they are exported as one token file, and that file themes the component library engineering already uses.</p>
      <p>The same idea runs the other way. When the product&rsquo;s green status chip and the Figma one disagreed, design changed to match the platform. When I designed the multi-select filter, I gave it the same parts as the widget engineers would build it from, so nothing had to be translated.</p>
    </section>

    <section className="case-passage" aria-labelledby="system-loop-title">
      <h2 id="system-loop-title">How It Runs</h2>
      <p>The system is maintained in one long conversation with Claude, connected to the Figma file. Every change follows the same steps.</p>
      <ol className="case-steps">
        <li>Someone notices a problem, often a product manager or me.</li>
        <li>Claude audits the component in Figma and reports what is inconsistent.</li>
        <li>We settle the options in conversation, drawn out visually, before anything is built.</li>
        <li>Claude edits the component set and sweeps every instance.</li>
        <li>The rules are written onto the page beside the component.</li>
        <li>A ticket goes to the head of front end, with those rules as the contract.</li>
      </ol>
      <p>The third step is where the design happens. The AI is fast at auditing and building, and it is often wrong about what is good. Several components took repeated passes before I accepted them.</p>

      <h3 className="system-title">The Multi-Select Filter</h3>
      <p>This one filter took about a hundred messages. Where does Select All sit, and does it scroll with the list? What does the field show once three options are chosen? What happens when the user types? Each answer became a drawn example, so the page now shows every state an engineer or an agent will meet.</p>
      <p>Some answers became standards. The divider under Select All was briefly a property that could be switched off. It is not a choice, so the property was removed.</p>
    </section>

    <section className="case-passage" aria-labelledby="system-rules-title">
      <h2 id="system-rules-title">Rules, Not Descriptions</h2>
      <p>Every component page ends in the same three sections: Behavior, Specs, and Usage. They are written as rules that can be followed without asking me.</p>
      <ul className="case-rules">
        <li>Hover never changes font weight, size, or spacing. Medium weight means selected, never hovered.</li>
        <li>The list stops at 240 pixels: seven rows and part of an eighth, so it is clear there is more.</li>
        <li>Use a dropdown for five or more options. For four or fewer, use radio buttons.</li>
        <li>Escape clears the search first and closes the panel second.</li>
      </ul>
      <p>The first rule came from a bug. Hovering a row made its label bolder, which made it wider, which moved everything beside it. Written as a rule, the fix applied to lists, selects, and tabs at once.</p>
    </section>

    <section className="case-passage" aria-labelledby="system-status-title">
      <h2 id="system-status-title">Where It Stands</h2>
      <p>The Figma library is in daily use by product, design, and engineering. Playbook is still being built, and the list components documented here are ticketed for front end but not yet in production. Keyboard focus is also missing as a drawn state across the button family.</p>
    </section>

    <section className="case-passage" aria-labelledby="system-learned-title">
      <h2 id="system-learned-title">What I Learned</h2>
      <p>Building alone with AI is fast enough that it is easy to skip the people who have to live with the result. The second system is slower and better because engineering owns half of it.</p>
      <p>Writing for an agent also turned out to be writing for everyone. A rule precise enough for a model to follow is one a new engineer or a product manager can follow too.</p>
    </section>
  </>
}
