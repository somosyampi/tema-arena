import type { Banner } from '@useyampi/store-components/lib/home'
import type { CSSProperties } from 'react'
import { Arrow, Art, Frame, Head, exampleBanner, route, type Props } from '../../src/shared'
import { RailControls } from '../../src/rail'

export default function Carousel({ settings, store, preview }: Props) {
  const banners: Banner[] = settings.banners.length || !preview ? settings.banners : [1, 2, 3, 4].map((id) => exampleBanner(-id))
  if (!banners.length) return null
  const perView = settings.per_view ?? 3
  const style = { '--per-view': perView, '--ratio': settings.ratio ?? '4 / 5' } as CSSProperties

  return (
    <Frame className="carousel" settings={settings} style={style}>
      <div className="wrap" data-rail>
        <div className="head-row">
          <Head eyebrow={settings.eyebrow} title={settings.title} />
          <RailControls labels={{ previous: 'Imagens anteriores', next: 'Próximas imagens' }} />
        </div>
        <ul className="rail-track slides" data-track>
          {banners.map((banner) => (
            <li key={banner.id} className="slide">
              <Art banner={banner} storeUrl={store.base_url} sizes={`(min-width: 900px) ${Math.round(100 / perView)}vw, 80vw`} linked={false} alt={settings.captions && banner.name ? '' : banner.name} />
              {settings.captions && banner.name && (
                <p className="slide-caption">
                  {banner.link ? (
                    <a href={route(banner.link, store.base_url)}>
                      {banner.name}
                      <Arrow />
                    </a>
                  ) : (
                    banner.name
                  )}
                </p>
              )}
              {banner.link && !(settings.captions && banner.name) && <a className="slide-link" href={route(banner.link, store.base_url)} aria-label={banner.name || 'Ver mais'} />}
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  )
}
