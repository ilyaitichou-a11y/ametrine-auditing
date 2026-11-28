import { content } from '../content'

export function Header() {
  const { header, skipLink } = content
  const logo = `${import.meta.env.BASE_URL}ametrine-logo.png`
  return (
    <>
      <a href="#main" className="skip-link">
        {skipLink}
      </a>
      <header className="bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-3 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center justify-between">
            <a href="#top" className="inline-block">
              <img
                src={logo}
                width={612}
                height={408}
                alt={header.logoAlt}
                className="h-20 w-auto md:h-24"
              />
            </a>
            <span className="text-sm text-muted md:hidden">
              <span aria-hidden="true">{header.language.current}</span>
              <span className="sr-only-text">{header.language.hiddenLabel}</span>
            </span>
          </div>
          <nav aria-label={header.navLabel} className="-mx-1">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-0 px-1 py-1 md:gap-x-8">
              {header.nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="inline-block py-2 text-base font-medium text-purple-deep underline-offset-8 hover:underline hover:decoration-gold hover:decoration-2"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="hidden text-sm text-muted md:block">
                <span aria-hidden="true">{header.language.current}</span>
                <span className="sr-only-text">{header.language.hiddenLabel}</span>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  )
}
