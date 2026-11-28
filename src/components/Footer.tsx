import { content } from '../content'
import { RichText } from './RichText'

export function Footer() {
  const { footer, notice, meta } = content
  return (
    <footer className="on-deep bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="font-heading text-2xl text-gold-soft">{meta.siteName}</p>
          <p className="mt-1">{footer.tagline}</p>
          <p className="mt-1 text-sm">{footer.region}</p>
          <p className="mt-6 max-w-[62ch] text-sm leading-relaxed">{notice}</p>
        </div>
        <div>
          <h2 className="font-heading text-xl text-gold-soft">{footer.legalTitle}</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <RichText text={footer.privacy} />
            </li>
            <li>
              <RichText text={footer.terms} />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
