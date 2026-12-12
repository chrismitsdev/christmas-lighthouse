import {createContactMailer} from '@chrismitsdev/contact-mail'
import {createUpstashCounterStore} from '@chrismitsdev/contact-mail/upstash'
import {Resend} from 'resend'

/** Redis key prefix in shared-redis: package.json's name plus ':' (tested) */
export const CONTACT_KEY_PREFIX = 'christmas-lighthouse:'

export const contactMailer = createContactMailer({
  keyPrefix: CONTACT_KEY_PREFIX,
  subject: 'Φόρμα επικοινωνίας - The Christmas Lighthouse',
  resend: new Resend(process.env.RESEND_API_KEY),
  store: createUpstashCounterStore({
    url: process.env.CONTACT_REDIS_KV_REST_API_URL,
    token: process.env.CONTACT_REDIS_KV_REST_API_TOKEN
  }),
  hashSecret: process.env.CONTACT_REDIS_KV_REST_API_TOKEN
})
