import { Mail } from 'lucide-react'
import ExternalLink from '@/components/ExternalLink/ExternalLink'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import BeforeNow from './BeforeNow'
import { caseStudies, moreWork, type CaseStudy } from './projectData'

type ScreenshotProps = {
  title: string
  src: string
  className: string
  eager?: boolean
}

function Screenshot({ title, src, className, eager = false }: ScreenshotProps) {
  return (
    <div className={cn('overflow-hidden rounded-xl bg-muted ring-1 ring-foreground/10', className)}>
      <img
        src={src}
        alt={`${title} website screenshot`}
        className="h-full w-full object-cover object-top"
        loading={eager ? 'eager' : 'lazy'}
      />
    </div>
  )
}

type CaseStudyRowProps = {
  study: CaseStudy
  eager: boolean
  onContact: (topic: string) => void
}

function CaseStudyRow({ study, eager, onContact }: CaseStudyRowProps) {
  return (
    <article className="flex flex-col gap-5 md:grid md:grid-cols-5 md:items-center md:gap-10">
      <Screenshot title={study.title} src={study.screenshot} eager={eager} className="aspect-video md:col-span-3" />
      <div className="flex flex-col gap-5 md:col-span-2">
        <div className="flex flex-col gap-2">
          <p className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground">{study.title}</span>, {study.industry}
          </p>
          <h3 className="text-2xl heading text-balance text-foreground">{study.headline}</h3>
        </div>
        <BeforeNow before={study.before} now={study.now} />
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <Button size="lg" className="px-4" onClick={() => onContact(study.title)}>
            <Mail data-icon="inline-start" />
            Start a similar project
          </Button>
          <ExternalLink href={study.url}>Visit site</ExternalLink>
        </div>
      </div>
    </article>
  )
}

function Projects({ onContact }: { onContact: (topic: string | null) => void }) {
  return (
    <section id="projects" aria-labelledby="projects-title" className="flex scroll-mt-8 flex-col gap-10">
      <h2 id="projects-title" className="text-2xl heading text-foreground md:text-3xl">
        Case studies
      </h2>

      <div className="flex flex-col gap-16">
        {caseStudies.map((study, index) => (
          <CaseStudyRow key={study.title} study={study} eager={index === 0} onContact={onContact} />
        ))}
      </div>

      <div className="flex flex-col gap-6 pt-6">
        <h3 className="text-lg heading text-foreground">More client work</h3>
        <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
          {moreWork.map((work) => (
            <li key={work.title} className="flex flex-col gap-4">
              <Screenshot title={work.title} src={work.screenshot} className="aspect-16/10" />
              <div className="flex flex-col gap-1">
                <ExternalLink href={work.url}>{work.title}</ExternalLink>
                <p className="text-sm leading-relaxed text-pretty text-muted-foreground">{work.summary}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Projects
