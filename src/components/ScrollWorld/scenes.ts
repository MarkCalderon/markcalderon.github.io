import { caseStudies, type CaseStudy } from '@/components/Projects/projectData'
import type { Pose, Vec3 } from './flightMath'

export type SceneGroup = 'intro' | 'work' | 'impact' | 'contact'

type SceneContent =
  | { kind: 'intro' }
  | { kind: 'caseStudy'; study: CaseStudy }
  | { kind: 'moreWork' }
  | { kind: 'impact' }
  | { kind: 'contact' }

export type Scene = SceneContent & {
  id: string
  group: SceneGroup
  /** Scroll length in viewport heights. */
  length: number
  /** Where the scene's scenery sits in world space (px). */
  focal: Vec3
  /** Hues (deg) of the two atmosphere glows while this scene is presented. */
  sky: Sky
}

export type Sky = [number, number]

const BRAND_SKY: Sky = [35, 355]

/** Picked from each site's own screenshot so the atmosphere matches the work. */
const caseStudySky: Record<string, Sky> = {
  'Barambah Organics': [250, 140],
  'Pryce Gardens': [140, 85],
  'University of Creativity': [28, 195],
}

/** Philippine Adventure Holidays teal beside Ogawa Group gold. */
const MORE_WORK_SKY: Sky = [205, 80]

export const sceneGroups: { group: SceneGroup; label: string }[] = [
  { group: 'intro', label: 'Intro' },
  { group: 'work', label: 'Case studies' },
  { group: 'impact', label: 'Shipped' },
  { group: 'contact', label: 'Contact' },
]

/** What the menu calls a scene: the client's name for a case study, else its section. */
export function sceneTitle(scene: Scene) {
  switch (scene.kind) {
    case 'caseStudy':
      return scene.study.title
    case 'moreWork':
      return 'More client work'
    default:
      return sceneGroups.find(({ group }) => group === scene.group)?.label ?? ''
  }
}

const STEP = 1600

/** Every figure is on record (PRODUCT.md, LinkedIn); add new ones only with Mark's confirmation. */
export const stats = [
  { value: '7+', label: 'years building for the web' },
  { value: '80+', label: 'WordPress custom themes and landing pages' },
  { value: '70+', label: 'CMS and landing pages for Commude Japan clients' },
  { value: '4', label: 'markets: Philippines, Japan, Australia, US' },
]

function buildScenes(): Scene[] {
  let depth = 0
  const nextFocal = (x: number, y = 0): Vec3 => {
    depth -= STEP
    return { x, y, z: depth }
  }

  return [
    { kind: 'intro', id: 'intro', group: 'intro', length: 1.2, focal: { x: 0, y: 0, z: 0 }, sky: BRAND_SKY },
    ...caseStudies.map(
      (study, index): Scene => ({
        kind: 'caseStudy',
        study,
        id: `work-${index}`,
        group: 'work',
        length: 1.1,
        focal: nextFocal(index % 2 === 0 ? -420 : 420),
        sky: caseStudySky[study.title] ?? BRAND_SKY,
      }),
    ),
    { kind: 'moreWork', id: 'more-work', group: 'work', length: 1.1, focal: nextFocal(0), sky: MORE_WORK_SKY },
    { kind: 'impact', id: 'impact', group: 'impact', length: 1.4, focal: nextFocal(0, -60), sky: [60, 20] },
    { kind: 'contact', id: 'contact', group: 'contact', length: 1, focal: nextFocal(0), sky: BRAND_SKY },
  ]
}

export const scenes = buildScenes()

/**
 * Camera pose that frames a scene. Desktop copy sits bottom-left, so the camera stands
 * left of the focal point and the scenery reads on the right. Phones stack copy at the
 * bottom, so the camera drops and backs off to fit the scenery above it.
 */
export function poseFor(scene: Scene, isNarrow: boolean): Pose {
  const { x, y, z } = scene.focal
  const yaw = -4 * Math.sign(x)

  if (isNarrow) return { x, y: y + 300, z: z + 1400, yaw: yaw / 2 }
  return { x: x - 260, y, z: z + 420, yaw }
}
