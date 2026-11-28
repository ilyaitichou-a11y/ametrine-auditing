import { content } from '../content'
import { RichText } from './RichText'
import { Section } from './Section'

export function Why() {
  const { why } = content
  return (
    <Section id="why" title={why.title} intro={why.intro} tone="deep">
      <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
        {why.differentiators.map((item) => (
          <li key={item.title} className="border-t border-gold-soft pt-5">
            <h3 className="text-2xl text-gold-soft">{item.title}</h3>
            <p className="mt-3 max-w-[48ch]">
              <RichText text={item.text} />
            </p>
          </li>
        ))}
      </ul>
      <div className="mt-14">
        <h3 className="text-xl text-gold-soft">{why.benefitsTitle}</h3>
        <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
          {why.benefits.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
