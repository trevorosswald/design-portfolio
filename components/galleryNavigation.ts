type GalleryPosition = { top: number; left: number; keyboard: boolean; cardId: string }

export const galleryNavigation: { position: GalleryPosition | null } = { position: null }

// The back link plays during the click. Its ensuing popstate needs no second cue.
export const galleryReturn = { sounded: false }
