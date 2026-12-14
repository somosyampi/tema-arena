import type { CollectionValue } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { Cards } from '../../src/card'
import { RailControls } from '../../src/rail'
import { EXAMPLE_IMAGE, Frame, Head, Hint, type Props } from '../../src/shared'

function Example({ title, settings }: { title: string; settings: Props['settings'] }) {
  return (
    <Frame className="shelf" settings={settings}>
      <div className="wrap">
        <Head eyebrow={settings.eyebrow} title={title} align={settings.align} />
        <ul className="cards" data-card="plain">
          {[1, 2, 3, 4].map((id) => (
            <li key={id} className="card">
              <span className="card-media">
                <img className="example" src={EXAMPLE_IMAGE} alt="" />
              </span>
              <span className="card-name">Produto da coleção</span>
            </li>
          ))}
        </ul>
        <Hint>Escolha uma coleção para mostrar os produtos dela.</Hint>
      </div>
    </Frame>
  )
}

export default function Shelf({ settings, model, preview }: Props) {
  const collection = settings.collection as CollectionValue | null
  if (!collection?.products.length) return preview && <Example title={settings.title || 'Vitrine de produtos'} settings={settings} />
  const rail = settings.layout !== 'grid'
  const products = rail ? collection.products : collection.products.slice(0, settings.limit ?? 8)
  const columns = settings.columns ?? 4
  const sizes = `(min-width: 1200px) ${Math.round(1400 / columns)}px, (min-width: 700px) ${Math.round(96 / columns)}vw, ${rail ? 72 : 46}vw`

  return (
    <Frame className="shelf" settings={settings} style={{ '--columns': columns } as CSSProperties}>
      <div className="wrap" data-rail={rail || undefined}>
        <div className="head-row">
          <Head
            eyebrow={settings.eyebrow}
            title={settings.title || collection.name}
            align={settings.align}
            link={settings.link_label ? { label: settings.link_label, href: `/${collection.slug}/l` } : null}
          />
          {rail && <RailControls />}
        </div>
        <Cards products={products} settings={model.settings} sizes={sizes} rail={rail} />
      </div>
    </Frame>
  )
}
