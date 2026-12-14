import type { Banner } from '@useyampi/store-components/lib/home'
import { Art, Cta, Frame, Title, type Props } from '../../src/shared'

export default function Promo({ settings, store }: Props) {
  const banner = (settings.banners as Banner[])[0]

  return (
    <Frame className="promo" settings={settings}>
      <div className="promo-inner" data-pattern={settings.pattern ?? 'stripes'} data-media={banner ? '' : undefined}>
        <div className="promo-text">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          <Title text={settings.title} outline={settings.outline} className="promo-title" />
        </div>
        <div className="promo-side">
          {settings.text && <p>{settings.text}</p>}
          <Cta label={settings.cta_label} link={settings.cta_link} storeUrl={store.base_url} />
        </div>
        {banner && (
          <div className="promo-media">
            <Art banner={banner} storeUrl={store.base_url} sizes="(min-width: 900px) 30vw, 100vw" linked={false} alt="" />
          </div>
        )}
      </div>
    </Frame>
  )
}
