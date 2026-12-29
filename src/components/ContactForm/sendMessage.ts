import { isSuccessReply, type ContactValues } from './contactSchema'

/** Web app deployment of scripts/contact-form.gs. Public by design: it can only email Mark. */
const CONTACT_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbydH1udt03aTw8teUr36izs0BMH83DzLTkIfbZ8lUFSK90-FacpPCeNxNz4irjyNzJb/exec'
const TIMEOUT_MS = 15_000

/** Resolves true only when the script confirms it sent the email. */
export async function sendMessage(values: ContactValues, topic: string | null, endpoint = CONTACT_ENDPOINT) {
  try {
    if (!endpoint) throw new Error('CONTACT_ENDPOINT is not set')

    // Form-encoded on purpose: JSON would trigger a CORS preflight, which Apps Script cannot answer.
    const response = await fetch(endpoint, {
      method: 'POST',
      body: new URLSearchParams({ ...values, topic: topic ?? '' }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    if (!response.ok) throw new Error(`Contact form replied ${response.status}`)

    const reply: unknown = await response.json()
    if (!isSuccessReply(reply)) throw new Error('Contact form did not confirm the message')
    return true
  } catch (error) {
    console.error('Contact form failed', error)
    return false
  }
}

export function fallbackHref(topic: string | null, message: string) {
  const subject = topic ? `A project like ${topic}` : 'Project inquiry'
  return `mailto:markcev0@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`
}
