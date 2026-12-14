import type { Banner } from '@useyampi/store-components/lib/home'
import type { CSSProperties } from 'react'
import { Art, Cta, Frame, Title, exampleBanner, type Props } from '../../src/shared'
import { RailControls } from '../../src/rail'

export default function Hero({ settings, store, preview }: Props) {
  const banners: Banner[] = settings.banners
  const layout = settings.layout ?? 'split'

  if (layout === 'art') {
    const slides = banners.length || !preview ? banners : [exampleBanner(-1)]
    if (!slides.length) return null
    return (
      <Frame className="hero hero-art" settings={settings} label="Destaques">
        <div className="hero-slides" data-rail={slides.length > 1 || undefined}>
          <ul className="rail-track" data-track>
            {slides.map((banner, index) => (
              <li key={banner.id}>
                <Art banner={banner} storeUrl={store.base_url} sizes="100vw" priority={index === 0} />
              </li>
            ))}
          </ul>
          {slides.length > 1 && <RailControls labels={{ previous: 'Banner anterior', next: 'Próximo banner' }} />}
        </div>
      </Frame>
    )
  }

  const banner = banners[0]
  const style = { '--overlay': (settings.overlay ?? 45) / 100 } as CSSProperties

  return (
    <Frame className="hero" settings={settings} style={style}>
      <div className="hero-grid" data-layout={layout} data-height={settings.height ?? 'tall'} data-align={settings.align ?? 'left'} data-stripe={settings.stripe === false ? undefined : ''}>
        <div className="hero-media">
          {banner ? (
            <Art banner={banner} storeUrl={store.base_url} sizes={layout === 'split' ? '(min-width: 900px) 60vw, 100vw' : '100vw'} priority linked={false} alt="" />
          ) : (
            <span className="hero-graphic" aria-hidden="true" />
          )}
        </div>
        <div className="hero-body">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          <Title text={settings.title} outline={settings.outline} className="hero-title" />
          {settings.text && <p className="hero-text">{settings.text}</p>}
          {(settings.cta_label || settings.cta2_label) && (
            <div className="actions">
              <Cta label={settings.cta_label} link={settings.cta_link} storeUrl={store.base_url} />
              <Cta label={settings.cta2_label} link={settings.cta2_link} storeUrl={store.base_url} ghost />
            </div>
          )}
        </div>
      </div>
    </Frame>
  )
}
