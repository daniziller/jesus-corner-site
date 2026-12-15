import { useState, useEffect } from 'react'
import {
  ArrowRight, ArrowLeft, CheckCircle2, Menu, X,
} from 'lucide-react'
import { content } from './content'
import { privacyContent } from './privacyContent'
import { termsContent } from './termsContent'
import { deleteAccountContent } from './deleteAccountContent'
import { detectLanguageFromIp } from './langDetect'
import { submitContactMessage, submitWaitlistSignup } from './lib/supabaseClient'
import { useAppUrl, recordCampaignVisit } from './lib/campaign'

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

  if (isPrivacyPath || isTermsPath || isDeletePath) {
    const legalContent = isPrivacyPath ? privacyContent : isTermsPath ? termsContent : deleteAccountContent
    return (
      <div className="page">
        <Nav lang={lang} setLang={setLang} t={t} />
        <LegalPage lang={lang} content={legalContent} />
        <Footer t={t} />
      </div>
    )
  }

  if (isInstallPath) {
    return (
      <div className="page">
        <Nav lang={lang} setLang={setLang} t={t} />
        <InstallGuide t={t} lang={lang} />
        <Footer t={t} />
      </div>
    )
  }

  // Ordem da página: Hero → Por que o Jesus' Corner (subiu pra logo abaixo do
  // primeiro print, pedido dela em 2026-12-09) → Como funciona → Métricas
  // de leitura → Direto do app → Assistente de leitura → Recursos → Planos
  // → Baixe onde quiser/Lista de espera → Perguntas+Contato → CTA final →
  // Footer.
  return (
    <div className="page">
      <Nav lang={lang} setLang={setLang} t={t} />
      <Hero t={t} lang={lang} />
      <Why t={t} />
      <HowItWorks t={t} />
      <Metrics t={t} />
      <Showcase t={t} />
      <ReadingAssistant t={t} />
      <Features t={t} />
      <Pricing t={t} />
      <Download t={t} />
      <FaqAndContact t={t} />
      <CtaFinal t={t} />
      <Footer t={t} />
    </div>
  )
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

        <a href={appUrl} target="_blank" rel="noreferrer" className="btn btn-primary btn-lg install-cta">
          {t.installCta}
        </a>
      </div>
    </section>
  )
}

// Marca (README, seção "Marca") — quadrado 34px com duas "páginas" e a
// lombada, desenhada em CSS (mesmas formas/gap do BrandMark do app; aqui
// recriada do zero, é outro repo). size=default 34px (header); Footer usa
// uma versão pequena na sua própria etapa.
function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <span className="brand-mark-page left" />
      <span className="brand-mark-spine" />
      <span className="brand-mark-page right" />
    </span>
  )
}

function Nav({ lang, setLang, t }) {
  const appUrl = useAppUrl()
  const [menuOpen, setMenuOpen] = useState(false)

  // Fecha o menu ao trocar de idioma ou ao navegar por um link — sem isso
  // ficaria aberto cobrindo a seção que a pessoa acabou de escolher.
  function closeMenu() { setMenuOpen(false) }

  return (
    <header className="nav">
      <div className="nav-inner">
        <a href="/#top" className="brand">
          <BrandMark />
          <span className="brand-name">Jesus' <span style={{ color: 'var(--or)' }}>Corner</span></span>
        </a>
        <nav className="nav-links">
          <a href="/#como">{t.navHow}</a>
          <a href="/#metricas">{t.navMetrics}</a>
          <a href="/#recursos">{t.navFeatures}</a>
          <a href="/#planos">{t.navPricing}</a>
          <a href="/#perguntas">{t.navFaq}</a>
        </nav>
        <div className="nav-actions">
          {/* Alterna idioma — mostra as duas opções lado a lado (em vez de só
              a atual) pra deixar claro que dá pra trocar, não é só um rótulo. */}
          <div className="lang-toggle" role="group" aria-label="Idioma / Language">
            <button
              className={`lang-option ${lang === 'pt' ? 'active' : ''}`}
              onClick={() => setLang('pt')}
              aria-pressed={lang === 'pt'}
            >
              PT
            </button>
            <button
              className={`lang-option ${lang === 'en' ? 'active' : ''}`}
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
          </div>
          <a href={appUrl} target="_blank" rel="noreferrer" className="nav-cta">
            {t.navCta}
          </a>
          {/* Só aparece em telas ≤860px (ver CSS) — abaixo desse ponto
              .nav-links vira display:none, então esse é o único jeito de
              chegar nas seções sem rolar a página inteira. */}
          <button
            className="nav-hamburger"
            onClick={() => setMenuOpen(v => !v)}
            aria-label={menuOpen ? t.navCloseMenu : t.navOpenMenu}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="nav-mobile-menu">
          <a href="/#como" onClick={closeMenu}>{t.navHow}</a>
          <a href="/#metricas" onClick={closeMenu}>{t.navMetrics}</a>
          <a href="/#recursos" onClick={closeMenu}>{t.navFeatures}</a>
          <a href="/#planos" onClick={closeMenu}>{t.navPricing}</a>
          <a href="/#perguntas" onClick={closeMenu}>{t.navFaq}</a>
        </nav>
      )}
    </header>
  )
}

