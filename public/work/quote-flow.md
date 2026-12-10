# MyCarrier Quote Flow

MyCarrier Quote Flow takes shippers from comparing less-than-truckload freight rates to scheduling a pickup and printing shipping documents.

I redesigned and prototyped all four booking steps. The post-booking page is live for every shipper. The first three steps are in development.

[Try Prototype](https://mycarrier-quote-flow.vercel.app/)

## Overview

Warehouse teams use MyCarrier to describe a shipment, compare carrier rates, schedule a pickup, and get shipping documents. As engineers rebuilt this part of the product on a new service, I worked with them and a product manager to redesign the booking experience.

## Discovery

The people booking are warehouse managers, logistics coordinators, and freight operations staff. Some book once a month and need help with what a freight class is. Others book all day and feel every extra click. Some choose on price, some on the delivery date, and many return to a quote they saved earlier.

The product manager and I reviewed each step together, following a shipment from the first freight entry to the final paperwork. At each step we asked what the shipper needed to see before making the next decision.

## Goals

I wanted shippers to see their choices as they booked and know what to do once a pickup was scheduled.

How rates are calculated and which carriers return them were out of scope, and the new flow had to match one people relied on every day. So I kept what worked, including the day-by-day rate grid.

## Design

### Quote details

The old form listed every item in a flat table. I grouped items by pallet so a shipper could enter the pallet’s dimensions once, then describe what it held. I started with hazardous freight because it needs an extra declaration. Putting those fields beside the item kept the rest of the table readable.

### Compare rates

Opening a price breakdown used to cover the rate grid. I kept the familiar grid and opened the breakdown within its row. A shipper can scan across delivery dates to see how much more an earlier delivery would cost.

Choosing a rate became two actions: select, then continue. It costs a click, but selecting is what fills the summary on the right with a running total, the last check before the shipper commits. A list view shows the same rates as rows for people who compare on price alone.

### Confirm and schedule

In the old form, the price scrolled out of view. I split the page into two columns so shippers could check addresses on the left while the carrier, dates, and total stayed visible on the right. I also renamed Dispatch to Schedule Pickup to say exactly what the action does.

### After booking

The old page opened on the bill of lading. I led with the pickup confirmation, then put the shipping documents and a short guide to next steps below it.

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

During the beta, shippers noticed right away when it took longer to get their documents. That feedback is why I want to watch the extra click on the rates step. The question is whether seeing the total before continuing is worth that click during a busy booking day.

[View the illustrated case study](/work/quote-flow) · [Portfolio index](/index.md)
