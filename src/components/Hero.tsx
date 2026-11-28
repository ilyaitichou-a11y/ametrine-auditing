import { content } from '../content'

export function Hero() {
  const { hero } = content
  return (
    <section id="top" aria-labelledby="hero-title" className="bg-paper">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-[1.25fr_0.75fr]">
        <div>
          <h1 id="hero-title" className="text-4xl sm:text-5xl lg:text-6xl">
            {hero.title}
          </h1>
          <p className="mt-6 max-w-[56ch] text-lg text-muted sm:text-xl">{hero.valueProposition}</p>
          <p className="mt-10">
            <a
              href={hero.cta.target}
              className="inline-block rounded-sm bg-purple-deep px-7 py-3.5 font-semibold text-white transition-colors hover:bg-amethyst"
            >
              {hero.cta.label}
            </a>
          </p>
        </div>
        {/* Decorative stand-in; the 3D gem and its static fallback arrive in Milestone 2 */}
        <div aria-hidden="true" className="hidden md:block">
          <div className="hero-gem">
            <span className="hero-gem-waist" />
          </div>
        </div>
      </div>
    </section>
  )
}
