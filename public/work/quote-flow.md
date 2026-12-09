# MyCarrier Quote Flow

MyCarrier Quote Flow takes shippers from comparing less-than-truckload freight rates to scheduling a pickup and printing shipping documents.

I redesigned the four-step flow and built a working prototype with the MyCarrier design system so we could test booking decisions with shippers.

[Try Prototype](https://mycarrier-quote-flow.vercel.app/)

## Overview

MyCarrier lets a shipper get live rates from their LTL carriers, compare them, and book a pickup in one place. The quote flow is where that happens, in four steps: describe the freight, compare rates, confirm the details, and print the documents.

It is the oldest and busiest part of the product, and it was being rebuilt on a new service. That was the opening to redesign it, not just re-skin it. I was the product designer, working with a product manager and the engineers building the new front end.

## Discovery

The people booking are warehouse managers, logistics coordinators, and freight operations staff. Some book once a month and need help with what a freight class is. Others book all day and feel every extra click. Some choose on price, some on the delivery date, and many return to a quote they saved earlier.

A state-by-state audit of the existing flow, written with product, showed one problem on each step. Freight was a flat list of rows, though real freight is pallets that hold commodities. A rate’s price breakdown opened over the grid, so two rates could not be compared. The confirm step was one long form with the price out of sight. The last step showed the bill of lading and nothing else.

## Goals

Keep what the shipper has decided in view at every step. Let rates be compared without losing the grid. Make the rare shipment possible without complicating the common one. Give the moment after booking a clear next step.

How rates are calculated and which carriers return them were out of scope, and the new flow had to match one people relied on every day. So I kept what worked, including the day-by-day rate grid.

## Design

### Quote details

The first step now follows the shape of the freight. Each handling unit has its dimensions and count, and its commodities sit inside it. I designed the hard case first: a hazmat line needs a declaration, and in a flat table those fields broke the columns. Nested in its own commodity, it can look different without changing the pallet next to it.

### Compare rates

Delivery dates run across the top and service levels run down the side, so how much sooner for how much more reads along a row. A rate now opens in place with its price breakdown, so the grid stays visible. Carriers that returned nothing are named at the top.

Choosing a rate became two actions: select, then continue. It costs a click, but selecting is what fills the summary on the right with a running total, the last check before the shipper commits. A list view shows the same rates as rows for people who compare on price alone.

### Confirm and schedule

One long form became two columns, closer to a checkout. Shipper and consignee details scroll on the left while the carrier, dates, and total stay pinned on the right. Insurance sits in that summary as a plain choice with its price, and the primary action changed from Dispatch to Schedule Pickup, which is what the shipper is doing.

### After booking

The last step confirms the pickup first. The bill of lading moved behind a preview, and each thing people do with it has one button. Below that are a short guide to the next steps and the tools a shipper is likely to need.

### Small screens

I designed the tablet and phone layouts with the desktop ones. The pinned summary becomes a bar at the bottom that opens into its own screen, and the rate grid becomes a row of dates above a list.

## Prototype

Static frames could not show what the summary does before a rate is selected, or what happens to the total when the shipper goes back a step. So I built the flow in code, inside the full product frame and on the design system’s tokens, which is why it works in light and dark without a second set of screens.

Building it also settled details that static design skips. Hover never changes font weight. A selected row gets a check, not a fill. Tooltips wait half a second and hold to one sentence.

## Testing

### Quote details, with an internal group

A small group of colleagues completed all seven tasks and rated all but one easy. The exception was duplicating a handling unit: most clicks missed, because a copy icon alone did not say duplicate. It is now a labelled button with a tooltip. The same study turned Shipment date back into Pickup Date.

### The full flow, inside the prototype

I built the study into the prototype: a short scenario, one task per step, each completed by taking the real action. A pilot session found two problems. On the rates step, only the small Select button responded to clicks, so the whole rate became the target. On the confirm step, the one required field left sat inside a collapsed section, so every section is now open.

### After booking, with shippers

The last step ran as a staged beta with an in-app rating. The clearest complaint was that getting the bill of lading and labels as files took more steps than before. I gave both jobs their own buttons, Download BOL and Generate Labels. Ratings rose through the rest of the beta and the requests to bring the old page back stopped.

## Implementation

The last step shipped first, because nothing else depended on it, and is live for every shipper. The first three are in development and will release together, with the prototype as the reference. Engineers can open a real state instead of interpreting a static frame.

Two things are still open. The second click on the rates step needs watching once it is live. And the first three steps have been piloted but not yet tested with shippers, so they will go out as a staged beta too.

## What I learned

People who use a tool every day notice an added click before anything else. The beta showed that a page can lose no features and still be slower to use. And building the flow in code moved many small decisions earlier, to a point where changing them was still cheap.

[View the illustrated case study](/work/quote-flow) · [Portfolio index](/index.md)
