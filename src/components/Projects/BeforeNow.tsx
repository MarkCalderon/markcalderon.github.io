import type { CaseStudy } from './projectData'

function BeforeNow({ before, now }: Pick<CaseStudy, 'before' | 'now'>) {
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-base leading-relaxed text-pretty">
      <dt className="text-muted-foreground">Before</dt>
      <dd className="text-muted-foreground">{before}</dd>
      <dt className="font-medium text-foreground">Now</dt>
      <dd className="text-foreground">{now}</dd>
    </dl>
  )
}

export default BeforeNow
