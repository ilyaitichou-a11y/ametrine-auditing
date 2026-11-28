import { content } from '../content'

// Slim banner shown under the header.
export function Notice() {
  return (
    <div role="note" className="on-deep bg-purple-deep text-paper">
      <p className="mx-auto max-w-6xl px-5 py-2 text-sm leading-snug sm:px-8">{content.notice}</p>
    </div>
  )
}
