import { createContext, useContext, useLayoutEffect, useRef, type ReactNode } from 'react'
import { copy, pictures, sections, studio, type Lang, type Picture, type Treatment } from './content'

export type Panel = { kind: 'menu' } | { kind: 'gallery', index: number }
  | { kind: 'booking', service?: Treatment, look?: Picture }

type AppContext = {
  lang: Lang
  setLang: (lang: Lang) => void
  open: (panel: Panel | null) => void
}

export const Context = createContext<AppContext | null>(null)
export function useStudio() {
  const context = useContext(Context)!
  return { ...context, t: copy[context.lang] }
}

export const number = (i: number) => String(i).padStart(2, '0')

export function Image({ name, priority = false }: { name: Picture, priority?: boolean }) {
  const { lang } = useStudio()
  const { size, alt } = pictures[name]
  return <img width={size[0]} height={size[1]} src={`/images/${name}.webp`} alt={alt[lang]}
    loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} />
}

export function Arrow({ direction = 'up-right' }: { direction?: 'up-right' | 'down' | 'up' | 'left' | 'right' }) {
  return <svg className={'arrow ' + direction} aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M2 12h19m-8-8 8 8-8 8"/>
  </svg>
}

export function Brand() {
  const { t, open } = useStudio()
  return <a className="brand" href="#top" aria-label={studio.name + ' — ' + t.back} onClick={() => open(null)}>
    <img src="/monogram.svg" width="43" height="43" alt="" />
    {studio.name}
  </a>
}

export function Stamp() {
  const { lang } = useStudio()
  return <svg className="stamp" aria-hidden="true" viewBox="0 0 120 120">
    <defs><path id="round" d="M60 60m-45 0a45 45 0 1 1 90 0a45 45 0 1 1 -90 0"/></defs>
    <text fill="currentColor"><textPath href="#round" textLength="282">{studio.name.toUpperCase()} ✦ {studio.city[lang].toUpperCase()} ✦ </textPath></text>
    <image href="/monogram.svg" x="34" y="34" width="52" height="52"/>
  </svg>
}

export function Language() {
  const { t, lang, setLang } = useStudio()
  return <div className="language" role="group" aria-label={t.language}>
    <button lang="en" aria-label="EN — English" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
    <span aria-hidden="true">/</span>
    <button lang="sr-Latn" aria-label="SR — Srpski" aria-pressed={lang === 'sr'} onClick={() => setLang('sr')}>SR</button>
  </div>
}

export function Navigation({ footer = false }: { footer?: boolean }) {
  const { t, open } = useStudio()
  return <nav aria-label={footer ? t.footer : t.navigation}>
    {sections.map(id => <a key={id} href={'#' + id} onClick={() => open(null)}>{t.nav[id]}</a>)}
  </nav>
}

export function Reserve({ children, className = 'button', service, look, label }:
  { children?: ReactNode, className?: string, service?: Treatment, look?: Picture, label?: string }) {
  const { t, open } = useStudio()
  const content = children ?? <>{t.book}<Arrow /></>
  if (!studio.demo && studio.bookingProviderUrl?.startsWith('https://')) {
    return <a href={studio.bookingProviderUrl} className={className} aria-label={label}>{content}</a>
  }
  return <button className={className} aria-label={label} aria-haspopup="dialog"
    onClick={() => open({ kind: 'booking', service, look })}>{content}</button>
}

export function Heading({ parts }: { parts: string[] }) {
  return <h2>{parts[0]} <em>{parts[1]}</em></h2>
}

export function Arrows({ move }: { move: (delta: number) => void }) {
  const { t } = useStudio()
  return <div className="arrows">
    <button className="round" aria-label={t.prev} onClick={() => move(-1)}><Arrow direction="left" /></button>
    <button className="round" aria-label={t.next} onClick={() => move(1)}><Arrow direction="right" /></button>
  </div>
}

export function Modal({ kind, title, move, children }: {
  kind: Panel['kind'], title: string, move: (delta: number) => void, children: ReactNode
}) {
  const { t, open } = useStudio()
  const dialog = useRef<HTMLDialogElement>(null)
  const close = useRef<HTMLButtonElement>(null)

  useLayoutEffect(() => {
    const el = dialog.current!
    el.showModal()
    return () => el.close()
  }, [])

  useLayoutEffect(() => {
    close.current?.focus({ preventScroll: true })
    dialog.current?.scrollTo(0, 0)
  }, [kind])

  return <dialog ref={dialog} className={kind} aria-label={title}
    onCancel={e => { e.preventDefault(); open(null) }}
    onClick={e => { if (e.target === e.currentTarget) open(null) }}
    onKeyDown={e => {
      if (kind !== 'gallery') return
      if (e.key === 'ArrowLeft') move(-1)
      if (e.key === 'ArrowRight') move(1)
    }}>
    <div className="inside">
      <button ref={close} aria-label={t.close} className="round close" onClick={() => open(null)}>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.4"><path d="m5 5 14 14M5 19 19 5"/></svg>
      </button>
      {children}
    </div>
  </dialog>
}
