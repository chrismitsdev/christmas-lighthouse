'use server'

import {botSignal, clientIp, isSpamLike} from '@chrismitsdev/contact-mail'
import {headers} from 'next/headers'
import type {Locale} from 'next-intl'
import {
  check,
  email,
  flatten,
  type InferOutput,
  maxLength,
  minLength,
  nonEmpty,
  object,
  pipe,
  regex,
  safeParse,
  string,
  transform,
  trim
} from 'valibot'
import {InternalEmail} from '@/src/components/email/internal-email'
import {contactMailer} from '@/src/lib/contact-mailer'

const errorMessages = {
  el: {
    string: 'Πρέπει να είναι γράμματα & αριθμοί',
    nonEmpty: 'Υποχρεωτικό πεδίο',
    fullnameMinLength: 'Τουλάχιστον 2 χαρακτήρες',
    fullnameMaxLength: 'Το πολύ 50 χαρακτήρες',
    email: 'Μη έγκυρη μορφή email',
    phoneRegex: 'Μη έγκυρος αριθμός τηλεφώνου',
    messageMaxLength: 'Το πολύ 1000 χαρακτήρες',
    messageSpam: 'Βρέθηκε ανεπιθύμητο μήνυμα. Δοκιμάστε να αναδιατυπώσετε.'
  },
  en: {
    string: 'Must be letters & numbers',
    nonEmpty: 'Mandatory field',
    fullnameMinLength: 'At least 2 characters',
    fullnameMaxLength: 'At most 50 characters',
    email: 'Invalid email format',
    phoneRegex: 'Invalid phone number',
    messageMaxLength: 'At most 1000 characters',
    messageSpam: 'Spam-like message detected. Try rephrasing.'
  }
}

const trimmedNonEmptyString = pipe(
  string(({lang}) => errorMessages[lang as Locale].string),
  nonEmpty(({lang}) => errorMessages[lang as Locale].nonEmpty),
  trim()
).pipe

const ContactFormSchema = object({
  fullname: pipe(
    ...trimmedNonEmptyString,
    minLength(2, ({lang}) => errorMessages[lang as Locale].fullnameMinLength),
    maxLength(50, ({lang}) => errorMessages[lang as Locale].fullnameMaxLength)
  ),
  email: pipe(
    ...trimmedNonEmptyString,
    email(({lang}) => errorMessages[lang as Locale].email)
  ),
  phone: pipe(
    ...trimmedNonEmptyString,
    // Drop spaces, dashes, dots and brackets; a leading 00 means +.
    transform((input) => input.replace(/[\s\-.()]/g, '').replace(/^00/, '+')),
    // Greek numbers (10 digits, optionally +30) or any international number.
    regex(
      /^(\+30)?\d{10}$|^\+\d{8,15}$/,
      ({lang}) => errorMessages[lang as Locale].phoneRegex
    )
  ),
  message: pipe(
    ...trimmedNonEmptyString,
    maxLength(1000, ({lang}) => errorMessages[lang as Locale].messageMaxLength),
    check(
      (input) => !isSpamLike(input),
      ({lang}) => errorMessages[lang as Locale].messageSpam
    )
  )
})

type ContactFormData = InferOutput<typeof ContactFormSchema>
type ContactFormFieldErrors = Partial<Record<keyof ContactFormData, string>>
type ContactFormResponse =
  | {ok: null}
  | {ok: true}
  | {
      ok: false
      reason: 'valibot-error' | 'resend-error' | 'rate-limited' | 'too-fast'
    }

export type ContactFormActionState = ContactFormResponse & {
  data: ContactFormData
  fieldErrors: ContactFormFieldErrors
}

export async function sendContactForm(
  locale: Locale,
  _prevState: ContactFormActionState,
  formData: FormData
): Promise<ContactFormActionState> {
  // Hidden field filled in: only bots do that. Pretend success.
  const signal = botSignal(formData)
  if (signal === 'honeypot') {
    return {...successState}
  }

  const data = {
    fullname: (formData.get('fullname') as string) ?? '',
    email: (formData.get('email') as string) ?? '',
    phone: (formData.get('phone') as string) ?? '',
    message: (formData.get('message') as string) ?? ''
  }

  // Parse data and get result
  const result = safeParse(ContactFormSchema, data, {
    lang: locale,
    abortPipeEarly: true
  })

  // Return validation errors
  if (!result.success) {
    const flatErrors = flatten<typeof ContactFormSchema>(result.issues)

    return {
      data: result.output as typeof data,
      fieldErrors: {
        fullname: flatErrors.nested?.fullname?.[0],
        email: flatErrors.nested?.email?.[0],
        phone: flatErrors.nested?.phone?.[0],
        message: flatErrors.nested?.message?.[0]
      },
      ok: false,
      reason: 'valibot-error'
    }
  }

  // Sent within seconds of the form appearing: usually a bot, but autofill
  // can be that quick, so ask to send again rather than drop it
  if (signal === 'too-fast') {
    return {
      data: result.output,
      fieldErrors: {},
      ok: false,
      reason: 'too-fast'
    }
  }

  // Resend, rate-limited per IP (3 per 10 minutes, 10 per day)
  const sent = await contactMailer.send({
    ip: clientIp(await headers()),
    replyTo: result.output.email,
    fields: result.output,
    content: {react: InternalEmail(result.output)}
  })

  if (!sent.ok) {
    return {
      data: result.output,
      fieldErrors: {},
      ok: false,
      reason: sent.reason === 'rate-limited' ? 'rate-limited' : 'resend-error'
    }
  }

  // Reset fields if submission was successful
  return {...successState}
}

const successState: ContactFormActionState = {
  data: {
    fullname: '',
    email: '',
    phone: '',
    message: ''
  },
  fieldErrors: {},
  ok: true
}
