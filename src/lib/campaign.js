// Campanhas — o código do anúncio pelo qual a pessoa chegou ao site.
//
// Cada anúncio leva a um link com código (https://jesuscorner.app/?c=VD01),
// criado na área Campanhas do painel do app. Aqui o site faz duas coisas:
//
//   1. Soma uma visita para o código (função record_campaign_visit, no
//      banco do app): só "mais 1 no dia", sem cookie, sem identificar quem
//      visitou. Código que não existe no painel não soma nada.
//   2. Repassa o código para o app nos botões "Começar" — é no cadastro, lá,
//      que a pessoa decide se autoriza guardar o código na conta.
//   3. Põe o código no link do Google Play (parâmetro `referrer`), para o
//      Play Console mostrar as instalações por anúncio.
//
// O código também pode vir numa UTM do anúncio (utm_content, utm_campaign ou
// utm_id). Como UTM é usada por muita coisa que não é anúncio nosso, ela só
// vale se o código existir no painel (função campaign_code_active).
//
// O código fica só na memória da aba (sessionStorage), para continuar valendo
// se a pessoa abrir a Política ou os Termos antes de clicar em "Começar".
// Some quando a aba fecha.
import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'

export const APP_URL = 'https://app.jesuscorner.app'
const CODE_PATTERN = /^[A-Z0-9]{2,12}$/
const CODE_KEY = 'jc_campaign'
const COUNTED_KEY = 'jc_campaign_counted'

const UTM_KEYS = ['utm_content', 'utm_campaign', 'utm_id']
const lettersAndDigits = v => String(v ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9]/g, '')

// { code, source }: 'c' (link criado no painel) ou 'utm'. Sem código, ou
// fora do formato dos códigos do painel: { code: '', source: '' }.
export function codeSourceFromSearch(search) {
  const params = new URLSearchParams(String(search ?? ''))
  const raw = params.get('c')
  if (raw !== null) {
    const code = String(raw ?? '').trim().toUpperCase()
    return CODE_PATTERN.test(code) ? { code, source: 'c' } : { code: '', source: '' }
  }
  for (const key of UTM_KEYS) {
    const value = params.get(key)
    if (!value) continue
    const code = lettersAndDigits(value).toUpperCase()
    // "vd-01" vira VD01; uma UTM longa demais não vira um código cortado.
    if (CODE_PATTERN.test(code)) return { code, source: 'utm' }
  }
  return { code: '', source: '' }
}

// '' quando não há código ou ele não tem o formato dos códigos do painel.
export function codeFromSearch(search) {
  return codeSourceFromSearch(search).code
}

export function appUrlFor(code) {
  return CODE_PATTERN.test(String(code ?? '')) ? `${APP_URL}/?c=${code}` : APP_URL
}

// Botão "Entrar": o app abre direto na tela de login (?entrar=1), em vez
// das boas-vindas de quem ainda não tem conta.
export function loginUrlFor(code) {
  return CODE_PATTERN.test(String(code ?? '')) ? `${APP_URL}/?c=${code}&entrar=1` : `${APP_URL}/?entrar=1`
}

// O link da loja com o código do anúncio no `referrer`: o Google Play
// guarda esse texto junto com a instalação e mostra no Play Console
// (Aquisição), separado por utm_campaign.
export const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.jesuscorner.app'
export function playUrlFor(code) {
  if (!CODE_PATTERN.test(String(code ?? ''))) return PLAY_URL
  return `${PLAY_URL}&referrer=${encodeURIComponent(`utm_source=jesuscorner&utm_medium=anuncio&utm_campaign=${code}`)}`
}

function session() {
  try { return window.sessionStorage } catch { return null }
}

// O código desta visita: o do endereço (?c=), ou o que já estava na aba. Um
// código de UTM só entra aqui depois de conferido (confirmUtmCode).
export function currentCampaignCode() {
  if (typeof window === 'undefined') return ''
  const store = session()
  const { code, source } = codeSourceFromSearch(window.location.search)
  if (code && source === 'c') {
    try { store?.setItem(CODE_KEY, code) } catch { /* aba sem armazenamento */ }
    return code
  }
  const saved = String(store?.getItem(CODE_KEY) ?? '')
  return CODE_PATTERN.test(saved) ? saved : ''
}

// UTM: pergunta ao banco se o código existe. Se existir, passa a valer como
// o código da aba (e a visita é somada). Devolve o código, ou ''.
let utmCheck = null
function confirmUtmCode() {
  if (typeof window === 'undefined' || !supabase) return Promise.resolve('')
  const { code, source } = codeSourceFromSearch(window.location.search)
  if (!code || source !== 'utm') return Promise.resolve('')
  utmCheck ??= supabase.rpc('campaign_code_active', { p_code: code }).then(({ data }) => {
    if (data !== true) return ''
    try { session()?.setItem(CODE_KEY, code) } catch { /* aba sem armazenamento */ }
    return code
  }, () => '')
  return utmCheck
}

function countVisit(code) {
  const store = session()
  if (store?.getItem(COUNTED_KEY) === code) return
  try { store?.setItem(COUNTED_KEY, code) } catch { /* segue sem a trava */ }
  supabase.rpc('record_campaign_visit', { p_code: code }).then(() => {}, () => {})
}

// Uma soma por código por aba: recarregar a página não conta de novo.
export function recordCampaignVisit() {
  if (typeof window === 'undefined' || !supabase) return
  const { code, source } = codeSourceFromSearch(window.location.search)
  if (!code) return
  if (source === 'utm') { confirmUtmCode().then(ok => { if (ok) countVisit(ok) }); return }
  countVisit(code)
}

// Endereços para os botões. Começam sem código (é o que vai no HTML
// pré-renderizado) e ganham o código quando a página monta no navegador.
function useCampaignCode() {
  const [code, setCode] = useState('')
  useEffect(() => {
    const now = currentCampaignCode()
    if (now) { setCode(now); return }
    let alive = true
    confirmUtmCode().then(ok => { if (alive && ok) setCode(ok) })
    return () => { alive = false }
  }, [])
  return code
}
export function useAppUrl() {
  return appUrlFor(useCampaignCode())
}
export function useLoginUrl() {
  return loginUrlFor(useCampaignCode())
}
export function usePlayUrl() {
  return playUrlFor(useCampaignCode())
}
