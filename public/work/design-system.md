# MyCarrier Design System

MyCarrier’s design system is the set of components and rules that product managers, designers, and front-end engineers build the freight platform from, mostly through AI.

I built it twice in one year: first on my own, in code, and then with the head of front end. The second one is written so people and AI agents build from the same rules.

[View Mainline](https://mainline-ui.vercel.app/)

## Overview

I lead design at MyCarrier, where I am the only designer. Most of the building here happens through AI, in Figma and in code, and it is not only me doing it. Product managers mock up ideas, I design, and front-end engineers ship, all working from the same components.

That changes what a design system is for. A person can look at a component and guess how it should behave. An agent builds exactly what it is told, so anything the system leaves unsaid comes back wrong, and it comes back wrong for everyone using it.

## Mainline

My first answer was to build the system myself. Mainline is a coded component library with its own documentation site, built with AI over a few weeks: tokens, light and dark themes, and each component matched to its Figma original.

Every component started in Figma, where its sizes, colors, and states are set as variables. In code those became tokens with the same names, so a decision made in Figma has exactly one place to land.

Nothing in this section is a screenshot. On the web page, each example is the real component, running live from the Mainline site, with the code that produces it underneath. They follow the page’s light and dark theme.

### Buttons

Three sizes, each set by one attribute. Height, padding, and type size all come from tokens, so a button is never sized by hand. [See it live](https://mainline-ui.vercel.app/components/button).

### Tabs

The selected tab is medium weight and the rest are regular. That is a rule from Figma: weight means selected, never hovered. [See it live](https://mainline-ui.vercel.app/components/tabs).

### Multi-Select Filter

The most involved component in the system. The field shows names for one or two choices and a count for three or more, and Select All shows a dash when only some are chosen. [See it live](https://mainline-ui.vercel.app/components/multi-select).

### Tooltip

A tooltip is one attribute on any element, and the component works out where to sit. [See it live](https://mainline-ui.vercel.app/components/tooltip).

### Skeleton

Placeholders that hold the place of content while it loads, so the layout does not jump when the real thing arrives. [See it live](https://mainline-ui.vercel.app/components/skeleton).

A drawing can only show one state at a time. The coded version has to answer every question the drawing skips: what happens on hover, what a list looks like while it loads, what the field shows once three options are chosen.

It worked, and I could prototype on it right away. It also set out to replace the components the product already ran on, and I had built it without the people who would have to adopt it.

## The Wall

Engineering was frustrated, and they were right to be. I had gone around them. Meanwhile the front-end team had started their own catalogue of the components that were really in production.

So I audited theirs against mine. For a meeting with the team I put each production component beside its Figma version: buttons, text fields, chips. Seeing them side by side made the conversation about the gaps, not about whose system it was. Mainline was retired.

## Playbook

The replacement is called Playbook, and I am building it with the head of front end. It does not replace the product’s components. The decisions live in Figma, they are exported as one token file, and that file themes the component library engineering already uses.

The same idea runs the other way. When the product’s green status chip and the Figma one disagreed, design changed to match the platform. When I designed the multi-select filter, I gave it the same parts as the widget engineers would build it from, so nothing had to be translated.

## How It Runs

The system is maintained in one long conversation with Claude, connected to the Figma file. Every change follows the same steps.

1. Someone notices a problem, often a product manager or me.
2. Claude audits the component in Figma and reports what is inconsistent.
3. We settle the options in conversation, drawn out visually, before anything is built.
4. Claude edits the component set and sweeps every instance.
5. The rules are written onto the page beside the component.
6. A ticket goes to the head of front end, with those rules as the contract.

The third step is where the design happens. The AI is fast at auditing and building, and it is often wrong about what is good. Several components took repeated passes before I accepted them.

### The Multi-Select Filter

This one filter took about a hundred messages. Where does Select All sit, and does it scroll with the list? What does the field show once three options are chosen? What happens when the user types? Each answer became a drawn example, so the page now shows every state an engineer or an agent will meet.

Some answers became standards. The divider under Select All was briefly a property that could be switched off. It is not a choice, so the property was removed.

## Rules, Not Descriptions

Every component page ends in the same three sections: Behavior, Specs, and Usage. They are written as rules that can be followed without asking me.

- Hover never changes font weight, size, or spacing. Medium weight means selected, never hovered.
- The list stops at 240 pixels: seven rows and part of an eighth, so it is clear there is more.
- Use a dropdown for five or more options. For four or fewer, use radio buttons.
- Escape clears the search first and closes the panel second.

The first rule came from a bug. Hovering a row made its label bolder, which made it wider, which moved everything beside it. Written as a rule, the fix applied to lists, selects, and tabs at once.

## Where It Stands

The Figma library is in daily use by product, design, and engineering. Playbook is still being built, and the list components documented here are ticketed for front end but not yet in production. Keyboard focus is also missing as a drawn state across the button family.

## What I Learned

Building alone with AI is fast enough that it is easy to skip the people who have to live with the result. The second system is slower and better because engineering owns half of it.

Writing for an agent also turned out to be writing for everyone. A rule precise enough for a model to follow is one a new engineer or a product manager can follow too.

[View the illustrated case study](/work/design-system) · [Portfolio index](/index.md)
