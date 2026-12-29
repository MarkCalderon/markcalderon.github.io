import { afterEach, describe, expect, it, vi } from 'vitest'
import { validators } from './contactSchema'
import { acceptsEmail } from './emailDomain'

const answerWith = (reply: unknown, status = 200) =>
  vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify(reply), { status })))

afterEach(() => vi.unstubAllGlobals())

describe('acceptsEmail', () => {
  it('accepts a domain with a mail server, and only sends the domain', async () => {
    answerWith({ Status: 0, Answer: [{ type: 15, data: '10 mail.shop.com.' }] })
    expect(await acceptsEmail(' ana@shop.com ')).toBe(true)
    expect(String(vi.mocked(fetch).mock.calls[0][0])).toBe('https://dns.google/resolve?name=shop.com&type=MX')
  })

  it.each([
    ['the domain does not exist', { Status: 3 }],
    ['the domain has no mail server', { Status: 0 }],
    ['the domain refuses all mail', { Status: 0, Answer: [{ type: 15, data: '0 .' }] }],
  ])('rejects when %s', async (_, reply) => {
    answerWith(reply)
    expect(await acceptsEmail('ana@shop.com')).toBe(false)
  })

  it.each([
    ['a DNS failure', { Status: 2 }, 200],
    ['a server error', {}, 500],
    ['an unexpected reply', 'nope', 200],
  ])('lets the message through on %s', async (_, reply, status) => {
    answerWith(reply, status)
    expect(await acceptsEmail('ana@shop.com')).toBe(true)
  })

  it('lets the message through when the lookup is unreachable', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('offline')))
    expect(await acceptsEmail('ana@shop.com')).toBe(true)
  })
})

describe('placeholder addresses', () => {
  it.each(['test@gmail.com', 'Test123@gmail.com', 'fake@gmail.com', 'asdf@gmail.com', 'noreply@shop.com'])('rejects %s', (email) =>
    expect(validators.email(email)).toBe('Enter an email address I can reply to.'),
  )
  it.each(['tester.jones@gmail.com', 'contest@shop.com', 'info@shop.com'])('accepts %s', (email) =>
    expect(validators.email(email)).toBeUndefined(),
  )
})
