import { useRef, type CSSProperties } from 'react'
import { ArrowDown, Mail, Pause, Play } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import ExternalLink from '@/components/ExternalLink/ExternalLink'
import HeroPhoto from '@/components/HeroPhoto/HeroPhoto'
import BeforeNow from '@/components/Projects/BeforeNow'
import { moreWork } from '@/components/Projects/projectData'
import { Button } from '@/components/ui/button'
import {
  technologyShowcaseCards,
  toolsDesignShowcaseCards,
  type TechCard,
} from '@/components/TechnicalProfile/techData'
import { useAutoplay } from '@/hooks/useAutoplay'
import { useFlight } from '@/hooks/useFlight'
import { cn } from '@/lib/utils'
import { sceneGroups, scenes, sceneTitle, stats, type Scene } from './scenes'

const EMAIL = 'markcev0@gmail.com'
const LINKEDIN = 'https://www.linkedin.com/in/markcalderon/'
const GITHUB = 'https://github.com/MarkCalderon'
const techItems = [...technologyShowcaseCards, ...toolsDesignShowcaseCards]
const totalLength = scenes.reduce((sum, scene) => sum + scene.length, 0)

function place(x: number, y: number, z: number): CSSProperties {
  return { transform: `translate3d(${x}px, ${y}px, ${z}px) translate(-50%, -50%)` }
}

/**
 * Deterministic spiral so the constellation reads as arranged, not random. The vars reshape it
 * per breakpoint to stay clear of the copy: flat and high on phones, right of it from md up.
 */
const constellationShape =
  '[--spread-x:0.8] [--spread-y:0.33] [--start-x:0px] [--drift-x:0] [--drift-y:-8] md:[--spread-x:0.7] md:[--spread-y:0.6] md:[--start-x:120px] md:[--drift-x:15] md:[--drift-y:0]'

function constellationSpot(index: number): CSSProperties {
  const angle = index * 2.39996
  const radius = 160 + index * 22
  const x = `calc(var(--start-x) + ${index}px * var(--drift-x) + ${Math.cos(angle) * radius}px * var(--spread-x))`
  const y = `calc(-60px + ${index}px * var(--drift-y) + ${Math.sin(angle) * radius}px * var(--spread-y))`
  return { transform: `translate3d(${x}, ${y}, ${260 - index * 46}px) translate(-50%, -50%)` }
}

/** The two frames overlap in depth: centred on phones, right of the copy from md up. */
const moreWorkSpots = [
  '[--frame-x:-110px] [--frame-y:-190px] [--frame-z:-120px] md:[--frame-x:-140px] md:[--frame-y:-210px]',
  '[--frame-x:110px] [--frame-y:40px] [--frame-z:80px] md:[--frame-x:200px] md:[--frame-y:30px]',
]

