import { useState, useEffect, useRef, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { copy, formatPrice, gallery, groups, pictures, slides, studio, treatments, type Lang, type Picture, type Treatment } from './content'
import { Arrow, Arrows, Brand, Context, Heading, Image, Language, Modal, Navigation, Reserve, Stamp, number, useStudio, type Panel } from './ui'
import './style.css'

function Header() {
  const { t, open } = useStudio()
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const compact = () => ref.current?.classList.toggle('compact', window.scrollY > 48)
    compact()
    window.addEventListener('scroll', compact, { passive: true })
    return () => window.removeEventListener('scroll', compact)
  }, [])
  return <>
    <a href="#main" className="skip">{t.skip}</a>
    <header ref={ref}>
      <Brand />
      <Navigation />
      <div className="actions">
        <Language />
        <Reserve className="button small">{t.reserve}<Arrow /></Reserve>
        <button className="toggle" aria-label={t.menu} aria-haspopup="dialog" onClick={() => open({ kind: 'menu' })}>
          <svg width="25" height="24" aria-hidden="true" stroke="currentColor" strokeWidth="1.5"><path d="M0 8h25M0 16h25"/></svg>
        </button>
      </div>
    </header>
  </>
}

function Hero() {
  const { lang, t } = useStudio()
  const [index, setIndex] = useState(0)
  return <section className="hero" aria-labelledby="headline">
    <div className="lead">
      <p className="label">{t.nail} <span>·</span> {studio.city[lang]}, {studio.country[lang]}</p>
      <h1 id="headline">{t.title[0]} <em>{t.title[1]}</em></h1>
      <p className="subline">{t.subline}</p>
      <div className="links">
        <Reserve />
        <a href="#story" className="line">{t.discover}<Arrow direction="down"/></a>
      </div>
    </div>
    <div className="hero-visual">
      <Image key={index} name={slides[index]} priority />
      <Stamp />
      <div className="slide-bar">
        <div className="count" aria-live="polite" aria-atomic="true">
          {number(index + 1)} <span className="track"><i style={{width: (index + 1) * 100 / slides.length + '%'}} /></span>
          {number(slides.length)} <span className="sr-only">{pictures[slides[index]].title[lang]}</span>
        </div>
        <Arrows move={delta => setIndex(i => (i + delta + slides.length) % slides.length)} />
      </div>
    </div>
  </section>
}

function Story() {
  const { t, lang } = useStudio()
  return <>
    <section id="story" className="story wrap space">
      <div>
        <p className="label">{t.nav.story}</p>
        <Heading parts={t.story}/>
      </div>
      <div className="prose">{t.storyText.map(line => <p key={line}>{line}</p>)}</div>
      <Image name="ritual-detail"/>
    </section>
    <section className="interior dark">
      <Image name="studio"/>
      <div>
        <p className="label">{t.studio}</p>
        <Heading parts={t.studioTitle} />
        <p>{t.studioText}</p>
        <a className="line" href="#services">{t.seeServices}<Arrow direction="down"/></a>
        <p className="caption">{t.concept} / {studio.city[lang]}</p>
      </div>
    </section>
  </>
}

function Details({ service }: { service: Treatment }) {
  const { lang } = useStudio()
  return <>
    <span className="service-name">{service.name[lang]}</span>
    <span className="minutes">{service.minutes} min</span>
    <span className="price">{formatPrice(service.price, lang)}</span>
  </>
}

function Services() {
  const { t, lang } = useStudio()
  return <section id="services" className="services wrap space">
    <div>
      <p className="label">{t.nav.services}</p>
      <Heading parts={t.services}/>
      <p>{t.servicesText}</p>
      {studio.samplePrices && <p className="caption">{t.sample}</p>}
    </div>
    <div className="menu-list">{groups.map((group, i) => <div key={i}>
      <h3 className="caption">{group[lang]}{i === 2 && ' / ' + t.add}</h3>
      {treatments.filter(s => s.group === i).map(s =>
        <Reserve key={s.name.en} className="service" service={s}>
          <Details service={s} /><Arrow/><span className="sr-only">{t.reserve}</span>
        </Reserve>)}
    </div>)}</div>
  </section>
}

function People() {
  const { t } = useStudio()
  return <>
    <section id="ritual" className="ritual space">
      <div className="wrap">
        <p className="label">{t.nav.ritual}</p>
        <Heading parts={t.ritualTitle}/>
        <Image name="craft"/>
        <ol>{t.steps.map(([title, body], i) => <li key={i}>
          <span aria-hidden="true">{number(i+1)}</span>
          <div><h3>{title}</h3><p>{body}</p></div>
        </li>)}</ol>
      </div>
    </section>
    <section className="founder wrap space">
      <Image name="founder"/>
      <div className="prose">
        <p className="label">{t.founder}</p>
        <Heading parts={t.founderTitle}/>
        {t.bio.map(line => <p key={line}>{line}</p>)}
        <p className="disclaimer">{t.fictional}</p>
      </div>
    </section>
  </>
}

