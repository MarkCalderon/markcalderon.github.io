import ContactDialog, { type ContactRequest } from '@/components/ContactForm/ContactDialog'
import { ContactContext } from '@/components/ContactForm/contactContext'
import PageLoader from '@/components/PageLoader/PageLoader'
import { Button } from '@/components/ui/button'
import { Outlet } from '@tanstack/react-router'
import { FaEnvelope, FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { useCallback, useEffect, useState } from 'react'

function AppLayout() {
  const [isPageLoading, setIsPageLoading] = useState(true)
  const [request, setRequest] = useState<ContactRequest | null>(null)
  const openContact = useCallback((topic: string | null) => setRequest({ topic }), [])

  useEffect(() => {
    let isMounted = true

    const waitForWindowLoad =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            window.addEventListener('load', () => resolve(), { once: true })
          })

    const minVisibleDelay = new Promise<void>((resolve) => {
      window.setTimeout(resolve, 450)
    })

    Promise.all([waitForWindowLoad, document.fonts.ready, minVisibleDelay]).then(
      () => {
        if (isMounted) {
          setIsPageLoading(false)
        }
      }
    )

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <ContactContext value={openContact}>
      <PageLoader isVisible={isPageLoading} />
      <div className="mx-auto flex min-h-[100dvh] w-full max-w-5xl flex-col px-4 sm:px-6">
        <header className="flex h-16 items-center justify-between gap-4">
          <p className="site-title-handwrite">Mark Calderon</p>
          <nav aria-label="Contact" className="flex items-center gap-1">
            <Button asChild variant="ghost" size="icon" className="text-muted-foreground">
              <a
                href="https://www.linkedin.com/in/markcalderon/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile (opens in a new tab)"
              >
                <FaLinkedinIn />
              </a>
            </Button>
            <Button asChild variant="ghost" size="icon" className="text-muted-foreground">
              <a
                href="https://github.com/MarkCalderon"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
              >
                <FaGithub />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Email me"
              onClick={() => openContact(null)}
              className="text-muted-foreground"
            >
              <FaEnvelope />
            </Button>
          </nav>
        </header>

        <main className="flex-1">
          <Outlet />
        </main>
      </div>
      <ContactDialog request={request} onClose={() => setRequest(null)} />
    </ContactContext>
  )
}

export default AppLayout
