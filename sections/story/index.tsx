import type { Banner } from '@useyampi/store-components/lib/home'
import { RichText } from '@useyampi/store-components/rich-text'
import { Art, Cta, Frame, Title, exampleBanner, type Props } from '../../src/shared'

export default function Story({ settings, store, preview }: Props) {
  const banner: Banner | null = settings.banners[0] ?? (preview ? exampleBanner(-1) : null)

  return (
    <Frame className="story" settings={settings}>
      <div className="wrap story-grid" data-flip={settings.flip || undefined} data-cut={settings.cut === false ? undefined : ''} data-media={banner ? '' : undefined}>
        {banner && (
          <div className="story-media">
            <Art banner={banner} storeUrl={store.base_url} sizes="(min-width: 900px) 50vw, 100vw" />
          </div>
        )}
        <div className="story-body">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          <Title text={settings.title} />
          {Array.isArray(settings.text) && <RichText value={settings.text} />}
          <Cta label={settings.cta_label} link={settings.cta_link} storeUrl={store.base_url} ghost />
        </div>
      </div>
    </Frame>
  )
}
