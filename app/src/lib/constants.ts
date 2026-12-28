export const NAV_LINKS = [
  { label: 'home.', href: '/' },
  { label: 'shop.', href: '/shop' },
  { label: 'categories.', href: '/categories' },
  { label: 'search.', href: '/search' },
  { label: 'about.', href: '/about' },
  { label: 'contact.', href: '/contact' },
]

export const CATEGORIES = [
  { label: 'Living Room', href: '/categories/living-room', blurb: 'Sofas, armchairs, sideboards and coffee tables.', image: '/images/suede%20couch/images/PHOTO-2026-04-15-18-49-01_1.jpg' },
  { label: 'Dining Room', href: '/categories/dining-room', blurb: 'Dining tables, chairs and servers.', image: '/images/folder%2030/images30/PHOTO-2026-04-15-18-52-10_2.jpg' },
  { label: 'Bedroom', href: '/categories/bedroom', blurb: 'Bedside cabinets, dressers and wardrobes.', image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=900&q=80' },
  { label: 'Décor Elements', href: '/categories/decor-elements', blurb: 'Lamps, mirrors, ceramics and wall pieces.', image: '/images/decorelements/2.jpg' },
  { label: 'Creative Workspace', href: '/categories/creative-workspace', blurb: 'Writing desks, shelving and task chairs.', image: '/images/workspaceimages/PHOTO-2026-04-21-21-32-20_3.jpg' },
  { label: 'Outdoor', href: '/categories/outdoor', blurb: 'Patio and garden pieces.', image: 'https://images.unsplash.com/photo-1532323544230-7191fd51bc1b?q=80&w=1400&auto=format&fit=crop' },
]

// TODO: replace with the client's real profile URLs
export const SOCIAL_LINKS = [
  { href: 'https://instagram.com', label: 'Instagram' },
  { href: 'https://facebook.com', label: 'Facebook' },
  { href: 'https://tiktok.com', label: 'TikTok' },
  { href: 'https://x.com', label: 'X' },
]

export const FOOTER_LINKS = {
  Shop: [
    { label: 'All Pieces', href: '/shop' },
    { label: 'New Arrivals', href: '/shop?badge=New%20In' },
    { label: 'Last One', href: '/shop?badge=Last%20One' },
    { label: 'On Sale', href: '/shop?badge=Sale' },
  ],
  Categories: CATEGORIES.map(({ label, href }) => ({ label, href })),
  // Shipping, Returns and FAQ pages are not built yet; they point at Contact for now
  Support: [
    { label: 'Shipping & Collection', href: '/contact' },
    { label: 'Returns Policy', href: '/contact' },
    { label: 'FAQ', href: '/contact' },
    { label: 'About Us', href: '/about' },
    { label: 'Contact Us', href: '/contact' },
  ],
}
