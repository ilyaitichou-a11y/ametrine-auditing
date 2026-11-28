import { content } from '../content'
import { RichText } from './RichText'
import { Section } from './Section'

export function How() {
  const { how } = content
  return (
    <Section id="how" title={how.title} intro={<RichText text={how.draftNote} />} tone="light">
      {/* Ordered list: the steps really are a sequence. Scroll-driven visual comes in Milestone 3. */}
      <ol className="grid gap-8 md:grid-cols-4">
        {how.steps.map((step, i) => (
          <li key={step.title} className="border-t-2 border-gold pt-4">
            <p className="font-heading text-3xl text-amethyst" aria-hidden="true">
              {i + 1}
            </p>
            <h3 className="mt-1 text-xl text-purple-deep">
              <span className="sr-only-text">Step {i + 1}: </span>
              {step.title}
            </h3>
            <p className="mt-3 text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
      <div className="mt-16 max-w-[62ch]">
        <h3 className="text-xl text-purple-deep">{how.workingStyleTitle}</h3>
        <ul className="mt-4 list-disc space-y-1 pl-5 marker:text-gold">
          {how.workingStyle.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
