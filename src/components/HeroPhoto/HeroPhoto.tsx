import hero1400 from '@/assets/hero-1400.webp'
import hero2400 from '@/assets/hero-2400.webp'

function HeroPhoto({ className }: { className: string }) {
  return (
    <img
      src={hero2400}
      srcSet={`${hero1400} 1400w, ${hero2400} 2400w`}
      // Portrait screens crop the sides, so the photo is drawn wider than the screen.
      sizes="(max-width: 767px) 200vw, 120vw"
      alt="Mark Calderon smiling out of a giant takoyaki stand, wearing a takoyaki hat"
      width={2400}
      height={1250}
      fetchPriority="high"
      decoding="async"
      className={className}
    />
  )
}

export default HeroPhoto
