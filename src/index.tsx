import type { Model } from '@useyampi/storefront-core/model'
import { renderToReadableStream } from 'react-dom/server'
import fonts from '../styles/fonts.css'
import theme from '../styles/theme.css'
import { Page, PageSections } from './page'
import type { Settings } from './shared'

// O CSS vai inteiro em cada página: sem as quebras de linha e o recuo, ele fica uns 15% menor.
const css = (fonts + theme).replace(/\n\s*/g, '')

// O arquivo latin de cada fonte que a loja escolheu: as outras famílias do tema não pesam no carregamento.
function fontFiles(settings: Settings) {
  const heading = String(settings.font_heading)
  const body = String(settings.font_body)
  const italic = settings.heading_style !== 'normal'
  const weight = Number(settings.heading_weight) || 800
  const files = [
    heading.startsWith('"Barlow Condensed"')
      ? `barlow-condensed-${italic ? 'i' : 'r'}${italic ? weight : Math.min(weight, 800)}`
      : heading.startsWith('"Saira"')
        ? `saira-${italic ? 'i' : 'r'}`
        : heading.startsWith('"Barlow"')
          ? `barlow-r${Math.min(weight, 700)}`
          : null,
    body.startsWith('"Barlow"') ? `barlow-r${settings.body_weight === 500 ? 500 : 400}` : body.startsWith('"Saira"') ? 'saira-r' : null,
  ]
  return [...new Set(files.filter(Boolean))].map((file) => `</_yampi/tema/fonts/${file}-latin.woff2>; rel=preload; as=font; type="font/woff2"; crossorigin`).join(', ')
}

export default {
  async fetch(request) {
    const { pathname } = new URL(request.url)
    if (pathname === '/assets/theme.css') return new Response(css, { headers: { 'content-type': 'text/css; charset=utf-8' } })
    if ((pathname !== '/render' && pathname !== '/render-section') || request.method !== 'POST') return new Response(null, { status: 404 })

    const model = await request.json<Model>()
    if (pathname === '/render-section') return new Response(await renderToReadableStream(<PageSections model={model} />), { headers: { 'content-type': 'text/html; charset=utf-8' } })
    const stream = await renderToReadableStream(<Page model={model} />)
    const link = fontFiles(model.settings)
    return new Response(stream, { headers: { 'content-type': 'text/html; charset=utf-8', ...(link && { link }) } })
  },
} satisfies ExportedHandler
