import type {StaticImageData} from 'next/image'
import {useTranslations} from 'next-intl'
import * as banners from '@/public/sections/sponsors/images'
import {Container} from '@/src/components/shared/container'
import {Section} from '@/src/components/shared/section'
import {CustomImage} from '@/src/components/ui/custom-image'

type Sponsor = {
  name: string
  href: string
  banner: StaticImageData
}

// In the display order agreed with the sponsors, 4 per row.
const sponsors: Sponsor[] = [
  {
    name: 'ΕΒΡΟΦΑΡΜΑ',
    href: 'https://www.evrofarma.gr/',
    banner: banners.evrofarma
  },
  {
    name: 'Pitsas Camp',
    href: 'https://pitsascamp.gr/',
    banner: banners.pitsasCamp
  },
  {
    name: 'Caffeine',
    href: 'https://www.instagram.com/caffeiners_alexandroupoli/',
    banner: banners.caffeine
  },
  {
    name: 'Barolo Trattoria',
    href: 'https://www.instagram.com/barolo_trattoria_axd/',
    banner: banners.barolo
  },
  {
    name: 'Το Γλυκάκι',
    href: 'https://www.instagram.com/_toglukaki_/',
    banner: banners.toGlykaki
  },
  {
    name: 'Pic Nic',
    href: 'https://picnic.gr/',
    banner: banners.picNic
  },
  {
    name: 'Kohili Beach Bar & Restaurant',
    href: 'https://www.instagram.com/kohili.beach.bar/',
    banner: banners.kohili
  },
  {
    name: 'Mezze Eatery',
    href: 'https://share.google/AiTcHwLBUNE0QrueU',
    banner: banners.mezzeEatery
  },
  {
    name: 'Global Group',
    href: 'https://www.globalmesitiko.gr/',
    banner: banners.global
  },
  {
    name: 'Nisiotiko',
    href: 'https://www.instagram.com/nisiotiko_alexandroupoli/',
    banner: banners.nisiotiko
  },
  {
    name: 'Αντώνης Χατζόπουλος',
    href: 'https://www.geranoievrou.gr/',
    banner: banners.chatzopoulos
  },
  {
    name: 'Βιβλιοχαρτοπωλεία Δημητριάδης',
    href: 'https://www.instagram.com/dimitriadisbookstore/',
    banner: banners.dimitriadis
  },
  {
    name: 'Αργυρίου',
    href: 'https://argiriou-sidirika.gr/',
    banner: banners.argyriou
  },
  {
    name: 'Aegean - Πόζος Αναστάσιος',
    href: 'https://share.google/dGUGcjFoAiR5Gcaft',
    banner: banners.pozos
  },
  {
    name: 'Παρασκευοπούλου',
    href: 'https://www.instagram.com/paraskeuopoulou_froutalaxanika/',
    banner: banners.paraskevopoulou
  },
  {
    name: 'GOAT Coffee Roasters',
    href: 'https://www.instagram.com/goatcoffee_alexandroupoli/',
    banner: banners.goat
  }
]

function Sponsors({id}: {id: string}) {
  const t = useTranslations('pages.index.sections.sponsors')

  return (
    <Section
      id={id}
      title={t('section-header.title')}
      description={t('section-header.description')}
    >
      <Container className='space-y-10'>
        {/* White like the banner's background, so it reads as one wide banner */}
        <div className='overflow-hidden rounded-lg bg-white'>
          <CustomImage
            className='mx-auto w-full max-w-2xl'
            src={banners.organizers}
            alt={t('organizers-alt')}
            sizes='(min-width: 672px) 672px, 100vw'
          />
        </div>
        <ul className='grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4'>
          {sponsors.map(({name, href, banner}) => (
            <li key={name}>
              <a
                className='block overflow-hidden rounded-lg transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-brand-gray-7 focus-visible:outline-offset-2'
                href={href}
                target='_blank'
                rel='noopener sponsored'
              >
                <CustomImage
                  className='aspect-20/9 w-full object-cover'
                  src={banner}
                  alt={name}
                  sizes='(min-width: 1280px) 320px, (min-width: 1024px) 25vw, 50vw'
                />
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}

Sponsors.displayName = 'Sponsors'

export {Sponsors}
