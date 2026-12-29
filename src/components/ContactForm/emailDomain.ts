const TIMEOUT_MS = 4_000
const NO_SUCH_DOMAIN = 3

/**
 * Asks Google Public DNS whether the address's domain has a mail server. Only the domain is sent.
 * Any doubt (offline, timeout, odd reply) counts as yes, so a lookup problem never blocks a real lead.
 */
export async function acceptsEmail(email: string) {
  try {
    const domain = email.trim().split('@').at(-1) ?? ''
    const response = await fetch(`https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=MX`, {
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    if (!response.ok) throw new Error(`DNS lookup replied ${response.status}`)

    const reply: unknown = await response.json()
    if (typeof reply !== 'object' || reply === null || !('Status' in reply)) throw new Error('Unexpected DNS reply')
    if (reply.Status === NO_SUCH_DOMAIN) return false
    if (reply.Status !== 0) throw new Error(`DNS status ${String(reply.Status)}`)

    const answers: unknown[] = 'Answer' in reply && Array.isArray(reply.Answer) ? reply.Answer : []
    return answers.some(isMailServer)
  } catch (error) {
    console.error('Email domain check skipped', error)
    return true
  }
}

/** Type 15 is MX. A lone "." as the host means the domain refuses all mail. */
function isMailServer(answer: unknown) {
  return (
    typeof answer === 'object' &&
    answer !== null &&
    'type' in answer &&
    answer.type === 15 &&
    'data' in answer &&
    typeof answer.data === 'string' &&
    !answer.data.endsWith(' .')
  )
}
