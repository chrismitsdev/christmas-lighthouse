import {
  ClockIcon,
  ExternalLinkIcon,
  FlagIcon,
  GiftIcon,
  type LucideIcon,
  MapPinIcon,
  TimerIcon
} from 'lucide-react'
import {useLocale, useTranslations} from 'next-intl'
import banner from '@/public/sections/parade/images/parade-2026-banner.webp'
import poster from '@/public/sections/parade/images/parade-2026-poster.webp'
import {Container} from '@/src/components/shared/container'
import {Section} from '@/src/components/shared/section'
import {CustomImage} from '@/src/components/ui/custom-image'
import {Typography} from '@/src/components/ui/typography'
import {PARADE_START} from '@/src/lib/events'
import {siteUrl} from '@/src/lib/seo'

const details: {
  key: 'meeting-point' | 'arrival' | 'start' | 'finish' | 'hats'
  icon: LucideIcon
}[] = [
  {key: 'meeting-point', icon: MapPinIcon},
  {key: 'arrival', icon: ClockIcon},
  {key: 'start', icon: TimerIcon},
  {key: 'finish', icon: FlagIcon},
  {key: 'hats', icon: GiftIcon}
]

function Parade({id, isUpcoming}: {id: string; isUpcoming: boolean}) {
  const t = useTranslations('pages.index.sections.parade')
  const variant = isUpcoming ? 'upcoming' : 'past'

  return (
    <Section
      id={id}
      title={t(`${variant}.section-header.title`)}
      description={t(`${variant}.section-header.description`)}
    >
      <Container>
        <div className='space-y-10'>
          <div className='space-y-6'>
            {/* Portrait poster on phones, landscape banner from sm up */}
            <CustomImage
              className='w-full rounded-lg sm:hidden'
              src={poster}
              alt={t('poster-alt')}
              sizes='100vw'
            />
            <CustomImage
              className='hidden w-full rounded-lg sm:block'
              src={banner}
              alt={t('poster-alt')}
              sizes='(min-width: 1280px) 1280px, 100vw'
            />
            <div className='p-4 w-full space-y-6 bg-brand-gold-12 text-brand-gold-4 border border-brand-gold-11 rounded-lg text-center sm:p-6'>
              <Typography
                className='font-bold underline underline-offset-8'
                variant='large'
                asChild
              >
                <h4>{t(`${variant}.info-card.title`)}</h4>
              </Typography>
              <Typography>{t(`${variant}.info-card.subtitle`)}</Typography>
              {isUpcoming && (
                <ul className='mx-auto w-fit space-y-2 text-left'>
                  {details.map(({key, icon: Icon}) => (
                    <li
                      key={key}
                      className='flex items-start gap-x-2'
                    >
                      <Icon className='mt-0.5 size-5 shrink-0' />
                      <Typography>
                        {t.rich(`upcoming.info-card.details.${key}`, {
                          b: (chunks) => (
                            <strong className='font-semibold'>{chunks}</strong>
                          )
                        })}
                      </Typography>
                    </li>
                  ))}
                </ul>
              )}
              <Typography className='leading-7'>
                {t.rich(`${variant}.info-card.description`, {
                  axd: (chunks) => (
                    <ExternalLink href='https://alexpolis.gr/'>
                      {chunks}
                    </ExternalLink>
                  )
                })}
              </Typography>
            </div>
          </div>

          <figure className='space-y-3'>
            {/* biome-ignore lint: Speech in the video has burned-in subtitles */}
            <video
              className='mx-auto w-full rounded-lg'
              poster='/sections/parade/images/parade-2026-video-poster.webp'
              preload='none'
              controls
              playsInline
              disablePictureInPicture
              aria-label={t('video-description')}
              title={t('video-description')}
            >
              <source
                src='/sections/parade/video/parade-2026-video.mp4'
                type='video/mp4'
              />
            </video>
            <Typography
              variant='muted'
              className='text-center'
              asChild
            >
              <figcaption>{t('video-description')}</figcaption>
            </Typography>
          </figure>
        </div>
      </Container>
      {isUpcoming && <ParadeEventData />}
    </Section>
  )
}

/** schema.org Event, so Google can show the parade as an event in search. */
function ParadeEventData() {
  const t = useTranslations('pages.index.sections.parade')
  const locale = useLocale()
  const event = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: t('upcoming.section-header.title'),
    description: t('upcoming.section-header.description'),
    startDate: PARADE_START,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    isAccessibleForFree: true,
    offers: {
      '@type': 'Offer',
      price: 0,
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock',
      url: `${siteUrl}/${locale}#parade`
    },
    performer: (['phaethon', 'philharmonic', 'modern-song'] as const).map(
      (key) => ({
        '@type': 'PerformingGroup',
        name: t(`event.performers.${key}`)
      })
    ),
    image: [`${siteUrl}${banner.src}`],
    location: {
      '@type': 'Place',
      name: t('event.location'),
      address: {
        '@type': 'PostalAddress',
        addressLocality: t('event.locality'),
        addressCountry: 'GR'
      }
    },
    organizer: [
      {
        '@type': 'Organization',
        name: t('event.municipality'),
        url: 'https://alexpolis.gr/'
      },
      {'@type': 'Organization', name: 'The Christmas Lighthouse', url: siteUrl}
    ]
  }

  return (
    <script
      type='application/ld+json'
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD, as recommended by Next.js; '<' is escaped
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(event).replace(/</g, '\\u003c')
      }}
    />
  )
}

function ExternalLink({
  href,
  children
}: React.PropsWithChildren<{href: string}>) {
  return (
    <a
      className='space-x-0.5 inline-flex items-center font-semibold underline'
      href={href}
      target='_blank'
      rel='noopener'
    >
      <span>{children}</span>
      <ExternalLinkIcon className='size-4' />
    </a>
  )
}

Parade.displayName = 'Parade'
ParadeEventData.displayName = 'ParadeEventData'
ExternalLink.displayName = 'ExternalLink'

export {Parade}
