export type MenuCategoryId = 'boxes' | 'bakery' | 'platters' | 'sweets' | 'drinks'

export type MenuCategory = {
  id: MenuCategoryId
  label: string
  blurb: string
}

export type MenuTag = 'Bestseller' | 'New' | 'For two' | 'Seasonal'

export type MenuItem = {
  id: string
  name: string
  category: MenuCategoryId
  price: number
  serves: string
  description: string
  ingredients: string[]
  photoId: string
  photoAlt: string
  tag?: MenuTag
}

export const MENU_CATEGORIES: MenuCategory[] = []

export const MENU_ITEMS: MenuItem[] = []

export const getMenuItem = (itemId: string): MenuItem | undefined =>
  MENU_ITEMS.find((item) => item.id === itemId)