function Scenery({ scene }: { scene: Scene }) {
  switch (scene.kind) {
    case 'intro':
      return null // The hero photo is a flat layer over the stage, see HeroPhoto.
    case 'contact':
      return (
        // Two lines so the name clears the side menu on desktop and fits whole on phones.
        <p className="heading -translate-y-[12%] bg-linear-to-b from-primary/60 to-primary/10 bg-clip-text px-[0.06em] pt-[0.08em] pb-[0.2em] text-[12.5rem] leading-[0.84] whitespace-nowrap text-transparent md:-translate-y-[22%] md:max-xl:-translate-x-[45%] md:max-xl:text-[9rem] xl:-translate-x-[5%] xl:-translate-y-[32%] xl:text-[11.5rem]">
          Mark
          <br />
          Calderon
        </p>
      )
    case 'caseStudy':
      return (
        // Smaller and lifted on phones, nudged right from md up, so the story never sits on the screenshot.
        <div
          className="aspect-16/10 w-[38rem] overflow-hidden rounded-xl bg-muted ring-1 ring-foreground/10 [--frame-x:0px] [--frame-y:-125px] md:w-[46rem] md:[--frame-x:40px] md:[--frame-y:0px]"
          style={{ transform: 'translate3d(var(--frame-x), var(--frame-y), 0)' }}
        >
          <img
            src={scene.study.screenshot}
            alt=""
            className="h-full w-full object-cover object-top"
            loading={scene.id === 'work-0' ? 'eager' : 'lazy'}
            decoding="async"
          />
        </div>
      )
    case 'moreWork':
      return moreWork.map((work, index) => (
        <div
          key={work.title}
          className={cn(
            'absolute aspect-16/10 w-[30rem] overflow-hidden rounded-xl bg-muted ring-1 ring-foreground/10',
            moreWorkSpots[index % moreWorkSpots.length],
          )}
          style={{ transform: 'translate3d(var(--frame-x), var(--frame-y), var(--frame-z)) translate(-50%, -50%)' }}
        >
          <img
            src={work.screenshot}
            alt=""
            className="h-full w-full object-cover object-top"
            loading="lazy"
            decoding="async"
          />
        </div>
      ))
    case 'impact':
      return techItems.map((item, index) => (
        <span
          key={item.name}
          className={cn('absolute flex size-16 items-center justify-center', constellationShape, item.iconClassName)}
          style={constellationSpot(index)}
        >
          <item.icon className="size-full" />
        </span>
      ))
  }
}

function TechList({ title, items }: { title: string; items: TechCard[] }) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-sm text-muted-foreground">{title}</h3>
      <ul className="flex flex-wrap gap-1.5">
        {items.map((item) => (
          <li
            key={item.name}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2 py-1 text-xs text-foreground"
          >
            <item.icon aria-hidden="true" className={cn('size-3.5 shrink-0', item.iconClassName)} />
            {item.name}
          </li>
        ))}
      </ul>
    </div>
  )
}

type SceneCopyProps = {
  scene: Scene
  onContact: (topic: string | null) => void
  onViewCaseStudies: () => void
}