function Lookbook() {
  const { t, open, lang } = useStudio()
  return <>
    <section id="lookbook" className="lookbook wrap space">
      <p className="label">{t.collection}</p>
      <div className="collection-heading">
        <Heading parts={t.gallery}/>
        {studio.demo && <p>{t.galleryNote}</p>}
      </div>
      <div className="collection">
        {gallery.map((name, index) => <figure key={name}>
          <button aria-label={t.open + ' — ' + pictures[name].title[lang]} aria-haspopup="dialog"
            onClick={() => open({ kind: 'gallery', index })}>
            <Image name={name}/><span className="expand" aria-hidden="true">+</span>
          </button>
          <figcaption><span>{number(index + 1)}</span>{pictures[name].title[lang]}</figcaption>
          {index === 0 && <Reserve className="line" look={name}>{t.explore}<Arrow/></Reserve>}
        </figure>)}
      </div>
    </section>
    <section className="invitation dark space">
      <p className="label">{t.invitation}</p>
      <Heading parts={t.invite}/>
      <p>{t.inviteText}</p>
      <Reserve/>
      {studio.demo && <p className="caption">{t.demo}</p>}
    </section>
  </>
}

function Visit() {
  const { t, lang } = useStudio()
  return <>
    <section className="faq wrap space">
      <div><p className="label">{t.faqLabel}</p><Heading parts={t.notes}/></div>
      <div>{t.faq.map(([q, a], i) => <details key={i}>
        <summary>{q}</summary><p>{a}</p>
      </details>)}</div>
    </section>
    <section id="visit" className="visit space">
      <div className="wrap">
        <div>
          <p className="label">{t.visit}</p>
          <h2>{studio.city[lang]}<em>.</em></h2>
          <h3 className="caption">{studio.sampleVisit ? t.sampleHours : t.hours}</h3>
          <dl>{studio.hours.map(({ days, time }) => <div key={days.en}>
            <dt>{days[lang]}</dt><dd>{typeof time === 'string' ? time : time[lang]}</dd>
          </div>)}</dl>
        </div>
        <div className="map">
          <div>
            {studio.sampleVisit && <p className="caption">{t.example}</p>}
            <h3>{studio.place[lang]}</h3>
            {studio.sampleVisit && <p>{t.exampleText}</p>}
            <a className="line" href={studio.mapUrl} target="_blank" rel="noopener noreferrer">{t.map}<Arrow/></a>
          </div>
        </div>
      </div>
    </section>
  </>
}

function Footer() {
  const { t } = useStudio()
  return <footer className="wrap">
      <div><Brand/><Navigation footer/><Reserve /></div>
      <div><Language/>{studio.demo && <p>{t.noBooking}</p>}
        <a className="round" href="#top" aria-label={t.back}><Arrow direction="up"/></a>
      </div>
    </footer>
}

function Booking({ service, look }: { service?: Treatment, look?: Picture }) {
  const { lang, t, open } = useStudio()
  return <>
    <p className="label">{t.demo}</p>
    <h2>{t.preview}</h2>
    <div className="choice">
      <Image name={look ?? 'signature-look'} priority/>
      <div>{look ? <span className="service-name">{pictures[look].title[lang]}</span> : <Details service={service ?? treatments[0]}/>}</div>
    </div>
    <p>{t.demoText}</p>
    <button className="button" onClick={() => open(null)}><Arrow direction="left"/>{t.return}</button>
  </>
}

function Overlay({ panel }: { panel: Panel }) {
  const { lang, t, open } = useStudio()
  const index = panel.kind === 'gallery' ? panel.index : 0
  const look = gallery[index]
  const move = (delta: number) => open({ kind: 'gallery', index: (index + delta + gallery.length) % gallery.length })
  const titles = { menu: t.menu, gallery: t.galleryLabel, booking: t.preview }
  return <Modal kind={panel.kind} title={titles[panel.kind]} move={move}>
    {panel.kind === 'menu' ? <><Brand/><Navigation/><Language/><Reserve/></>
      : panel.kind === 'booking' ? <Booking {...panel} /> : <>
        <Image name={look} priority/>
        <div className="gallery-controls">
          <div aria-live="polite"><span>{number(index+1)} / {number(gallery.length)}</span><h2>{pictures[look].title[lang]}</h2></div>
          <Arrows move={move}/>
          <Reserve look={look}>{t.galleryBook}<Arrow/></Reserve>
        </div>
      </>}
  </Modal>
}

function getLang(): Lang {
  try { return localStorage.getItem('solene-language') === 'sr' ? 'sr' : 'en' }
  catch { return 'en' }
}

function App() {
  const [lang, setLang] = useState(getLang)
  const [panel, open] = useState<Panel | null>(null)
  useEffect(() => {
    document.documentElement.lang = lang === 'sr' ? 'sr-Latn' : 'en'
    document.title = [studio.name, copy[lang].nail, studio.city[lang]].join(' — ')
    document.querySelectorAll<HTMLMetaElement>('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]')
      .forEach(meta => { meta.content = studio.description[lang] })
    document.querySelectorAll<HTMLMetaElement>('meta[property="og:title"], meta[name="twitter:title"]')
      .forEach(meta => { meta.content = document.title })
    try { localStorage.setItem('solene-language', lang) } catch { /* Storage is optional. */ }
  }, [lang])

  return <Context.Provider value={{ lang, setLang, open }}>
    <div id="top"/>
    <Header/>
    <main id="main" tabIndex={-1}>
      <Hero/><Story/><Services/><People/><Lookbook/><Visit/>
    </main>
    <Footer/>
    {panel && <Overlay panel={panel}/>}
  </Context.Provider>
}

createRoot(document.getElementById('root')!).render(<StrictMode><App/></StrictMode>)
