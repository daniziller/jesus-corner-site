import { useState, useEffect, useRef } from 'react'
import { ArrowLeft, Check, CheckCircle2, Play, Apple, Globe, HandHeart, BookOpen, GraduationCap, PenLine, Headphones } from 'lucide-react'
import { content } from './content'
import { home } from './homeContent'
import { privacyContent } from './privacyContent'
import { termsContent } from './termsContent'
import { deleteAccountContent } from './deleteAccountContent'
import { detectLanguageFromIp } from './langDetect'
import { submitContactMessage, submitWaitlistSignup } from './lib/supabaseClient'
import { useAppUrl, useLoginUrl, usePlayUrl, recordCampaignVisit } from './lib/campaign'

const LANG_KEY = 'jc_site_lang'

// Título da aba por rota+idioma. O HTML pré-renderizado (scripts/
// prerender.mjs) grava um título sempre em PT no <head> — de propósito,
// pra robô que não roda JS (WhatsApp/Twitter, buscador simples) ver algo
// coerente sem depender do idioma real do visitante. Depois que o React
// monta por cima, aqui é onde a aba passa a refletir o idioma de verdade
// (detecção por IP, toggle, ou ?lang= vindo do app). Chave '' = home,
// porque currentPath tira a barra final (window.location.pathname de "/"
// vira '').
const PAGE_TITLES = {
  '': { pt: "Jesus' Corner — App de leitura bíblica e oração guiada", en: "Jesus' Corner — Bible reading and guided prayer app" },
  '/instalar': { pt: "Instale no seu celular — Jesus' Corner", en: "Install on your phone — Jesus' Corner" },
  '/privacidade': { pt: "Política de Privacidade — Jesus' Corner", en: "Privacy Policy — Jesus' Corner" },
  '/termos': { pt: "Termos de Uso — Jesus' Corner", en: "Terms of Use — Jesus' Corner" },
  '/excluir-conta': { pt: "Excluir sua conta — Jesus' Corner", en: "Delete your account — Jesus' Corner" },
}

// O app (outro domínio, outro localStorage) linka pras páginas legais com
// ?lang=pt|en pra abrir no mesmo idioma da conta — sem isso não teria como
// o site saber em que idioma o app estava. Tratamos como escolha explícita,
// no mesmo nível do toggle manual (vence a detecção por IP, e persiste pro
// resto da navegação no site).
const queryLang = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('lang') : null
const isValidLang = (l) => l === 'pt' || l === 'en'

// initialPath: só usado pelo script de pré-renderização (scripts/prerender.mjs),
// que roda o mesmo componente várias vezes no mesmo processo Node — sem
// window disponível ali, precisa injetar a rota de fora em vez de ler de
// window.location. No navegador normal, o parâmetro nunca é passado e cai
// no window.location de sempre.
export default function App({ initialPath } = {}) {
  const currentPath = initialPath ?? (typeof window !== 'undefined' ? window.location.pathname.replace(/\/$/, '') : '')
  const isPrivacyPath = currentPath === '/privacidade'
  const isTermsPath = currentPath === '/termos'
  const isDeletePath = currentPath === '/excluir-conta'
  const isInstallPath = currentPath === '/instalar'

  const [lang, setLangState] = useState(() => {
    if (isValidLang(queryLang)) return queryLang
    if (typeof localStorage === 'undefined') return 'pt'
    return localStorage.getItem(LANG_KEY) ?? 'pt'
  })

  // Chegou por um link de anúncio (?c=VD01)? Soma a visita daquele código
  // (lib/campaign.js) — uma vez por aba, sem identificar ninguém.
  useEffect(() => { recordCampaignVisit() }, [])

  // Só detecta por IP se a pessoa nunca escolheu um idioma manualmente
  // aqui no site — uma escolha explícita (o toggle PT/EN, ou um ?lang= vindo
  // do app) sempre vence.
  useEffect(() => {
    if (isValidLang(queryLang)) {
      localStorage.setItem(LANG_KEY, queryLang)
      return
    }
    if (localStorage.getItem(LANG_KEY)) return
    detectLanguageFromIp().then(detected => {
      if (detected && !localStorage.getItem(LANG_KEY)) setLangState(detected)
    })
  }, [])

  // Escolha manual pelo toggle — grava a preferência, pra nunca mais ser
  // sobrescrita pela detecção por IP (inclusive em visitas futuras).
  function setLang(l) {
    localStorage.setItem(LANG_KEY, l)
    setLangState(l)
  }

  useEffect(() => {
    const entry = PAGE_TITLES[currentPath] ?? PAGE_TITLES['']
    document.title = entry[lang] ?? entry.pt
  }, [lang, currentPath])

  // Bug real (varredura geral, 2026-09-19): document.title já trocava com
  // o idioma (acima) mas document.documentElement.lang nunca era tocado —
  // ficava travado em "pt-BR" (o valor do HTML pré-renderizado) mesmo
  // depois de trocar pra EN. Leitor de tela pronunciava o texto em inglês
  // com regras de pronúncia do português.
  useEffect(() => {
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR'
  }, [lang])

  const t = content[lang]
  const h = home[lang]

  if (isPrivacyPath || isTermsPath || isDeletePath) {
    const legalContent = isPrivacyPath ? privacyContent : isTermsPath ? termsContent : deleteAccountContent
    return (
      <div className="page">
        <SiteHeader lang={lang} setLang={setLang} h={h} />
        <LegalPage lang={lang} content={legalContent} />
        <Footer h={h} />
      </div>
    )
  }

  if (isInstallPath) {
    return (
      <div className="page">
        <SiteHeader lang={lang} setLang={setLang} h={h} />
        <InstallGuide t={t} lang={lang} />
        <Footer h={h} />
      </div>
    )
  }

  // Ordem da página (layout "Um espaço para o essencial", 2026-12): abertura
  // → proposta → rotina (quatro abas) → recursos → comunidade → planos →
  // baixar/lista de espera → perguntas+contato → fechamento → rodapé.
  return <HomePage lang={lang} setLang={setLang} t={t} h={h} />
}