function SceneCopy({ scene, onContact, onViewCaseStudies }: SceneCopyProps) {
  const headingId = `${scene.id}-title`

  switch (scene.kind) {
    case 'intro':
      return (
        <>
          <h1 id={headingId} className="text-4xl heading text-balance text-foreground md:text-6xl">
            Senior Developer
          </h1>
          <p className="text-lg leading-relaxed text-pretty text-foreground/80 md:text-xl">
            7+ years building SPA to enterprise web applications, with 80+ WordPress custom themes and landing
            pages delivered.
          </p>
          <div className="flex flex-wrap items-center gap-3 max-md:mt-auto max-md:grid max-md:grid-cols-2">
            <Button size="lg" className="px-4 max-md:h-11" onClick={() => onContact(null)}>
              <Mail data-icon="inline-start" />
              Email me
            </Button>
            <Button variant="ghost" size="lg" className="px-4 max-md:h-11 max-md:px-2" onClick={onViewCaseStudies}>
              <ArrowDown data-icon="inline-start" />
              See case studies
            </Button>
          </div>
        </>
      )
    case 'caseStudy':
      return (
        <>
          <div className="flex flex-col gap-2">
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">{scene.study.title}</span>, {scene.study.industry}
            </p>
            <h2 id={headingId} className="text-3xl heading text-balance text-foreground md:text-4xl">
              {scene.study.headline}
            </h2>
          </div>
          <BeforeNow before={scene.study.before} now={scene.study.now} />
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 max-md:mt-auto">
            <Button size="lg" className="px-4 max-md:h-11 max-md:flex-1" onClick={() => onContact(scene.study.title)}>
              <Mail data-icon="inline-start" />
              Start a similar project
            </Button>
            <ExternalLink href={scene.study.url}>Visit site</ExternalLink>
          </div>
        </>
      )
    case 'moreWork':
      return (
        <>
          <h2 id={headingId} className="text-3xl heading text-foreground md:text-4xl">
            More client work
          </h2>
          <ul className="flex flex-col gap-4 max-md:mb-auto">
            {moreWork.map((work) => (
              <li key={work.title} className="flex flex-col gap-1">
                <ExternalLink href={work.url}>{work.title}</ExternalLink>
                <p className="text-base leading-relaxed text-pretty text-foreground/80">{work.summary}</p>
              </li>
            ))}
          </ul>
        </>
      )
    case 'impact':
      return (
        <>
          <h2 id={headingId} className="text-3xl heading text-foreground md:text-4xl">
            Shipped
          </h2>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 max-md:mb-auto">
            {stats.map((stat) => (
              <div key={stat.value} className="flex flex-col-reverse justify-end gap-1">
                <dt className="text-sm leading-snug text-pretty text-muted-foreground">{stat.label}</dt>
                <dd className="text-4xl font-medium tracking-tight tabular-nums text-foreground md:text-5xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
          {/* Phones show the icon constellation instead; the names stay for screen readers. */}
          <div className="sr-only md:not-sr-only">
            <TechList title="Built with" items={technologyShowcaseCards} />
          </div>
        </>
      )
    case 'contact':
      return (
        <>
          <h2 id={headingId} className="heading text-[2.5rem] leading-none text-balance text-foreground md:text-6xl">
            Tell me about your project
          </h2>
          <div className="flex flex-col gap-5 max-md:mt-auto">
            <Button size="lg" className="w-fit px-4 max-md:h-11 max-md:w-full" onClick={() => onContact(null)}>
              <Mail data-icon="inline-start" />
              Email me
            </Button>
            <a
              href={`mailto:${EMAIL}`}
              className="w-fit rounded-sm text-lg font-medium text-foreground underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              {EMAIL}
            </a>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <ExternalLink href={LINKEDIN}>
                <FaLinkedinIn aria-hidden="true" className="size-3.5" />
                LinkedIn
              </ExternalLink>
              <ExternalLink href={GITHUB}>
                <FaGithub aria-hidden="true" className="size-3.5" />
                GitHub
              </ExternalLink>
            </div>
          </div>
        </>
      )
  }
}

function ScrollWorld({ onContact }: { onContact: (topic: string | null) => void }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const autoplayRef = useRef<HTMLButtonElement>(null)
  const goTo = useFlight(rootRef, scenes)
  const autoplay = useAutoplay(rootRef, autoplayRef)
  const firstIndexOf = (group: Scene['group']) => scenes.findIndex((scene) => scene.group === group)

  return (
    <div ref={rootRef} className="world relative" style={{ height: `calc(${totalLength + 1} * 100dvh)` }}>
      <div className="sticky top-0 h-dvh overflow-clip">
        <div aria-hidden="true" data-world-sky className="world-sky absolute inset-0" />
        <div aria-hidden="true" className="world-stage absolute inset-0">
          <div data-world-camera className="world-camera absolute inset-0">
            {scenes.map((scene) => (
              <div
                key={scene.id}
                data-scene-scenery
                className="world-anchor"
                style={place(scene.focal.x, scene.focal.y, scene.focal.z)}
              >
                <Scenery scene={scene} />
              </div>
            ))}
          </div>
        </div>

        {/* The face sits mid-photo. Positions keep it clear of the copy and the side menu. */}
        <div
          data-world-photo
          className="world-photo pointer-events-none absolute inset-x-0 top-11 h-1/2 md:top-0 md:h-[90%]"
        >
          <HeroPhoto className="h-full w-full object-cover object-[52%_50%] md:object-[62%_50%] md:landscape:object-[20%_50%]" />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-background via-background/85 to-transparent"
        />

        <div className="relative mx-auto h-full w-full max-w-5xl px-4 sm:px-6">
          {scenes.map((scene, index) => (
            <section
              key={scene.id}
              id={scene.id}
              data-scene-copy
              aria-labelledby={`${scene.id}-title`}
              className="absolute inset-x-4 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] flex min-h-[42dvh] max-w-xl flex-col gap-5 opacity-0 max-md:[&>:first-child]:mt-auto sm:inset-x-6 md:bottom-16 md:min-h-0"
              style={index === 0 ? { opacity: 1 } : undefined}
            >
              <SceneCopy scene={scene} onContact={onContact} onViewCaseStudies={() => goTo(firstIndexOf('work'))} />
            </section>
          ))}
        </div>

        <nav aria-label="Sections" className="absolute top-[calc(50%-4.5rem)] right-4 hidden flex-col items-end gap-1 md:flex">
          {sceneGroups.map(({ group, label }) => (
            <div key={group} className="flex flex-col items-end gap-1">
              <button
                type="button"
                data-rail-group={group}
                onClick={() => goTo(firstIndexOf(group))}
                className="group peer flex items-center gap-3 rounded-md px-2 py-1.5 text-xs text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-[current=step]:text-primary"
              >
                {label}
                <span
                  aria-hidden="true"
                  className="h-px w-8 origin-right scale-x-50 bg-border transition-[scale,background-color] duration-200 ease-out group-aria-[current=step]:scale-x-100 group-aria-[current=step]:bg-primary"
                />
              </button>
              {group === 'work' && (
                // Names need room beside the screenshot, so narrower screens get the ticks alone.
                <ul className="hidden flex-col items-end transition-opacity duration-200 ease-out peer-aria-[current=step]:flex starting:opacity-0">
                  {scenes.map((scene, index) =>
                    scene.group === 'work' ? (
                      <li key={scene.id}>
                        <button
                          type="button"
                          data-rail-scene={index}
                          aria-label={sceneTitle(scene)}
                          onClick={() => goTo(index)}
                          className="group/study flex min-h-6 items-center gap-3 rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-[current=step]:text-foreground"
                        >
                          <span className="hidden min-[1400px]:inline">{sceneTitle(scene)}</span>
                          <span
                            aria-hidden="true"
                            className="h-0.5 w-4 rounded-full bg-foreground/20 transition-colors duration-200 ease-out group-data-[state=current]/study:bg-primary group-data-[state=past]/study:bg-primary/50"
                          />
                        </button>
                      </li>
                    ) : null,
                  )}
                </ul>
              )}
            </div>
          ))}
        </nav>

        {/* Phones: label, progress bar and Autoplay share one line above the photo. From md up the
            line dissolves (display: contents) and Autoplay drops to the bottom-right corner. */}
        <div className="absolute inset-x-0 top-0 flex items-center gap-3 px-4 pt-[env(safe-area-inset-top)] md:contents">
          <p data-rail-label aria-hidden="true" className="w-22 shrink-0 text-sm font-medium text-foreground md:hidden">
            {sceneGroups[0].label}
          </p>
          <nav aria-label="Sections" className="min-w-0 flex-1 md:hidden">
            <div className="flex">
              {scenes.map((scene, index) => (
                <button
                  key={scene.id}
                  type="button"
                  data-rail-scene={index}
                  aria-label={sceneTitle(scene)}
                  onClick={() => goTo(index)}
                  className={cn(
                    'group flex h-11 flex-1 items-center px-px outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
                    // Wider gap between sections, so the case studies read as one set.
                    index > 0 && scenes[index - 1].group !== scene.group && 'ml-1.5',
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="h-1 w-full rounded-full bg-foreground/20 transition-colors duration-200 ease-out group-data-[state=past]:bg-primary/50 group-data-[state=current]:bg-primary"
                  />
                </button>
              ))}
            </div>
          </nav>

          <Button
            ref={autoplayRef}
            variant="outline"
            size="sm"
            aria-pressed={autoplay.isPlaying}
            onClick={autoplay.toggle}
            className="shrink-0 bg-background/90 max-md:size-9 dark:bg-background/90 dark:hover:bg-muted md:absolute md:right-6 md:bottom-8"
          >
            {autoplay.isPlaying ? <Pause data-icon="inline-start" /> : <Play data-icon="inline-start" />}
            <span className="max-md:sr-only">{autoplay.isPlaying ? 'Pause' : 'Autoplay'}</span>
          </Button>
        </div>
      </div>
    </div>
  )
}

export default ScrollWorld
