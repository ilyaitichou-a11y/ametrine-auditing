import { Fragment } from 'react'

const TODO_RE = /(\[\[TODO:[^\]]*\]\])/g

// Renders copy and highlights any [[TODO: ...]] marker so open items are easy to spot.
export function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(TODO_RE).map((part, i) =>
        part.startsWith('[[TODO:') ? (
          <mark key={i} className="todo">
            {part}
          </mark>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  )
}
