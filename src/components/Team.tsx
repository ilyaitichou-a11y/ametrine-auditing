import { content } from '../content'
import { RichText } from './RichText'
import { Section } from './Section'

export function Team() {
  const { team } = content
  return (
    <Section
      id="team"
      title={team.title}
      tone="white"
      intro={
        <>
          {team.intro} <RichText text={team.photoNote} />
        </>
      }
    >
      <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {team.members.map((m) => (
          <li key={m.name} className="flex items-center gap-4">
            <span
              aria-hidden="true"
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-purple-deep font-heading text-2xl text-gold-soft"
            >
              {m.initials}
            </span>
            <div>
              <h3 className="text-xl text-purple-deep">
                <RichText text={m.name} />
              </h3>
              <p className="text-muted">
                <RichText text={m.role} />
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
