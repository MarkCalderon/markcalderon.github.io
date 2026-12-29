export type ContactValues = {
  name: string
  email: string
  message: string
  /** Hidden from people. Bots fill it in and the script drops the message. */
  website: string
}

export const emptyContact: ContactValues = { name: '', email: '', message: '', website: '' }

/** Matches LIMITS in scripts/contact-form.gs, which trims anything longer. */
export const maxLengths = { name: 100, email: 254, message: 5000 }

/** Dot-separated name, then a domain ending in letters. Stricter than the script, so it never sends what that rejects. */
const EMAIL_PATTERN =
  /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i

const PLACEHOLDER_NAME = /^(test|testing|fake|asdf|qwerty|example|no-?reply)\d*@/i

export const validators = {
  name: (value: string) => (value.trim() ? undefined : 'Enter your name.'),
  email: (value: string) => {
    if (!value.trim()) return 'Enter your email address.'
    if (!EMAIL_PATTERN.test(value.trim())) {
      return 'Enter a full email address, like name@example.com.'
    }
    if (PLACEHOLDER_NAME.test(value.trim())) return 'Enter an email address I can reply to.'
  },
  message: (value: string) => (value.trim() ? undefined : 'Enter a message.'),
}

export function isSuccessReply(reply: unknown) {
  return typeof reply === 'object' && reply !== null && 'ok' in reply && reply.ok === true
}