function Hero({ t, lang }) {
  return (
    <section id="top" className="hero">
      <div className="hero-text">
        <span className="hero-eyebrow"><span className="hero-eyebrow-dot" />{t.heroBadge}</span>
        <h1>{t.heroTitle}</h1>
        <p className="hero-sub">{t.heroSubtitle}</p>
        <div className="hero-ctas">
          <a href="/#planos" className="btn btn-primary hero-btn">{t.heroCtaPrimary}</a>
          <a href="/#como" className="btn btn-ghost hero-btn">{t.heroCtaSecondary}</a>
        </div>
        <p className="hero-note">{t.heroNote}</p>
      </div>
      <div className="hero-visual">
        {/* Tela de Leitura, não a Home — é o que a pessoa vai de fato fazer
            no app, em vez de uma tela de resumo. */}
        <Phone src={t.heroImage} alt={t.mockSessionLabel} />
      </div>
    </section>
  )
}

// Moldura reta (sem inclinação 3D nem brilho ao redor — ver index.css).
// small = tamanho do Showcase (250px); sem small = tamanho do Hero (274px).
function Phone({ src, alt, small }) {
  return (
    <div className={`phone ${small ? 'phone-sm' : ''}`}>
      <div className="phone-viewport">
        <img src={`/${src}`} alt={alt} className="phone-screenshot" />
      </div>
    </div>
  )
}

