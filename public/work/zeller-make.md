# Zeller Make

Zeller Make is a browser-based 3D shoe editor. Creators can drag handles on the shoe to shape its silhouette, fine-tune the fit with sliders, and try different colors.

I designed the editing controls for desktop and mobile, built them into a working prototype, and handed the source code over to Zellerfeld’s engineering team.

[Try Prototype](https://zeller-make.vercel.app/)

## Discovery

Studio could identify a problem with a shoe, but fixing it meant leaving for Blender or Rhino, making the correction, and uploading the files again. That handoff was the starting point for the project.

I worked through the team’s walkthrough, Studio screenshots, and design guidelines to understand where creation could fit into the existing product flow. The aim was to keep the creator close to the shoe and the issue they were resolving, without asking them to learn a separate modeling tool.

## Design

The first versions offered a sneaker or slide. They made it easy to begin, but also decided too much of the design before the creator touched a control. I moved to a simple shoe form around a visible last, the foot-shaped foundation. It gave the canvas a starting point without prescribing a finished silhouette.

The next decision was how to make shaping understandable. I connected handles on the shoe to sliders in the panel, so a direct adjustment and its numerical value described the same change. Camera views followed the task: width and length were easier to judge from above, while toe volume needed a side view.

## Refinement

Guidance took a few iterations. A separate checklist and review button scattered the next action across the screen. A larger guided panel made the sequence clearer, but left less room for the shoe. I settled on a slim tool rail and one focused card, keeping progress and the next step beside the controls.

I then worked through the less obvious paths. Keeping a default value still needed to count as a deliberate review. Rechecking an issue should keep someone in the section they were editing. Completing the design review also needed to remain distinct from passing manufacturing checks, so the interface would not suggest approval it could not give.

On mobile, long panels competed with the object being edited. I took cues from photo editors: compact control groups below the shoe, with navigation and the next action in predictable positions. The focus of iteration was keeping the shoe visible and stable as those controls changed.

## Delivery

Building the editor alongside the design made the interaction decisions reviewable in a working tool. The team could follow an adjustment through undo, saving, and reopening, rather than judging those transitions from separate screens.

I delivered the source code to Zellerfeld with a developer handoff covering setup, interaction decisions, and the remaining integrations. The public canvas makes the editing experience available on its own. The broader Studio demo explored the path to a sample request; production approval and real sample fulfillment remained outside the delivery.

[View the illustrated case study](/work/zeller-make) · [Portfolio index](/index.md)
