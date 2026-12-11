export type GalleryShot = {
  id: string
  photoId: string
  alt: string
  caption: string
  occasion: string
  /** Tailwind aspect class — varied ratios create the masonry rhythm. */
  aspect: string
}

export const GALLERY: GalleryShot[] = []
