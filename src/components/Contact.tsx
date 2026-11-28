import { content } from '../content'
import { RichText } from './RichText'
import { Section } from './Section'

export function Contact() {
  const { contact } = content
  return (
    <Section id="contact" title={contact.title} intro={contact.intro} tone="light">
      <div className="grid gap-12 md:grid-cols-2">
        <p className="text-muted">
          <RichText text={contact.formNote} />
        </p>
        <div>
          <h3 className="text-xl text-purple-deep">{contact.detailsTitle}</h3>
          <dl className="mt-4 space-y-3">
            {contact.details.map((d) => (
              <div key={d.label} className="flex gap-4">
                <dt className="w-20 shrink-0 font-semibold">{d.label}</dt>
                <dd>
                  <RichText text={d.value} />
                </dd>
              </div>
            ))}
          </dl>
          <h3 className="mt-10 text-xl text-purple-deep">{contact.meetingsTitle}</h3>
          <p className="mt-2 text-muted">{contact.meetings}</p>
        </div>
      </div>
    </Section>
  )
}
