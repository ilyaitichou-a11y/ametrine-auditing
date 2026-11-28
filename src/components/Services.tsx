import { content } from '../content'
import { RichText } from './RichText'
import { Section } from './Section'

export function Services() {
  const { services } = content
  return (
    <Section id="services" title={services.title} intro={services.intro} tone="white">
      <ul className="grid gap-6 md:grid-cols-3">
        {services.items.map((item) => (
          <li key={item.title} className="flex">
            <article className="w-full rounded-md border border-line border-t-4 border-t-gold bg-paper p-7 transition-colors hover:border-amethyst hover:border-t-gold">
              <h3 className="text-2xl text-purple-deep">{item.title}</h3>
              <p className="mt-4 text-muted">
                <RichText text={item.text} />
              </p>
            </article>
          </li>
        ))}
      </ul>
    </Section>
  )
}