function LegalPage({ lang, content }) {
  const p = content[lang]
  return (
    <section className="legal">
      <div className="legal-inner">
        <a href="/" className="legal-back"><ArrowLeft size={16} /> {lang === 'en' ? 'Back to home' : 'Voltar pro início'}</a>
        <h1>{p.title}</h1>
        <p className="legal-updated">{p.updated}</p>
        <p className="legal-intro">{p.intro}</p>
        {p.sections.map((s, i) => (
          <div key={i} className="legal-section">
            <h2>{s.heading}</h2>
            <p>{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

// Tutorial de "adicionar à tela inicial" — pra quem clica no card "Web App"
// da seção de Download em vez de ir direto pro app, já que instalar um PWA
// não é um fluxo óbvio pra quem nunca fez isso. Mostra as duas plataformas
// sempre (sem detectar o aparelho), pra funcionar igual pra quem compartilha
// o link com alguém de outro sistema.
function InstallGuide({ t, lang }) {
  const appUrl = useAppUrl()
  return (
    <section className="legal">
      <div className="legal-inner">
        <a href="/" className="legal-back"><ArrowLeft size={16} /> {lang === 'en' ? 'Back to home' : 'Voltar pro início'}</a>
        <h1>{t.installTitle}</h1>
        <p className="legal-intro">{t.installSubtitle}</p>

        <div className="install-section">
          <h2>{t.installIosTitle}</h2>
          <ol className="install-steps">
            {t.installIosSteps.map((step, i) => <li key={i}>{step}</li>)}
          </ol>
        </div>

        <div className="install-section">
          <h2>{t.installAndroidTitle}</h2>
          <ol className="install-steps">
            {t.installAndroidSteps.map((step, i) => <li key={i}>{step}</li>)}
          </ol>
        </div>

        <a href={appUrl} target="_blank" rel="noreferrer" className="button button-dark install-cta">
          <span>{t.installCta}</span><span className="button-icon" aria-hidden="true">↗︎</span>
        </a>
      </div>
    </section>
  )
}

const INSTAGRAM_URL = 'https://www.instagram.com/jesuscorner.app/'
const CONTACT_EMAIL = 'info@jesuscorner.app'

// As seções entram na tela com um leve deslize (classe .reveal). Sem
// JavaScript, ou com "reduzir movimento" ligado, tudo fica visível desde o
// início: o CSS só esconde depois que o <body> ganha .js-ready.
function useScrollReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    document.body.classList.add('js-ready')
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('in-view'); observer.unobserve(entry.target) }
      })
    }, { threshold: 0.07, rootMargin: '0px 0px -20px 0px' })
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => { observer.disconnect(); document.body.classList.remove('js-ready') }
  }, [])
}

