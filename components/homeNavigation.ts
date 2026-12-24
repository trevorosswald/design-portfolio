/** How a case study was reached, so its back link can return through history and keep the homepage's scroll position. */
export const homeNavigation = {
  openedFromHome: false,
  // The back link plays during the click. Its ensuing popstate needs no second cue.
  returnSounded: false,
}
