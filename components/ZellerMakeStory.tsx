import type { ReactNode } from 'react'
import Button from './Button'
import CaseStudyDemo from './CaseStudyDemo'
import ZellerMakePreview from './ZellerMakePreview'

export default function ZellerMakeStory({ hero, showIntro = true }: { hero?: ReactNode; showIntro?: boolean }) {
  return <div className="case-story">
    {showIntro && <header className="case-opening">
      <h1>Zeller Make</h1>
      <p>I designed and built a shoe-creation canvas for Zellerfeld, helping people shape an idea without first learning a 3D modeling tool.</p>
    </header>}

    <figure className="case-wide-preview">
      {hero ?? <CaseStudyDemo />}
    </figure>

    <section className="case-passage" aria-labelledby="discovery-title">
      <h2 id="discovery-title">Discovery</h2>
      <p>Studio could identify a problem with a shoe, but fixing it meant leaving for Blender or Rhino, making the correction, and uploading the files again. That handoff was the starting point for the project.</p>
      <p>I worked through the team’s walkthrough, Studio screenshots, and design guidelines to understand where creation could fit into the existing product flow. The aim was to keep the creator close to the shoe and the issue they were resolving, without asking them to learn a separate modeling tool.</p>
    </section>

    <section className="case-passage" aria-labelledby="design-title">
      <h2 id="design-title">Design</h2>
      <p>The first versions offered a sneaker or slide. They made it easy to begin, but also decided too much of the design before the creator touched a control. I moved to a simple shoe form around a visible last, the foot-shaped foundation. It gave the canvas a starting point without prescribing a finished silhouette.</p>
      <p>The next decision was how to make shaping understandable. I connected handles on the shoe to sliders in the panel, so a direct adjustment and its numerical value described the same change. Camera views followed the task: width and length were easier to judge from above, while toe volume needed a side view.</p>
      <figure className="case-wide-preview case-supporting-preview">
        <ZellerMakePreview variant="top" sizes="(max-width: 639px) calc(100vw - 48px), 880px" />
      </figure>
    </section>

    <section className="case-passage" aria-labelledby="refinement-title">
      <h2 id="refinement-title">Refinement</h2>
      <p>Guidance took a few iterations. A separate checklist and review button scattered the next action across the screen. A larger guided panel made the sequence clearer, but left less room for the shoe. I settled on a slim tool rail and one focused card, keeping progress and the next step beside the controls.</p>
      <figure className="case-wide-preview case-supporting-preview">
        <ZellerMakePreview variant="collar" sizes="(max-width: 639px) calc(100vw - 48px), 880px" />
      </figure>
      <p>I then worked through the less obvious paths. Keeping a default value still needed to count as a deliberate review. Rechecking an issue should keep someone in the section they were editing. Completing the design review also needed to remain distinct from passing manufacturing checks, so the interface would not suggest approval it could not give.</p>
      <p>On mobile, long panels competed with the object being edited. I took cues from photo editors: compact control groups below the shoe, with navigation and the next action in predictable positions. The focus of iteration was keeping the shoe visible and stable as those controls changed.</p>
      <div className="case-wide-preview case-mobile-sequence" role="region" aria-label="Mobile design screens: silhouette, top-down shaping, and color" tabIndex={0}>
        <ZellerMakePreview variant="mobileSilhouette" sizes="(max-width: 700px) 240px, 280px" />
        <ZellerMakePreview variant="mobileTop" sizes="(max-width: 700px) 240px, 280px" />
        <ZellerMakePreview variant="mobileColor" sizes="(max-width: 700px) 240px, 280px" />
      </div>
    </section>

    <section className="case-passage" aria-labelledby="delivery-title">
      <h2 id="delivery-title">Delivery</h2>
      <p>Building the editor alongside the design made the interaction decisions reviewable in a working tool. The team could follow an adjustment through undo, saving, and reopening, rather than judging those transitions from separate screens.</p>
      <p>I delivered the source code to Zellerfeld with a developer handoff covering setup, interaction decisions, and the remaining integrations. The public canvas makes the editing experience available on its own. The broader Studio demo explored the path to a sample request; production approval and real sample fulfillment remained outside the delivery.</p>
      <figure className="case-wide-preview case-supporting-preview">
        <ZellerMakePreview variant="clear" sizes="(max-width: 639px) calc(100vw - 48px), 880px" />
      </figure>
    </section>
    <footer className="case-footer case-next-footer" aria-label="Next case study">
      <div className="project-actions case-next-actions">
        <Button variant="secondary" className="project-action booking-button project-action-secondary case-next-button" disabled>
          Next Case Study

        </Button>
      </div>
    </footer>
  </div>
}