// A página chega pré-renderizada e o React remonta tudo por cima, então a
// rolagem nativa até a âncora (/#planos, /#contato…) às vezes se perde.
// Refaz a rolagem depois de montar e de novo quando as fontes terminam de
// carregar (elas mudam a altura dos títulos), a não ser que a pessoa já
// tenha começado a rolar por conta própria.
function useHashScroll() {
  useEffect(() => {
    let moved = false
    const stop = () => { moved = true }
    const events = ['wheel', 'touchstart', 'keydown']
    events.forEach(ev => window.addEventListener(ev, stop, { passive: true, once: true }))
    function go() {
      if (moved) return
      let id = ''
      try { id = decodeURIComponent(window.location.hash.slice(1)) } catch { return }
      const el = id && document.getElementById(id)
      if (el) el.scrollIntoView({ block: 'start', behavior: 'instant' })
    }
    const raf = requestAnimationFrame(go)
    document.fonts?.ready.then(go)
    return () => {
      moved = true
      cancelAnimationFrame(raf)
      events.forEach(ev => window.removeEventListener(ev, stop))
    }
  }, [])
}

function HomePage({ lang, setLang, t, h }) {
  useScrollReveal()
  useHashScroll()
  return (
    <div className="page">
      <a className="skip-link" href="#conteudo">{h.nav.skip}</a>
      <div className="page-grain" aria-hidden="true" />
      <SiteHeader lang={lang} setLang={setLang} h={h} />
      <main id="conteudo">
        <Hero h={h} />
        <Story h={h} />
        <Daily h={h} />
        <Features h={h} />
        <Belonging h={h} />
        <Pricing h={h} />
        <Download t={t} h={h} />
        <Faq t={t} h={h} />
        <Closing h={h} />
      </main>
      <Footer h={h} />
      <MobileStickyCta h={h} />
    </div>
  )
}

function Arrow() {
  return <span className="button-icon" aria-hidden="true">↗︎</span>
}

// Título em duas linhas: a segunda em itálico laranja. Cada linha pode vir
// como texto ou como lista (quando ela mesma quebra em duas).
function TwoLine({ first, second }) {
  const lines = Array.isArray(second) ? second : [second]
  return (
    <>
      <span>{first}</span><br />
      <em>{lines.map((line, i) => <span key={i}>{i > 0 && <br />}{line}</span>)}</em>
    </>
  )
}

