import imgPah from '@/assets/projects/philippine-adventure-holidays.webp'
import imgBarambah from '@/assets/projects/barambah-organics.webp'
import imgPryce from '@/assets/projects/pryce-gardens.webp'
import imgUoc from '@/assets/projects/uoc-world.webp'
import imgOgawa from '@/assets/projects/ogawa-group.webp'

type Client = {
  title: string
  url: string
  screenshot: string
}

export type CaseStudy = Client & {
  industry: string
  headline: string
  before: string
  now: string
}

export type MoreWork = Client & {
  summary: string
}

/** Every before and now is on record (PRODUCT.md); add results only with Mark's confirmation. */
export const caseStudies: CaseStudy[] = [
  {
    title: 'Barambah Organics',
    industry: 'Organic dairy, Australia',
    headline: 'From paper orders to an online customer portal',
    before: 'Orders were taken on paper or in store.',
    now: 'Customers log in, order, and manage their accounts online.',
    url: 'https://customers.barambahorganics.com.au/',
    screenshot: imgBarambah,
  },
  {
    title: 'Pryce Gardens',
    industry: 'Memorial parks, Philippines',
    headline: 'Burial lots, reserved online',
    before: 'Orders were handled on paper or in house.',
    now: 'Families browse lots, reserve, and send inquiries online.',
    url: 'https://prycegardens.com/',
    screenshot: imgPryce,
  },
  {
    title: 'University of Creativity',
    industry: 'Creative institution, Japan',
    headline: 'A platform built around how they publish',
    before: 'The site ran on WordPress and needed an upgrade.',
    now: 'Seminars, research, and events run on one custom platform.',
    url: 'https://uoc.world/',
    screenshot: imgUoc,
  },
]

export const moreWork: MoreWork[] = [
  {
    title: 'Philippine Adventure Holidays',
    summary: "A travel agency's basic landing site, refreshed with online booking.",
    url: 'https://www.philippineadventureholidays.com/',
    screenshot: imgPah,
  },
  {
    title: 'Ogawa Group',
    summary: 'Corporate site for a Japanese property services group.',
    url: 'https://www.ogawagroup.co.jp/',
    screenshot: imgOgawa,
  },
]