// Seção "Como funciona" (nova, redesign 1h) — os até quatro passos do dia (Oração
// → Leitura → Estudo → Reflexão) são a ideia central do app e não apareciam em
// lugar nenhum do site.
function HowItWorks({ t }) {
  return (
    <section id="como" className="how-it-works">
      <span className="how-eyebrow">{t.howEyebrow}</span>
      <h2>{t.howTitle}</h2>
      <p className="how-subtitle">{t.howSubtitle}</p>
      <div className="how-steps">
        {t.howSteps.map((step, i) => (
          <div className="how-step" key={i}>
            <div className="how-step-head">
              <span className="how-step-number">{i + 1}</span>
              <span className="how-step-time">{step.time}</span>
            </div>
            <h3>{step.title}</h3>
            <p>{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

// Propósito + origem do nome, fundidos num parágrafo só em primeira pessoa
// (redesign 1h) — antes eram duas seções separadas (Purpose/AboutName),
// cada uma com seu próprio botão laranja repetido.
function Why({ t }) {
  return (
    <section className="why">
      <div className="why-text">
        <span className="why-eyebrow">{t.whyEyebrow}</span>
        <h2>{t.whyTitle}</h2>
        <p className="why-body">{t.whyBody}</p>
      </div>
      <div className="why-verse">
        <blockquote>"{t.whyVerseText}"</blockquote>
        <span className="why-verse-ref">{t.whyVerseRef}</span>
      </div>
    </section>
  )
}

function Showcase({ t }) {
  return (
    <section className="showcase">
      <span className="showcase-eyebrow">{t.showcaseEyebrow}</span>
      {t.showcase.map((item, i) => {
        // Pares ímpares invertem — imagem à esquerda no desktop, via
        // `order` (ver index.css). No mobile (grid em 1 coluna) resetam pra
        // ordem normal do DOM: texto sempre primeiro (README, "Interações e
        // comportamento").
        const reversed = i % 2 === 1
        const hasTrailing = Boolean(item.bullets || item.link)
        return (
          <div key={i} className="showcase-row">
            <div className={`showcase-text ${reversed ? 'showcase-text-last' : ''}`}>
              <h3>{item.title}</h3>
              {item.body.map((p, j) => {
                const isLast = j === item.body.length - 1
                return <p key={j} style={{ marginBottom: isLast ? (hasTrailing ? 20 : 0) : 14 }}>{p}</p>
              })}
              {item.bullets && (
                <div className="showcase-bullets">
                  {item.bullets.map((b, j) => (
                    <div key={j} className="showcase-bullet"><span className="showcase-bullet-dot" />{b}</div>
                  ))}
                </div>
              )}
              {item.link && (
                <a href={`/#${item.link}`} className="showcase-link">{t.showcaseLinkText} <ArrowRight size={15} /></a>
              )}
            </div>
            <div className={`showcase-visual ${reversed ? 'showcase-visual-first' : ''}`}>
              <Phone src={item.image} alt={item.alt} small />
            </div>
          </div>
        )
      })}
    </section>
  )
}

// Métricas de leitura (dezembro de 2026) — a seção de mais peso depois
// de "Como funciona": blocos brancos com os números escritos do jeito do
// Manual de Branding (só a barra de capítulos leva laranja), o print da
// tela Minhas métricas ao lado e as regras que fazem o número só subir.
// Sem bloco escuro aqui — o único da página continua sendo o Assistente.
function Metrics({ t }) {
  return (
    <section id="metricas" className="metrics">
      <span className="metrics-eyebrow">{t.metricsEyebrow}</span>
      <h2>{t.metricsTitle}</h2>
      <p className="metrics-sub">{t.metricsSubtitle}</p>
      <div className="metrics-layout">
        <div className="metrics-tiles">
          {t.metricsTiles.map((tile, i) => (
            <div key={i} className={`metrics-tile ${tile.wide ? 'metrics-tile-wide' : ''} ${tile.premium ? 'metrics-tile-premium' : ''}`}>
              {tile.premium && <span className="metrics-tile-tag">{t.metricsPremiumTag}</span>}
              <p className="metrics-tile-value">
                {tile.value} <span className="metrics-tile-unit">{tile.unit}</span>
              </p>
              {tile.progress != null && (
                <div className="metrics-bar" aria-hidden="true">
                  <span style={{ width: `${Math.max(tile.progress, 2)}%` }} />
                </div>
              )}
              <p className="metrics-tile-detail">{tile.detail}</p>
            </div>
          ))}
        </div>
        <div className="metrics-visual">
          <Phone src={t.metricsImage} alt={t.metricsImageAlt} small />
        </div>
      </div>
      <div className="metrics-rules">
        {t.metricsRules.map((r, i) => (
          <div key={i} className="metrics-rule">
            <h3>{r.title}</h3>
            <p>{r.desc}</p>
          </div>
        ))}
      </div>
      <p className="metrics-note">{t.metricsNote}</p>
    </section>
  )
}

// Etapa 5 (Bento) — "Assistente de leitura", seção nova: único bloco
// escuro full-width da página inteira (fora do header/footer).
function ReadingAssistant({ t }) {
  return (
    <section className="assistant">
      <div className="assistant-block">
        <div className="assistant-head">
          <span className="assistant-mark" aria-hidden="true" />
          <span className="assistant-eyebrow">{t.assistantEyebrow}</span>
        </div>
        <h3>{t.assistantTitle}</h3>
        <p>{t.assistantBody}</p>
        <div className="assistant-chips">
          {t.assistantChips.map((chip, i) => (
            <span key={i} className={`assistant-chip ${i === 0 ? 'assistant-chip-accent' : ''}`}>{chip}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

function Features({ t }) {
  return (
    <section id="recursos" className="features">
      <span className="features-eyebrow">{t.navFeatures}</span>
      <h2>{t.featuresTitle}</h2>
      <p className="features-sub">{t.featuresSubtitle}</p>
      <div className="features-grid">
        {t.features.map((f, i) => (
          <div key={i} className="feature-item">
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Pricing({ t }) {
  const appUrl = useAppUrl()
  return (
    <section id="planos" className="pricing">
      <span className="pricing-eyebrow">{t.navPricing}</span>
      <h2>{t.pricingTitle}</h2>
      <p className="pricing-sub">{t.pricingSubtitle}</p>
      <div className="pricing-grid">
        {t.pricingTiers.map((tier, i) => (
          <div key={i} className={`pricing-card ${tier.popular ? 'pricing-card-dark' : ''}`}>
            {tier.popular ? (
              <div className="pricing-card-head">
                <span className="pricing-mark" aria-hidden="true" />
                <span className="pricing-name">{tier.name} · {t.pricingPopularTag}</span>
              </div>
            ) : (
              <span className="pricing-name">{tier.name}</span>
            )}
            {tier.trial && <span className="pricing-trial">{tier.trial}</span>}
            <p className="pricing-price">
              {tier.price}
              {tier.per && <span className="pricing-price-unit">{tier.per}</span>}
            </p>
            <p className="pricing-tagline">{tier.tagline}</p>
            <div className="pricing-items">
              {tier.items.map((item, j) => <p key={j}>{item}</p>)}
            </div>
            <a href={appUrl} target="_blank" rel="noreferrer" className={`pricing-cta ${tier.popular ? 'pricing-cta-accent' : ''}`}>{tier.cta}</a>
          </div>
        ))}
      </div>
      <p className="pricing-note">{t.pricingNote}</p>
    </section>
  )
}

// Web e Google Play na coluna da esquerda (já disponíveis); a lista de
// espera da direita fica só para o iPhone, até a App Store aprovar.
const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.jesuscorner.app'

function Download({ t }) {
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

  return (
    <section className="download">
      <div className="download-col">
        <span className="download-eyebrow">{t.downloadEyebrow}</span>
        <h2>{t.downloadHeading}</h2>
        <p>{t.downloadBody}</p>
        <div className="download-ctas">
          <a href={PLAY_URL} target="_blank" rel="noreferrer" className="download-cta">{t.downloadPlayCta}</a>
          <a href="/instalar" className="download-cta download-cta-secondary">{t.downloadCta}</a>
        </div>
      </div>
      <div className="download-col">
        <span className="download-eyebrow">{t.waitlistEyebrow}</span>
        <p>{t.waitlistText}</p>
        {status === 'sent' ? (
          <p className="waitlist-success">{t.waitlistSuccess}</p>
        ) : (
          <form onSubmit={handleWaitlist}>
            <div className="waitlist-field">
              <input
                type="email" required value={email} onChange={e => setEmail(e.target.value)}
                placeholder={t.waitlistPlaceholder} aria-label={t.waitlistPlaceholder}
              />
              <button type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? t.waitlistSending : t.waitlistBtn}
              </button>
            </div>
            {status === 'error' && <p className="contact-error">{t.waitlistError}</p>}
          </form>
        )}
      </div>
    </section>
  )
}

// Fundidos (redesign 1h) — perguntas frequentes e o formulário de contato
// eram duas seções separadas, cada uma com seu próprio título grande.
function FaqAndContact({ t }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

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
      // Bug real (varredura geral, 2026-09-19): mostrava err.message cru —
      // se as variáveis do Supabase não estivessem configuradas, era
      // literalmente a string em inglês "Supabase not configured" mesmo
      // pra quem estava em português; numa violação de RLS ou falha de
      // rede, um erro técnico do Postgrest/JS, nunca localizado. O
      // formulário de lista de espera ao lado (handleWaitlist) já seguia
      // o padrão certo — mensagem amigável fixa, sem vazar o erro cru.
      console.error('Failed to submit contact message', err)
      setError(t.contactError)
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="perguntas" className="faq-contact">
      <div className="faq-col">
        <span className="faq-eyebrow">{t.faqTitle}</span>
        <div className="faq-list">
          {t.faq.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>

      <div id="contato" className="contact-card">
        <span className="contact-eyebrow">{t.navContact}</span>
        <h2>{t.contactTitle}</h2>
        <p>{t.contactSubtitle}</p>
        {sent ? (
          <div className="contact-success">
            <CheckCircle2 size={38} color="var(--gr)" />
            <h3>{t.contactSuccessTitle}</h3>
            <p>{t.contactSuccessSub}</p>
            <button className="btn btn-ghost btn-sm" onClick={() => setSent(false)}>{t.contactSendAnother}</button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder={t.contactNamePlaceholder} aria-label={t.contactNameLabel} />
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder={t.contactEmailPlaceholder} aria-label={t.contactEmailLabel} />
            <textarea rows={4} value={message} onChange={e => setMessage(e.target.value)} placeholder={t.contactMessagePlaceholder} aria-label={t.contactMessageLabel} />
            {error && <p className="contact-error">{error}</p>}
            <button type="submit" className="contact-submit" disabled={sending}>
              {sending ? t.contactSending : t.contactSubmitBtn}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}

// CTA final (Etapa 11, Bento) — título + nota em linha com o botão, sem
// bloco. Fecha a página antes do rodapé; substitui a barra fixa
// (StickyCtaBar) que existia antes — não está na estrutura do README nem
// no .dc.html, e com um CTA de fechamento de verdade ela vira peso
// repetido em vez de ajuda.
function CtaFinal({ t }) {
  const appUrl = useAppUrl()
  return (
    <section className="cta-final">
      <div className="cta-final-text">
        <h2>{t.ctaFinalTitle}</h2>
        <p>{t.ctaFinalSub}</p>
      </div>
      <a href={appUrl} target="_blank" rel="noreferrer" className="cta-final-btn">{t.ctaFinalBtn}</a>
    </section>
  )
}

function Footer({ t }) {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-mark" aria-hidden="true">
            <span className="footer-mark-page left" />
            <span className="footer-mark-spine" />
            <span className="footer-mark-page right" />
          </span>
          {/* Ano sempre calculado na hora — o .dc.html mostra "2026" porque
              é uma captura estática, não um valor fixo pra copiar. */}
          <p className="footer-rights">Jesus' Corner © {new Date().getFullYear()} · {t.footerRights}</p>
        </div>
        <div className="footer-links">
          <a href="/privacidade">{t.footerPrivacyLink}</a>
          <a href="/termos">{t.footerTermsLink}</a>
          <a href="https://www.instagram.com/jesuscorner.app/" target="_blank" rel="noreferrer">{t.footerInstagramText}</a>
        </div>
      </div>
    </footer>
  )
}
