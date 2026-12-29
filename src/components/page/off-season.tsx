import Image from 'next/image'
import {useTranslations} from 'next-intl'
import heroDesktop from '@/public/sections/hero/images/hero-desktop.webp'
import heroMobile from '@/public/sections/hero/images/hero-mobile.webp'
import logo from '@/public/shared/logo.png'
import {FacebookIcon} from '@/src/components/icons/facebook-icon'
import {InstagramIcon} from '@/src/components/icons/instagram-icon'
import {LocaleCycle} from '@/src/components/shared/locale-cycle'
import {Button} from '@/src/components/ui/button'
import {CustomImage} from '@/src/components/ui/custom-image'
import {Typography} from '@/src/components/ui/typography'
import {socialLinks} from '@/src/lib/social'

/** Full-screen splash shown instead of the index page once the season is over */
function OffSeason() {
  const t = useTranslations('pages.off-season')

  return (
    <main className='relative min-h-svh overflow-hidden'>
      <CustomImage
        className='absolute inset-0 size-full object-cover sm:hidden'
        src={heroMobile}
        alt=''
        sizes='100vw'
        priority
      />
      <CustomImage
        className='absolute inset-0 hidden size-full object-cover sm:block'
        src={heroDesktop}
        alt=''
        sizes='100vw'
        priority
      />
      <div className='absolute inset-0 bg-app-background/85' />

      <div className='relative min-h-svh px-6 py-8 flex flex-col items-center justify-center gap-y-6 text-center sm:py-16 sm:gap-y-10'>
        <Image
          className='h-20 w-auto sm:h-36'
          src={logo}
          alt='The Christmas Lighthouse'
          priority
        />
        <div className='max-w-2xl space-y-4 sm:space-y-6'>
          <Typography
            variant='h1'
            className='text-brand-gold-3 not-sm:text-3xl'
            asChild
          >
            <h1>{t('title')}</h1>
          </Typography>
          <Typography
            className='leading-7 not-sm:text-base sm:leading-8'
            variant='large'
            asChild
          >
            <p>{t('description')}</p>
          </Typography>
        </div>
        <div className='flex justify-center gap-3 sm:gap-4'>
          <Button
            className='not-sm:h-12 not-sm:px-4 not-sm:text-base'
            variant='outline'
            size='lg'
            asChild
          >
            <a
              href={socialLinks.facebook}
              target='_blank'
              rel='noopener'
            >
              <FacebookIcon />
              Facebook
            </a>
          </Button>
          <Button
            className='not-sm:h-12 not-sm:px-4 not-sm:text-base'
            variant='outline'
            size='lg'
            asChild
          >
            <a
              href={socialLinks.instagram}
              target='_blank'
              rel='noopener'
            >
              <InstagramIcon />
              Instagram
            </a>
          </Button>
        </div>
        <Typography variant='muted'>
          {`© ${new Date().getFullYear()} The Christmas Lighthouse`}
        </Typography>
      </div>

      {/* After the content, which covers the screen, so it stays clickable */}
      <LocaleCycle className='absolute top-4 right-4' />
    </main>
  )
}

OffSeason.displayName = 'OffSeason'

export {OffSeason}
