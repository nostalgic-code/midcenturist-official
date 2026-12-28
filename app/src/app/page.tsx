import HeroSlider from '@/components/HeroSlider'
import ShowcaseDuo from '@/components/ShowcaseDuo'
import Newsletter from '@/components/Newsletter'
import { AboutIntro } from '@/components/home/AboutIntro'
import { ExploreProducts } from '@/components/home/ExploreProducts'
import { CategoryScroller } from '@/components/home/CategoryScroller'
import { StoryBand } from '@/components/home/StoryBand'
import { BestSellers } from '@/components/home/BestSellers'
import { getProducts } from '@/lib/api'
import type { HeroSlide } from '@/types'

export const revalidate = 60

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    category: 'Living Room',
    eyebrow: 'Living Room',
    titleLine1: 'Spaces with',
    titleLine2: 'Character.',
    titleLine2Italic: true,
    subtitle: 'Mid-century sofas, teak sideboards and curated objects — living rooms with decades of soul, ready for yours.',
    ctaLabel: 'Shop Living Room',
    ctaHref: '/categories/living-room',
    imageUrl: '/images/landingpage5.jpg',
    objectContain: true,
    featuredPieceName: 'Danish Teak Sideboard',
    featuredPiecePrice: 'R 14,500',
    featuredPieceYear: 1962,
  },
  {
    id: 'slide-2',
    category: 'Dining Room',
    eyebrow: 'Dining Room',
    titleLine1: 'Dine in',
    titleLine2: 'History.',
    titleLine2Italic: true,
    subtitle: 'Dining sets, sideboards and statement chairs from the golden age — restored and ready to live with you for another lifetime.',
    ctaLabel: 'Shop Dining Room',
    ctaHref: '/categories/dining-room',
    imageUrl: '/images/folder%2030/images30/PHOTO-2026-04-15-18-51-53.jpg',
    featuredPieceName: 'Walnut Dining Set',
    featuredPiecePrice: 'R 9,800',
    featuredPieceYear: 1955,
  },
  {
    id: 'slide-3',
    category: 'Décor Elements',
    eyebrow: 'Décor Elements',
    titleLine1: 'Texture',
    titleLine2: '& Colour.',
    titleLine2Italic: true,
    subtitle: 'Sculptural ceramics, hand-thrown vessels and wall objects — the finishing touch that makes a room unmistakably yours.',
    ctaLabel: 'Shop Décor',
    ctaHref: '/categories/decor-elements',
    imageUrl: '/images/decorelements/4.jpg',
    objectContain: true,
    featuredPieceName: 'Ceramic Vessel Set',
    featuredPiecePrice: 'R 1,950',
    featuredPieceYear: 1968,
  },
  {
    id: 'slide-4',
    category: 'Creative Workspace',
    eyebrow: 'Creative Workspace',
    titleLine1: 'Work in',
    titleLine2: 'Style.',
    titleLine2Italic: true,
    subtitle: 'Desks, shelving and statement lamps — mid-century essentials for the modern creative office.',
    ctaLabel: 'Shop Workspace',
    ctaHref: '/categories/creative-workspace',
    imageUrl: '/images/workspaceimages/5.jpg',
    noOverlay: true,
    objectContain: true,
    featuredPieceName: 'Secretary Writing Desk',
    featuredPiecePrice: 'R 6,200',
    featuredPieceYear: 1964,
  },
]

export default async function HomePage() {
  let explore: import('@/lib/api').Product[] = []
  let bestSellers: import('@/lib/api').Product[] = []

  try {
    const [first, second] = await Promise.all([
      getProducts({ limit: 8 }),
      getProducts({ limit: 8, page: 2 }),
    ])
    explore = first.products
    bestSellers = (second.products.length > 0 ? second.products : first.products).slice(0, 4)
  } catch (e) {
    console.error('Failed to fetch homepage products', e)
  }

  return (
    <>
      {/* The hero is unchanged, including its original fonts */}
      <div className="hero-original">
        <HeroSlider slides={HERO_SLIDES} />
      </div>
      <AboutIntro />
      {/* New Arrivals / Sold Pieces / Archive */}
      <ShowcaseDuo />
      <ExploreProducts products={explore} />
      <CategoryScroller />
      <StoryBand />
      <BestSellers products={bestSellers} />
      <Newsletter />
    </>
  )
}
