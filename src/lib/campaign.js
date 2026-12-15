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

// '' quando não há código ou ele não tem o formato dos códigos do painel.
export function codeFromSearch(search) {
  const raw = new URLSearchParams(String(search ?? '')).get('c')
  const code = String(raw ?? '').trim().toUpperCase()
  return CODE_PATTERN.test(code) ? code : ''
}

export function appUrlFor(code) {
  return CODE_PATTERN.test(String(code ?? '')) ? `${APP_URL}/?c=${code}` : APP_URL
}

function session() {
  try { return window.sessionStorage } catch { return null }
}

// O código desta visita: o do endereço, ou o que já estava na aba.
export function currentCampaignCode() {
  if (typeof window === 'undefined') return ''
  const store = session()
  const fromUrl = codeFromSearch(window.location.search)
  if (fromUrl) {
    try { store?.setItem(CODE_KEY, fromUrl) } catch { /* aba sem armazenamento */ }
    return fromUrl
  }
  const saved = String(store?.getItem(CODE_KEY) ?? '')
  return CODE_PATTERN.test(saved) ? saved : ''
}

// Uma soma por código por aba: recarregar a página não conta de novo.
export function recordCampaignVisit() {
  if (typeof window === 'undefined' || !supabase) return
  const code = codeFromSearch(window.location.search)
  if (!code) return
  const store = session()
  if (store?.getItem(COUNTED_KEY) === code) return
  try { store?.setItem(COUNTED_KEY, code) } catch { /* segue sem a trava */ }
  supabase.rpc('record_campaign_visit', { p_code: code }).then(() => {}, () => {})
}

// Endereço do app para os botões. Começa sem código (é o que vai no HTML
// pré-renderizado) e ganha o ?c= quando a página monta no navegador.
export function useAppUrl() {
  const [url, setUrl] = useState(APP_URL)
  useEffect(() => { setUrl(appUrlFor(currentCampaignCode())) }, [])
  return url
}
