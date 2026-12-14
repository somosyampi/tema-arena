import type { Banner } from '@useyampi/store-components/lib/home'
import { Art, Frame, exampleBanner, type Props } from '../../src/shared'

export default function Banners({ settings, store, preview }: Props) {
  const banners: Banner[] = settings.banners.length || !preview ? settings.banners : [exampleBanner(-1), exampleBanner(-2)]
  if (!banners.length) return null
  const mosaic = settings.mosaic && banners.length === 3

  return (
    <Frame className="banners" settings={settings}>
      <div className="banners-grid" data-count={banners.length} data-mosaic={mosaic || undefined} data-flip={(mosaic && settings.flip) || undefined} data-full={settings.full || undefined}>
        {banners.map((banner, index) => (
          <Art key={banner.id} banner={banner} storeUrl={store.base_url} sizes={banners.length > 1 && !(mosaic && index === 0) ? '(min-width: 700px) 50vw, 100vw' : '100vw'} />
        ))}
      </div>
    </Frame>
  )
}
