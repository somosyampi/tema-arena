import type { Banner } from '@useyampi/store-components/lib/home'
import type { CardProduct } from '@useyampi/store-components/lib/types'
import { Cards } from '../../src/card'
import { Art, Cta, Frame, Head, Hint, exampleBanner, type Props } from '../../src/shared'

export default function Feature({ settings, store, model, preview }: Props) {
  const banner: Banner | null = settings.banners[0] ?? (preview ? exampleBanner(-1) : null)
  const products = settings.products as CardProduct[]
  if (!banner && !products.length) return null

  return (
    <Frame className="feature" settings={settings}>
      <div className="wrap feature-grid" data-flip={settings.flip || undefined} data-media={banner ? '' : undefined}>
        {banner && (
          <div className="feature-media">
            <Art banner={banner} storeUrl={store.base_url} sizes="(min-width: 900px) 45vw, 100vw" />
          </div>
        )}
        <div className="feature-body">
          <Head eyebrow={settings.eyebrow} title={settings.title} text={settings.text} />
          {products.length > 0 ? (
            <Cards products={products} settings={model.settings} sizes="(min-width: 900px) 20vw, 46vw" />
          ) : (
            preview && <Hint>Escolha os produtos que acompanham a imagem.</Hint>
          )}
          <Cta label={settings.cta_label} link={settings.cta_link} storeUrl={store.base_url} />
        </div>
      </div>
    </Frame>
  )
}
