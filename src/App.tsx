import { Mail } from 'lucide-react'
import { useOpenContact } from '@/components/ContactForm/contactContext'
import Intro from '@/components/Intro/Intro'
import Projects from '@/components/Projects/Projects'
import ScrollWorld from '@/components/ScrollWorld/ScrollWorld'
import TechnicalProfile from '@/components/TechnicalProfile/TechnicalProfile'
import { Button } from '@/components/ui/button'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

function App() {
  const prefersReducedMotion = usePrefersReducedMotion()
  const openContact = useOpenContact()

  return prefersReducedMotion ? (
    <div className="flex flex-col gap-24 pb-24 md:gap-32 md:pb-32">
      <Intro onContact={openContact} />
      <Projects onContact={openContact} />
      <TechnicalProfile />
      <section aria-labelledby="contact-title" className="flex flex-col items-start gap-6">
        <h2 id="contact-title" className="text-2xl heading text-foreground md:text-3xl">
          Tell me about your project
        </h2>
        <Button size="lg" className="px-4" onClick={() => openContact(null)}>
          <Mail data-icon="inline-start" />
          Email me
        </Button>
        <a
          href="mailto:markcev0@gmail.com"
          className="w-fit rounded-sm text-lg font-medium text-foreground underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          markcev0@gmail.com
        </a>
      </section>
    </div>
  ) : (
    <ScrollWorld onContact={openContact} />
  )
}

export default App
