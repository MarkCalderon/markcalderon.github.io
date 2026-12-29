import { afterEach, describe, expect, it, vi } from 'vitest'
import { isSuccessReply, validators } from './contactSchema'
import { fallbackHref, sendMessage } from './sendMessage'

const ENDPOINT = 'https://script.google.com/macros/s/test/exec'
const values = { name: 'Ana Reyes', email: 'ana@example.com', message: 'We take orders on paper.', website: '' }

function mockFetch(implementation: typeof fetch) {
  const mock = vi.fn(implementation)
  vi.stubGlobal('fetch', mock)
  vi.spyOn(console, 'error').mockImplementation(() => {})
  return mock
}

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('validators', () => {
  it('accepts a complete message', () => {
    expect(validators.name(values.name)).toBeUndefined()
    expect(validators.email(values.email)).toBeUndefined()
    expect(validators.message(values.message)).toBeUndefined()
  })

  it('rejects blank fields and broken emails', () => {
    expect(validators.name('  ')).toBe('Enter your name.')
    expect(validators.email('')).toBe('Enter your email address.')
    expect(validators.email('ana@example')).toBe('Enter a full email address, like name@example.com.')
    expect(validators.message('\n')).toBe('Enter a message.')
  })
})

describe('email format', () => {
  it.each(['ana@example.com', ' ana@example.com ', 'ana.reyes+work@mail.example.co.uk', "o'neil@my-shop.com.au"])(
    'accepts %s',
    (email) => expect(validators.email(email)).toBeUndefined(),
  )

  it.each(['ana', 'ana@', '@example.com', 'a@b.c', 'ana@example.123', 'ana@example..com', 'ana..r@example.com', '.ana@example.com', 'ana@-example.com', 'ana @example.com', 'ana@example.com, bo@example.com'])(
    'rejects %s',
    (email) => expect(validators.email(email)).toBe('Enter a full email address, like name@example.com.'),
  )
})

describe('isSuccessReply', () => {
  it('only trusts an explicit ok', () => {
    expect(isSuccessReply({ ok: true })).toBe(true)
    expect(isSuccessReply({ ok: false })).toBe(false)
    expect(isSuccessReply('ok')).toBe(false)
    expect(isSuccessReply(null)).toBe(false)
  })
})

describe('sendMessage', () => {
  it('posts form-encoded fields with the topic, so the browser sends no preflight', async () => {
    const mock = mockFetch(async () => Response.json({ ok: true }))
    expect(await sendMessage(values, 'Pryce Gardens', ENDPOINT)).toBe(true)
    const body = mock.mock.calls[0][1]?.body
    expect(body).toBeInstanceOf(URLSearchParams)
    expect(String(body)).toBe(
      'name=Ana+Reyes&email=ana%40example.com&message=We+take+orders+on+paper.&website=&topic=Pryce+Gardens',
    )
    expect(mock.mock.calls[0][1]?.headers).toBeUndefined()
  })

  it.each<[string, typeof fetch]>([
    ['the script reports a failure', async () => Response.json({ ok: false })],
    ['the reply is not JSON', async () => new Response('<html>Sign in</html>')],
    ['the server errors', async () => Response.json({ ok: true }, { status: 500 })],
    ['the network fails', async () => Promise.reject(new TypeError('Failed to fetch'))],
    ['the request times out', async () => Promise.reject(new DOMException('Timed out', 'TimeoutError'))],
  ])('returns false when %s', async (_reason, implementation) => {
    mockFetch(implementation)
    expect(await sendMessage(values, null, ENDPOINT)).toBe(false)
  })

  it('returns false without a request when no endpoint is set', async () => {
    const mock = mockFetch(async () => Response.json({ ok: true }))
    expect(await sendMessage(values, null, '')).toBe(false)
    expect(mock).not.toHaveBeenCalled()
  })
})

describe('fallbackHref', () => {
  it('carries the subject and message into an email', () => {
    expect(fallbackHref('Pryce Gardens', 'Hi & hello')).toBe(
      'mailto:markcev0@gmail.com?subject=A%20project%20like%20Pryce%20Gardens&body=Hi%20%26%20hello',
    )
    expect(fallbackHref(null, 'Hi')).toBe('mailto:markcev0@gmail.com?subject=Project%20inquiry&body=Hi')
  })
})