function SiteHeader({ lang, setLang, h }) {
  const appUrl = useAppUrl()
  const loginUrl = useLoginUrl()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    let scheduled = false
    function update() { setScrolled(window.scrollY > 28); scheduled = false }
    function onScroll() { if (!scheduled) { scheduled = true; requestAnimationFrame(update) } }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Menu do celular: trava a rolagem do fundo enquanto aberto; fecha com Esc
  // e quando a janela volta ao tamanho de computador.
  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    if (!menuOpen) return
    function onKey(e) { if (e.key === 'Escape') setMenuOpen(false) }
    function onResize() { if (window.innerWidth > 980) setMenuOpen(false) }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize, { passive: true })
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
      document.body.classList.remove('menu-open')
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)
  const links = [
    ['/#proposta', h.nav.about],
    ['/#rotina', h.nav.how],
    ['/#recursos', h.nav.features],
    ['/#planos', h.nav.pricing],
  ]

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-wrap content-width">
        <a className="brand" href="/#inicio" aria-label={h.nav.home}>
          <img className="brand-logo" src="/logo-claro.png" alt="Jesus' Corner" width="1175" height="260" />
        </a>
        <nav className="desktop-nav" aria-label={h.nav.main}>
          {links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <div className="nav-actions">
          <div className="language-switch" role="group" aria-label={h.nav.language}>
            <button type="button" className={`lang-btn ${lang === 'pt' ? 'active' : ''}`} aria-pressed={lang === 'pt'} onClick={() => setLang('pt')}>PT</button>
            <button type="button" className={`lang-btn ${lang === 'en' ? 'active' : ''}`} aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
          </div>
          <a className="nav-login" href={loginUrl} target="_blank" rel="noopener noreferrer">{h.nav.login}</a>
          <a className="nav-cta" href={appUrl} target="_blank" rel="noopener noreferrer">
            <span>{h.nav.cta}</span><span className="cta-arrow" aria-hidden="true">↗︎</span>
          </a>
          <button
            type="button" className="menu-toggle" aria-controls="mobile-menu" aria-expanded={menuOpen}
            aria-label={menuOpen ? h.nav.closeMenu : h.nav.openMenu} onClick={() => setMenuOpen(v => !v)}
          >
            <span /><span />
          </button>
        </div>
      </div>
      <nav className="mobile-menu" id="mobile-menu" aria-label={h.nav.mobile} hidden={!menuOpen}>
        {links.map(([href, label]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
        <a className="mobile-menu-login" href={loginUrl} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>{h.nav.login}</a>
        <a href={appUrl} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>{h.nav.cta}</a>
      </nav>
    </header>
  )
}

function Hero({ h }) {
  const appUrl = useAppUrl()
  const playUrl = usePlayUrl()
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="hero-glow" aria-hidden="true" />
      <div className="content-width hero-grid">
        <div className="hero-copy">
          <h1 className="hero-title reveal" id="hero-title">
            <span>{h.hero.line1}</span><br /><span>{h.hero.line2}</span><em>{h.hero.em}</em>
          </h1>
          <p className="hero-description reveal">{h.hero.desc}</p>
          {/* "Crie a sua conta": dois convites em lista (sem falar de
              preço nem de teste) e, abaixo, as duas portas de entrada. A Google Play já tem o app;
              a App Store ainda está em revisão, então o selo da Apple abre
              o app pela web. Quando a Apple aprovar, vira link pra loja. */}
          <div className="hero-start reveal">
            <p className="hero-start-title">{h.hero.startLabel}</p>
            <ul className="hero-start-points">
              {h.hero.startPoints.map(t => (
                <li key={t}><Check size={13} strokeWidth={3} aria-hidden="true" /><span>{t}</span></li>
              ))}
            </ul>
            <div className="hero-stores">
              <a className="store-badge" href={playUrl} target="_blank" rel="noopener noreferrer">
                <Play size={19} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                <span><small>{h.hero.playTop}</small><strong>Google Play</strong></span>
              </a>
              {/* Celular: só dois selos; o da Apple abre o app pela web. */}
              <a className="store-badge store-badge-light is-mobile" href={appUrl} target="_blank" rel="noopener noreferrer">
                <Apple size={20} aria-hidden="true" />
                <span><small>{h.hero.appleTop}</small><strong>{h.hero.appleMain}</strong></span>
              </a>
              {/* Computador: App Store "em breve" (leva à lista de espera)
                  e um selo próprio pra usar pela web. */}
              <a className="store-badge store-badge-soon is-desktop" href="#baixar">
                <Apple size={20} aria-hidden="true" />
                <span><small>{h.hero.appleSoonTop}</small><strong>App Store</strong></span>
              </a>
              <a className="store-badge store-badge-light is-desktop" href={appUrl} target="_blank" rel="noopener noreferrer">
                <Globe size={20} aria-hidden="true" />
                <span><small>{h.hero.webTop}</small><strong>{h.hero.webMain}</strong></span>
              </a>
            </div>
          </div>
          <a className="button button-text hero-discover reveal" href="#rotina"><span>{h.cta.discover}</span><span aria-hidden="true">↗︎</span></a>
        </div>
        <div className="hero-visual" role="img" aria-label={h.hero.visualLabel}>
          <div className="hero-aura" aria-hidden="true" />
          <PhoneMock p={h.phone} tabs={h.daily.steps} />
          <span className="mock-label">{h.hero.mockLabel}</span>
        </div>
      </div>
    </section>
  )
}

// Celular desenhado em CSS (não é captura de tela): resume a tela "Hoje".
function PhoneMock({ p, tabs }) {
  return (
    <div className="phone-phone" aria-hidden="true">
      <div className="phone-screen">
        <div className="phone-status"><span>9:41</span><span className="status-bars"><i /><i /><i /><i /><b /></span></div>
        <div className="phone-greeting">
          <div><h2>{p.hello} <span>✺</span></h2><p>{p.date}</p></div>
          <div className="avatar"><img src="/marca-app.png" alt="" width="32" height="32" /></div>
        </div>
        <div className="phone-progress">
          <div className="phone-ring"><div className="phone-ring-inner"><strong>{p.percent}</strong><small>{p.bible}</small></div></div>
          <div className="phone-progress-desc"><span>{p.yourBible}</span><strong>{p.chapters}</strong><small>{p.progress}</small></div>
        </div>
        <div className="phone-mini-stats">
          <div><small>{p.weeks}</small><strong>18</strong><small>{p.target}</small></div>
          <div><small>{p.days}</small><strong>1 <span>{p.of}</span> 4</strong><small>{p.atPace}</small></div>
          <div><small>{p.books}</small><strong>1</strong><small>{p.complete}</small></div>
        </div>
        <div className="phone-plan">
          <div className="phone-plan-head"><div><small>{p.today}</small><h3>{p.chapter}</h3></div><span>•••</span></div>
          <div className="phone-task done"><i>✓</i><span>{tabs[0].tab}</span><small>10 min</small></div>
          <div className="phone-task"><i /><span>{tabs[1].tab}</span><small>15 min</small></div>
          <div className="phone-task"><i /><span>{tabs[3].tab}</span><small>5 min</small></div>
          <div className="phone-start">{p.continue} <span>→</span></div>
        </div>
        <div className="phone-below"><span>✧</span><div><small>{p.trail}</small><strong>{p.journey}</strong></div><span>→</span></div>
      </div>
    </div>
  )
}

function Story({ h }) {
  return (
    <section className="story" id="proposta" aria-labelledby="story-title">
      <div className="story-inner content-width">
        <h2 className="story-heading reveal" id="story-title">
          <span>{h.story.line1}</span><br /><em>{h.story.line2}</em>
        </h2>
        <div className="story-bottom reveal">
          <div className="story-passage"><span>{h.story.quote}</span><span>{h.story.ref}</span></div>
          <p>{h.story.desc}</p>
        </div>
      </div>
    </section>
  )
}

// As quatro etapas do dia em abas: clicar (ou usar as setas do teclado)
// troca o painel ao lado.
function Daily({ h }) {
  const [step, setStep] = useState(0)
  const tabRefs = useRef([])
  const panelRef = useRef(null)
  const steps = h.daily.steps
  const ids = ['tab-prayer', 'tab-reading', 'tab-study', 'tab-reflection']

  function select(index, focus) {
    setStep(index)
    if (focus) tabRefs.current[index]?.focus()
    const panel = panelRef.current
    if (panel?.animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      panel.animate([{ opacity: 0.65, transform: 'translateY(5px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 440, easing: 'cubic-bezier(.22,1,.36,1)' })
    }
  }

  function onKeyDown(event, i) {
    const last = steps.length - 1
    let next = null
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = i === last ? 0 : i + 1
    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = i === 0 ? last : i - 1
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = last
    if (next === null) return
    event.preventDefault()
    select(next, true)
  }

  const current = steps[step]
  // Um ícone por etapa, os mesmos do app (Oração, Leitura, Estudo,
  // Reflexão). São desenhos, não caracteres: o "✳" de antes virava um emoji
  // verde no celular.
  const StepIcon = STEP_ICONS[step] ?? STEP_ICONS[0]
  return (
    <section className="daily section-pad" id="rotina" aria-labelledby="daily-title">
      <div className="content-width">
        <div className="section-title-row reveal">
          <h2 className="display-title" id="daily-title"><TwoLine first={h.daily.title1} second={h.daily.title2} /></h2>
          <p>{h.daily.intro}</p>
        </div>
        <div className="steps-stage reveal">
          <div className="steps-nav" role="tablist" aria-label={h.daily.tablist}>
            {steps.map((s, i) => (
              <button
                key={ids[i]} id={ids[i]} type="button" role="tab" ref={el => { tabRefs.current[i] = el }}
                className={`step-tab ${i === step ? 'is-active' : ''}`} aria-controls="step-panel"
                aria-selected={i === step} tabIndex={i === step ? 0 : -1}
                onClick={() => select(i)} onKeyDown={e => onKeyDown(e, i)}
              >
                <span className="step-label">{s.tab}</span>
                <span className="step-chevron" aria-hidden="true">↗︎</span>
              </button>
            ))}
          </div>
          <div className="step-panel" id="step-panel" role="tabpanel" tabIndex={0} aria-labelledby={ids[step]} data-step={step} ref={panelRef}>
            <div className="step-panel-content">
              <h3>{current.title}<br /><em>{current.em}</em></h3>
              <p>{current.description}</p>
              <div className="step-panel-bottom">
                <div className="panel-dots" aria-hidden="true">{steps.map((_, i) => <i key={i} className={i === step ? 'active' : ''} />)}</div>
              </div>
            </div>
            <div className="step-visual-art" aria-hidden="true"><div className="step-sun" /></div>
            <span className="step-icon" aria-hidden="true" key={step}><StepIcon strokeWidth={1.4} /></span>
          </div>
        </div>
      </div>
    </section>
  )
}

const STEP_ICONS = [HandHeart, BookOpen, GraduationCap, PenLine]

function CardTitle({ lines }) {
  return <h3>{lines.map((line, i) => <span key={i}>{i > 0 && <br />}{line}</span>)}</h3>
}

function Features({ h }) {
  const f = h.features
  return (
    <section className="features section-pad" id="recursos" aria-labelledby="features-title">
      <div className="content-width">
        <div className="features-heading reveal">
          <h2 className="display-title" id="features-title"><TwoLine first={f.title1} second={f.title2} /></h2>
          <p>{f.intro}</p>
        </div>
        <div className="feature-grid">
          <article className="feature-card feature-card-large reveal">
            <div className="reading-illustration" aria-hidden="true">
              <div className="reading-top"><span>‹</span><span>{f.reading.book}</span><span>•••</span></div>
              <div className="reading-paper">
                <span className="reading-tag">{f.reading.tag}</span>
                <p>{f.reading.verse}</p>
                <div className="reading-lines"><i /><i /><i /><i /></div>
                <span className="reading-orange-line" />
              </div>
            </div>
            <div className="feature-card-copy"><CardTitle lines={f.reading.lines} /><p>{f.reading.desc}</p></div>
          </article>
          <article className="feature-card feature-card-sage reveal">
            <div className="audio-illustration" aria-hidden="true">
              <div className="audio-disc"><span><Headphones size={30} strokeWidth={1.6} /></span></div>
              <div className="audio-control"><span>◂◂</span><span className="audio-play"><Play size={11} fill="currentColor" strokeWidth={0} /></span><span>▸▸</span></div>
              <div className="audio-wave">{Array.from({ length: 15 }, (_, i) => <i key={i} />)}</div>
            </div>
            <div className="feature-card-copy"><CardTitle lines={f.audio.lines} /><p>{f.audio.desc}</p></div>
          </article>
          <article className="feature-card feature-card-peach reveal">
            <div className="growth-illustration" aria-hidden="true">
              <div className="growth-orbit three" />
              <span className="growth-center">12</span>
              <span className="growth-float growth-float-1">✦</span>
              <span className="growth-float growth-float-2">✦</span>
            </div>
            <div className="feature-card-copy"><CardTitle lines={f.growth.lines} /><p>{f.growth.desc}</p></div>
          </article>
        </div>
      </div>
    </section>
  )
}

function Belonging({ h }) {
  const appUrl = useAppUrl()
  const b = h.belonging
  const symbols = ['✦', '◉', '✧']
  return (
    <section className="belonging section-pad" id="comunidade" aria-labelledby="belonging-title">
      <div className="content-width belonging-grid">
        <div className="belonging-left reveal">
          <h2 className="display-title" id="belonging-title"><TwoLine first={b.title1} second={b.title2} /></h2>
          <p>{b.desc}</p>
          <a className="button button-light" href={appUrl} target="_blank" rel="noopener noreferrer"><span>{b.cta}</span><Arrow /></a>
        </div>
        <div className="community-art reveal" aria-hidden="true">
          <div className="community-ellipse c-e3" />
          <div className="community-core"><img src="/marca-branca.png" alt="" width="120" height="100" /></div>
          {b.pills.map((pill, i) => (
            <div key={i} className={`community-pill cp-${i + 1}`}><span>{symbols[i]}</span><span>{pill}</span></div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Pricing({ h }) {
  const appUrl = useAppUrl()
  const p = h.pricing
  return (
    <section className="pricing section-pad" id="planos" aria-labelledby="pricing-title">
      <div className="content-width">
        <div className="pricing-heading reveal">
          <h2 className="display-title" id="pricing-title"><TwoLine first={p.title1} second={p.title2} /></h2>
          <p>{p.intro}</p>
        </div>
        <div className="pricing-grid">
          <article className="price-card price-free reveal">
            <div className="price-main"><h3>{p.free.name}</h3><p><strong>{p.free.price}</strong><span>{p.free.term}</span></p></div>
            <ul className="price-list">{p.free.items.map((item, i) => <li key={i}>{item}</li>)}</ul>
            <a className="price-button price-button-free" href={appUrl} target="_blank" rel="noopener noreferrer"><span>{p.free.cta}</span><span aria-hidden="true">↗︎</span></a>
          </article>
          <article className="price-card price-premium reveal">
            <div className="price-card-top"><span className="premium-badge">{p.premium.badge}</span></div>
            <div className="price-main">
              <h3>{p.premium.name}<span className="price-name-symbol" aria-hidden="true">✦</span></h3>
              <p><strong>{p.premium.price}</strong><span>{p.premium.term}</span></p>
              <span className="yearly">{p.premium.yearly}</span>
            </div>
            <ul className="price-list">{p.premium.items.map((item, i) => <li key={i}>{item}</li>)}</ul>
            <a className="price-button price-button-premium" href={appUrl} target="_blank" rel="noopener noreferrer"><span>{h.cta.trial}</span><span aria-hidden="true">↗︎</span></a>
          </article>
        </div>
        <p className="pricing-disclaimer reveal">{p.note}</p>
      </div>
    </section>
  )
}

// Web e Google Play no cartão da esquerda (já disponíveis); o da direita é a
// lista de espera do iPhone, até a App Store aprovar.
function Download({ t, h }) {
  const playUrl = usePlayUrl()
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'sent' | 'error'

  async function handleWaitlist(e) {
    e.preventDefault()
    if (!email.trim() || status === 'sending') return
    setStatus('sending')
    try {
      await submitWaitlistSignup({ email: email.trim() })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const d = h.download
  return (
    <section className="download section-pad" id="baixar" aria-labelledby="download-title">
      <div className="content-width">
        <div className="section-title-row reveal">
          <h2 className="display-title" id="download-title"><TwoLine first={d.title1} second={d.title2} /></h2>
          <p>{d.intro}</p>
        </div>
        <div className="download-grid">
          <article className="download-card download-now reveal">
            <h3>{d.nowTitle}</h3>
            <p>{t.downloadBody}</p>
            <div className="download-actions">
              <a className="price-button price-button-premium" href={playUrl} target="_blank" rel="noopener noreferrer"><span>{t.downloadPlayCta}</span><span aria-hidden="true">↗︎</span></a>
              <a className="price-button" href="/instalar"><span>{t.downloadCta}</span><span aria-hidden="true">↗︎</span></a>
            </div>
          </article>
          <article className="download-card download-soon reveal">
            <h3>{d.soonTitle}</h3>
            <p>{t.waitlistText}</p>
            {status === 'sent' ? (
              <p className="form-success" role="status">{t.waitlistSuccess}</p>
            ) : (
              <form className="waitlist-form" onSubmit={handleWaitlist}>
                <input
                  type="email" required value={email} onChange={e => setEmail(e.target.value)}
                  placeholder={t.waitlistPlaceholder} aria-label={t.waitlistPlaceholder}
                />
                <button type="submit" disabled={status === 'sending'}>
                  {status === 'sending' ? t.waitlistSending : t.waitlistBtn}
                </button>
                {status === 'error' && <p className="form-error" role="alert">{t.waitlistError}</p>}
              </form>
            )}
          </article>
        </div>
      </div>
    </section>
  )
}

// Perguntas à direita; à esquerda, "Falar com a equipe" abre o formulário de
// contato. O endereço /#contato (usado como link de suporte nas lojas) já
// chega com o formulário aberto.
function Faq({ t, h }) {
  const [openIndex, setOpenIndex] = useState(null)
  const [contactOpen, setContactOpen] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  useEffect(() => {
    // O link de suporte das lojas aponta pra /#contato: já abre o formulário
    // (a rolagem até a âncora fica com o useHashScroll).
    function sync() { if (window.location.hash === '#contato') setContactOpen(true) }
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError(t.contactRequiredError)
      return
    }
    setSending(true)
    setError('')
    try {
      await submitContactMessage({ name: name.trim(), email: email.trim(), message: message.trim() })
      setSent(true)
      setMessage('')
    } catch (err) {
      // Mensagem fixa e no idioma da pessoa; o erro técnico fica só no console.
      console.error('Failed to submit contact message', err)
      setError(t.contactError)
    } finally {
      setSending(false)
    }
  }

  const f = h.faq
  return (
    <section className="faq-section section-pad" id="faq" aria-labelledby="faq-title">
      <span id="perguntas" aria-hidden="true" />
      <div className="content-width faq-layout">
        <div className="faq-aside reveal">
          <h2 className="display-title" id="faq-title"><TwoLine first={f.title1} second={f.title2} /></h2>
          <p>{f.intro}</p>
          <div id="contato" className="faq-contact-anchor">
            <button type="button" className="faq-contact" aria-expanded={contactOpen} aria-controls="contact-form" onClick={() => setContactOpen(v => !v)}>
              <span>{f.contact}</span><span aria-hidden="true">{contactOpen ? '×' : '↗︎'}</span>
            </button>
          </div>
          {contactOpen && (
            <div className="contact-card" id="contact-form">
              {sent ? (
                <div className="contact-success" role="status">
                  <CheckCircle2 size={30} aria-hidden="true" />
                  <h3>{t.contactSuccessTitle}</h3>
                  <p>{t.contactSuccessSub}</p>
                  <button type="button" className="price-button" onClick={() => setSent(false)}><span>{t.contactSendAnother}</span><span aria-hidden="true">↗︎</span></button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  <p className="contact-lead">{t.contactSubtitle}</p>
                  <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder={t.contactNamePlaceholder} aria-label={t.contactNameLabel} />
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder={t.contactEmailPlaceholder} aria-label={t.contactEmailLabel} />
                  <textarea rows={4} value={message} onChange={e => setMessage(e.target.value)} placeholder={t.contactMessagePlaceholder} aria-label={t.contactMessageLabel} />
                  {error && <p className="form-error" role="alert">{error}</p>}
                  <button type="submit" className="price-button price-button-premium" disabled={sending}>
                    <span>{sending ? t.contactSending : t.contactSubmitBtn}</span><span aria-hidden="true">↗︎</span>
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
        <div className="faq-list reveal">
          {f.items.map((item, i) => (
            <details key={i} className="faq-item" open={openIndex === i}>
              {/* Uma aberta por vez: o clique é tratado aqui em vez de deixar
                  o <details> abrir sozinho. */}
              <summary onClick={e => { e.preventDefault(); setOpenIndex(openIndex === i ? null : i) }}>
                <span>{item.q}</span><span className="faq-plus" aria-hidden="true" />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function Closing({ h }) {
  const appUrl = useAppUrl()
  const c = h.closing
  return (
    <section className="closing" aria-labelledby="closing-title">
      <div className="closing-content content-width reveal">
        <h2 id="closing-title"><span>{c.title1}</span><br /><em>{c.title2}</em></h2>
        <p>{c.desc}</p>
        <a className="button button-cream" href={appUrl} target="_blank" rel="noopener noreferrer"><span>{c.cta}</span><Arrow /></a>
        <div className="closing-availability"><span className="availability-dot" aria-hidden="true" /><span>{c.available}</span></div>
      </div>
    </section>
  )
}

function Footer({ h }) {
  const appUrl = useAppUrl()
  const playUrl = usePlayUrl()
  const f = h.footer
  return (
    <footer className="site-footer">
      <div className="content-width">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="brand brand-footer" href="/#inicio" aria-label={h.nav.home}>
              <img className="brand-logo" src="/logo-escuro.png" alt="Jesus' Corner" width="1175" height="260" />
            </a>
          </div>
          <div className="footer-links">
            <div>
              <span>{f.explore}</span>
              <a href="/#rotina">{h.nav.how}</a>
              <a href="/#recursos">{h.nav.features}</a>
              <a href="/#planos">{h.nav.pricing}</a>
              <a href="/#faq">{f.faq}</a>
            </div>
            <div>
              <span>{f.find}</span>
              <a href={playUrl} target="_blank" rel="noopener noreferrer">Google Play ↗︎</a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram ↗︎</a>
              <a href={`mailto:${CONTACT_EMAIL}`}>{f.email} ↗︎</a>
              <a href={appUrl} target="_blank" rel="noopener noreferrer">{f.web} ↗︎</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          {/* Ano sempre calculado na hora. */}
          <span>© {new Date().getFullYear()} Jesus' Corner. {f.rights}</span>
          <div>
            <a href="/privacidade">{f.privacy}</a>
            <a href="/termos">{f.terms}</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

// Só no celular: botão fixo no rodapé da tela, que aparece depois da
// abertura e some perto do fim (onde já existe o botão do fechamento).
function MobileStickyCta({ h }) {
  const appUrl = useAppUrl()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let scheduled = false
    function update() {
      const y = window.scrollY
      setVisible(y > 590 && y < document.documentElement.scrollHeight - window.innerHeight - 650)
      scheduled = false
    }
    function onScroll() { if (!scheduled) { scheduled = true; requestAnimationFrame(update) } }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a className={`mobile-sticky-cta ${visible ? 'visible' : ''}`} href={appUrl} target="_blank" rel="noopener noreferrer" tabIndex={visible ? 0 : -1}>
      <span>{h.cta.trial}</span><span aria-hidden="true">↗︎</span>
    </a>
  )
}
