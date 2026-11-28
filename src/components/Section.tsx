import type { ReactNode } from 'react'

interface Props {
  id: string
  title: string
  intro?: ReactNode
  tone?: 'light' | 'white' | 'deep'
  children: ReactNode
}

const tones = {
  light: 'bg-paper text-ink',
  white: 'bg-surface text-ink',
  deep: 'on-deep bg-purple-deep text-paper',
}

export function Section({ id, title, intro, tone = 'light', children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-4 ${tones[tone]}`}>
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <h2 id={`${id}-title`} className="text-3xl sm:text-4xl">
          {title}
        </h2>
        {intro ? (
          <p className={`mt-4 max-w-[62ch] ${tone === 'deep' ? 'text-paper' : 'text-muted'}`}>{intro}</p>
        ) : null}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  )
}
